# Report Template

Output the four main sections `概览` (Overview), `问题` (Problem), `方法` (Method), and `贡献` (Contribution) in that order, thread the main line through one concrete scenario or research question, and explain evidence and boundaries near the relevant explanation. By default do not provide follow-up reading suggestions; attach brief suggestions based on the purpose only when the user explicitly asks, pointing only to confirmed reading locations. By default lead with diagrams and supplement with short text, choosing the form of expression per the diagram rules at the skill entry. Let diagrams carry the explanation of processes, structures, and comparisons, and let the body supply background, reasons, and conditions rather than restating node by node. The report uses Simplified Chinese; do not write each section as a string of terms or fields, and do not require a diagram or a fixed diagram count per section. Use lists for parallel items or steps, with no cap on sentences or length, and explain clearly rather than concisely.

## Report Header

```text
# 论文第一遍阅读 (Paper Snapshot)

**论文:** 原标题, 必要时附通俗的中文释义.
**作者与发表信息:** 仅填写能够可靠确认的作者, 年份和发表处, 缺失项注明未确认.
**论文类型:** 用中文说明, 例如提出方法, 理论研究, 综述, 评测或数据集.
**来源与阅读范围:** 论文链接或用户提供的文件, 实际读取的章节或材料范围.
```

When only the abstract or part of the content is available, state clearly at the start that this report can only serve as a preliminary understanding and which judgments still lack material. The sections below cover only what the read content supports; when there is no evidence, state the gap rather than filling it with common knowledge presented as the paper's conclusions.

## 概览

Build the overall picture in plain everyday language: what this paper studies, roughly what approach it takes, and what main progress or insight the read content supports. Explain it as if to someone who has never studied the field: do not pile up terms or unfold details prematurely, and do not list technical components and contributions here. No need to compress it into one sentence.

When the overall relations need a diagram to be clear, show the overview diagram here, and later sections expand only key changes without drawing the same overall picture again. When short text already suffices, do not add a decorative overview diagram.

## 问题

Start from concrete people, systems, or research questions, and explain what is to be accomplished, how it was done before, where it gets stuck, and why it is worth solving. Avoid merely translating the paper title once, or replacing a concrete difficulty with "效率与安全难以兼顾" (balancing efficiency and safety is hard).

+ Attach a real location when using the paper's cases. For self-invented scenarios, first mark them as "举个便于理解的假设例子" (here is a hypothetical example to aid understanding) so the reader does not mistake them for applications the paper actually studied.
+ Introduce the old approach only to explain the difficulty, and do not expand into a full literature review. Attribute the authors' criticism of the old approach with phrasing such as "作者认为" (the authors believe).
+ When the old approach's steps or bottlenecks suit a diagram, draw it directly and use short text to point out where it gets stuck and what the impact is, rather than narrating the diagram's flow in full again.
+ Theoretical or survey papers may start from a concrete question without inventing users or application systems.

## 方法

Continuing from the earlier scenario, explain how it was done before, which step the authors changed, and why this step might ease the difficulty. Explain the actions and their effects first, then give necessary technical names; do not present "using some technology, therefore performance improves" as an explanation.

+ Prefer sequence diagrams for multi-party interactions, flowcharts for multi-step processing, and before/after comparison diagrams for core changes; use SVG schematics for spatial or geometric mechanisms. In diagrams make clear who receives what and who does what and how steps connect; in the body explain why key changes might help, expanding only the process needed to understand the core idea.
+ Abstract mechanisms may use everyday analogies, but the correspondence must be stated before returning to the paper's actual operation. When an analogy hides a key condition, explain the difference, and do not use the analogy to prove technical properties.
+ Explain the key assumptions, preparations, or costs the method itself depends on nearby, and do not omit conditions for the sake of a simpler diagram; leave the overall progress and evidence relative to prior work to the contribution section instead of expanding them again.
+ Theoretical papers may use a condition-relation diagram to explain the meaning and reasoning of main propositions, keeping assumptions and scope of applicability, and must not present the schematic as a complete proof; surveys may use a classification diagram to show how existing research is organized, with the body explaining what question this organization helps answer. Do not force training or system flows.

### Mermaid Example: Which Step Does Caching Change?

The following is a pedagogical hypothetical example, not a summary of any specific paper, and must not be reused as a fact about a paper.

Insufficient explanation: "The system introduces caching, reducing query latency."

Diagram-and-text explanation:

举个便于理解的假设例子 (here is a hypothetical example to aid understanding): a website is often asked for the same piece of information. Keep a copy of frequently used information nearby; such a temporarily stored copy is called a cache. The diagram below compares only the retrieval path of one query, and arrows mean transfer of a request or information.

```mermaid
flowchart TB
    subgraph before["原来: 每次远处取回"]
        A[网站] -->|查询| B[远处数据库]
        B -->|返回资料| A
    end
    subgraph after["改变后: 附近有可用副本时"]
        C[网站] -->|查询| D[附近的副本]
        D -->|返回资料| C
    end
```

Look at the change in the retrieval path: with an available copy, one remote round trip is skipped, so waiting may be reduced.

The diagram only draws the case where a usable copy already exists. Copies may be missing or stale, and you still need the original text for the acquisition and update mechanism; this diagram cannot prove the approach is always faster and correct.

The body only needs to add reasons and boundaries, without explaining every arrow one by one. Do not require every paper to reuse the cache example or to add another everyday analogy.

### SVG Example: Which Positions Fall Within the Nearby Range?

When what needs understanding is position and distance, a spatial schematic is more direct than connecting objects into a flow. The following is still a pedagogical hypothesis: draw a circle centered on position A, with the inside of the circle representing the chosen nearby range, and judge whether B and C fall within it. It contains no paper data and does not imply that any paper uses this filtering method.

