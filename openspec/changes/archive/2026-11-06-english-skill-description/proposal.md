# Proposal

## Why

仓库当前的 [AGENTS.md](../../../AGENTS.md) 与 `skill-creator` 规范要求 `SKILL.md` frontmatter 的 `description` 使用简体中文 ("使用与用户一致的语言"), 仓库内全部 9 个存量 skill 的 `description` 也均以中文编写. 主流 Agent 宿主环境 (如 Claude Code, Cursor, OMP 等) 的系统提示词与路由上下文以英文为主, 且外部工具自带的 skill (如 OpenSpec 系列 skill) 均采用英文 `description`; 将 skill 的 `description` 统一改为使用 English 作为自然语言, 能让所有 skill 在同一语言空间内参与路由匹配, 提升跨客户端触发稳定性并消除规范分歧.

## What Changes

+ 修改 [AGENTS.md](../../../AGENTS.md) 的 `## 文档与格式` 与 `## 变更检查`: 保持 skill 正文及配套文档 (`SKILL.md` 正文, `references/`, `docs/`, `README.md`) 使用简体中文和 ASCII 标点, 但明确规定 `SKILL.md` frontmatter 的 `description` 使用 English 作为自然语言.
+ 修改 `skill-creator` 的规范与文档 (`openspec/specs/skill-creator/spec.md`, `skills/skill-creator/SKILL.md`, `skills/skill-creator/references/spec.md`, `skills/skill-creator/references/writing.md`, `docs/skill-creator.md`):
  + 将 `Requirement: 描述作为触发规则` 中对 `description` 的语言要求从"使用与用户一致的语言"改为"使用 English 作为自然语言", 说明即使目标用户的日常请求为中文或中英混用, `description` 仍以英文说明做什么与何时使用, 并覆盖请求对应的具体对象, 动作或格式词.
  + 将 `references/spec.md` 与 `references/writing.md` 中的描述公式及 `description` 正反例更新为英文示例.
  + 保持触发语料 (正例与负例) 使用真实用户请求语言 (如中文口语请求), 用于检验英文 `description` 对真实请求的跨语言触发命中与同级竞争区分度.
+ 保持 `skills/skill-creator/scripts/validate_skill.mjs` 的机械校验边界不变: 仅校验 Agent Skills 官方标准约束 (`description` 非空字符串且长度不超过 1024 字符), 不对自然语言字符集做机械阻断.
+ 将仓库现有的 9 个 skill (`convenient-commit`, `mentor-profile`, `paper-first-pass`, `paper-second-pass`, `paper-third-pass`, `skill-creator`, `swiss-grid-design`, `to-github-issue`, `weekly-report`) 的 `SKILL.md` frontmatter `description` 全部改写为符合触发规则的英文.

## Capabilities

### New Capabilities

无.

### Modified Capabilities

+ `skill-creator`: 修改 `Requirement: 描述作为触发规则`, 将 `description` 的自然语言要求从"使用与用户一致的语言"改为"使用 English 作为自然语言", 并明确英文 `description` 与真实用户请求语言触发语料的衔接规则.

## Impact

+ `AGENTS.md`: 更新 `## 文档与格式` 与 `## 变更检查` 中关于 `description` 语言的维护要求.
+ `skills/skill-creator/SKILL.md`, `skills/skill-creator/references/spec.md`, `skills/skill-creator/references/writing.md`, `docs/skill-creator.md`: 同步更新 `description` 语言要求, 描述公式, 正反例与触发语料说明.
+ 9 个存量 skill 的入口文件 (`skills/convenient-commit/SKILL.md`, `skills/mentor-profile/SKILL.md`, `skills/paper-first-pass/SKILL.md`, `skills/paper-second-pass/SKILL.md`, `skills/paper-third-pass/SKILL.md`, `skills/skill-creator/SKILL.md`, `skills/swiss-grid-design/SKILL.md`, `skills/to-github-issue/SKILL.md`, `skills/weekly-report/SKILL.md`): frontmatter `description` 改写为英文.
+ `tests/skill_creator/`: 按需同步测试断言中的文档契约检查, `scripts/validate_skill.mjs` 逻辑不变.
+ `README.md` 与 `docs/*.md` (除 `docs/skill-creator.md` 涉及 `description` 规则的说明外): 保持简体中文不变.
