# Design

## Context

仓库目前存在三处与 `description` 语言直接相关的约束或内容:

1. `AGENTS.md` 的 `## 文档与格式` 规定: `skill 及配套文档的自然语言使用简体中文和 ASCII 标点, 只有必要的地方使用英语. 此要求也适用于 frontmatter 的 description.`
2. `skill-creator` 的规范与参考文件 (`openspec/specs/skill-creator/spec.md`, `skills/skill-creator/SKILL.md`, `references/spec.md`, `references/writing.md`) 要求 `description` "使用与用户一致的语言", 且给出的描述公式与正反例均为中文.
3. 仓库内 9 个用户 skill (`convenient-commit`, `mentor-profile`, `paper-first-pass`, `paper-second-pass`, `paper-third-pass`, `skill-creator`, `swiss-grid-design`, `to-github-issue`, `weekly-report`) 的 `SKILL.md` frontmatter `description` 均为中文.

按照 Agent Skills 的渐进披露机制, `description` 与 `SKILL.md` 正文承担不同职责:

```mermaid
flowchart LR
    U[用户请求<br/>中文 / 中英混用 / 英文] --> R[宿主客户端路由层<br/>仅读取所有 skill 的 name + English description]
    R -->|唯一命中目标 skill| B[激活并加载 SKILL.md 正文<br/>简体中文指令 + ASCII 标点]
    B -->|按需加载| RES[references/ 与 scripts/]
```

变更动机见 `proposal.md`, 规范层的契约变更见 `specs/skill-creator/spec.md`.

## Goals / Non-Goals

**Goals:**

+ 将 `AGENTS.md` 与 `skill-creator` 中对 `SKILL.md` frontmatter `description` 的自然语言要求统一为 English, 消除仓库维护规范与 `skill-creator` 规则之间的潜在分歧.
+ 明确跨语言触发写法: 当目标用户的日常请求为简体中文或中英混用时, 英文 `description` 如何覆盖对应的对象, 动作与格式词, 以及如何用真实语言的触发语料完成同级竞争测试.
+ 将仓库内全部 9 个存量 skill 的 `description` 改写为信息密度相当, 职责边界清晰且符合 1-1024 字符上限的英文描述.

**Non-Goals:**

+ 不改变 `SKILL.md` 正文, `references/`, `docs/*.md` 及 `README.md` (`## skills 列表` 简介) 使用简体中文与 ASCII 标点的要求.
+ 不修改 `skills/skill-creator/scripts/validate_skill.mjs` 的校验逻辑, 不在机械校验脚本中增加针对非 ASCII 或 CJK 字符的报错/警告.
+ 不修改任何 skill 的 `name`, 目录结构, 脚本实现或正文执行流程 (仅 `skills/skill-creator/SKILL.md` 的 `## 描述与触发` 小节随规则更新).

## Decisions

### 1. 按披露阶段划分语言: `description` 使用 English, 正文与配套文档保持简体中文

`description` 在会话启动时进入宿主客户端的 skill 列表, 供路由模型在未读取正文的情况下完成匹配. 主流宿主环境的系统提示词与工具描述均为英文, 统一使用英文 `description` 可减少跨语言列表中的匹配偏移. 一旦激活, 执行模型读取 `SKILL.md` 正文与 `references/`, 此时保持简体中文最贴合中文用户交互与中文交付物生成.

替代方案: 将整个 `SKILL.md` 正文也改为英文. 否决, 因为本仓库大量 skill (如 `weekly-report`, `paper-first-pass` 等) 直接规定中文输出口径与中文术语解释, 正文改英文会增加中英转换损耗并违背仓库的中文维护习惯.

### 2. 英文描述公式与中文触发语料配合

在 `skills/skill-creator/references/writing.md` 与 `references/spec.md` 中, 将基本公式更新为英文结构:

```text
<What the skill does and outputs>. Use when <user requests, objects, actions, or formats>.
```

同时明确:
+ **描述语言**: 始终使用 English 作为自然语言, 第三人称或祈使动词短语开头, 包含用户请求对应的英文具体名词, 动词, 文件格式与排除边界.
+ **触发语料语言**: 触发语料 (正例与负例) 保持使用用户的真实请求语言 (例如中文日常口语或中英混用请求). 同级竞争测试检验的是: 面对真实的中文或中英混用请求, 仅凭各 skill 的英文 `description`, 模型能否唯一命中目标 skill 并排除相邻请求与一次性常识问答.
+ **示例对齐**: `references/spec.md` (PDF 处理正反例) 与 `references/writing.md` (会议纪要整理正反例) 中的 `description` YAML 示例全部改为英文, 解释说明保持简体中文.

替代方案: 要求触发语料也必须改为英文. 否决, 因为用户实际输入是中文或中英混用, 用英文语料测试无法验证跨语言路由的真实效果.

### 3. `validate_skill.mjs` 保持官方标准校验边界

