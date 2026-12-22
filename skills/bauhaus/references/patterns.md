# Applying Bauhaus UI across tasks

Choose a layout from the information people check most often and the actions they repeat. Keep typography, colors, and controls consistent across a product while adapting the layout to each task.

## Feature layouts for homepages, exhibitions, and portfolios

+ Choose one visual idea from the subject. Let the opening date of an exhibition overlap the edge of a color block, or align the title of an architecture portfolio with a vertical edge in a photograph. A strong image of the work can stand on its own.
+ By default, give the text and primary action the left 7 columns and the main image the right 5. Another asymmetric opening pairs a 4-column index with an 8-column image. Carry at least one alignment line into the next section.
+ Short headings can share a 2+2 column layout with the image on phones. When a title is long or controls feel crowded, stack a full-width heading, the primary action, and the graphic in that order. With the bundled CSS, set `data-stack` on `.hero`. Avoid shrinking type just to fit one line.
+ For a stronger poster effect, enlarge just one key element, such as the exhibition dates or a crop of the photograph. First check that the primary action remains in the natural reading path.

## Compact layouts for tasks, admin screens, search, and dashboards

+ Start with the object name and primary action, then arrange filters and data. Limit vermilion or bright yellow to a small mark aligned with the heading or a column edge. Remove large decorations. Vary rule thickness, use tabular figures, align names left, and align values right.
+ Lead with the due date on a task page when useful. On data screens, let the main question determine the primary chart. Align secondary metrics in a single row. Label charts with units, time ranges, and series names. Keep decorative color separate from data categories.
+ Preserve table semantics for rows, columns, and headers. On phones, prioritize names, key values or states, and the primary action. Put essential columns that do not fit in a named, focusable region that scrolls locally, or provide access to equivalent details. Avoid horizontal scrolling across the entire page.
+ Use links for rows that navigate to details. Place independent menus, checkboxes, and delete buttons alongside the link as siblings. Never nest controls inside a full-row button. On return, restore the filters, scroll position, and a useful focus target.
+ When filters return no matches, keep the filters and a way to clear them visible. When there is no data yet, offer a first action. On failure, preserve context and provide a retry where the request failed. Reserve space for data while it loads.

## Reading layouts for articles, help, and details

+ Lead with the title, author or item number, date or time, then body text. A short horizontal vermilion rule can align with the start of the title. On wide screens, give the body 7-8 columns and use the side space for a table of contents or related information. On narrow screens, stack sections in reading order. Try a body line height of 1.75-1.85.
+ Use illustrations to explain a passage or show an object. Leave whitespace when none is needed. Prioritize back navigation, section links, progress, and next steps over decoration.
+ Use the compact layout for data on detail pages where the main task is looking up an order or comparing metrics.

## Forms and settings for sign-in, editing, and checkout

+ Keep attention on completing the current step. Align ordinary forms along one left edge. For longer settings pages, put explanations in the left 4 columns and fields in the right 8. On phones, stack the title, help, fields, and actions in one column.
+ Preserve native input semantics, autofill, and clear, persistent labels. Associate help and errors with fields using `aria-describedby` and convey validation state with `aria-invalid`. Retain input after errors and prevent duplicate submissions while a request is pending.
+ Distinguish save, cancel, and destructive actions. Keep decorative red from competing with warnings. On wide sign-in screens, a column of geometric color blocks can balance the form. On phones, reduce it to a short yellow line beside the heading so inputs and validation messages remain visible.

## Example redesign of a task page

The user asks, "Give this task page a Bauhaus look." The current page has a green primary button and rounded cards with a shadow on every item.

1. Identify task names, deadlines, filters, completion, and undo. Trace how the actions connect to real data.
2. Replace the green button with a square-cornered blue button with white text. Update hover, press, and focus states together. Replace rounded cards with a flat list grouped by date. Align names and dates along consistent column edges.
3. Separate today's tasks from later ones with bold date numerals, a short vermilion tick beside the heading, and whitespace. Indicate completion with a check mark and text. Avoid giving every state a primary color.
4. Look for remnants of the old theme in details, empty results, dialogs, and narrow layouts. Verify filtering, completion, undo, and back navigation. Limit changes to the requested scope.
