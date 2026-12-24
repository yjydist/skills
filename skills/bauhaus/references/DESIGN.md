---
name: Bauhaus UI
description: Use bold headings, asymmetric grids, primary colors, and geometric shapes to organize information in new and redesigned Bauhaus interfaces.
colors:
  bg: "#FFFFFF"
  ink: "#171714"
  subtle: "#575750"
  line: "#AAA89F"
  action: "#163BCB"
  on-action: "#FFFFFF"
  action-hover: "#102B94"
  action-press: "#0D206F"
  disabled: "#DAD8CF"
  error: "#A4271B"
  art-red: "#DC3926"
  art-yellow: "#F4C72E"
typography:
  display: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 72px, fontWeight: 900, lineHeight: 1.12}
  heading: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 40px, fontWeight: 900, lineHeight: 1.12}
  body: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 16px, fontWeight: 400, lineHeight: 1.6}
  label: {fontFamily: '"Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: 14px, fontWeight: 700, lineHeight: 1.35}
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
omitted:
  - section: motion
    reason: Give immediate feedback and respect reduced-motion preferences.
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

## Overview

Use large type, an asymmetric grid, and geometric shapes in primary colors to draw attention to the subject and make the next action clear. Apply the values above to both new and existing screens. Adjust composition and whitespace to the amount of information.

## Colors

Use ink-black text and structural rules on a pure white background (`#FFFFFF`). Pages and form fields share this default, including on reading screens. Set `colors.bg` to `#F7F3E8` only when the user explicitly requests warm white, a vintage look, or a paper-like finish. In CSS, override `--ui-bg` on the relevant `.bh` container.

Use blue for primary actions, selection, and focus. Darken it on hover and again on press. Reserve vermilion and bright yellow for the main graphic or a single small alignment mark. Pair the separate dark red for errors with an icon or text. Label charts in words. Give controls a visible boundary where needed, since light dividers alone are too faint.

## Typography

The type scale gives upper limits for large screens. Use the sans-serif stack above. Set Chinese headings in a heavy sans serif, break lines at phrase boundaries, and check for stranded characters and misplaced punctuation. If heavy weights are unavailable, use size, line height, and whitespace to reinforce hierarchy. On small screens, use 24-42px for display titles and 24-32px for tool headings. Start body text at 16px and use tabular figures in numeric columns. Avoid applying Latin uppercase styling or wide tracking to Chinese paragraphs.

## Layout

Measure the content container. At 600px or wider, use 12 columns, 16px gutters, and 32px margins on each side. Below that, use 4 columns, 12px gutters, and 16px side margins. Cap standalone reading pages at 1120px and keep long passages about 42 Chinese characters wide. Admin screens can use more width. Leave 8-16px between closely related elements and 24-48px between sections.

## Elevation & Depth

Keep surfaces flat. Separate items with 1px rules and mark major divisions with 2px rules. Give dialogs an opaque panel, a clear border, and a backdrop. Remove decorative shadows, glass effects, gradient backgrounds, and nested rounded cards.

## Shapes

Use square corners for standard buttons, fields, and sections. Keep radio buttons and switches recognizable by shape. Draw geometry from the subject. For example, turn a venue's main axis into a wayfinding strip or class periods into a column of evenly spaced color blocks. Give the graphic one clear alignment point and keep it clear of text and controls.

## Motion & Micro-interaction

Show focus, selection, and press feedback immediately. Communicate changes through words, lines, and lightness first. Use transitions only to clarify changes in position or relationships. Respect reduced-motion preferences.

## Voice & Content Strategy

Name objects and actions in familiar terms. Use precise labels such as "Save schedule" or "Submit registration" for primary actions. Explain why an empty state occurs and what the user can do next. Preserve product copy and real data. Clearly identify sample data in prototypes.

## Components

Use white text on a solid fill for primary buttons, with 8px vertical and 16px horizontal padding and a minimum height of 44px. Use text or outlines for secondary actions. Underline selected filters and expose their state programmatically. Give content rows a minimum height of 76px, 64px on small screens, or 56px in compact mode. Let rows grow for long content. Keep labels visible and place errors next to their fields. Make keyboard focus easy to see and ensure containers never clip the indicator.

## Do's and Don'ts

Remove the illustration as a test. The relationship between heading, content, and action should still be clear. Fix alignment and hierarchy before adding color. Avoid decorative circles that resemble status indicators, poster layouts on every tool screen, and separate cards for every piece of information.
