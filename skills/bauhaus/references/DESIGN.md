---
name: Bauhaus UI
description: A starting theme for interfaces composed with typography, geometry and functional color.
colors:
  bg: "#FFFFFF"
  paper: "#F6F3E9"
  ink: "#171714"
  subtle: "#575750"
  line: "#AAA89F"
  brand: "#171714"
  art-red: "#D93622"
  art-blue: "#153FCA"
  art-yellow: "#F9C832"
  on-red: "#FFFFFF"
  on-blue: "#FFFFFF"
  on-yellow: "#171714"
  data-1: "{colors.art-blue}"
  data-2: "{colors.art-yellow}"
  data-3: "{colors.art-red}"
  action: "#163BCB"
  on-action: "#FFFFFF"
  action-hover: "#102B94"
  action-press: "#0D206F"
  focus: "#163BCB"
  disabled: "#DAD8CF"
  error: "#A4271B"
typography:
  display: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 4.5rem, fontWeight: 800, lineHeight: 1.12}
  heading: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 2.5rem, fontWeight: 800, lineHeight: 1.12}
  body: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 1rem, fontWeight: 400, lineHeight: 1.6}
  label: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: .875rem, fontWeight: 700, lineHeight: 1.35}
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

# Bauhaus UI

## What stays and what moves

**Preserve** a legible reading order, an unmistakable point of emphasis, accurate information, accessible operation and the user's constraints. Make type, space, geometry and color work together at page scale. A useful test is to describe the composition without naming any ornaments.

**Start** with a flat surface, decisive sans-serif type, unequal masses and a visible organizing line. The values above describe the bundled [tokens](../assets/tokens.css) at their base scope.

**Adjust** the palette, grid, margins, type, corners, rule thickness and amount of illustration to the task. Keep recognizable native affordances. Use elevation or a backdrop where layering matters. A grid alone may read as Swiss international typography, sparse styling as minimalism, and chunky outlines with offset shadows as Neo-Brutalism. These overlap in techniques. Build a subject-specific relationship between a constructed form and the way the interface works.

## Color as structure

Think of red, blue and yellow as available planes, each able to lead, support or punctuate. Black can carry the most weight. White and tinted paper can form the shape between planes. Start with clean white for precise comparisons, warm paper for print or photography, or another neutral that works with the content. A dark presentation surface may need a different set of foregrounds.

Sketch the **visible area** of the main composition, including empty space, before polishing small controls. These are experiments in balance, not historical formulas or coverage requirements.

| Situation | One possible distribution | What to inspect |
| --- | --- | --- |
| Public identity | 45% neutral, 25% blue, 15% red, 10% yellow, 5% ink | A large blue plane holds the eye, a red crop pulls across the axis, yellow connects the two. Let the words compete by scale. |
| Frequent work | 65% neutral, 20% ink, 15% red | A deep black index balances a red working area. Keep small text and repeated actions steady. |
| Projected announcement | 50% yellow, 30% ink, 20% white | A dark time or room number locks onto a yellow field. Read it from the back row. |

Change the roles or omit a hue when another combination reads better. Test at thumbnail size. A saturated red near an edge can outweigh a larger central block. Yellow against white can disappear even when broad. Move the red inward, expand the yellow against ink, or let neutral space separate vibrating edges. If the result is timid, give a primary an entire meaningful surface. If all three shout, reduce the contrast, area or isolation of the supporting one. Chart area follows the values.

| Role | Decision |
| --- | --- |
| Identity, `--ui-brand` | Preserve useful recognition, including a non-primary brand color. Define where it appears consistently. |
| Composition, `--ui-art-*` | Color a whole index, photograph crop, diagram or date. Use the paired `--ui-on-*` foregrounds on the supplied fills. Recheck replacements. |
| Data, `--ui-data-*` | Map to named series across views. Use direct labels, position, texture or symbols. Choose ordered lightness for magnitude and a meaningful midpoint for divergence. |
| Action and state | Tune `--ui-action`, its hover, press and foreground together. Keep focus visible independently. Pair status colors with words or symbols and distinguish errors from decorative red. |

