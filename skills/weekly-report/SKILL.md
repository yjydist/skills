---
name: weekly-report
description: Render student weekly or monthly progress reports from user-provided student info, reporting period, and category items into a single A4-width 300 DPI variable-height PNG image and standalone Typst source file. Preserve user-provided names, projects, documents, numbers, and item counts verbatim without fabrication, and format items as concise subjectless action-verb statements without time-period words. Use when generating or rendering a student weekly report or monthly report, or when directly invoking this skill.
---

# Weekly and Monthly Reports

Use the [weekly template](references/weekly-template.typ) or the [monthly template](references/monthly-template.typ) and the [render script](scripts/render.py) to generate a weekly or monthly report; the script selects the template by report type. Preserve the A4 page width, fonts, font sizes, margins, title, info row, and category table from the template. Page height grows automatically with content, and one render outputs exactly one image.

## Prerequisites

+ Runtime: Python 3.9 or later, used to run the render script. Check: `python3 -V`; treat a missing command or a non-zero status as missing, and a version below 3.9 also as missing.
+ Third-party dependencies: none; the render script uses only the Python standard library. Check: `true`; exiting with status 0 means this item has no package to install or import.
+ External programs: Typst 0.13 or later, used to compile the Typst source file. Check: `typst --version`; treat a missing command or a non-zero status as missing, and a version below 0.13 also as missing. The script checks the actual Typst version again.
+ Authentication: none. Check: `true`; exiting with status 0 means this item has no authentication to detect.
+ Fonts: the template uses only `Alimama FangYuanTi`. Check: `typst fonts | grep -i Alimama`; no match means the font is missing. A missing font does not block rendering: the script falls back to the Typst default font and keeps rendering, returns a note through `font_note` in the result, and tells the user at delivery that Chinese glyphs may differ from the expectation.
+ When the Python or Typst check is not satisfied, stop and do not keep producing; report in five sections: 缺少项, 检测结果, 要求, 修复命令, 影响. A missing font is not a blocking item; fall back and warn as described in the previous item.
+ Check commands are written for a POSIX shell (sh/bash). The font check uses a pipe and `grep`; in other shells, run `typst fonts` directly and look for Alimama. An item whose check command is `true` means that item has no requirement; in a shell that does not support `true`, treat it as passed.

## Workflow

### 1. Collect Content

+ Type: weekly report or monthly report.
+ Year and month: integers. When not provided, use the user's current date and say so at delivery. Confirm first when the context is ambiguous.
+ Occurrence: required only for weekly reports, meaning which weekly report of the month this is, a positive integer. Monthly reports have no such field.
+ Name and student ID: optional. When omitted, use the default values `易靖远` and `26031210039G`; when provided, they override the defaults.
+ Date range: start and end dates, e.g. 2026.3.2 to 2026.3.8. A weekly report usually covers one week, a monthly report usually a whole month.
+ Lab, project contribution items, and research progress items: the non-empty item lists the user provides. Preserve the factual layer as is: names, project names, document names, numbers, and progress statements match what the user provided, and the number of items, their order, and line breaks within an item stay unchanged. Normalize the expression layer into item-style statements as described in "Item Wording" below.
+ Other: the content of the four items 实验室其他服务性工作, 运动情况, 心得体会, and 反思教训; write 无 when there is none.

#### Item Wording

The factual layer is a hard constraint; the expression layer may be normalized to a reporting tone. Present items as follows:

+ One action per item, starting with a verb, with the subject omitted and the doer assumed to be the report author. Do not use "我", "我们", or "本人".
+ Do not write period words such as "本周", "本月", or "最近"; when a precise time is needed, write the specific date given in the narrative.
+ State only what was done; do not describe process, mood, difficulty, or time spent, and do not add self-praise such as "顺利完成" or "积极推进".
+ Do not end an item with a period; use commas inside an item.
+ If an item the user provided is already an item-style statement, keep its wording rather than rewriting it to fit the style.
+ The four items 实验室其他服务性工作, 运动情况, 心得体会, and 反思教训 use the same tone but need not start with a verb; when an item is already a noun phrase or `无`, present it as the original phrase, e.g. do not change `日常锻炼` into `进行日常锻炼`.
+ When a style trade-off conflicts with factual accuracy or readability, the latter two take precedence.

Comparison of spoken narrative and items:

