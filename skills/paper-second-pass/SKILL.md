---
name: paper-second-pass
description: Build an accurate method mental model and experiment-to-claim evidence map for an academic paper, audit whether experiments close the logic chain without treating author claims as facts or fabricating citations, and output a structured 16-section comprehension report with third-pass reading recommendations. Use when the user has completed a first-pass read and wants a second-pass comprehension reading of a paper (PDF, arXiv page, or full text), or directly invokes this skill.
---

# Paper Second Pass Reading

Perform a second-pass comprehension reading of an academic paper: the goal is not a longer and more complete summary, but an accurate mental model of the method and an evidence map from experiments to claims. The core task is to check whether the logic chain Problem -> Assumptions -> Method -> Mechanism -> Expected effect -> Experiment -> Observation -> Claim closes, and to point out every break. This skill is downstream of paper-first-pass and serves scenarios where close reading has already been decided.

## Prerequisites

+ Runtime: none. Check: `true`; exiting with status 0 means this item has no runtime to detect.
+ Third-party dependencies: none. Check: `true`; exiting with status 0 means this item has no packages to install or import.
+ External programs and authentication: none. Check: `true`; exiting with status 0 means this item has no external programs or authentication to detect. The ability to read PDFs and fetch linked content is provided by the executing tool and does not require a specific program.
+ Check commands are written for a POSIX shell (sh/bash). An item whose check command is `true` means that item has no requirement; in a shell that does not support `true`, treat it as passed directly.

## Core Principles

+ The value of the second pass lies in the accuracy of the mental model and the evidence map, not in length. The report does not aim to be longer or more complete; quality is judged by whether the logic-chain audit is thorough.
+ The logic chain must be checked for closure: whether the method's mechanism truly points to the expected effect, and whether the experiments truly validate the claim; every break must be pointed out explicitly.
+ Word the authors' claims and your own judgments separately, and tie important conclusions to evidence locations inside the paper.
+ Do not treat outperforming as being better; confounders such as compute, data, and parameter count must be considered.
+ Distinguish correlation, empirical evidence, and causal explanation: experiments showing correlation do not mean the mechanism has been explained.
+ Math reading serves understanding: go deep only into the equations that support the central contribution; standard equations only need their source and role explained, without line-by-line derivation.
+ The first-pass report may serve as a starting point, but key judgments must be verified against the original paper; when information is missing, do not guess implementation details, and record the unresolved gap truthfully.

## Workflow

### 1. Acquire Input and Confirm Context

Accept a PDF, an arXiv page, full paper text, or another readable paper format provided by the user.

+ For link inputs, fetch the paper's original text first; when fetching fails, explain why and stop. A first-pass report alone cannot replace the original text; for non-paper input, state that this skill does not apply and stop.
+ When PDF content parsing fails, explicitly tell the user that it failed and stop; do not guess the paper's content from the title or general knowledge and keep producing a report.
+ When the user provides a first-pass report (Paper Snapshot), use it as a starting point and mark in the report that its conclusions need verification against the original text; when it is not provided, do not require running the first pass first; go straight to the second pass.

### 2. Read Within the Second-Pass Scope

Read completely within the following scope:

1. Title, Abstract
2. Introduction
3. Related Work (the parts relevant to positioning the contribution)
4. Method / Approach
5. Architecture / Algorithm
6. Core equations
7. Experiments
8. Ablation
9. Analysis / Discussion
10. Limitations
11. Conclusion
12. When necessary: appendix sections directly related to the main experiments

Explicitly out of scope (left for the third pass): deriving equations one by one, checking every proof, all implementation details, the entire appendix, and reproducing code.

### 3. Build a Mental Model of the Method

After reading, confirm that all of the following questions can be answered; when they cannot, say so truthfully rather than pretending to understand:

1. **Inputs / Outputs**: What exactly are the method's inputs and outputs?
2. **Components**: What components is the method made of, and what does each do?
3. **Data flow**: How does data flow between components, and what are the shapes and dependencies?
4. **Training / Optimization**: What is the training objective, which terms make up the loss, which parameters are optimized, and is it multi-stage?
5. **Inference**: How does inference differ from training, and what is the extra overhead?
6. **Key innovation**: Which mechanism actually changes the result, and why might it work?
7. **Difference from baseline**: What is the structural difference from the baseline? When applicable, use the structural comparison `A -> B -> C` vs `A -> X -> B -> C`.
8. **Why it might work**: What is the causal explanation at the mechanism level, and does the paper give an explanation or only correlational evidence?

### 4. Read the Key Equations

Go deep only into the key equations that support the central contribution; for each equation, answer first:

+ What is it meant to compute ( `它想计算什么` ), and what are its inputs and outputs?
+ What role does each term play ( `各项分别起什么作用, 去掉某项会怎样` )?
+ How does it relate to the core idea ( `与核心 idea 的关系` )?

For standard equations, explaining their source and their role in this method is enough; do not derive them line by line.

### 5. Audit Experiments and Map Claims

Map every major claim to the experiments that support it, checking item by item:

+ **Baselines**: Are strong baselines included, is the comparison fair, and are confounders such as budget, data, and model size controlled?
+ **Metrics**: Do the metrics really correspond to the claim, and are only favorable metrics reported?
+ **Ablations**: Which modules are truly effective, and do the ablation results support the paper's mechanism explanation?
+ **Generalization**: Do the experiments cover different datasets, model scales, tasks, or distributions?
+ **Cost**: Are data volume, FLOPs, parameter count, latency, memory, pipeline complexity, and annotation cost reported?

### 6. Generate the Report

Output `# Second-Pass Reading Report` strictly following the 16-section structure of the [report template](references/report-format.md).

+ For paper types such as theory, survey, or benchmark where items do not fit, mark them as not applicable and organize the content around the actual evidence, such as proofs, a taxonomy, or dataset evaluation, rather than forcing in training or experiment details.
+ Section 15, Third-Pass Decision, gives exactly one of `DEEP READ / SELECTIVE DEEP READ / STOP`.
+ Evidence Index locations must come from content actually read and must never be fabricated; judgments that cannot be located must say so truthfully.

## Operating Boundaries

+ Do not summarize paragraph by paragraph, and do not restate the entire first-pass report.
+ Do not do third-pass work: deriving equations one by one, checking proofs, reading all implementation details, or reproducing code.
+ Do not treat the authors' claims as facts; Limitations distinguishes three categories: acknowledged by the authors, observable from the paper, and inferred by yourself.
+ Record missing information in What I Still Don't Understand; do not guess implementation details.
+ Do not carry over the first-pass report's conclusions without verifying them against the original text.
