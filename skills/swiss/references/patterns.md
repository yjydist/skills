# Swiss layouts

Choose the first alignment line by asking what someone will scan for twice. In a schedule it might be the start time. In a ledger it might be the amount. Reuse that edge in the heading, filters and rows. Treat the column spans below as starting points for the [responsive grid](DESIGN.md).

## Homepages and event listings

+ For an event homepage, give the name and main action a broad left column. Reserve a narrower right column for a date range or a photograph of the work. Leave space after a short title.
+ In the [design week program](../assets/reference.html), the heading and dates span 8 and 4 columns. Each day starts on the heading's left edge. Allocate 2 columns to the date, 2 to start times, 5 to bilingual titles, 2 to venues and 1 to bookmarks. Place a fine rule between sessions and a heavier one at each change of day.
+ On 8 columns, give the date 2 columns and the sessions 6. Move the venue under its title. On 4 columns, give the date a separate line. Keep times beside the titles while they fit, then move them above. Allow both languages to wrap.
+ Try `?long=1` and `?empty=1` on the example. The [sample interactions](../assets/reference.js) also cover removing the last saved item from its detail view. Check where focus lands when that row disappears.

## Timetables and data tools

+ Keep the week and its navigation together above the timetable. Use equally wide day columns and line up matching time slots across days. Mark the current day with a label and a rule so it remains visible without color.
+ On phones, show a day selector and a chronological list if the task is finding the next class. If people compare days, keep the table with its headers and allow horizontal scrolling inside a labeled, keyboard-accessible region.
+ Put filters directly above the results they affect. Keep the filters and a reset action available when nothing matches. On failure, preserve the query and put retry controls where results would appear.
+ For charts, choose the comparison first. Use a common zero for bar lengths, consistent time steps for trends and a stable row order across filters unless sorting is the point. Put units, period and exact values within reach without hovering. Keep a text or table equivalent. In [Bicycle counts](../assets/data.html), the table itself holds the bars. See [direction and comparison](studies.md#direction-and-comparison) for when to mirror them.

## Articles and detail views

+ For a long article, reserve the first 3 columns for section links, the next 7 for text and the last 2 for whitespace. Line up the title, paragraphs and captions. A wider figure can extend into the free columns.
+ For parallel translations, use the [Oculus](../assets/oculus.html) arrangement of heading, source and translation. Let each group grow independently. In a single-language view, widen the reading column only to a comfortable measure.
+ On a narrow screen, move section links before the text. On a session detail page, keep time and venue close to the title. Return readers to their place in the program.

## Forms and settings

+ Align group headings in the first quarter of a wide form. Stack labels, inputs, help and actions along a second edge. On phones, place each heading immediately above its fields.
+ Keep labels visible and associate errors with their inputs. If the main action is red, distinguish errors with an explicit message and a field marker. Preserve entries after validation fails.

| [Library pickup](pickup-result.png) | [Failed lookup](pickup-miss.png) |
| --- | --- |
| ![A large green shelf locator, a two-line location and a smaller deadline](pickup-result.png) | ![The entered code stays visible with a local correction and keyboard focus](pickup-miss.png) |

In the first view, the answer a reader needs on the way to the shelf outranks the query. Keep short identifiers intact, including leading zeros. Break the Chinese location between the room and the pickup area so the last character never stands alone. In the second view, clear the stale answer, preserve the code and return focus to the input. The error uses both a message and a field edge, independent of the green brand color.

## Redesigning an order dashboard

+ If users reconcile totals, lead with the reporting period and amount received. Align secondary counts below a rule and right-align amounts using tabular figures. If users process exceptions, give the filtered queue first position and keep totals compact.
+ By default, use red for the primary action. If the user requires brand blue, substitute it for the accent across action and selection states. In both cases, preserve chart series colors, units and meanings. Add direct labels or line patterns where needed.
+ Verify that filtering, sorting, opening an order and returning still work. Check the selected filters, scroll position and keyboard focus on return.

## Posters and editorial spreads

+ Set the canvas, crop and intended viewing distance first. Separate what should register across a room from what should be legible up close. Use the actual title, dates, venue and credits. Keep missing publication facts distinct from supplied copy.
+ For a graphic poster, identify a relationship in the subject that can generate a shape, interval or crop. Let the image take a decisive area. Reserve a quiet measure for details. For a typographic poster, try moving a short name to an otherwise empty column and lining up its baseline with a meaningful fact. Compare [two treatments of the same brief](studies.md#recognition-from-a-distance) when choosing.
+ On a spread, align images of different widths to an intentional top or bottom edge. Fit captions into the remaining measure. Keep type and key details clear of the binding and trim. Keep language pairs together across a page turn.
+ Inspect a thumbnail and a full-size export. Check page count, text substitution, unintended clipping and any required print margins or bleed. The [two A3 studies](../assets/phase.html) use fixed copy and local fonts. Refit them when changing the wording or typeface.
