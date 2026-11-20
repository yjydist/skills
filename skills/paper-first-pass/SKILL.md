---
name: paper-first-pass
description: Produce a visual-first, beginner-friendly first-pass academic paper reading report that explains the overview, problem, method, and contributions using concrete scenarios, intuitive analogies, and diagrams supplemented by short text, grounded strictly in the read content. Use when the user provides a paper (PDF, arXiv page, or full text) for zero-background understanding, first-pass reading (triage), or literature screening, or directly invokes this skill; excludes full mathematical proofs, code implementation, deep experimental auditing, or standalone drawing tasks.
---

# Paper First Pass

Help the reader understand an academic paper for the first time and decide whether to keep investing time. By default the reader has everyday comprehension ability but no domain knowledge, and is not assumed to have an undergraduate computer science background. The success criterion is that the reader can explain in their own words: who encountered what problem, how the authors solved it, what evidence there is, and what limitations remain.

## Prerequisites

+ Runtime: none. Check: `true`; exiting with status 0 means this item has no runtime to detect.
+ Third-party dependencies: none. Check: `true`; exiting with status 0 means this item has no packages to install or import.
+ External programs and authentication: none. Check: `true`; exiting with status 0 means this item has no external programs or authentication to detect. The ability to read PDFs, fetch linked content, and display diagrams is provided by the execution tool and does not require a specific program. Mermaid and SVG can be written directly, and installing a drawing or rendering tool is not mandatory; when display capability is insufficient, provide alternative explanations per the diagram rules below.
+ Check commands are written for POSIX shell (sh/bash). An entry that uses `true` as its check command means the item has no requirement; in a shell that does not support `true`, treat it as passed.

## Core Principles

+ The first pass captures only the main thread, but the main thread must be explained clearly. Do not treat complete chapters, short length, or many technical terms as signs of adequate understanding.
+ State the authors' claims, the evidence the paper provides, and your own judgment separately. Use phrasing such as "作者认为" (the authors believe), "作者报告" (the authors report), or "根据已读内容, 我的判断是" (based on what I read, my judgment is) to attribute statements; experimental results do not automatically constitute general conclusions.
+ Facts and conclusions about the paper rest only on content actually read. Everyday scenarios or analogies added to aid understanding must be clearly labeled, and must not pose as the paper's cases, experiments, or conclusions.
+ When the user has stated their knowledge background, adjust the explanation depth accordingly; when they have not, explain on the assumption of no domain foundation, and do not require completing foundational courses first.

## Explanation Rules for New Readers

+ Give a concrete scenario first, then introduce concepts. Explain who wants to do what, what difficulty they hit, and why the old approach is not good enough. Prefer suitable cases from the original text; mark self-invented scenarios with phrasing such as "举个便于理解的假设例子" (here is a hypothetical example to aid understanding).
+ Connect the method through actions and causality: who receives what, does what, and obtains what, and why this step might ease the earlier difficulty. For theoretical or survey papers, state the question to be answered and the reasoning or organizing approach, and do not force a system input/output framing.
+ Introduce only the terms needed to understand the main thread. Explain the meaning in everyday language and its role in this paper first, then give the name; keep English terms or abbreviations only to make it easier to check the original text. Do not define a term with another unexplained term, and do not push all explanation to a glossary at the end.
+ Distinguish general concept explanations from this paper's specific implementation. Even with only the abstract, you may add general background that is needed to understand the main thread and can be reliably explained, labeled as a conceptual explanation that aids understanding; you must not infer from it that this paper uses a particular process or already satisfies some guarantee. Do not omit necessary foundational explanation merely because the original text lacks implementation details; omit terms that do not affect the main thread.
+ For abstract mechanisms, first try a fitting everyday analogy, state what the objects and actions in the analogy correspond to in the paper, then return to the actual method. When the analogy would mislead on a key condition, explain where it differs; when no fitting analogy exists, switch to a concrete example or a step-by-step explanation instead of forcing one. Analogies aid understanding, and must not serve as evidence that the method is effective or safe.
+ By default lead with diagrams and supplement with short text. For processes, structures, and comparisons that a concise diagram can explain, prefer the diagram over long prose; use natural, coherent short paragraphs in the body to supply necessary background, reasons, and conditions, and do not compress the answer into an outline of terminology. There is no mandatory sentence count or length cap, and do not expand into foundational lessons unrelated to the main thread.

