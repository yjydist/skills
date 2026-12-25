---
name: bauhaus
description: Design, redesign, implement or visually review Bauhaus websites, apps, dashboards, charts, forms, presentation screens and components. Use for a Bauhaus web interface, a design system or tokens in this style, or an explicit invocation with just a product goal. Exclude art history, generic minimalism and grid layout alone.
---

# Bauhaus interface design

Take responsibility for the composition and its usefulness. A short request like "make a timetable" is enough. Infer the audience, content, main action, viewing distance and frequency of use. Decide the visual details yourself. Ask only about missing product decisions that materially change the result.

## Look first

+ For a redesign or review, follow the [visual review](references/review.md) **before editing**. View the original, capture comparable states, identify strengths and diagnose specific weaknesses. Decide what to preserve, refine or rebuild. Protect real content, brand commitments, routes, permissions, data and workflows within scope.
+ For a review only, report observed problems, effects and concrete fixes without editing. For a proposal or system only, deliver decisions, examples or tokens as requested. Skip implementation and limit visual claims to what you could view.

## Compose for this subject

1. Use the [design specification](references/DESIGN.md) for color roles, hierarchy, mixed scripts and defaults. Select the relevant [usage patterns](references/patterns.md). Decide what should register first, where the eye goes next and what needs to stay quiet.
2. Find a relationship in the subject that can organize the whole view. Use the [composition studies](references/composition.md) to explore different arrangements of type, numbers, planes and negative space. Choose on visual and functional merit. Make the character survive removal of the logo.
3. Build in the target stack. Carry the decisions through real content, controls, narrow layouts and alternate states. Recompose dense screens around useful graphics. Preserve semantics, legibility, responsive behavior and keyboard access.

## Inspect and deliver

When a browser is available, **render the interface, capture and actually examine screenshots**, including wide and narrow views and important states. Run the [aesthetic review](references/review.md) independently of functional and accessibility checks. Compare redesigns to the original. Fix weaknesses and inspect again. If viewing is blocked, describe the gap and leave visual acceptance open.

Deliver the requested result, key design decisions, what you saw and changed, checks performed and remaining limits.

## Optional resources

+ Load [tokens.css](assets/tokens.css) before [components.css](assets/components.css) inside a scoped `.bh` region, or translate the roles into the project's system. No package or build step is required.
+ Open the offline [festival](assets/poster.html), [reading tool](assets/reference.html), [energy dashboard](assets/data.html) or [badge form](assets/form.html) in a modern browser with JavaScript. Study the relevant relationship and invent a composition for the actual product.
+ The optional [contrast checker](scripts/check_contrast.py) tests solid color pairs. See [verification](references/review.md#functional-and-accessibility-checks) for use and limits.
