# Swiss interface layouts

Choose the first alignment line by asking what someone will scan for twice. In a schedule it might be the start time. In a ledger it might be the amount. Reuse that edge in the heading, filters and rows. Treat the column spans below as starting points for the [responsive grid](DESIGN.md).

## Homepages and event listings

+ For an event homepage, give the name and main action a broad left column. Reserve a narrower right column for a date range or a photograph of the work. Leave space after a short title.
+ In the [design week program](../assets/reference.html), the heading and dates span 8 and 4 columns. Each day starts on the heading's left edge. Allocate 2 columns to the date, 2 to start times, 5 to bilingual titles, 2 to venues and 1 to bookmarks. Place a fine rule between sessions and a heavier one at each change of day.
+ On 8 columns, give the date 2 columns and the sessions 6. Move the venue under its title. On 4 columns, give the date a separate line. Keep times beside the titles while they fit, then move them above. Allow both languages to wrap.

## Timetables and data tools

+ Keep the week and its navigation together above the timetable. Use equally wide day columns and line up matching time slots across days. Mark the current day with a label and a rule so it remains visible without color.
+ On phones, show a day selector and a chronological list if the task is finding the next class. If people compare days, keep the table with its headers and allow horizontal scrolling inside a labeled, keyboard-accessible region.
+ Put filters directly above the results they affect. Keep the filters and a reset action available when nothing matches. On failure, preserve the query and put retry controls where results would appear.

## Articles and detail views

+ For a long article, reserve the first 3 columns for section links, the next 7 for text and the last 2 for whitespace. Line up the title, paragraphs and captions. A wider figure can extend into the free columns.
+ On a narrow screen, move section links before the text. On a session detail page, keep time and venue close to the title. Return readers to their place in the program.

## Forms and settings

+ Align group headings in the first quarter of a wide form. Stack labels, inputs, help and actions along a second edge. On phones, place each heading immediately above its fields.
+ Keep labels visible and associate errors with their inputs. If the main action is red, distinguish errors with an explicit message and a field marker. Preserve entries after validation fails.

## Redesigning an order dashboard

+ Replace blue gradients and rounded metric cards with a single summary above the order table. Lead with the reporting period and amount received. Align secondary counts below a rule. Right-align amounts using tabular figures.
+ By default, use red for the primary action. If the user requires brand blue, substitute it for the accent across action and selection states. In both cases, preserve chart series colors, units and meanings. Add direct labels or line patterns where needed.
+ Verify that filtering, sorting, opening an order and returning still work. Check the selected filters, scroll position and keyboard focus on return.
