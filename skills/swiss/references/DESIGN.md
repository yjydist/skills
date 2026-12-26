---
name: Swiss UI
description: Use a responsive typographic grid to keep changing content aligned. Start with black sans-serif type on white and use red selectively.
colors:
  bg: "#FFFFFF"
  ink: "#111111"
  muted: "#595959"
  line: "#D9D9D6"
  surface: "#F5F5F2"
  accent: "#E10600"
  hover: "#BD0800"
  pressed: "#990900"
  on-accent: "#FFFFFF"
  error: "#9B1B13"
typography:
  display: {fontSize: 64px, fontWeight: 700, lineHeight: 1.1}
  title: {fontSize: 40px, fontWeight: 700, lineHeight: 1.2}
  heading: {fontSize: 28px, fontWeight: 700, lineHeight: 1.25}
  body: {fontSize: 16px, fontWeight: 400, lineHeight: 1.5}
  label: {fontSize: 14px, fontWeight: 500, lineHeight: 1.4}
rounded:
  control: 0px
spacing:
  unit: 4px
  gap: 8px
  pad: 16px
  block: 24px
  section: 48px
components:
  primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    minHeight: 44px
  field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    minHeight: 44px
---

# Swiss UI

## Composition

Start with real extremes side by side, such as the shortest and longest session names. Hold the lookup value and the action in place. Give the variable field the space between. Extend one of these edges into the heading, image or controls. The result should still read as groups when you hide the rules.

Choose the contrast that fits the task. A first visit can sustain a large change of scale between the event name and its details. On repeat visits, try similar type sizes with a strong difference in density, such as an isolated date beside tightly grouped entries. If a banner pushes the first useful row off screen, reduce it. Leave unused space clear of printed grids and filler icons.

For a photograph, name the detail that must survive the crop. Use an edge of the subject or the frame to position a caption or neighboring column. Review the focal point after reflow. Preserve identifying details, logos and embedded text. For a diagram, keep labels near their marks and give countable marks a defensible scale.

## Layout

Measure the available content container before inner padding. Use these defaults from [the CSS grid](../assets/components.css). See [layout patterns](patterns.md) for specific spans.

| Container width | Columns | Gap | Side inset |
| --- | --- | --- | --- |
| Below 768px | 4 | 16px | 16px |
| 768px to below 1024px | 8 | 24px | 32px |
| 1024px and above | 12 | 24px | 48px |

+ Center the page up to 1280px including the insets. Use the same column edges for the masthead, controls, and results. Allow optical adjustments to align glyphs with straight lines.
+ Group a label and its value closely. Start with 8px inside a group, 16-24px between items, and 48px between sections. A thin line separates peers. Use a heavier rule for a change of scope.
+ Stack content before it crowds. Keep the keyboard sequence in reading order. Move less frequent fields to an accessible detail view when space is scarce. Retain essential actions on small screens.

## Typography

The [font stack](../assets/tokens.css) tries installed faces by full name before family fallbacks. Pair a neutral Latin sans such as Helvetica Neue, Arial or Liberation Sans with PingFang SC, Microsoft YaHei or Noto Sans CJK SC for Chinese. No fonts are bundled. Check the actual rendered faces, especially the numerals and bold Chinese text. A system alias can replace a requested family even when the CSS is correct.

The type sizes above assume a 16px browser default. Use relative units and unitless leading. On small screens start display, page, and section titles at 40, 32, and 24px. Short event names and dates can occupy a larger span as long as controls stay visible. Let long headings wrap at phrase boundaries. Keep Chinese tracking natural and check mixed scripts for isolated punctuation. Start long passages at 30-40 Chinese characters or 60-75 Latin characters per line with 1.6-1.8 leading.

Start with flush-left, ragged-right text for these scripts. Tune the line breaks before tightening the tracking of a short Latin headline. Align the visible ink of large round letters with adjacent straight edges. Check a mixed-script line with the actual weights. Neither equal point sizes nor a shared line box guarantee that both scripts look equally prominent.

Align comparable amounts right. Use tabular numerals for dates, times, and changing figures. Keep a time, signed amount or short date intact. Reflow adjacent fields before a single digit falls onto its own line. Reserve monospaced type for code and identifiers.

## Color and states

+ Use pure white for the page and fields, ink for reading, and muted gray for secondary text. Use surface gray sparingly for grouping. Reserve light gray lines for decoration. A control that needs an edge uses muted gray or darker.
+ The default red can mark a primary action or link several occurrences of one role. Omit it when the photograph or data already supplies the focal point. On a red button use white text throughout hover and press. Mark selected filters with a rule and a programmatic state. Mark errors with a local message and a field indicator. Give destructive actions explicit labels and separate them from routine actions.
+ If red already means loss or danger, keep the relevant value or action in ink and use weight or a rule for emphasis. Retain established category colors, units, and signs. Label series directly or add stroke patterns or symbols. Preserve the meaning of status colors in monochrome.
+ When a brand accent is required, replace the accent, hover, pressed, and foreground values together. Remeasure each pair. For an explicitly dark surface, choose legible ink, boundary, and accent values for that surface.

## Components and behavior

Use square corners and flat surfaces. Separate rows with whitespace and fine rules. Retain familiar shapes for native radios and other controls. Give dialogs an opaque surface, a strong edge, and a backdrop. Return focus to the invoking control or its nearest useful neighbor after removal.

Use a solid primary action and distinguish secondary actions by text or an outline. Keep input labels visible, tie error messages to the field, and preserve typed values after a failed submission. Show pending and disabled states. Keep actions separate from links inside a row. Use motion only to clarify a change and respect reduced motion settings.

## Verification

+ For web work, inspect representative views at 390, 820 and 1440 CSS pixels or the project's own breakpoints. Compare the same task with short, long and empty content. Check alignment across the transition, including in split views. Inspect the next state after activation, then the return path.
+ On web interfaces, check [text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) at 4.5:1 for normal text and 3:1 for large text. Use 4.5:1 when uncertain. Check [essential control and graphic boundaries](https://www.w3.org/TR/WCAG22/#non-text-contrast) at 3:1 against adjacent colors. Test actual hover, pressed, focus, and error states.
+ Optionally run `python3 scripts/check_contrast.py` from the skill directory for the bundled palette (Python 3.6+ standard library). Append two quoted colors, e.g. `'#143FC2' '#FFFFFF'`, for a custom pair. The [script](../scripts/check_contrast.py) reads opaque values only. Inspect composites separately.
+ Traverse the flow with the keyboard. Keep the focus indicator visible against both the control and its surroundings. Check long translated strings, 200% text enlargement, and reflow at 320 CSS pixels. Keep genuinely two-dimensional tables scrollable locally with headings intact.
+ On native platforms use their sizing and accessibility conventions. A static review can assess the visible layout. Identify any focus, reflow, contrast, or behavior checks that still need a live test.
