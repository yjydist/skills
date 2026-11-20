---
name: paper-third-pass
description: Conduct a third-pass deep reading of an academic paper by reconstructing its methods, evidence, mathematical derivations, and optional code implementation, producing either a full 20-section report or a selective report focused on specific questions with unchecked scope explicitly noted. Use when the user needs deep verification, reproduction planning, critical analysis, a selective deep dive into second-pass questions, or directly invokes this skill.
---

# Paper Third Pass

Perform a third-pass deep reading of an academic paper: the ultimate goal is not to produce a longer summary, but to give the user the ability to explain, reproduce, critique, and extend the paper, reaching the level of "understand -> verify -> critique -> reproduce -> modify -> use". The core work is to reconstruct the paper's complete logical chain, going deep into the mechanism, mathematics, and experiment levels, and to verify the paper's description with code when code is available. This skill can continue from paper-second-pass or be used directly. The eight goals below apply to the full mode; the selective mode executes only the parts needed to resolve the specified questions.

## Prerequisites

+ Runtime: none. Check: `true`; exiting with status 0 means there is no runtime to detect for this item.
+ Third-party dependencies: none. Check: `true`; exiting with status 0 means there are no packages to install or import for this item.
+ External programs and authentication: none. Check: `true`; exiting with status 0 means there are no external programs or authentication to detect for this item. The ability to read PDFs, fetch linked content, and access code repositories is provided by the execution tool and requires no specific program; when code is not accessible, mark it as unchecked per the body's instructions.
+ Check commands are written for a POSIX shell (sh/bash). An item whose check command is `true` means that item has no requirement; in a shell that does not support `true`, treat it as passing.

## Core Principles

+ Reconstruct rather than restate: the value of the third pass is rebuilding the paper's problem, method, and evidence chain from scratch so you can derive and explain it independently, not restating what the paper says.
+ Real analysis rather than description: explain at the mechanism level why the design works, establish at the mathematical level what each key equation means and how it is derived, and judge at the experiment level whether the evidence really supports the conclusions; staying at "what the paper did" does not count as done.
+ Distinguish essential mechanism, implementation choice, optimization trick, engineering convenience, historical convention: decide which class every design belongs to, do not mistake engineering details for core mechanisms, and do not miss key designs disguised as details.
+ Separate the four kinds of information in wording: author claim, paper evidence, agent inference, speculation. Important judgments must state which class they belong to, and inference must never be written as paper content.
+ When information is missing, write Unknown or Not specified; do not fabricate implementation details and do not fill gaps with details that do not exist just to look complete.
+ When code is available, verify the paper's description with code: check whether the implementation matches the paper's equations and description; when the two conflict, state it explicitly and do not assume either side is correct.
+ Do not skip the paper because code exists: code is a verification tool, not a substitute; the paper's motivation, assumptions, and claims must still be reconstructed from the paper itself.

## Workflow

### 1. Acquire Input and Confirm Context

The paper text is the required input; accept a PDF, an arXiv page, or full text. A code repository is optional verification material and cannot replace the paper on its own. With only a prior report or code, first obtain the paper text that clearly corresponds to it, and request it when it cannot be obtained. When fetching linked content fails, explain why and stop; for non-paper input, state that it is not applicable and stop.

+ When parsing the paper's content fails, tell the user explicitly that it failed and stop; do not guess the paper's content from the title or common knowledge and keep producing a report.
+ When the user provides a second-pass report (Second-Pass Reading Report), start from it, and the third pass may inherit its priority questions directly from its Third-Pass Decision section; but key judgments must be verified against the original paper, and unverified conclusions must not be carried over.
+ When no second-pass report is provided, do not require running the first two passes first; proceed directly to the third pass.

### 2. Choose the Deep-Reading Mode

+ When the user explicitly asks for a full deep read or limits the questions, follow that scope first.
+ When the user does not specify a scope and the second pass recommends `SELECTIVE DEEP READ` with concrete questions listed, use the selective mode.
+ In all other cases, use the full mode by default. When the user explicitly asks for a selective deep read but no determinable questions exist, ask for the focus first and do not expand it into a full reading on your own.
+ The selective mode reads the [selective report template](references/selective-report-format.md), reads the paper content relevant to the questions plus the necessary context, verifies prior judgments, and inspects code as needed. It does not require executing all eight goals or outputting 20 sections, and it does not treat unchecked content as problem-free.