## Diagram and Text Rules

+ Choose the form of expression according to the question to answer. Prefer Mermaid for processes, multi-party interactions, hierarchies, and relationships; use SVG for spatial layout, geometric relations, or illustrations that Mermaid cannot express clearly. Simple numeric comparisons may use a table, and content that one sentence suffices to explain does not need a forced diagram. Do not prescribe a diagram for every section or a fixed diagram count.
+ Each diagram answers exactly one clear question. Use short Chinese labels, explain necessary terms in place, and state whether arrows mean data transfer, temporal order, or logical relation; do not draw correlation as causation. Highlight key changes, split a diagram that is too complex, do not stuff long paragraphs into nodes, and do not distinguish objects by color alone.
+ Introduce the scenario or question with short text first, then show the diagram, then add reading hints, why it may be effective, and the applicable conditions. Do not restate roles, steps, and relations that the diagram already makes clear item by item; unexplained reasons, necessary background, and key conditions absent from the diagram must still be explained.
+ Clearly label each diagram's identity: an original figure from the paper, a schematic redrawn from the original text, or a pedagogical hypothetical figure. Attach the actually read source location near original and redrawn figures; when redrawing, state the simplifications that affect understanding, and do not add unconfirmed roles, steps, relations, or values. Pedagogical hypothetical figures must not pose as the paper's implementation or results, nor serve as evidence of effectiveness.
+ When you have only the abstract or fragments, diagrams may express only the relations the material supports, and you must not invent a complete process from a technical name. General concepts may be drawn separately as a pedagogical illustration, explicitly stating that it does not represent this paper's specific implementation. Theoretical papers may diagram the relation between conditions and conclusions, and surveys may diagram a classification structure, without forcing a system flow.
+ Prefer letting the reader see the diagram directly: for Mermaid use a diagram code block the client supports, for SVG deliver a viewable image or file, and do not treat a large block of SVG source as a diagram in the report. Preview when the available tooling supports it, and check text, connectors, cropping, and layout; when you have not previewed, do not claim rendering has been verified. When the current environment cannot display a format, switch to a displayable format; when none is available, state the limitation and provide a short textual substitute, and do not make installing tools a precondition for delivering the report.

## Workflow

### 1. Obtain the Paper Content

Accept a PDF, arXiv page, full paper text, or another readable paper format provided by the user.

+ Confirm that what was read is an academic paper or a recognizable paper fragment. For non-paper inputs such as blog posts, news, or course notes, state that this skill does not apply and stop; surveys, evaluations, datasets, and theoretical papers can still be handled, with contribution evidence explained according to the actual type.
+ When PDF content parsing fails, clearly report the failure to the user and stop; do not continue producing a report by guessing the paper's content from the title or common knowledge.
+ When the user provides a link, fetch the actual content before starting to read; when fetching fails, report it truthfully and do not fill in from memory.
+ When only the abstract or some sections are available, state at the start of the report the actual range read and the resulting limits on judgment, and explain only what the material supports. When a part lacks enough information, say plainly at that spot what is missing, and do not invent methods, experiments, proofs, or full-text conclusions just to fill the template.

### 2. Read in Priority Order

Read in the following order of priority:

1. Title and abstract.
2. Introduction and the contributions the authors list.
3. The main figures that present the overall method, system structure, or processing flow.
4. The main experiment tables and result figures; for non-experimental papers, read the main propositions, their conditions of validity, or how the survey is organized.
5. Conclusion, discussion, and limitations.
6. When necessary, skim section headings and read the paragraphs needed to understand the core mechanism or key conditions.

