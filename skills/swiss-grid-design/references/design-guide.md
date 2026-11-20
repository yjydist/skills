# Design Reference

This file provides starting parameters, medium adaptation, and a prompt template for cases with no established design specification. The values are this skill's design defaults, not a universal standard of Swiss International Style. Read the relevant sections for the current task, and reuse existing specifications when available.

## Base Design Variables

### Color and Boundaries

| Role | Default | Purpose |
| --- | --- | --- |
| Primary text | `#111111` | Headings, body text, and core numeric values |
| Secondary text | `#595959` | Supporting notes and secondary information |
| Primary background | `#FFFFFF` | Pages and content areas |
| Secondary background | `#F5F5F2` | Light zoning and low-emphasis backgrounds |
| Divider | `#D9D9D6` | Structural separation that is not a required recognition boundary |
| Control boundary | `#595959` | Controls such as inputs that must be recognized by their boundary |
| Accent color | `#E10600` | Current emphasis or primary action; may be replaced by a brand color |
| Corner radius | `0` | Containers, cards, buttons, inputs, and images |
| Hairline | `1px` | Default borders and dividers in digital interfaces |
| Strong divider | `2px` | Used sparingly for major area separation |
| Shadow | None | Add a neutral shadow locally when a floating layer needs one |

+ Reuse colors by role; do not pick them arbitrarily per component. Status colors and multi-series chart colors are determined by actual semantics, and a full set of high-saturation colors is not added automatically.
+ A light gray divider is not suitable as the sole recognition boundary of a control. Recheck the actual foreground and background combination after changing background, weight, size, or brand color.
+ Dark interfaces remap the text, background, and boundary roles while preserving hierarchy and contrast; do not simply invert every color.

### Spacing and Typography

+ The spacing sequence for digital interfaces is `4, 8, 16, 24, 32, 48, 64, 96, 128px`. Use 4px for tiny gaps such as between icon and text; control padding usually starts at 8px or 16px, module spacing at 24px or 32px, and major area spacing at 48px or 64px.
+ This is a spacing sequence, not a requirement that every dimension use these values. Reuse existing variables first; when a new value must be added, let similar scenarios share it.
+ For Latin text, choose from Inter, Helvetica Neue, or Arial when available by default. For Simplified Chinese, pair with Noto Sans SC, Source Han Sans SC, PingFang SC, or a system sans-serif when available. Prioritize character coverage and availability in the output environment; do not assume a font is installed or licensed for embedding.
+ The primary weights are 400, 500, and 700. Avoid adding extra letter-spacing to Chinese body text; when the line length needs adjusting, adjust the container width and layout first rather than stretching glyphs.

## Digital Interface Parameters

### Responsive Grid

The following widths refer to the available width of the current layout area. A full-page layout usually corresponds to the viewport width; with a sidebar or embedded panel, use the width of the main content area instead.

| Layout area width | Columns | Column gap | Left and right margins |
| --- | --- | --- | --- |
| Less than 768px | 4 | 16px | 16px |
| 768px to less than 1024px | 8 | 24px | 32px |
| 1024px and above | 12 | 24px | 48px |

+ The maximum width of the main content is 1280px by default, with the remaining horizontal space as outer whitespace. This may be widened when a data workbench needs more room, and long-form body text should have its line length limited separately.
+ The column count describes the alignment baseline; it does not mean that the same number of items must be placed side by side. Content on narrow screens spans all 4 columns by default, and secondary modules stack in reading order.
+ Breakpoints are a starting point. When content is already crowded or overflowing before a breakpoint, switch the layout earlier; do not shrink body text to keep the column count. After enlarging, rearrange according to the actual available width.
+ Check the space occupied by fixed top navigation, sidebars, and floating layers. Do not let the visual layout order conflict with the reading order of the keyboard or assistive technology.

### Text Roles

The default root font size inherits from the browser setting. The px values in the table below are converted at a 16px root size; prefer rem and unitless line heights in implementation.

| Role | Wide-layout size | Narrow-layout size | Default line height |
| --- | --- | --- | --- |
| Display heading | 4rem / 64px | 2.5rem / 40px | 1.1, may relax to 1.2 for Chinese |
| Page heading | 2.5rem / 40px | 2rem / 32px | 1.2 |
| Section heading | 1.75rem / 28px | 1.5rem / 24px | 1.3 |
| Body | 1rem / 16px | 1rem / 16px | 1.5, long Chinese paragraphs may use 1.6 |
| Supporting information | 0.875rem / 14px | 0.875rem / 14px | 1.5 |

+ Display headings are for the first screen or short titles; omit this role when there is no such content. Every page is not required to use all five size levels.
+ Do not reduce important notes and action labels to hard-to-read small text. Long titles may wrap; check overflow of Chinese, mixed Chinese and Latin text, and long identifiers, and do not crop necessary text with a fixed height.
+ Base long-form line length on reading comfort, starting from roughly 30 to 40 Chinese characters or roughly 60 to 75 Latin characters and adjusting from there. Do not force justification or insert spaces to snap text to the grid.

### Readability and Interaction Checks for Digital Interfaces

