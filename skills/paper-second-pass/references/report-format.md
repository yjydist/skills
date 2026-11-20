# Report Template

Every paper-second-pass execution outputs a report following this template's structure. The report title is fixed as `# Second-Pass Reading Report`. The header fields are followed by 16 numbered sections.

The report body uses Simplified Chinese, and paper terminology keeps its original English wording. For key judgments, give evidence locations inside the paper wherever possible; see Section 16 for the citation format.

## Header Fields

```text
# Second-Pass Reading Report

**Title:**
**Authors:**
**Venue / Year:**  (能够可靠确定时填写, 不能确定时如实说明)
**Paper type:** empirical / theoretical / systems / survey / benchmark / dataset / other
**First-pass verdict:**  (可选, 用户提供第一遍报告时填写)
```

## 16-Section Structure

### 1. Executive Understanding

Rebuild the paper according to the logic chain in 5-10 sentences, covering the following stages:

```text
Problem -> Gap -> Idea -> Method -> Evidence -> Result
```

+ At least one sentence per stage; do not summarize paragraph by paragraph or expand details.
+ In the Result part, write only the most important results; leave details to Section 8.

### 2. Problem Formulation

Explain how the paper formalizes the problem using a fixed block of subsections:

```text
Given: ...
Goal: ...
Constraints: ...
Evaluation criterion: ...
```

+ When the paper is not a typical input-output task, restate the problem in a form that suits it instead of forcing the four items.
+ Distinguish the setup the paper explicitly gives from your own added understanding.

### 3. Method Mental Model

Give an explanation that takes 30 seconds to read first, then the detailed flow:

```text
30-second explanation:
...

Detailed flow:
...
```

+ For each step of the Detailed flow, explain what it does, why it is needed, and whether it is part of the paper's innovation.
+ Cover the mandatory questions from step 3 of the skill: Inputs / Outputs, Components, Data flow, Training / Optimization, Inference, Key innovation.
+ When comparing with the baseline, use a structural comparison, for example `A -> B -> C` vs `A -> X -> B -> C`, and point out the differing step.

### 4. Core Components

List the truly important components in a markdown table, keeping only the rows necessary to understand the method and not enumerating every module:

| Component | Function | Why needed | Novel? | Evidence |

+ The Novel? column distinguishes `new` / `existing` / `adapted`; mark it truthfully when uncertain.
+ The Evidence column gives the location inside the paper; see Section 16 for the citation format.

### 5. Key Equations

List only the key equations that support the central contribution; each equation answers five elements:

```text
Equation: (编号或定位)
Purpose: 它想计算什么
Variables: 各变量的含义
Intuition: 直觉理解, 各项作用, 去掉某项会怎样
Connection to core idea: 与核心 idea 的关系
```

+ For standard equations, explaining their source and their role in this method is enough; do not derive them line by line.
+ When there is no key equation, explicitly write: `No essential equation is required to understand the central contribution.`

### 6. What Is Actually New?

Use three fixed blocks to separate combination from innovation:

```text
Known ingredients:
...

New combination:
...

Potentially novel contribution:
...
```

+ When the method merely combines existing techniques, say so directly and do not inflate it.
+ In Potentially novel contribution, use wording such as `作者声称` ("the authors claim") to mark this as the authors' claim.

### 7. Experiment -> Claim Map

Use a markdown table to map major claims to the experiments that support them, without omitting any major claim:

| Author Claim | Supporting Experiment | Result | Does it support the claim? | Caveat |

+ In Author Claim, use `作者声称` ("the authors claim") wording; paraphrase without adding.
+ In Result, copy from the corresponding Table or Figure in the paper and attach the location.
+ In Does it support the claim?, distinguish `fully supported` / `partially supported` / `not supported` and explain the reason.
+ In Caveat, write confounders (compute, data, parameter count), metric choices, and other reservations.

### 8. Most Important Results

List the 3-5 most important results, each including:

+ Figure / Table location
+ The comparison target (which baseline or setting it is compared with)
+ Specific numbers, which must be copied from the corresponding Table in the paper with the location attached, not recalled from memory or rewritten as a summary
+ Whether the result is actually important, and why
+ caveat

### 9. Ablation Analysis

Answer three questions:

+ Which components are shown by ablation to be truly effective, and by how much?
+ Which design choices have limited impact or are not sufficiently validated?
+ Do the ablation results support the paper's mechanism explanation? When they do not, point out the break.

### 10. Assumptions

Distinguish explicit assumptions from inferred assumptions:

+ Explicit assumptions: assumptions the paper states clearly.
+ Inferred assumptions: assumptions the method relies on but the paper does not state; mark each one with `Inference, not explicitly stated by authors`.

### 11. Limitations and Failure Modes

Use three fixed blocks; the three blocks have different natures and must not be mixed:

```text
Authors acknowledge:
...

Observed from the paper:
...

Potential failure modes:
...
```

+ The first block is the limitation the authors themselves acknowledge.
+ The second block is problems observable from the paper's experiments and text, with evidence locations attached.
+ The third block is your own inference and must not be written as fact.

### 12. Cost / Trade-offs

Explain the method's costs and trade-offs along the following dimensions:

+ quality vs compute, data, latency, memory
+ complexity, engineering effort
+ interpretability or other sacrificed dimensions

+ Items the paper does not report must be marked truthfully as `not reported`; do not fill them in on the authors' behalf.

### 13. Strongest and Weakest Part

One paragraph each:

+ **Strongest part:** explain the paper's strongest aspect and give the reason.
+ **Weakest part:** explain the paper's weakest aspect and give the reason.

+ Bind reasons to evidence locations; do not write vague evaluations.

### 14. What I Still Don't Understand

List the unresolved understanding gaps, which may include: unclear detail, unexplained result, missing baseline, ambiguous formula, insufficient ablation.

+ Do not pad the list, and do not omit real gaps; when there are no gaps, say so truthfully.

### 15. Third-Pass Decision

Give one clear judgment:

```text
**Recommendation: DEEP READ / SELECTIVE DEEP READ / STOP**
```

Choose exactly one. `DEEP READ` corresponds to a complete third pass; `SELECTIVE DEEP READ` must specify the concrete questions and the scope of equations, experiments, or code that need checking, for the third pass's selective mode; `STOP` explains the reason for stopping, and subsequent priorities and questions may be written as not applicable rather than padded to satisfy a count. Then answer according to the applicable case:

**为什么值得 (或不值得) 第三遍:**

...

**第三遍优先级 (3-7 项):**

```text
1.
2.
3.
```

**第三遍要解决的具体问题:**

+ List concrete questions, such as the derivation of a term in some equation, the fairness of some experimental setting, or some implementation detail; do not write broad goals.

### 16. Evidence Index

Summarize the in-paper locations of the report's key judgments: Section, Page, Figure, Table, Equation, Appendix.

Citation format examples:

```text
> Evidence: Section 3.2, p.4
> Evidence: Table 2
> Evidence: Equation (5)
```

+ Locations must come from content actually read; fabricating page numbers, sections, figures, or tables is strictly forbidden.
+ For key judgments whose location cannot be given, say so truthfully.