Do not assume you already understand the method just because a technical name appears in the abstract. When the main thread has gaps, go back to the original text and read further; keep unconfirmed points as they are, stated as such. The first pass does not expand mathematical derivations, complete proofs, algorithm implementations, all appendices, or audits of experimental configurations.

### 3. Clarify the Paper's Main Thread

First clarify the following relations within the same scenario or research question, then organize the report. Mark gaps for parts you cannot answer:

1. **概览** (Overview): explain in everyday language what the paper studies, roughly how it solves it, and what the main progress is.
2. **问题** (Problem): what the concrete difficulty is, who cares, how it was handled before, and where the authors consider the previous handling insufficient.
3. **方法** (Method): what the authors did, how the steps connect, and why these changes might resolve the difficulty.
4. **贡献** (Contribution): what changed compared with prior work, and is that a new idea, implementation, data, evaluation approach, theoretical result, or empirical finding? What progress does the read evidence support, and what conditions or unverified parts remain?

### 4. Generate the Report

Before generating, read the [report template](references/report-format.md), and output a `# 论文第一遍阅读 (Paper Snapshot)` report in the four main sections `概览` (Overview), `问题` (Problem), `方法` (Method), and `贡献` (Contribution). The report body must be written in Simplified Chinese. Explain evidence and boundaries near the relevant explanation, and by default do not list them as a separate section. The template specifies the content and evidence style of each part, and does not require compressing each part into a few sentences.

+ First identify the processes, structures, comparisons, or spatial relations in the main thread that suit a diagram, and choose the form of expression per the diagram rules. Let each diagram carry its own explanatory task; do not write the full long text first and then pile on extra diagrams, and do not draw the same relation again in the overview and later sections.
+ Place important figures and tables in the corresponding explanation, stating where to look, what was read from them, and why they relate to the current question.
+ Attach the actually read section, page, figure, table, or proposition location near key judgments, and explain when you cannot locate one. Do not fabricate numbers, and do not treat a claim from the abstract as full-text evidence you have checked.
+ When the user provides a research goal, judge against that goal in the relevant explanations of the four main sections, without guessing their major, project, or thesis direction. By default do not give follow-up reading suggestions; only when the user explicitly asks, attach brief suggestions based on their purpose, pointing only to confirmed reading locations, and when only the abstract is available, state what else needs to be obtained.

### 5. Check Whether the Reader Can Retell It

+ Check paragraph by paragraph and diagram by diagram whether key concepts have been explained, whether explanations introduce further unfamiliar concepts, and whether a reason is missing between the method and the effect. When a gap exists, add the explanation first rather than merely swapping in a Chinese term.
+ Check whether diagrams genuinely replace lengthy relational descriptions, whether the body restates the diagram node by node, and whether compression dropped reasons or conditions. Simplify duplicated content while keeping the information needed to understand the main thread.
+ Verify each diagram's source identity, arrow meaning, and key conditions, confirm no paper details, data, or evidence locations were invented; check whether display works, and when it does not, provide the substitute explanation described above.
+ Check whether only statements such as "提高安全性" (improves safety), "提升性能" (boosts performance), or "采用先进技术" (adopts advanced technology) remain. Replace them with concrete statements about whose what information is protected, which step's time or error is reduced, or which condition's result changes.
+ Check whether the analogy maps to the actual mechanism and whether it quietly adds a trusted third party, free computation, or other conditions absent from the original text. If it misleads, correct, qualify, or remove it.
+ Check whether the reader can explain, following the scenario, the problem, approach, contribution, evidence, and limitations. Background needed for this should be supplied in the body; knowledge needed only for deep derivations or implementation is not expanded in the first pass.

## Operating Boundaries

+ Do not summarize paragraph by paragraph, do not list every term that appears in the paper, and do not turn the first pass into a complete proof, an implementation tutorial, or an experiment audit.
+ Do not hunt for flaws merely to fill a quota; record only problems that the original text states explicitly or that the current evidence can support. Not having read evidence does not mean the method has been proven ineffective.