The checks below cover only what relates directly to these visual rules and do not constitute a full WCAG audit. Web checks are based on [WCAG 2.2](https://www.w3.org/TR/WCAG22/); native apps also follow their platform guidelines, and CSS pixel parameters are not treated directly as native units.

+ Normal reading text has a contrast ratio of at least 4.5:1. Large text may use 3:1, judged by a delivered size of at least 18pt or 14pt bold, corresponding on the Web to 24 CSS pixels or about 18.67 CSS pixels bold; CJK fonts must meet the equivalent size in the specification. User zoom does not count toward the large-text determination; when unsure, still use 4.5:1. Based on [Text Contrast and the Large-Text Definition](https://www.w3.org/TR/WCAG22/#contrast-minimum).
+ Necessary visual parts used to recognize controls, states, or understand graphics have a contrast ratio of at least 3:1 against adjacent colors. Purely decorative dividers are not therefore required to be darker. Based on [Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast).
+ Keyboard focus must be visible and must not be entirely hidden by content created by the author. A clear outline may be used, without relying on shadow or color change alone. Based on [Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) and [Focus Not Obscured](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum).
+ After enlarging text to 200%, check whether content and functionality are lost. Check reflow for vertically scrolling pages at an equivalent width of 320 CSS pixels, and do not let the whole page scroll in two directions; tables, maps, and other content that needs two-dimensional expression may scroll locally. Based on [Resize Text](https://www.w3.org/TR/WCAG22/#resize-text) and [Reflow](https://www.w3.org/TR/WCAG22/#reflow).
+ Do not express necessary information through color alone. Forms provide text labels and error descriptions; charts retain cues such as series labels, line styles, or symbols. Based on [Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color).
+ When motion is implemented, respect the platform's reduced-motion preference. When interaction cannot be run or contrast cannot be measured, state clearly which checks remain incomplete; do not claim full accessibility compliance from a static screenshot.

## Static Layout Adaptation

### Posters

+ Determine the finished size, orientation, viewing distance, and output purpose first. Ask when the size is missing and affects actual production; when only discussing composition, relative proportions may be used, and do not call a concept sketch a print-ready artwork.
+ Start with a 6-column modular grid by default, and use 12 columns for dense content. Outer margins may start at 5% to 8% of the short edge of the format, adjusted together with the crop safe area.
+ Choose type sizes and stroke widths according to the finished size and viewing distance, and preview at the actual output scale. Do not carry the Web's 16px body text, 1px borders, and fixed breakpoints onto a print layout.
+ Align rectangular image crops with text containers, preserving the subject and necessary annotations. Establish reading order through size, weight, and position; do not rely on adding red squares to create the main focus.

### Slides

+ Reuse the existing template's format, fonts, and page-number conventions first. When no format is specified, use 16:9 by default and start with a 6-column modular grid; complex chart pages may use 12 columns.
+ With no established template, titles may start at 32 to 40pt, body text at 20 to 24pt, and notes usually no smaller than 14pt. Increase sizes for the projection environment and viewing distance; do not shrink key data labels to cram content onto the page.
+ Organize each slide's hierarchy around one main message; different slides may have different main focuses. Keep consistent scales and legends for side-by-side charts or comparison data; do not change comparison conditions to pursue asymmetry.
+ When charts are complex, adjust grouping or split across pages, preserving data and necessary explanation. Preview at the target format and check text overflow, projection legibility, and grayscale output.

### Documents and Reports

+ Read in a single column by default, organizing headings and body text by semantics. Use multiple columns for content that is clearly suited to comparison or indexing; do not chop continuous body text apart just to use a grid.
+ When no specification is given, start from A4, 20mm margins, 11 to 12pt body text, and 1.5 line spacing. Grade headings with a small number of sizes and weights; do not apply a web first-screen display size.
+ Group with paragraph spacing and hairlines; tables keep column headers, necessary notes, and consistent units. Check pagination, headings separated from their following content, tables spanning pages, and font substitution issues.
+ Check the output for its actual reading use: print proofs at finished proportions, and screen-reading drafts at common display sizes. After grayscale printing, emphasis and data categories should still be discernible.

## Downstream Prompt Template

Use this only when the task needs to pass requirements to an image model, interface generation tool, or other design tool. Fill in the actual content, dimensions, and necessary specifications first, and delete fields that do not apply; a template cannot replace the actual production the user requests. When the downstream tool needs English, translate the filled-in prompt while preserving all parameters, source content, and exception conditions.

```text
交付物: [媒介, 尺寸或视口, 输出格式]
目标与受众: [要传达的信息或要完成的操作]
内容: [实际文字, 数据, 图片及其优先级]
必须遵循的规范: [品牌, 模板, 现有设计系统; 没有则写无]

视觉方向: 用瑞士国际主义的网格, 字体和留白组织信息, 保持清晰, 理性, 克制.
信息层级: [当前页面或主要区域的主焦点和阅读顺序]
网格: [列数, 外边距, 列间距及跨列关系; 数字界面补充窄屏适配]
字体: [可用无衬线字体, 文字角色, 字号, 字重和行高]
几何: 默认方角, 主要容器共享对齐线, 必要时做文字与图标的光学校正.
配色: [中性色和一个可选强调色, 必要的状态或数据颜色及非颜色线索]
组件与素材: [按钮, 表格, 图表和图片的功能要求; 保留素材与数据含义]
例外: [需要偏离默认值的具体元素及原因; 没有则写无]

避免无信息作用的卡片, 图标, 渐变, 发光和装饰背景.
验收: [目标尺寸下的可读性, 内容完整性, 对齐和适用的交互检查]
```