`scripts/validate_skill.mjs` 的定位是检查 Agent Skills 官方标准 (`skills-ref`) 的硬性违规 (`description` 非空字符串且 $\le 1024$ 字符). 如同 `## 前提条件` 一节属于 `skill-creator` 流程强制项但不由 `validate_skill.mjs` 报错一样, `description` 使用 English 作为自然语言属于写作与审查规范, 不写入 `validate_skill.mjs`.

理由:
1. 保持校验器与 Agent Skills 标准语义一致, 避免测试中构造中文 `description` 夹具 (`tests/skill_creator/fields.test.mjs`) 被误判为标准违规.
2. 个别领域的 skill 在英文句子中可能需要引用字面的中文专有名词或固定字段名, 硬性禁止 CJK 字符会产生误报.

### 4. 9 个存量 skill 的英文 `description` 边界划分

为保证 9 个存量 skill 在同级竞争测试中互不抢触发, 改写时保留原中文描述的全部触发条件, 交付形式与排除边界:

| Skill | 核心动作与交付物 (What) | 触发条件与边界 (When / Boundary) |
| --- | --- | --- |
| `convenient-commit` | Plan logical, reviewable Git commit boundaries, draft and validate commit messages, and create commits within authorized scope | Splitting changes, organizing uncommitted work, drafting commit messages, or planning commit boundaries |
| `mentor-profile` | Apply the advisor's visual preferences for figures and diagrams (solid-filled icons, at most 5 colors from black/white/red/orange/yellow/green/blue, uniform section colors separated by lines) | Deliverables explicitly targeting the advisor/teacher or direct invocation |
| `paper-first-pass` | Produce a visual-first, beginner-friendly first-pass paper reading report covering overview, problem, method, and contributions using concrete scenarios and analogies | User provides a paper (PDF, arXiv, or text) for zero-background understanding, first-pass reading, or literature screening; excludes full proofs, implementation, or standalone drawing |
| `paper-second-pass` | Build an accurate method mental model and experiment-to-claim evidence mapping, audit whether experiments close the logic chain, and output a 16-section deep-reading report with third-pass recommendations | User completed first-pass reading and wants a second-pass comprehension read of an academic paper |
| `paper-third-pass` | Conduct a third-pass deep reading of an academic paper, reconstructing methods, evidence, math, and optional code in a full 20-section report or selective problem-focused report | Deep verification, reproduction planning, selective deep dive into second-pass questions, or direct invocation |
| `skill-creator` | Evaluate whether a request warrants a skill under the Agent Skills standard, gather real requests, design English descriptions and trigger corpora, allocate content across `SKILL.md`/`scripts`/`references`/`assets`, scaffold directories, and run mechanical validation | Creating, improving, reviewing, or validating a skill, or asking about `SKILL.md` structure, description writing, trigger corpora, or directory validation |
| `swiss-grid-design` | Create, refine, or review visual designs for web pages, apps, dashboards, posters, slides, and documents using Swiss International Style grids, typography hierarchy, square corners, neutral palettes, and single accent color | Requests for Swiss International Style, strict grid layout, restrained typography, or direct invocation |
| `to-github-issue` | Summarize tasks, bugs, and ideas discussed in the current session into GitHub issue drafts without requiring auth, and create issues or sub-issues via `gh` after confirming target repo, labels, and drafts | Turning session discussions/todos into GitHub issue drafts or creating issues |
| `weekly-report` | Render student weekly or monthly reports into a single A4-width 300 DPI variable-height PNG and standalone Typst source file while preserving user facts verbatim and formatting entries as concise action-oriented statements | Generating a weekly or monthly report (`周报` / `月报`) or direct invocation |

## Risks / Trade-offs

+ 中文口语中的特定表达 (如"周报", "月报", "导师") 在纯英文 `description` 中若缺少直接对应词, 跨语言匹配可能弱化 → 在英文 `description` 中使用准确的英文对应词 (`weekly or monthly report`, `advisor or teacher (mentor)`), 并在需要时通过括号保留关键概念映射, 再用 `docs/skill-creator.md` 的 12 条中文触发语料逐条复核.
+ 修改 `skills/skill-creator/SKILL.md` 正文时误引入受 `tests/skill_creator/docs_contract.test.mjs` 禁止的硬约束数字 (`64`, `1024`, `500`, `5000`) 或破坏章节顺序 → `SKILL.md` 的 `## 描述与触发` 仅修改语言要求表述, 不写硬约束数字, 实施后运行 `node --test tests/skill_creator/` 验证.

## Migration Plan

1. 更新 `AGENTS.md` 中的语言与变更检查条款.
2. 更新 `skills/skill-creator/` (`SKILL.md`, `references/spec.md`, `references/writing.md`) 与 `docs/skill-creator.md`.
3. 更新其余 8 个 skill 的 `SKILL.md` frontmatter `description`.
4. 对全部 9 个 skill 运行 `node skills/skill-creator/scripts/validate_skill.mjs <skill-dir> --strict`, 并运行 `node --test tests/skill_creator/` 确认全部通过.
