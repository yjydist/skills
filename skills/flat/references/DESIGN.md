---
name: Modern Flat
description: A light starting theme for Flat 2.0 interfaces with distinct actions and selective depth.
colors:
  bg: "#F3F7FC"
  surface: "#FFFFFF"
  ink: "#132B49"
  muted: "#48617B"
  line: "#D8E3EF"
  edge: "#6B8198"
  action: "#1756D6"
  on-action: "#FFFFFF"
  hover: "#1047B8"
  press: "#113A8F"
  tint: "#E2EEFF"
  focus: "#113A8F"
  error: "#AC283B"
typography:
  title: {fontFamily: 'system-ui, sans-serif', fontSize: 2rem, fontWeight: 700, lineHeight: 1.2}
  body: {fontFamily: 'system-ui, sans-serif', fontSize: 1rem, fontWeight: 400, lineHeight: 1.55}
  label: {fontFamily: 'system-ui, sans-serif', fontSize: .875rem, fontWeight: 700, lineHeight: 1.4}
rounded:
  control: 12px
  sheet: 18px
components:
  primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.control}"
    minHeight: 44px
---

# Modern Flat UI

Give each plane an edge a reader can follow. Use shape, spacing and contrast for the first reading. Use depth to answer a more specific question. Can I press this? What stays in place when this panel closes? Which side of the fold comes forward?

## Color and shape

Choose a subject color, a legible ink, a quiet ground and an action color that stands out against both the ground and nearby art. Use a second hue if it names a different role. The values above match the light color defaults in [tokens.css](../assets/tokens.css). Choose different hues or a dark ground as the subject warrants.

| Context | Starting point | Test |
| --- | --- | --- |
| Outdoor service | Pale sky, deep-blue type, warm boat, cobalt action on white | Can someone distinguish the route selector from objects in the sea? |
| Reading | Warm paper, pine ink, yellow cover, green controls | Can the eye settle on a paragraph after noticing the cover? |
| Frequent-use tool | Charcoal ground, slightly lighter plotting area, periwinkle bars, lilac selection, mint focus | Can keyboard focus move independently of the selected day? |

+ Keep most fills solid. A narrow shift in a sky or a local fade under a photo caption can clarify a plane. Choose the extremes against real text. Avoid shiny highlights, inset foam, frosted panels and long decorative shadows.
+ Let the silhouette carry identity. Reuse a cut, radius or curve where two things belong together. Leave rows flush, use a compact radius on controls and reserve a capsule for a short choice or status that benefits from that outline. If a label looks tappable, change its profile or remove its container.
+ A brand color may work beautifully in an illustration and fail beneath white text. Preserve it there and derive a deeper action tone, or use dark ink. Update foreground, hover, press, disabled and focus as a family. Preserve existing status and data meanings.

## Decide what comes forward

| Plane | Typical use | Construction |
| --- | --- | --- |
| Continuous ground | Body text, chart marks, rows, navigation items | Align and group by space. A light rule or broad tint can separate regions. |
| Slight lift | An action on a busy surface, a draggable item, a form crossing an image boundary | A solid face and short contact shadow. The default `--fl-lift` combines a close edge with a wider low-opacity falloff. |
| Temporary foreground | Open menu, drag in progress, dialog, floating tool group | Keep the source in view when helpful. Use `--fl-overlay` on one enclosing plane. Dim the surroundings only when the rest is inactive. |

Choose the minimum separation that explains the relationship. A cutout over another color can give ample depth without blur. Keep the light direction consistent and the contact shadow tighter than the outer falloff. In dark mode, separate near surfaces by lightness and edge before increasing shadow opacity. A chart with six series still has one plotting plane.

**State and height are independent.** A selected day stays in place with a filled, underlined label. A focused day gains a ring. Opening an editor adds a foreground surface. Closing it restores the previous context. A strongly colored action can sit below a calm white menu.

## Type and spacing