### 3. Full-Scope Reading

The full mode reads the following scope, which is wider than the second pass:

1. Title, Abstract, Introduction
2. Related Work (used to judge novelty and positioning)
3. All details of Method / Approach
4. All key equations, clarified one by one
5. All Algorithms
6. Experiments, Ablations, Analysis
7. Limitations, Conclusion
8. Relevant Appendix: implementation details, hyperparameters, dataset details
9. When a code repository exists and is accessible, inspect the core implementation: model definition, training loop, loss, preprocessing, evaluation, default config

### 4. The Eight Goals of the Full Mode

After reading, complete the following eight goals in order; each goal's output goes into the corresponding section of the report:

+ **(a) Reconstruct the paper**: rebuild the complete logical chain along: problem -> formulation -> assumptions -> design requirements -> method -> justification -> implementation -> experiment design -> evidence -> limitations. For each link ask: why did the paper design it this way, and what would happen with a different design.
+ **(b) Mechanism understanding**: for each key design answer six questions: what problem does it solve, what happens without it, why design it this way rather than another, which existing designs is it related to, what does it cost, and is it a core mechanism or an implementation choice. Tag each design with one of five classes: essential mechanism / implementation choice / optimization trick / engineering convenience / historical convention.
+ **(c) Mathematical understanding**: for each key equation cover the elements in the template (see section 5 of the report template): formal meaning, intuition, derivation, assumptions, edge cases, and the connection to the core idea. For standard equations, stating the source and role is enough; do not derive them line by line.
+ **(d) Experiment reconstruction**: for each main experiment rebuild along: claim -> hypothesis -> experimental design -> control -> metric -> result -> interpretation -> alternative explanation. Actively check confounders and cherry-picking: baseline strength, whether hyperparameter search is symmetric, whether metrics report only favorable items, and whether seeds and variance are reported.
+ **(e) Reproduction blueprint**: produce a blueprint sufficient for reproduction: environment, data, model, training, evaluation, expected outputs, reproduction risks. Fill in only what is reliable and definite in the paper (or code); list missing items explicitly under Missing information; do not guess.
+ **(f) Code-level understanding**: when code exists, build a paper concept -> code location mapping, tracing only the core execution path (model definition, training loop, loss, evaluation) rather than listing files one by one. When no code exists, state it honestly and do not guess the code structure.
+ **(g) Critical analysis**: critique across eight dimensions: novelty, correctness, evidence quality, generality, efficiency, reproducibility, hidden assumptions, missing experiments; bind every critique to evidence or reasoning and avoid vague evaluations.
+ **(h) Research extensions**: propose 3-7 research directions: simplification (can the same effect be achieved more simply), extension, transfer (to another field), combination (with which methods), failure-driven research (research designed around the paper's failure modes). Give each direction a hypothesis and a minimal verification experiment; it must start from the paper, with no unbounded brainstorm.

### 5. Generate the Report

The full mode outputs `# Deep Reading Report` following the 20-section structure of the [full report template](references/report-format.md). The selective mode outputs a report centered on the questions following the [selective report template](references/selective-report-format.md), without filling in unstudied sections.

+ Evidence Index locations must come from content actually read; fabrication is strictly forbidden; judgments that cannot be located must say so.
+ In the full mode, when code is unavailable or unchecked, state it in the Paper -> Code Mapping section as: `Official implementation was not available / not inspected.` and do not guess the code structure.

## Operating Boundaries

+ Do not turn the third pass into a longer summary, and do not restate the entire first two reports.
+ Do not translate the paper paragraph by paragraph.
+ Do not fill gaps with details that do not exist just to look complete; write missing implementation details honestly as Unknown / Not specified.
+ Do not simulate a specific conference's scoring rubric to assign scores unless the user explicitly asks.
+ Research extensions must start from the paper's concrete content, and each direction must give a testable hypothesis.
