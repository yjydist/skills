---
name: swiss-grid-design
description: Create, refine, or review visual designs for web pages, apps, dashboards, posters, slides, and documents using Swiss International Style grids, restrained typography hierarchy, square corners, neutral palettes, a single accent color, and asymmetric balance. Use when the user requests Swiss International Style, strict grid layouts, restrained typography, or explicitly invokes this skill.
---

# Swiss Grid Design

Organize information with grids, type, alignment, and whitespace to form a clear, rational, restrained visual system. Do not simulate historical posters by mechanically adding red squares, Helvetica, or visible grid lines.

## Prerequisites

+ Runtime: None. Check: `true`; exit status 0 means there is no runtime to detect for this item.
+ Third-party dependencies: None. Check: `true`; exit status 0 means there are no packages to install or import for this item.
+ External programs and authentication: None. Check: `true`; exit status 0 means there are no external programs or authentication to detect for this item. This skill only provides design rules and ships no fonts, image assets, or production tools; the tools used for the actual output depend on the task.
+ Check commands are written for a POSIX shell (sh/bash). An item whose check command is `true` means that item has no requirement; treat it as passing directly in shells that do not support `true`.

## Applicability and Precedence

+ This skill guides visual design; it does not replace the production tools or delivery format a task requires. Produce the work, implementation, design plan, or review feedback the user asks for; do not default to generating only a prompt.
+ Follow the user's explicit requirements and any brand guidelines, templates, and existing design systems they provide first. When modifying existing work, preserve content and structure outside the task scope. When the user specifies another style, do not force this style onto it.
+ The visual rules below are defaults. When brand guidelines, readability, interaction semantics, data legibility, or medium constraints conflict with a default, change only the necessary parts. For exceptions that alter major characteristics such as palette, geometry, or layout, briefly state the reason in the delivery notes.

## Core Rules

### Information and Grid

+ Identify the content hierarchy and reading order first, then choose the layout. Every page, screen, or primary content area should have a discernible main focus; multi-page works and long pages may form their own focus in different areas without sharing a single focus.
+ Make the start and end boundaries of primary containers and same-level content share alignment lines. Content may span columns, and whitespace may occupy a full column. Do not require every glyph edge to snap mechanically to the grid; small optical corrections for text, icons, and graphics are allowed.
+ Left-align by default, and create asymmetric balance through relationships such as large headings to small information and large images to whitespace. Comparison tables, repeated metrics, and parallel options may be equal-width or symmetric; do not break comparability and reading order just to pursue asymmetry.
+ Confirm hierarchy with neutral colors first, then add the accent color. Asymmetry, red, and large whitespace must all serve the content; do not add them purely for style.

### Typography and Spacing

+ Use one sans-serif type system by default, with 400, 500, and 700 as the primary weights. Latin and CJK fallback fonts may form one system and do not count as additional decorative fonts. Reserve monospace fonts for content that genuinely needs them, such as code and numeric identifiers.
+ Establish clear hierarchy through size, weight, position, and spacing. Each page usually uses no more than 5 primary text levels; long documents add levels as semantics require. Size differences should correspond to different roles; do not stack near-identical levels that are hard to distinguish.
+ Components of the same kind share spacing values, and the distance between groups should be greater than the distance within a group. Digital interfaces use 8px as the spacing base, with 4px for fine-tuning; this does not require glyph height, line height, stroke width, and optical corrections to all be multiples of 8px.
+ Use whitespace to group and emphasize. When content feels crowded, adjust grouping, layout, and redundant information first; do not simply shrink all text or delete necessary content.

### Geometry and Components

+ Containers, cards, buttons, inputs, and image crops are square-cornered by default, that is, `border-radius: 0`. Circles may be used for avatars, radio buttons, status dots, and shapes with circular semantics. Small radii, pills, and other shapes are used only when brand or control recognition genuinely needs them, not as default decoration.
+ Prefer whitespace, type hierarchy, dividers, and background lightness for separation. Use a card only when the content is an independent object, the whole block is interactive, or a clear boundary is needed; keep nested containers only when they express a real hierarchy.
+ Borders are thin lines by default, and pages have no shadow by default. Dropdowns, popovers, and dialogs may use a restrained neutral shadow when they need to express occlusion or layering. Avoid gradients, glows, frosted glass, and floating decoration that carry no information.
+ The primary button uses a high-contrast solid fill; secondary buttons use a clear boundary or text hierarchy. Inputs keep a label, a discernible boundary, and a focus indicator; do not achieve a clean look by removing focus styles.

### Color and Assets

+ The base palette for interfaces and layouts is black, white, and gray plus one red accent by default. The red may be omitted, and a brand color may replace it. Use the accent color for the current emphasis or primary action; do not fill every module with large areas of it.
+ Original photos, brand marks, and existing data encodings are not subject to the base palette as a hard constraint. Do not recolor them, crop away information, or change values and category meanings in charts just to unify the style.
+ Error, warning, success, and data categories may use necessary functional colors. Also provide text, symbols, line styles, or other non-color cues, and keep encoding consistent for the same meaning. Do not let the accent color and error color express different meanings through color alone.
+ Use icons for recognition and actions, with consistent stroke width and geometric style. Prefer rectangular images aligned to containers; crops must not lose subject information. Do not add irrelevant icons, stock images, or abstract backgrounds just to fill space.

### Data and Motion

+ In tables, left-align the label column, right-align the numeric column, and use tabular figures when available. Layer metrics through size, position, and dividers; do not default to wrapping everything in large cards.
+ Charts prefer neutral colors, with one emphasized series in the accent color, and direct labels when labels can map directly to data. When multiple series are hard to distinguish, use line styles, symbols, or faceting first; when legibility still suffers, limited functional colors and necessary legends are allowed. Preserve the original data and established encoding.
+ Use motion only for feedback, state transitions, and helping users understand spatial relationships. Use brief opacity or position transitions and respect the system's reduced-motion preference; avoid continuous floating, decorative parallax, and repeated flicker.

## Workflow

1. Confirm the medium, the user's goal, the core content, and any existing specifications that must be followed. Preserve the language, facts, and data of the source material. Ask only when missing information would materially change the result; adopt the defaults for routine visual choices.
2. Establish reading order and main focus, and choose the grid and text roles. When no parameters are specified or cross-medium adaptation is needed, read the relevant sections of the [design reference](references/design-guide.md); when generating a downstream prompt, read the template there.
3. Complete the neutral structure first, then add the necessary accent color, assets, states, and interactions. When implementing, reuse existing components and design tokens; do not rewrite unrelated parts just because you applied this skill.
4. Check the result under the actual output conditions. For digital interfaces, check narrow screens, long text, keyboard focus, and zoom; for static work, check at the finished size and viewing distance. When only a design description or image preview is available, clearly separate observed problems from unverified runtime behavior.
5. Remove elements that carry no information, recognition, or interaction, and do not cut by a fixed ratio. After fixing problems, deliver as the user requests, briefly describing exceptions that affect the overall style and the verification actually performed.

## Pre-Delivery Checks

+ Are the main focus and reading order clear, and do primary containers share alignment lines?
+ Are typography and spacing consistent, and does whitespace express grouping rather than crowd out necessary content?
+ Are square corners and neutral colors still the default characteristics, and do exceptions have a concrete functional basis?
+ Do images and data retain their original meaning, and can states and series be distinguished through non-color cues?
+ Do digital interfaces satisfy the applicable checks in the [design reference](references/design-guide.md#readability-and-interaction-checks-for-digital-interfaces), and are static works legible under the target output conditions?
+ Does decoration serve a clear purpose, and does the report contain only verification actually completed?