| Spoken narrative | Verbatim spoken text | Item |
| --- | --- | --- |
| 我这周跟师兄聊了下大论文的选题 | 我这周跟师兄聊了下大论文的选题 | 讨论大论文选题 |
| 我花了两天才跑通接口, 挺折腾的 | 我花了两天才跑通接口, 挺折腾的 | 推进实验平台接口开发 |
| 最近在整理 3 篇文献, 大概完成七八成 | 最近在整理 3 篇文献 | 整理 3 篇文献, 完成七八成 |
| 本周把数据集标注完了, 顺利完成 | 本周把数据集标注完了 | 完成数据集标注 |
+ 考勤: average clock-in duration (hours) and number of clock-ins before 9:30 a.m.
+ 自我评价: choose one of 非常满意, 满意, or 不太满意.

When only the type, the month, some category of content, or attendance is missing, use the current environment's question tool or ask directly. Do not ask again because the year is missing. Pass the explicit year and month to the script together so that the executing machine's date cannot differ from the user's.

### 2. Run the Render Script

Run only after completing the checks in the "Prerequisites" section. When a font is missing, fall back as described in that section; do not block rendering.

The input JSON contains the following fields. `name` and `student_id` may be omitted; when omitted, `易靖远` and `26031210039G` are used respectively. `nth` is required only for weekly reports. `attendance_hours` and `attendance_early` may be numbers or non-empty strings. All other text fields are non-empty strings, and `contributions` and `research` are non-empty string arrays. Save the content with a JSON serialization tool; do not hand-concatenate user text into shell commands or Typst markup.

```json
{
  "kind": "周报",
  "year": 2026,
  "month": 3,
  "nth": 2,
  "name": "易靖远",
  "student_id": "26031210039G",
  "start": "2026.3.2",
  "end": "2026.3.8",
  "contributions": ["查看和对比实验室主机的硬件设备"],
  "research": ["阅读师兄师姐的大论文, 积累综述的素材"],
  "service": "无",
  "exercise": "日常锻炼",
  "reflection": "无",
  "lesson": "无",
  "attendance_hours": 5.5,
  "attendance_early": 5,
  "self_evaluation": "满意"
}
```

Save the input to a temporary JSON file and run it with the actual path of the script in this skill:

```bash
python3 /path/to/weekly-report/scripts/render.py --input /path/to/input.json --output-dir /path/to/output
```

+ The output directory defaults to the current directory. The script converts the input into escaped Typst strings and does not execute code or markup in the items.
+ Compile the image in a temporary directory and check its size first; deliver only after success. On compilation failure, show the error, leave no partial report artifacts, and do not silently switch to another approach.
+ When a source file or image of the same report already exists, report the conflict and do not overwrite. Tell the user the existing path, and use a new directory the user specifies or have the user handle the original file first. A name conflict at the publish stage likewise stops with a Chinese error and does not overwrite.

### 3. Verify and Deliver

+ The weekly report artifact is `weekly-report-2026年3月第2次.png` and the monthly report is `monthly-report-2026年3月.png`; both output only one PNG and a `.typ` of the same name, with no page-number suffix.
+ The source file contains the template and the complete data, compiles standalone, and does not depend on the temporary JSON or the skill installation path.
+ The image is 2480 pixels wide (A4 at 300 DPI); the height varies automatically with content. Do not control size by shrinking text, truncating, paginating, or rewriting items.
+ Wording check: items contain no first person ("我", "我们", "本人") and no period words ("本周", "本月", "最近"); names, project names, and numbers match what the user provided; item count and order match the user's narrative.
+ Use the current environment's image viewing tool to inspect the image and confirm the title, info row, table borders, Chinese glyphs, self-evaluation checkboxes, and the content of every category are complete.
+ When the font is missing and a fallback font is used, the self-evaluation boxes and check shapes stay unchanged, and the three options have consistent mark thickness.
+ Report the PNG path, the Typst source path, the default year and month actually used, and the height of an overly long image. The final artifacts contain only `.png` and `.typ`; the temporary input is not a deliverable.
+ When `font_note` in the result is non-empty, tell the user in the delivery notes that a fallback font was used and that Chinese glyphs may differ from the expectation.

To recompile an already delivered source file, use the same-named PNG directly as the output path:

```bash
typst compile "weekly-report-2026年3月第2次.typ" "weekly-report-2026年3月第2次.png" --format png --ppi 300
```

## Operating Boundaries

+ The factual layer is a hard constraint: names, project names, document names, numbers, progress statements, and item count and order all come from the user; do not fabricate, add conclusions, or add evaluations. When the user only describes what was done, do not add conclusions such as "取得进展" or "显著提升" that the original does not contain.
+ The expression layer may be normalized per "Item Wording": the subject may be omitted, and period words, process and emotion descriptions, and self-praise may be removed, but facts must not be changed and independent items must not be merged or split.
+ Do not change the template layout, table structure, fonts, or page size unless the user asks.
+ On compilation failure, report the complete error and its cause, and do not report a failure or partial artifacts as success.