The same hue may recur where context makes the meaning obvious. A blue plot next to a row of blue selected chips may suggest filtering by series. Try ink controls, an underline and an explicit selection label. Test all actual foregrounds after overrides. CSS aliases resolve where they are defined, so set related roles together on the same root or override the series directly.

## Type builds the layout

Use the size of the most important word, number or data label to set a column or an interval. A date can span the height of two lines of title. Align a row of metrics to the baseline of its unit, and the next section to the leading digit. Keep DOM order logical when shifting display lines.

| Job | Starting size / line height | Weight and space |
| --- | --- | --- |
| Short poster line or dominant number | 56–112px / 0.95–1.12 | 700–900 if available. Set by the actual glyphs and available width. A custom lockup may go larger. |
| Workbench title or section | 28–44px / 1.1–1.3 | 600–800. Leave more room above a section than between it and its content. |
| Row or group title | 17–22px / 1.3–1.5 | 500–700. Give repeated rows a stable baseline and let long ones grow. |
| Reading or input | 16–19px / 1.45–1.85 | 400–500. Try 55–75 Latin characters or 30–42 Han characters per reading line. |
| Metadata and controls | 13–16px / 1.3–1.55 | Regular metadata, stronger actions. Reserve smaller sizes for secondary short labels. |

These are optical starting points at ordinary viewing distance. Use scalable units. For a phone, try 32–56px for a short opening or 24–36px for a working title. Break or recompose before shrinking the whole page. If two levels look the same, change scale and surrounding space before adding another weight.

+ **Chinese.** Set the correct language. Check which CJK font actually rendered and which weights exist. A requested 800 and 700 may render identically. Use a real medium or bold face, larger size and more space rather than artificial strokes. Dense square glyphs often need more leading than Latin capitals. Try 1.2–1.35 for multiline heads and 1.65–1.85 for prose. Inspect punctuation at line edges, avoid isolated last characters, and break at phrase boundaries. Keep normal tracking unless the chosen face benefits from adjustment.
+ **Latin.** Align visible stems and cap heights, allowing a round letter to overshoot slightly. Tighten a large word only until its counters and gaps still read. Proof difficult pairs, descenders, accents and the longest translation. Use capitals or rotated labels selectively for short display material.
+ **Figures and mixed lines.** Use tabular numbers and end or decimal alignment for comparison. Give large single figures optical spacing. Keep a sign, short unit and value together where possible. Test strings like `第 12 周 / Studio B`, `−3.8 °C` and `¥12,480.00`. Balance apparent size and baseline across fallback fonts. Mark language changes, allow long names to wrap, and give identifiers an emergency break.

## Grid, spacing and controls

Choose tracks from the longest label, the comparison needed and the smallest usable control. A narrow index plus a flexible article, equal time intervals or a free field crossed by a diagonal can all be coherent. Align separate regions by sharing a meaningful edge, baseline or interval. Read [composition studies](composition.md) for ways to depart from the grid.

The optional `.page` and `.grid` helpers start at 12 tracks with 16px gaps, switching to four with 12px gaps below a 600px container. Customize the spans too. Try 8–16px within related groups and 24–48px between them. A thin rule can separate comparisons, a heavier bar can start a new sequence. Remove rules where spacing already explains the grouping.

Load [components.css](../assets/components.css) after the tokens. Scope overrides to the product. `data-mode="compact"` changes density while leaving graphic visibility to the composition. Use `.primary` on real buttons or links, `.filter` with exposed state, `.field` with a persistent label, and `.data` on semantic tables. Keep disabled, selected, focused, loading and failed states distinct. Give immediate feedback, respect reduced motion and use movement only to explain a change.
