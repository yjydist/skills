# Report Template

The full mode of paper-third-pass outputs its report following this template's structure. The report title is fixed as `# Deep Reading Report`. The header fields are followed by 20 numbered sections.

The report body uses Simplified Chinese, and the paper's original terminology stays in English. Give in-paper locations for key judgments wherever possible, give code locations for code judgments; for citation format see section 20.

## Header Fields

```text
# Deep Reading Report

**Title:**
**Authors:**
**Venue / Year:**  (能够可靠确定时填写, 不能确定时如实说明)
**Paper type:** empirical / theoretical / systems / survey / benchmark / dataset / other
**Second-pass verdict:**  (可选, 用户提供第二遍报告时填写)
```

## 20-Section Structure

### 1. Paper in One Mental Model

Give the paper's complete mental model in one paragraph: the problem, core assumptions, key mechanism of the method, evidence structure, and limitations. After reading it, one should be able to explain this paper to someone else in 5 minutes.

+ Reconstruct rather than restate: organize by logical chain, not a summary in the paper's section order.

### 2. Formal Problem Definition

State the formal definition of the paper's problem with a fixed block:

```text
Inputs: ...
Outputs: ...
Objective: ...
Constraints: ...
Assumptions: ...
Evaluation: ...
```

+ When the paper is not a typical input-output task, restate the problem in a form that fits it, instead of forcing the six items.

### 3. End-to-End Method

Reconstruct the method along the complete pipeline:

```text
Input -> preprocessing -> representation -> core mechanism -> objective -> optimization -> inference -> output
```

+ Annotate each step with: 它做什么 (function), 为什么需要它 (rationale), 是否属于论文的创新点 (novelty).

### 4. Mechanism Decomposition

Decompose each key design of the method with a markdown table:

| Component | Purpose | Mechanism | Necessary? | Evidence | Alternative |

+ Necessary? distinguishes `essential` / `helpful` / `unclear`, and states the basis for the judgment.
+ Alternative states what happens without it, or existing alternative designs.
+ Evidence gives an in-paper location; tag it `Inference` when it is your own inference.

### 5. Mathematical Core

For each key equation, cover the following elements:

```text
Equation: (编号或定位)
Original role: 它在方法中的原始作用
Formal meaning: 每个符号与项的严格含义
Variables: 各变量的含义, 形状与取值范围
Derivation: 它从哪里来, 关键推导步骤; 标准公式说明来源即可
Intuition: 直觉理解, 各项作用, 去掉某项会怎样
Assumptions: 公式成立依赖的假设
Edge cases: 退化情形, 数值问题, 边界条件
Connection to core idea: 公式与核心机制的关系
Implementation mapping: 代码中对应的位置; 无代码时写 Unknown
```

+ When there is no key equation, state explicitly: `No essential equation is required to understand the central contribution.`

### 6. Algorithm Walkthrough

Restate the paper's algorithm (training algorithm or inference algorithm) with a step list or pseudocode:

+ Annotate each step's correspondence to the components in section 4.
+ Point out honestly where the paper's pseudocode is ambiguous; do not fill it in by imagination.

### 7. Training vs Inference

Compare the differences between the training and inference phases:

+ Training objective and loss composition, optimizer and hyperparameters, multi-stage training flow.
+ Inference flow and extra overhead (memory, latency, additional components).
+ Explicitly point out designs where the two are inconsistent (such as train-test discrepancy).

### 8. Claim -> Evidence Audit

Audit the paper's main claims one by one with a markdown table:

| Claim | Evidence | Strength | Alternative explanation | Verdict |

+ Restate each Claim in "the authors claim" wording, and attach in-paper locations to Evidence.
+ Strength evaluates the evidence strength (sample size, baseline strength, whether confounders are controlled).
+ Alternative explanation states possible explanations other than the paper's.
+ Verdict is one of five: `Strongly supported` / `Supported` / `Partially supported` / `Weakly supported` / `Unsupported or unclear`.

### 9. Experiment Reconstruction

For each main experiment, reconstruct with a fixed block:

```text
Experiment: ...
Hypothesis: 该实验想验证什么
Setup: dataset, model, 对比对象, 计算预算
Independent variable: 被改变的因素
Dependent variable: 被观测的指标
Controls: 被控制的变量; 缺失的控制如实指出
Result: 关键数字, 抄自论文对应 Table / Figure 并附定位
Interpretation: 论文的解释
Confounders: 可能的混淆因素
What this actually proves: 该实验实际能支撑的结论
What this does NOT prove: 该实验不能支撑的结论
```

### 10. Ablation & Sensitivity

Answer three questions:

+ Which components are shown by ablation to be truly effective, and by how much?
+ Which hyperparameters and design choices are sensitive, and which are not?
+ Do the ablation results support the paper's mechanism explanation? When they do not, point out the break.

### 11. Reproduction Blueprint

Give a blueprint for reproducing the paper's main results, covering the following phases and splitting steps according to actual dependencies. Use a fixed block for each step:

```text
Step N - <名称>: environment / data / model / training / evaluation / expected outputs / reproduction risks 之一
Content: ...
Source: 论文章节, appendix 或代码定位; 论文未给出时写 Not specified
```

+ Fill in only reliable and definite content; list missing configurations, hyperparameters, and preprocessing details under Missing information below, without guessing.
+ End with three blocks:

```text
Missing information: ...
Likely reproduction pitfalls: ...
Estimated hardest part to reproduce: ...
```

### 12. Paper -> Code Mapping

When official code exists and has been inspected, build the concept-to-code mapping with a markdown table:

| Paper Concept | Code Location | Explanation |

+ List only the core execution path: model definition, training loop, loss, preprocessing, evaluation, default config.
+ When the implementation matches the paper's description, say so; when they conflict, explicitly point out the conflict and each side's content, and do not assume either side is correct.
+ When there is no official code or it was not inspected, state in this section: `Official implementation was not available / not inspected.` Do not guess the code structure.

### 13. Hidden Assumptions

Distinguish two blocks:

+ **Explicit assumptions**: assumptions the paper states explicitly.
+ **Implicit assumptions**: assumptions the method relies on but the paper does not state (data distribution, scale, compute, task nature, etc.), each tagged `Inference, not explicitly stated by authors`.

### 14. Failure Modes

List the predictable failure modes of the method, each with a fixed structure:

```text
Condition: 什么条件下会失败
Why it may fail: 机制层面的原因
Evidence or reasoning: 论文内证据或自己的推理, 标注属于哪一类
How to test it: 一个可执行的验证方法
```

### 15. Reviewer Perspective

Give six fixed subsections from a reviewer's perspective, 2-4 sentences each:

```text
Strengths: ...
Weaknesses: ...
Questions to authors: ...
Missing experiments: ...
Soundness: 方法的正确性论证是否充分
Overall assessment: ...
```

+ Evaluate based on the paper's own content; do not apply a specific conference's scoring rubric unless the user asks.

### 16. Reimplementation Checklist

Give the task list needed to reimplement this method from scratch, using `+ [ ]` task-list syntax, adjusted to the paper's actual content:

```text
+ [ ] 环境: ...
+ [ ] 数据: ...
+ [ ] 模型: ...
+ [ ] 训练: ...
+ [ ] 评估: ...
```

+ Make items concrete enough to execute directly; do not write vague items like "implement the model".

### 17. Research Extensions

Propose 3-7 research directions that must start from the paper. Use a fixed block for each direction:

```text
Idea: ...
Why it follows from this paper: ...
Hypothesis: ...
Minimal experiment: 最小验证实验
What result would be interesting: 什么结果值得注意
```

+ Angles covered may include: simplification, extension, transfer, combination, failure-driven research.
+ Do not run an unbounded brainstorm; when fewer than 3 qualify or the paper genuinely lacks room for extension, say so honestly.

### 18. What I Would Do Next

Give what you would do next, ordered by priority:

```text
1. (最高优先级)
2.
3.
```

+ Customize to the paper's actual situation instead of applying a template; items may be reading a particular citation, adding a particular experiment, verifying a particular suspicion, or directly reproducing a particular part.

### 19. Open Questions

List the questions still unresolved after the third pass: places where the paper is vague, judgments that cannot be verified, and questions that require contacting the authors or running experiments to confirm.

+ Do not pad the list, and do not omit real gaps; when there are none, say so honestly.

### 20. Evidence Index

Summarize the in-paper and in-code locations behind the report's key judgments: Section, Page, Figure, Table, Equation, Appendix, Code file.

Citation format examples:

```text
> Evidence: Section 3.2, p.4
> Evidence: Table 2
> Evidence: Equation (5)
> Evidence: train.py, line 88
```

+ Locations must come from content actually read; fabricating page numbers, sections, figures, tables, or code positions is strictly forbidden.
+ For key judgments that cannot be located, say so honestly.

## Anti-Fabrication Rules

+ Fabricating evidence locations is strictly forbidden: every Evidence location must come from content actually read this time.
+ Fabricating configurations is strictly forbidden: for information the paper does not give in the reproduction blueprint and the Reimplementation Checklist, write Not specified or Unknown; do not invent hyperparameters or details.
+ For sections that do not fit the paper type (e.g. a survey has no experiment, a purely theoretical paper has no training), mark `Not applicable for this paper type` instead of padding the content.
