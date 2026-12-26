---
name: Modern Bauhaus UI
description: A starting theme for interfaces composed with typography, geometry and functional color.
colors:
  bg: "#FFFFFF"
  paper: "#F1ECE1"
  ink: "#171714"
  subtle: "#575750"
  line: "#AAA89F"
  brand: "#171714"
  art-red: "#E2412C"
  art-blue: "#2F57B0"
  art-yellow: "#F2C230"
  on-red: "#000000"
  on-blue: "#FFFFFF"
  on-yellow: "#171714"
  data-1: "{colors.art-blue}"
  data-2: "{colors.art-yellow}"
  data-3: "{colors.art-red}"
  action: "#2F57B0"
  on-action: "#FFFFFF"
  action-hover: "#234187"
  action-press: "#182E62"
  focus: "#2F57B0"
  disabled: "#DAD8CF"
  error: "#A4271B"
typography:
  display: {fontFamily: '"BH Display", "BH Sans", "BH Han", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 4.5rem, fontWeight: 800, lineHeight: 1.12}
  heading: {fontFamily: '"BH Display", "BH Sans", "BH Han", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 2.5rem, fontWeight: 800, lineHeight: 1.12}
  body: {fontFamily: '"BH Sans", "BH Han", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 1rem, fontWeight: 400, lineHeight: 1.6}
  label: {fontFamily: '"BH Sans", "BH Han", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: .875rem, fontWeight: 700, lineHeight: 1.35}
rounded:
  control: 0px
spacing:
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 24px
  s6: 32px
  s7: 48px
  s8: 64px
components:
  primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    paddingInline: "{spacing.s4}"
    paddingBlock: "{spacing.s2}"
    minHeight: 44px
  field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    minHeight: 44px
---

# Modern Bauhaus UI

## From subject to structure

Pick a visible link between what the piece says and how it is constructed. The [festival](modern-festival.png) cuts a beam through a lens. The [reading list](modern-reading.png) turns completed entries into turned pages. The [report](modern-data.png) lets the bars themselves carry the composition. Describe the design without listing colors. If the same description fits any product, revisit the subject.

Sketch the silhouette against the untouched ground. Try a shared pivot for rotation, a common diagonal for a fold, or two unequal arcs facing across a gap for an exchange. Keep most edges on a few alignments. One angle gains force when the rest of the page is still. At a join, either share coordinates, overlap decisively or open a visible gap. Inspect for accidental slivers and hairlines after export.

Keep the finish flat. Use an edge, an opening or a change of fill to distinguish planes. Avoid imitation paper grain, bevels, translucent blends, drop shadows, gradients and confetti. Keep necessary focus indicators, modal backdrops and platform affordances.

## Color as structure

Both **white** (`#FFFFFF`) and **ivory** (`#F1ECE1`) work on paper or screen. Compare the actual content on both. White keeps cutouts crisp and can merge with white media. Ivory brings a warmer continuous field to strong ink or blue. Neither requires a texture. The base [CSS](../assets/tokens.css) uses white. Set `data-surface="paper"` on the same `.bh` element for ivory. Respect the project's theme and explicit brand constraints.

Start from red `#E2412C`, yellow `#F2C230`, blue `#2F57B0` and ink `#171714`. Choose by visual function. See [three complete solutions](modern-posters.png).

| Situation | Try | Check |
| --- | --- | --- |
| Several parts of a single object matter | Put all three primaries in the object and let the title stay in ink. | Can the parts still read as one silhouette? |
| The words are part of the figure | Put one hue in a large title or number and let the other two describe the figure. | Does the eye move from the image to the right word? |
| A pair, a small mark or a focused task | Keep one or two primaries with ink. Use the space between forms to express the relation. | Would a further color clarify anything? If it only fills a quota, leave it out. |
| A family of works | Fix a cut, axis, proportion or type placement. Vary colors and forms by member. | Does the family hold together even in grayscale? |

A small isolated red can balance a large dark field. Yellow against white can disappear. Enlarge the yellow, put it against ink or add a legible label. Compare the result at thumbnail size. Never change a chart's proportions to improve color balance.

| Role | Decision |
| --- | --- |
| Identity, `--ui-brand` | Preserve recognizable brand associations. |
| Artwork, `--ui-art-*` | Use the corresponding `--ui-on-*` foreground. On these exact fills use pure black on red, white on blue and ink on yellow. White on the red yields only 4.18:1. For small text on light ground, prefer ink or blue. |
| Data, `--ui-data-*` | Bind to named series. Repeat order, labels or symbols across views. Use ordered lightness for magnitude and a meaningful midpoint for divergence. |
| Actions and state | Tune action, hover, press and foreground together. Pair status colors with words or symbols. Keep selection and keyboard focus distinct. |

A blue plot beside blue selected chips may suggest filtering by series. Try ink controls, an underline and an explicit selection label. Test actual foregrounds after overrides. CSS aliases resolve where defined, so set related roles together on the same root or override the series directly.

## Type builds the layout

Choose a bold geometric sans with clear counters. Where a short title belongs on a curve, give its baseline the same center as the arc, check both end letters and leave a consistent gap. Stack upright Han characters in reading order for vertical titles. Keep times, instructions, body text and links horizontal. Use a single accessible name for custom lettering. Verify the fallback face before settling line breaks.

Use the size of the most important word, number or data label to set a column or an interval. A date can span the height of two lines of title. Align a row of metrics to the baseline of its unit, and the next section to the leading digit. Keep DOM order logical when shifting display lines.

| Job | Starting size / line height | Weight and space |
| --- | --- | --- |
| Short poster line or dominant number | 56–112px / 0.95–1.12 | 700–900 if available. Set by the actual glyphs and available width. A custom lockup may go larger. |
| Workbench title or section | 28–44px / 1.1–1.3 | 600–800. Leave more room above a section than between it and its content. |
| Row or group title | 17–22px / 1.3–1.5 | 500–700. Give repeated rows a stable baseline and let long ones grow. |
| Reading or input | 16–19px / 1.45–1.85 | 400–500. Try 55–75 Latin characters or 30–42 Han characters per reading line. |
| Metadata and controls | 13–16px / 1.3–1.55 | Regular metadata, stronger actions. Reserve smaller sizes for secondary short labels. |

These are optical starting points at ordinary viewing distance. Use scalable units. For a phone, try 32–56px for a short opening or 24–36px for a working title. Break or recompose before shrinking the whole page. If two levels look the same, change scale and surrounding space before adding another weight.

+ **Chinese.** Set the correct language. Check which CJK font actually rendered and which weights exist. A requested 800 and 700 may render identically. Use a real medium or bold face, larger size and more space. Dense square glyphs often need more leading than Latin capitals. Try 1.2–1.35 for multiline heads and 1.65–1.85 for prose. Inspect punctuation at line edges, avoid isolated last characters, and break at phrase boundaries. Keep normal tracking unless the chosen face benefits from adjustment.
+ **Latin.** Align visible stems and cap heights, allowing a round letter to overshoot slightly. Tighten a large word only until its counters and gaps still read. Proof difficult pairs, descenders, accents and the longest translation. Use capitals or rotated labels selectively for short display material.
+ **Figures and mixed lines.** Use tabular numbers and end or decimal alignment for comparison. Give large single figures optical spacing. Keep a sign, short unit and value together where possible. Test strings like `第 12 周 / Studio B`, `−3.8 °C` and `¥12,480.00`. Balance apparent size and baseline across fallback fonts. Mark language changes, allow long names to wrap, and give identifiers an emergency break.

## Grid, spacing and controls

Choose tracks from the longest label, the comparison needed and the smallest usable control. A narrow index plus a flexible article, equal time intervals or a free field crossed by a diagonal can all be coherent. Align separate regions by sharing a meaningful edge, baseline or interval. The [visual studies](composition.md) show where to depart from the grid.

The optional `.page` and `.grid` helpers start at 12 tracks with 16px gaps, switching to four with 12px gaps below a 600px container. Customize the spans too. Try 8–16px within related groups and 24–48px between them. A thin rule can separate comparisons, a heavier bar can start a new sequence. Remove rules where spacing already explains the grouping.

Load [components.css](../assets/components.css) after the tokens. Scope overrides to the product. `data-mode="compact"` changes density while leaving graphic visibility to the composition. Use `.primary` on real buttons or links, `.filter` with exposed state, `.field` with a persistent label, and `.data` on semantic tables. Keep disabled, selected, focused, loading and failed states distinct. Give immediate feedback, respect reduced motion and use movement only to explain a change.
