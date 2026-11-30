# Design tokens

Taken from the approved mockups in `design-reference/`.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `ground` | `#EDEDEB` | Page background |
| `surface` | `#F7F7F5` | Cards, panels |
| `paper` | `#FFFFFF` | Active stage card, device screens |
| `ink` | `#111111` | Text, rules, borders, primary buttons |
| `muted` | `#5E5E5A` | Labels and metadata (passes 4.5:1 on ground) |
| `rule-soft` | `#B5B5B0` | Dashed midline, inactive card borders, screenshot placeholders |
| `bar` | `#DCDCD8` | Wireframe bars |
| `score-good` | `#087F5B` | Score 4–5 ("Works") |
| `score-ok` | `#F5A524` | Score 3 ("OK"), use ink text on it |
| `score-bad` | `#F04438` | Score 1–2 ("Friction") |

The three score colours differ in lightness as well as hue, so they still read in greyscale and for colour-blind readers.

## Type

| Role | Font | Size / weight | Notes |
| --- | --- | --- | --- |
| Hero headline | Space Grotesk | clamp(56px, 9vw, 128px) / 700 | line-height 0.9, letter-spacing -0.04em |
| Article H1 | Space Grotesk | 72px / 700 | line-height 0.95, -0.03em |
| Section H2 | Space Grotesk | 36–44px / 700 | -0.02em |
| Card title | Space Grotesk | 26–32px / 700 | |
| Body | Inter | 16–22px / 400 | line-height 1.5 |
| Label / meta / button | JetBrains Mono | 12–15px / 400–700 | uppercase, letter-spacing 0.08–0.12em |

## Lines and shapes

- Header rule and section rules: 6px solid ink
- Card and panel borders: 3px solid ink (active stage card 4px; inactive 2px rule-soft)
- Radius: 0 everywhere, except the phone frame (36px) and score circles
- Spacing: 8px base; sections 56px apart in articles, 96px on the home page

## Journey Line component

- Up to 7 stages, scored 1–5, plotted left to right; dashed midline = 3
- Line: 5–6px ink, straight segments (smooth curve optional)
- Circles: filled with the score colour, 3–4px ink outline; friction circles slightly larger
- Stage numbers (01–07) in mono under the line
