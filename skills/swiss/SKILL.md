---
name: swiss
description: Create, restyle, or review websites, apps, dashboards, components, and prototypes in Swiss (International Typographic Style) design. Use for a Swiss-style UI, a matching DESIGN.md or design tokens, or an explicit $swiss request with just a product goal. Exclude generic grids, minimalism alone, Swiss geography, design history, and print or slide layouts.
---

# Swiss interface design

A short product goal such as "Make a timetable with a week switcher" is enough. Infer the audience, the information they compare, and their next action. Choose type, grid, density, color, and interaction states. Ask only when missing context changes the task itself.

## Choose the deliverable

+ **Build or restyle.** Use the target project's stack. Within scope, replace the old palette, fonts, rounded cards, shadows, gradients, and layout conventions. Retain real content, data meanings, permissions, routes, control behavior, and action outcomes. Keep explicit user constraints, including a required brand color. Reuse functional components and change the theme values they consume.
+ **Review only.** Leave the project unchanged. Locate each issue, describe its effect on reading or operation, and propose a specific correction. Separate observations from behavior that requires a running UI.
+ **Design system.** Adapt the [visual specification](references/DESIGN.md) to the actual product. Deliver the requested specification or tokens with examples of component states.

## Compose the interface

1. Read the [visual specification](references/DESIGN.md) and select a relevant [layout pattern](references/patterns.md). Start with one repeated edge, such as the start of each session title or the end of each amount. Carry that edge through headings, filters, and content.
2. Set black type on white. Use a single sans-serif system, clear size changes, asymmetric spans, whitespace, and rules. Check the reading order in grayscale. Keep comparable items aligned, even when their layout is symmetric.
3. Use red as the only default accent for a primary action or the current point of attention. A required brand accent replaces it. Give errors, selection, and data their own labels or shapes. Keep the established meaning of chart colors. Let the type and subject carry the composition without ornamental geometry.
4. Apply the choices to the full requested flow, including navigation, dialogs, loading, empty results, errors, and keyboard focus. Adjust the grid to the space available to the content.

## Implement and verify

+ For web work, load [tokens.css](assets/tokens.css) before [components.css](assets/components.css). Put a `.sw-page` inside a `.swiss` container and use `.sw-grid` for aligned sections. In other stacks, translate the proportions and interaction states to local units and controls.
+ To inspect a working example, open [the design week program](assets/reference.html) in a modern browser with JavaScript, container queries, and native dialogs. Its [interaction code](assets/reference.js) is specific to the sample. Use `?long=1` for long titles or `?empty=1` for empty favorites.
+ Run available project checks. At 390, 820, and 1440 CSS pixels, check alignment, wrapping, focus, and the main task. Check narrow reflow, zoom, and reduced motion as described in the specification. On a redesign, compare key actions and their results before and after.
+ For an optional opaque color check, run `python3 scripts/check_contrast.py` from this skill folder (Python 3.6+ standard library). The [checker](scripts/check_contrast.py) reads the bundled palette. Append two quoted hex colors to test a custom pair, e.g. `'#FFFFFF' '#E10600'`. Check actual composite colors separately.
+ Deliver the requested result. Briefly explain consequential exceptions and report only checks performed, including any important gaps.