+ Start with a clear sans, 16px body with about 1.55 line height, 14px supporting text and 20–32px working headings. A larger display face can share a broad image area. Use weight and line length to create contrast before adding extra containers. A reading face can differ from the controls.
+ Match Chinese glyph density to Latin cap height by eye. Keep CJK body spacing natural, allow punctuation room, and test full-width marks and bilingual names. Use tabular numerals for prices and times. Check the actual rendered font. The optional CSS tries local Latin and simplified Chinese faces by full name.
+ Try 4–8px between a label and its value, 12–16px within a control group, 24–40px between decisions. Preserve differences between those gaps as the view narrows. Move secondary facts to a second line before shrinking the principal text.

## Interaction

+ Make the resting state readable without hovering. Use a filled verb for the main action, an outlined alternative or an underlined text link for a quieter one. Keep static metrics visually distinct. Provide labels for unfamiliar icons.
+ On press, darken the fill or shorten the small shadow without shifting text. On focus, draw a visible ring against both the control and the surroundings. Give selected and error states a persistent mark or words as well as color. Show why a necessary action is unavailable.
+ Give fields persistent labels and visible boundaries. The light `line` color is for incidental separators. Use `edge` where readers need to locate an input. Keep typed values on failure, identify the exact field and describe the correction. Announce a result change that occurs outside focus.
+ Inspect selects closed and open. Leave a gap between the value, arrow and edge. In [Ferry](../assets/ferry.html), a `span.fl-picker` wraps the native single `select.fl-field`. The menu uses a checkmark and tint for selection and a separate keyboard outline. Browsers without custom picker support use their system menu.
+ Keep anchors and hit areas stable through loading and pressed states. If motion helps explain which control opened a sheet, let it come from that edge. Support reduced motion and leave the final state legible without animation.

For the bundled CSS, load [tokens](../assets/tokens.css) then [components](../assets/components.css) and put the classes on native elements. For example,

```html
<section class="flat" aria-label="Search">
  <form class="fl-sheet" role="search">
    <label>Title <input class="fl-field" name="q" type="search"></label>
    <button class="fl-button fl-primary" type="submit">Find books</button>
  </form>
</section>
```

Add the project’s spacing, layout and real search handler. On native platforms, map the same roles onto existing controls. When delivering a design system, show the role changes on an actual component in context, including a long label and an alternate state.

## Review

1. **Look at the image.** Inspect both a thumbnail and the actual size. Trace the largest silhouette, next action and quiet area. Check the joins between shapes. Move near tangencies to a clear gap or deliberate overlap. If every group looks equally important, flatten the least important ones first.
2. **Test what the depth means.** Compare the same view with and without lift. If the action disappears, add a label, contrast or boundary. If every static item looks draggable, consolidate the surfaces. Compare against the closest [study](studies.md) for one visible quality and improve the biggest mismatch.
3. **Exercise the task.** Inspect phone, wide and intermediate sizes, long content, zoom, keyboard order, visible focus and return, touch and alternate states. Check a failed submission and the way back from an empty result when relevant. Retain equivalent information for charts. For a redesign, repeat the same task with the same data before and after.
4. **Check contrast separately.** For WCAG 2.2 AA check [ordinary text at 4.5:1 and large text at 3:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [required visual cues against adjacent colors at 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) where applicable. Check the actual composited backdrop and forced colors. The example buttons aim for 44px height. See [target size and exceptions](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) for conformance.
5. Re-render the changed states. Report only the results you actually examined. If a design is still uncertain, identify the specific interaction or view that needs testing.

## Palette check

From the skill folder, run `python3 scripts/check_contrast.py` for the default text and control pairs in the CSS, or `python3 scripts/check_contrast.py '#201440' '#BDAAFF' --minimum 7` for a specific pair. The optional script uses Python 3.6+ and its standard library. Custom thresholds are 3, 4.5 (default) and 7. Exit codes are 0 for pass, 1 for low contrast and 2 for bad input. It checks literal opaque values, so test overrides, images, shadows and transparency separately in the render.
