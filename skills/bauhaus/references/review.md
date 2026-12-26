# Reviewing a rendered design

## Before a redesign

Open the existing product or supplied captures before editing. Walk the main task. Capture representative wide and narrow views, including a state where people actually work. Record the content, state, zoom, viewport and scroll position so you can repeat the comparison. Use the same data when possible. If the original cannot run, try available previews or screenshots. Record precisely what is unavailable and do not claim a visual improvement you could not compare.

Separate observation from preference. For each consequential element, decide what to keep, refine or rebuild and why. For example, retain a recognizable logotype and the wayfinding value of a date column. Refine its small, low-contrast labels. Rebuild a row of identical panels if their repeated heavy borders bury urgent exceptions. Define the desired visible gain, such as spotting the exception immediately while fitting as many usable rows. A familiar and effective pattern can be worth preserving.

## Aesthetic review

For a poster, slide or illustration inspect the exported work at thumbnail and delivery size. For an interface use an available browser to render real content. Wait for fonts, images and data. **Inspect screenshots visually.** Start with the first viewport and the whole page. Compare thumbnail and normal size, a narrow phone, a wide screen and any awkward intermediate state. Look at the screen people return to and the first important interaction. For example, try 390px and 1440px, then find the width where the composition changes. Use the actual display ratio for a presentation.

| Question to answer from the image | If the result is weak |
| --- | --- |
| What did you notice first? Is the next decision visible? | Enlarge the meaningful object or quiet the competing one. Move the action into the reading path. |
| Does it read as Bauhaus immediately? Cover the title icon and logo. What still carries the style? | Build a relationship between type, geometry and a colored field that extends into the content. |
| Does the ground support the silhouette? Does every color earn its area? | Compare white and ivory with the same artwork. Test removing a supporting hue. Keep it if it clarifies the subject or hierarchy. Check [color roles](DESIGN.md#color-as-structure) for false states. |
| Could you describe the form with a few cuts and joins? | Replace scattered stickers with a single construction. Check pivots, corner seams, readable countershapes and edge crops. Remove decorative effects. |
| Does the page feel balanced yet lively? Where is the tension released? | Compare dark mass, saturated area, isolation and direction. Shift one anchor, change the scale contrast or open space across from it. |
| Are the text and information hierarchies the same? | Check actual glyphs, line breaks, labels and value alignment. Separate one crowded level through size and space. |
| What does the largest empty area do? | Keep space that isolates a decision or directs attention. Close accidental gaps, especially after reflow or filtering. |
| Does repetition aid comparison? Could unrelated content replace the subject without changing the design? | Vary the page structure around its real task. Remove ornamental repetition while preserving predictable controls. |
| What is the biggest gap against a strong [visual reference](composition.md)? | Compare one quality such as force of silhouette, precision of joins or rhythm at similar density. Name a visible difference and try a specific correction. |
| For redesigns, is the result actually better in matched views? | Check both the intended gain and any lost strength. Restore what worked if the revision traded away clarity, character or usable space. |

Check for drift from the contemporary brief. If the only motif is a black orthogonal lattice with filled rectangles, try a subject-specific curve or oblique cut to avoid a De Stijl association. If dots, squiggles and loose scraps evoke Memphis, remove them and enlarge a structural shape. If the design relies on archival photography, heavy rules and a lone red stamp, revisit the modern [visual guide](composition.md). A two-color piece can still be right when the geometry carries the idea.

Prioritize the largest visible weakness. Change the composition, render again and compare the same views. Keep the stronger version. Inspect new states for regressions. A concrete observation like "the diagonal points at a dead corner, so I moved the start of the list to its endpoint" is more useful than a score. In a review-only task, recommend the change and leave the product untouched.

## Functional and accessibility checks

Run these separately. Passing them cannot establish aesthetic quality.

+ Exercise the primary workflow, return path, keyboard order, focus visibility, touch controls and relevant loading, empty, error, selected and disabled states. Test long names, mixed scripts, font fallback, zoom, narrow containers and reduced motion. Look for clipped rings, horizontal page overflow, obscured fields and unreachable actions.
+ Preserve meaningful landmarks, headings, form labels and table headers. Expose state changes, use text or shape alongside color and provide equivalent information for charts. Test the real content against the project's accessibility requirements.
+ For [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), check normal text at 4.5:1 and large text at 3:1. Check required control boundaries, states and meaningful graphic parts against adjacent colors at 3:1 where applicable. Review hover, focus, actual image crops, overlays and forced colors separately.
+ Optional, from the skill folder, run `python3 scripts/check_contrast.py` for bundled opaque foreground/background pairs or `python3 scripts/check_contrast.py '#171714' '#F2C230' --minimum 4.5` for a custom pair. Python 3.6+ and its standard library suffice. Minimums are 3, 4.5 (default) and 7. Exit codes are 0 for pass, 1 for insufficient contrast and 2 for invalid input or a missing palette. This reads literal defaults, never the computed page.

Report which views and states were actually seen, the most important refinement and any unresolved limitation. Code, CSS numbers, automated checks or an unopened screenshot are insufficient evidence of visual acceptance.
