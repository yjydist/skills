---
name: swiss
description: Design, restyle or review Swiss Style (International Typographic Style) websites, apps, components, dashboards, charts, posters and editorial layouts. Use for explicit Swiss design, matching DESIGN.md or tokens, or a direct $swiss invocation with a product goal. Exclude generic grids, minimalism alone, Swiss geography and design history questions.
---

# Swiss design

Decide what a reader must recognize first and what they will look up a second time. Infer the audience, viewing distance, frequency of use and next action from the brief. Make routine visual choices independently. Ask only when missing information changes what must be delivered.

## Start with the actual material

+ **Restyle or review.** Inspect the original at representative sizes before editing. Identify what already works, where the eye loses its place and which actions must survive. Keep content, data meanings, permissions, routes and behavior. Change the layout and theme within scope, respecting explicit brand constraints.
+ **Review only.** Leave files unchanged. Locate each problem, show its impact on reading or operation and propose a concrete correction. Distinguish visible evidence from untested behavior.
+ **System only.** Adapt the [UI specification](references/DESIGN.md) to the product. Supply the requested rules or tokens with examples of different content lengths and control states. Skip implementation.

## Choose a composition

View the closest **local image** before composing when image viewing is available. Use the [study notes and credited works](references/studies.md) for the relevant decision. The examples work offline.

| What the reader needs | Study | What to carry forward |
| --- | --- | --- |
| Find the next event or repeated record | [Programme](references/programme.png) and [phone](references/programme-phone.png) | Protect the lookup column as names wrap. |
| Look up one answer | [Shelf location](references/pickup-result.png) and [failed lookup](references/pickup-miss.png) | Keep the query in place and give the result or the correction a clear position. |
| Compare quantities | [Bicycle counts](references/flow.png) and [phone](references/flow-phone.png) | Keep the scale, order and labels stable as values change. |
| Read an article or identify a subject | [Oculus](references/oculus.webp) | Let a significant edge of the picture set the text columns. |
| Recognize an event at a distance | [Phase shift](references/phase-pair.png) | Compare rhythm in a graphic with rhythm in the type itself. |

Build the grid around the content. Set one reliable alignment across sections and vary the space or span around the focal item. Start with black sans-serif type on pure white. Red is the default accent when it clarifies a relationship or action. Monochrome, an appropriate subject color, or an established brand can do the job. Keep functional and data colors meaningful.

For interfaces, follow the [UI specification](references/DESIGN.md) and the relevant [layout pattern](references/patterns.md). Reuse working components in the target stack. Apply the design through navigation, loading, errors, empty results, dialogs and focus wherever these occur in the requested flow. A frequent-use tool should lead straight to the work. For a poster or spread, plan the [fixed format](references/patterns.md#posters-and-editorial-spreads) at its actual proportions.

## Inspect and deliver

For visual work, render and **look at the result**. At thumbnail size, identify what draws attention first and where the eye goes next. At actual size, inspect letterforms, line endings, alignment and how easily small facts can be found. Check the hierarchy in grayscale. When building or restyling, correct weaknesses in scale, crop or spacing and inspect again.

On web work, compare wide and narrow screenshots and key states. Follow the [interaction and accessibility checks](references/DESIGN.md#verification) and run relevant project checks. On redesigns compare the same content and actions before and after. Inspect fixed formats after export. Deliver the requested artifact, significant choices, checks performed and any gaps in visual or functional verification.

## Reusable materials

+ For web projects, optionally load [tokens.css](assets/tokens.css) before [components.css](assets/components.css). Use a `.sw-page` inside `.swiss` with `.sw-grid` for aligned sections. Translate the roles to native controls in other stacks.
+ Open the offline [programme](assets/reference.html), [counts](assets/data.html), [article](assets/oculus.html) or [poster pair](assets/phase.html) in a modern browser. The examples use local resources and container queries. The interactive examples use JavaScript.
+ The optional [contrast checker](scripts/check_contrast.py) tests opaque pairs. See [verification](references/DESIGN.md#verification) for use and limits.
