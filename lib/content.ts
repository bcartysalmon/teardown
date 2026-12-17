import "server-only";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import type {
  Teardown,
  TeardownCard,
  Score,
} from "@/content/schema";

// Runtime mirror of content/schema.ts. The type assertions at the bottom make
// the build fail if this drifts from the hand-written types.

const score = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]);
const level = z.enum(["low", "medium", "high"]);
const channel = z.enum(["app", "web", "mobile-web"]);
const access = z.enum(["free", "subscriber"]);
const verdict = z.enum(["considered", "generic", "careless"]);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}/, "capturedOn must be an ISO date");

const screen = z.object({
  channel,
  src: z.string().nullable(),
  alt: z.string().min(1),
}).strict();

const stage = z.object({
  num: z.number().int().min(1).max(7),
  name: z.string().min(1),
  score,
  happens: z.string().min(1),
  friction: z.string().min(1),
  fix: z.string().min(1),
  screens: z.array(screen),
}).strict();

const fix = z.object({
  title: z.string().min(1),
  detail: z.string(),
  stage: z.number().int().min(1).max(7),
  brand: z.string().nullable(),
  impact: level,
  effort: level,
  doneBetterBy: z.string().nullable(),
}).strict();

const taste = z.object({
  brand: z.string().min(1),
  verdict,
  moment: z.string().min(1),
  gotRight: z.string().min(1),
  gaveItAway: z.string().min(1),
  fixInOneLine: z.string().min(1),
}).strict();

const figure = z.object({ label: z.string().min(1), value: z.string().min(1), flag: z.boolean() }).strict();

const brandRun = z.object({
  name: z.string().min(1),
  domain: z.string().min(1),
  figures: z.array(figure),
  stages: z.array(stage).min(1).max(7),
}).strict();

const comparison = z.object({
  title: z.string().min(1),
  intro: z.string().min(1),
  items: z.array(z.object({ brand: z.string().min(1), src: z.string().min(1), alt: z.string().min(1), caption: z.string().min(1) }).strict()).min(2),
}).strict();

const ideal = z.object({
  headline: z.string().min(1),
  stages: z.array(z.object({ num: z.number().int().min(1).max(7), state: z.string().min(1), closest: z.string().nullable(), tip: z.string().min(1) }).strict()),
}).strict();

const teardownSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["published", "placeholder", "coming-soon"]),
  industry: z.string().min(1),
  product: z.string().min(1),
  job: z.string().min(1),
  dek: z.string().min(1),
  capturedOn: isoDate.nullable(),
  channels: z.array(channel).min(1),
  intro: z.string().min(1),
  verdict: z.object({ headline: z.string().min(1), body: z.string().min(1) }).strict(),
  brands: z.array(brandRun).min(1),
  topFixes: z.tuple([fix, fix, fix]),
  comparisons: z.array(comparison),
  opportunities: z.array(fix),
  ideal,
  taste,
  method: z.string().min(1),
  access: z.object({ journey: access, opportunities: access }).strict(),
}).strict().superRefine((t, ctx) => {
  const names = t.brands.map((b) => b.name);
  const first = t.brands[0];
  t.brands.forEach((b, bi) => {
    b.stages.forEach((s, i) => {
      if (s.num !== i + 1) ctx.addIssue({ code: "custom", path: ["brands", bi, "stages", i, "num"], message: `expected stage ${i + 1}` });
      if (s.name !== first.stages[i]?.name) ctx.addIssue({ code: "custom", path: ["brands", bi, "stages", i, "name"], message: `stage names must match across brands ("${first.stages[i]?.name}")` });
    });
    if (b.stages.length !== first.stages.length) ctx.addIssue({ code: "custom", path: ["brands", bi, "stages"], message: "every brand needs the same number of stages" });
    if (b.figures.map((f) => f.label).join("|") !== first.figures.map((f) => f.label).join("|")) ctx.addIssue({ code: "custom", path: ["brands", bi, "figures"], message: "figure labels must match across brands" });
  });
  const stageCount = first.stages.length;
  [...t.topFixes, ...t.opportunities].forEach((f) => {
    if (f.stage > stageCount) ctx.addIssue({ code: "custom", path: ["topFixes"], message: `fix "${f.title}" points at missing stage ${f.stage}` });
  });
  if (t.ideal.stages.length !== stageCount) ctx.addIssue({ code: "custom", path: ["ideal", "stages"], message: `needs one ideal state per stage (${stageCount})` });
  t.ideal.stages.forEach((st, i) => {
    if (st.num !== i + 1) ctx.addIssue({ code: "custom", path: ["ideal", "stages", i, "num"], message: `expected stage ${i + 1}` });
    if (st.closest && !names.includes(st.closest)) ctx.addIssue({ code: "custom", path: ["ideal", "stages", i, "closest"], message: `unknown brand "${st.closest}"` });
  });
  if (!names.includes(t.taste.brand)) ctx.addIssue({ code: "custom", path: ["taste", "brand"], message: `unknown brand "${t.taste.brand}"` });
  t.comparisons.forEach((c, ci) => c.items.forEach((it, ii) => {
    if (!names.includes(it.brand)) ctx.addIssue({ code: "custom", path: ["comparisons", ci, "items", ii, "brand"], message: `unknown brand "${it.brand}"` });
  }));
});

const cardSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["placeholder", "coming-soon"]),
  industry: z.string().min(1),
  job: z.string().min(1),
  dek: z.string().min(1),
}).strict();

// Compile-time drift check between zod and content/schema.ts.
type Equals<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
const _teardownMatches: Equals<z.infer<typeof teardownSchema>, Teardown> = true;
const _cardMatches: Equals<z.infer<typeof cardSchema>, TeardownCard> = true;
void _teardownMatches;
void _cardMatches;

const CONTENT = path.join(process.cwd(), "content");

function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function fail(file: string, error: z.ZodError): never {
  throw new Error(`Invalid content in ${path.relative(process.cwd(), file)}:\n${z.prettifyError(error)}`);
}

let cache: { teardowns: Teardown[]; placeholders: TeardownCard[] } | null = null;

function load() {
  if (cache) return cache;
  const dir = path.join(CONTENT, "teardowns");
  const teardowns = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const file = path.join(dir, f);
      const parsed = teardownSchema.safeParse(readJson(file));
      if (!parsed.success) fail(file, parsed.error);
      if (`${parsed.data.slug}.json` !== f) throw new Error(`${f}: slug "${parsed.data.slug}" must match file name`);
      return parsed.data as Teardown;
    });

  const phFile = path.join(CONTENT, "placeholders.json");
  const ph = z.array(cardSchema).safeParse(readJson(phFile));
  if (!ph.success) fail(phFile, ph.error);

  const slugs = new Set<string>();
  for (const s of [...teardowns.map((t) => t.slug), ...ph.data.map((c) => c.slug)]) {
    if (slugs.has(s)) throw new Error(`Duplicate slug "${s}" in content`);
    slugs.add(s);
  }

  cache = { teardowns, placeholders: ph.data as TeardownCard[] };
  return cache;
}

/** Published teardowns, newest first (by capture date, then file order). */
export function getPublishedTeardowns(): Teardown[] {
  return load()
    .teardowns.filter((t) => t.status === "published")
    .sort((a, b) => (b.capturedOn ?? "").localeCompare(a.capturedOn ?? ""));
}

export function getTeardown(slug: string): Teardown | undefined {
  return getPublishedTeardowns().find((t) => t.slug === slug);
}

export function getPlaceholders(): TeardownCard[] {
  return load().placeholders;
}

/** One shape for every card on the grid. */
export interface CardView {
  slug: string;
  href: string | null;
  status: Teardown["status"];
  industry: string;
  job: string;
  dek: string;
  /** One row of stage scores per brand; empty for upcoming cards. */
  rows: { brand: string; scores: Score[] }[];
  verdict: Teardown["taste"]["verdict"] | null;
  brands: string[] | null;
  capturedOn: string | null;
}

export function getCards(): CardView[] {
  const published: CardView[] = getPublishedTeardowns().map((t) => ({
    slug: t.slug,
    href: `/teardowns/${t.slug}`,
    status: t.status,
    industry: t.industry,
    job: t.job,
    dek: t.dek,
    rows: t.brands.map((b) => ({ brand: b.name, scores: b.stages.map((s) => s.score) })),
    verdict: t.taste.verdict,
    brands: t.brands.map((b) => b.name),
    capturedOn: t.capturedOn,
  }));
  const rest: CardView[] = getPlaceholders().map((c) => ({
    slug: c.slug,
    href: null,
    status: c.status,
    industry: c.industry,
    job: c.job,
    dek: c.dek,
    rows: [],
    verdict: null,
    brands: null,
    capturedOn: null,
  }));
  return [...published, ...rest];
}
