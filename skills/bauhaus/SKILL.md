---
name: bauhaus
description: Create, restyle, or review websites, apps, dashboards, components, and prototypes in a distinct Bauhaus style. Use when the user requests a Bauhaus interface, a Bauhaus visual audit, a project DESIGN.md or design tokens in this style, or invokes this skill with just a product goal. Choose the palette, typography, layout, and interaction styles, replacing the previous visual theme on redesigns. Exclude art history, generic grid layouts, and minimalism alone.
---

# Bauhaus Interface Design

Take responsibility for the visual decisions. A request as short as "Make a class timetable" is enough once the user has chosen this skill. Make the main information and the next action immediately clear.

## Prerequisites

+ The design instructions require no runtime, minimum version, or external program. The skill needs no third-party packages, build step, or authentication. Check with `true` in a POSIX shell or `$true` in PowerShell. Use the target project's own tooling for its builds and tests.
+ Only the optional contrast checker needs Python 3.6+ with the standard library. In a POSIX shell run `command -v python3 && python3 -c "import sys, argparse, pathlib, re; sys.exit(sys.version_info < (3, 6))"`. In PowerShell run `Get-Command python` then `python -c "import sys, argparse, pathlib, re; sys.exit(sys.version_info < (3, 6))"` and use `python` in place of `python3` below.
+ Only the interactive preview needs a browser with JavaScript, CSS container queries, and container units. Check capabilities in its console with `CSS.supports("container-type: inline-size") && CSS.supports("width: 1cqi") && typeof Element.prototype.replaceChildren === "function"`. Expect `true`. No server is required.

If a required check fails, stop that path. Report the missing item, observed result, requirement, repair command or action, and impact. Ask whether to repair and retry, proceed without the affected check if feasible, or stop. Recheck after repair.

## Start from the task

+ Infer what people need to see and do from the request, the page, and its content. Choose the colors, type, composition, density, and amount of illustration yourself. Do not ask for design terminology, reference images, a preference survey, or a choice of styles.
+ Deliver one complete solution. Ask a short, plain-language question only if the purpose or target is missing and cannot be inferred. If the user asks for alternatives, vary their structure.
+ Apply the same visual system to new and existing interfaces. Within the requested scope, replace the previous brand colors, fonts, rounded corners, gradients, shadows, card treatments, and layout conventions. Preserve real content, data, permissions, routes, workflows, and action outcomes.
+ For a review only, leave the code untouched. Locate each issue, explain how it affects use, and give a concrete fix. For a design system only, provide the design values and component examples for the product in the requested format.

## Compose the interface

Read the [visual specification](references/DESIGN.md) first. Select the relevant [layout patterns](references/patterns.md) by page purpose without asking the user to choose a mode.

+ Set ink-black text on pure white (`#FFFFFF`) by default. Reserve warm white (`#F7F3E8`) for explicit requests for a warm white background, a vintage look, or a paper-like finish.
+ Reserve blue for actions, selection, and focus. Use vermilion or yellow to draw attention to one element tied to the subject.
+ Establish hierarchy with heavy sans-serif headings, an asymmetric grid, whitespace, and rules of different weights. Keep controls flat and square. Align the heading, artwork, and body along at least one visible edge.
+ Give expressive geometry room on a landing page. In a tool, concentrate primary colors near a title, numeral, or scale. Avoid repeating a circle, triangle, and square in every section. Information and actions must remain clear when artwork is removed.

| Request | Composition |
| --- | --- |
| Build a club recruitment homepage | Put the headline and sign-up action on the left and a geometric interpretation of the activity on the right. |
| Make a timetable with a week selector | Give courses and times most of the space. Align controls and data tightly around a large week number and a single primary-color mark. |
| Restyle my blog | Frame the title with whitespace, use geometric section markers, and limit the text measure. |
| Make a login page | Align heading, labels, fields, and submit action on one edge. Use a single block of color and keep the form in view. |

## Implement and verify

1. Load the [design tokens](assets/tokens.css) before the [component styles](assets/components.css). For plain HTML, wrap `.page` in `.bh` and add `data-mode="compact"` to `.bh` for dense layouts. In other stacks, translate the same values and proportions. Reuse component behavior and data interfaces while replacing the appearance.
2. For multiple pages, apply the decisions to shared themes and components within scope, then check each page. Look for remnants of the old theme in navigation, dialogs, menus, selection, disabled controls, loading, empty results, and errors.
3. For a working example, open the [reading list](assets/reference.html) and inspect its [interactions](assets/reference.js). Append `?mode=compact`, `?long=1`, or `?empty=1` to compare states. Compose around the actual content and leave the example copy behind.
4. Run the available project checks. When rendering is available, start at 390px and 1440px. Check long titles, occlusion, overflow, visible keyboard focus, the main workflows, and reduced motion. Pair color with text or shape for meaningful states. Fix problems and check again.
5. For opaque text colors, run the [contrast checker](scripts/check_contrast.py) with `python3 scripts/check_contrast.py` from this skill directory, or `python3 skills/bauhaus/scripts/check_contrast.py` from the repository root. Elsewhere use the script's absolute path. With no colors it checks seven bundled pairs. Append two quoted values such as `'#171714' '#FFFFFF'` to test a specific pair. The default minimum is 4.5. Exit codes 0, 1 with `FAIL`, and 2 indicate a pass, insufficient contrast, and invalid arguments respectively. Inspect the final composite separately for images and transparency.
6. Deliver the usable result first. Summarize the most important changes and any unverified behavior in everyday language. Omit token inventories, design jargon, and internal checklists unless requested.
