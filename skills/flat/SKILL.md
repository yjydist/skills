---
name: flat
description: Design, implement, restyle or visually review Modern Flat (Flat 2.0, semi-flat) websites, apps, dashboards, charts, illustrations, icons, posters and slides. Use for a modern flat design brief, a matching design system or an explicit $flat invocation with just a product goal. Exclude generic minimalism, explicitly depth-free Flat 1.0, unrelated uses of flat and history questions.
---

# Flat 2.0 design

A purpose is enough. Infer the audience, medium, reading distance, frequency of use and next action from the material. Choose the composition, palette, type and amount of illustration yourself. Ask only about missing facts that materially change the work.

## Understand the request

+ For a redesign or review, **look at the current work first**. Capture comparable views, identify a strength worth keeping and locate the decision that is hard to see. Preserve content, data meanings, working paths, permissions and explicit brand constraints.
+ For review only, leave files untouched. Give specific observations, effects and corrections. Distinguish visible evidence from untested behavior.
+ For a proposal or system only, deliver the requested rationale, specification or tokens with representative examples. For implementation, build the requested experience in the project's stack.

## Compose in planes

Start with broad areas of color, distinct silhouettes and a clear reading order. Let something overlap, recede or rise **where the relationship matters**. That might be a white route selector bridging a landscape and its timetable, a transient editor over a flat ledger, or the near wing of a bird crossing its body. Keep the rest quiet. Rounded corners alone say little about depth.

When image viewing is available, open the closest local reference before composing. Read the relevant section of the linked studies. Adapt a relationship to the new subject. The external works are optional for deeper study.

| Decision | See locally | Compare |
| --- | --- | --- |
| Where should depth appear? | [Same travel card twice](references/lake.png), [reading controls](references/letters.png) | [Actions and layers](references/studies.md#the-difference-a-layer-makes) |
| How can a scene lead to an action? | [Ferry](references/ferry.png), [phone crop](references/ferry-phone.png), [bike rental](references/velo.png) | [Illustrated websites](references/studies.md#websites-and-illustration) |
| How much belongs on a small screen? | [Forecast and weekly list](references/weather.png) | [Mobile studies](references/studies.md#mobile-and-changes-of-scale) |
| How does a busy tool stay flat? | [Studio](references/studio.png), [correction](references/studio-error.png) | [Tools and transactions](references/studies.md#tools-and-transactions) |
| What makes a graphic recognizable? | [Bird on a cover](references/letters.png), [coastal mark](assets/icon.svg) | [Illustration, icons and posters](references/studies.md#illustration-icons-and-posters) |

Use the [design specification](references/DESIGN.md) for color, typography, elevation and controls. Follow the [composition patterns](references/patterns.md) for the medium. Prefer an informative picture, object or graphic to ornamental shapes. A high-frequency tool can get its identity from the data itself.

## Inspect and deliver

Render and **examine the result**. At a glance, what stands out and where does the eye go next? At actual size, can a reader tell foreground from background and action from content? For UI, try removing shadows temporarily. Preserve what makes actions discoverable even then. Compare wide and narrow views and important states. For print, graphics or slides, inspect the exported work at the intended scale. Follow the [review checks](references/DESIGN.md#review), fix issues within scope and inspect again.

Return the requested artifact or assessment. Briefly explain the consequential choices, what you verified and any remaining limits. If viewing was unavailable, say which visual checks remain open.

## Optional web resources

+ Load [tokens.css](assets/tokens.css) before [components.css](assets/components.css) in a `.flat` region, or map their roles into the project. No font downloads or build step are needed.
+ Open [Letters](assets/layers.html) to vary shadow placement, [Ferry](assets/ferry.html) to change route and party size or [Studio](assets/studio.html) to add a reservation. These offline examples use a modern browser with JavaScript and fictional content.
+ Run the optional [contrast checker](scripts/check_contrast.py) on the base palette or a custom opaque pair. See [usage and limits](references/DESIGN.md#palette-check).
