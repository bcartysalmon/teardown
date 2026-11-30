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
const channel = z.enum(["app", "web"]);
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
  impact: level,
  effort: level,
  doneBetterBy: z.string().nullable(),
}).strict();

const taste = z.object({
  verdict,
  moment: z.string().min(1),
  gotRight: z.string().min(1),
  gaveItAway: z.string().min(1),
  fixInOneLine: z.string().min(1),
}).strict();

const teardownSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["published", "placeholder", "coming-soon"]),
  industry: z.string().min(1),
  product: z.string().min(1),
  job: z.string().min(1),
  dek: z.string().min(1),
  brands: z.array(z.string().min(1)).min(1),
  capturedOn: isoDate.nullable(),
  channels: z.array(channel).min(1),
  intro: z.string().min(1),
  topFixes: z.tuple([fix, fix, fix]),
  stages: z.array(stage).min(1).max(7),
  opportunities: z.array(fix),
  taste,
  method: z.string().min(1),
  access: z.object({ journey: access, opportunities: access }).strict(),
}).strict().superRefine((t, ctx) => {
  t.stages.forEach((s, i) => {
    if (s.num !== i + 1) ctx.addIssue({ code: "custom", path: ["stages", i, "num"], message: `expected stage ${i + 1}` });
  });
  [...t.topFixes, ...t.opportunities].forEach((f) => {
    if (f.stage > t.stages.length) ctx.addIssue({ code: "custom", path: ["topFixes"], message: `fix "${f.title}" points at missing stage ${f.stage}` });
  });
});

const cardSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(["placeholder", "coming-soon"]),
  industry: z.string().min(1),
  job: z.string().min(1),
  dek: z.string().min(1),
  previewScores: z.array(score).length(7),
  verdict: verdict.nullable(),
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
  scores: Score[];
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
    scores: t.stages.map((s) => s.score),
    verdict: t.taste.verdict,
    brands: t.brands,
    capturedOn: t.capturedOn,
  }));
  const rest: CardView[] = getPlaceholders().map((c) => ({
    slug: c.slug,
    href: null,
    status: c.status,
    industry: c.industry,
    job: c.job,
    dek: c.dek,
    scores: c.previewScores,
    verdict: c.verdict,
    brands: null,
    capturedOn: null,
  }));
  return [...published, ...rest];
}