The following source demonstrates the template style. An actual report should save it as an SVG and show the image or provide a viewable file, not hand the source to the reader as the diagram; when the environment cannot display it, substitute per the entry rules.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" role="img" aria-labelledby="title desc">
  <title id="title">教学假设: 附近范围示意</title>
  <desc id="desc">以 A 为圆心的圆表示选定的附近范围. B 在圆内, C 在圆外. 不按真实比例绘制.</desc>
  <rect width="480" height="240" fill="white"/>
  <g font-family="sans-serif" font-size="16" fill="#1f2937">
    <circle cx="150" cy="120" r="85" fill="#eef2ff" stroke="#374151" stroke-width="2"/>
    <line x1="150" y1="120" x2="235" y2="120" stroke="#374151" stroke-dasharray="5 4"/>
    <text x="160" y="143">范围半径</text>
    <circle cx="150" cy="120" r="5" fill="#111827"/>
    <text x="129" y="110">A</text>
    <circle cx="190" cy="75" r="5" fill="#111827"/>
    <text x="108" y="80">B: 圆内</text>
    <circle cx="345" cy="100" r="5" fill="#111827"/>
    <text x="356" y="105">C: 圆外</text>
    <text x="60" y="230">教学示意, 不按真实比例绘制</text>
  </g>
</svg>
```

When reading the diagram, look at the positional relation between points and the circle; the dashed line is the radius, not a processing flow. Considering only positions inside the circle can narrow the range to inspect, but whether this rule is suitable depends on the definition of distance and the choice of radius. Being inside the circle does not automatically mean better, and this diagram also cannot establish any paper's performance results.

## 贡献

Compare against existing work to explain why the old approach is insufficient, what change the authors bring, and under what conditions it constitutes progress. Mention shortcomings already stated in the problem section only briefly, without repeating the full explanation; do not re-expand steps already explained in the method section either. Contributions may be a new idea, implementation, data, evaluation approach, theoretical result, or empirical finding; do not call every contribution an innovation or a performance improvement.

Immediately after each main contribution, explain what experiments, arguments, or organization the authors actually did, what they observed, how broad a claim is supported, and the relevant limitations. Separate "the effect the authors hope to achieve" from "results the paper has already shown", and do not substitute a plausible-sounding technology or an intuitive analogy for evidence. When the read material is insufficient to confirm the comparison target, contribution, or evidence, state the gap explicitly, and do not invent shortcomings of the old approach or progress over it.

+ Experimental papers: state on what tasks and materials the experiments were run, what existing approaches they were compared with, and how good or bad was measured. Explain terms in place when necessary, for example "the comparison target is an existing solution, used to judge how much the new approach actually improves, and the paper calls it a baseline"; do not just list the names of datasets, models, and metrics.
+ Key numbers: explain what they measure, their units, comparison conditions, and actual meaning. Also explain why a metric increasing or decreasing is favorable. Do not mix up percentages and percentage points, and do not invent conditions the original text does not give.
+ A small number of result comparisons may use a table; prefer showing the actually read original figure for trends or distributions, or a figure redrawn from read data, and do not fabricate curves from concluding sentences. The body explains the most relevant differences and the scope of the conclusion, without restating every value item by item.
+ Theoretical papers: explain under what assumptions which proposition was argued, and what it means for practical problems. When the first pass only reads the proposition or an outline of the proof, say so explicitly, and do not claim the complete proof has been verified.
+ Survey, evaluation, or dataset papers: explain the literature coverage and classification basis, the evaluation design or data-quality checks, and the insight they support, according to the actual case. Do not force performance conclusions when there is no performance experiment.
+ When figures and tables genuinely help, place them in the relevant contribution or method explanation, stating what the key axes, rows and columns, or roles in the figure mean, where to look, and what was read from them. Do not describe visual content when you have not seen the figure or table itself.
+ Explain nearby the conditions, costs, and unresolved problems that the approach or conclusion requires, always grounded in the read original text, and do not apply a generic list of weaknesses.
+ Distinguish limitations the authors explicitly acknowledge, the scope observable from read evidence, and your own unverified questions.
+ Explain the meaning of an assumption in plain language and why it affects the conclusion; do not just give the assumption's name.
+ When the dependency of multiple conditions and conclusions suits a diagram, use a condition-relation diagram, placing key conditions near the relevant conclusions, and do not hide limitations to keep the diagram simple. Explain simple boundaries directly in short text.
+ When the relevant evidence has not been read, write clearly "当前材料不足以判断" (the current material is insufficient for a judgment); do not say "作者没有做" (the authors did not do it) or "方法无效" (the method is ineffective). When no obvious problem is observed, say so truthfully; that is not the same as the absence of limitations.

## How to State Evidence

Give locations near the explanations above, and do not add a separate evidence section that makes the user cross-check back and forth. A location should show which judgment it supports; for example, when the relevant material was actually read, write "作者报告在这一设置下缩短了处理时间 (第 4 节, 表 2)." (the authors report reduced processing time under this setting (Section 4, Table 2)).

+ Prefer section titles or numbers, figures and tables, propositions, and page numbers already present in the original text; when page numbers are ambiguous, state whether they are printed page numbers or PDF page order.
+ With only the abstract, use "摘要" (Abstract) as the location and also state that this is the authors' abstract statement and that the full experiments or proofs supporting the claim have not been checked.
+ For plain text without numbering, describe the actual paragraph heading or a recognizable original location; when you cannot locate it, say so directly. Fabricating section, page, figure, or formula numbers is strictly forbidden.
