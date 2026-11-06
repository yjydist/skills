# Tasks

## 1. 仓库维护规范与 skill-creator 规则更新

- [x] 1.1 修改 `AGENTS.md` 的 `## 文档与格式` 与 `## 变更检查`: 将 `此要求也适用于 frontmatter 的 description` 改为规定 `SKILL.md` frontmatter 的 `description` 使用 English 作为自然语言, 并在变更检查中明确 `description` 为非空的英文用途与触发说明. 验证: 检查 `AGENTS.md` 中 `description` 相关条目均要求使用 English, 且正文其余列表符号与相对链接保持有效
- [x] 1.2 更新 `skills/skill-creator/SKILL.md`: 将 frontmatter `description` 改写为英文, 并将 `## 描述与触发` 中的 `"使用与用户一致的语言"` 改为 `"使用 English 作为自然语言"`, 说明如何覆盖用户请求中的具体对象, 动作和格式. 验证: 运行 `node skills/skill-creator/scripts/validate_skill.mjs skills/skill-creator --strict` 通过, 且正文未引入硬约束数字 (`64`, `1024`, `500`, `5000`)
- [x] 1.3 更新 `skills/skill-creator/references/spec.md` 与 `skills/skill-creator/references/writing.md`: 将 `description` 语言要求更新为使用 English, 将描述基本公式及 YAML 正反例 (PDF 处理示例与会议纪要示例) 改为英文, 同时保留中文触发语料的同级竞争测试说明. 验证: 检查两份参考文件中的 `description:` 示例均为英文且説明无矛盾, 运行 `node --test tests/skill_creator/docs_contract.test.mjs` 通过
- [x] 1.4 同步更新 `docs/skill-creator.md` 并补充文档契约断言: 检查 `docs/skill-creator.md` 中关于 `description` 与触发语料自检的说明与新规则一致, 并在 `tests/skill_creator/docs_contract.test.mjs` 中增加对仓库内 `skills/*/SKILL.md` 的 `description` 使用英文及 `skill-creator` 文档声明英文 `description` 规则的测试断言. 验证: 运行 `node --test tests/skill_creator/` 全部通过

## 2. 存量 skill 的英文 description 迁移

- [x] 2.1 将 `skills/convenient-commit/SKILL.md`, `skills/to-github-issue/SKILL.md`, `skills/swiss-grid-design/SKILL.md`, `skills/mentor-profile/SKILL.md`, `skills/weekly-report/SKILL.md` 的 frontmatter `description` 改写为符合 `design.md` 边界的英文描述. 验证: 对这 5 个目录逐一运行 `node skills/skill-creator/scripts/validate_skill.mjs <skill-dir> --strict` 均输出 `校验通过.`
- [x] 2.2 将 `skills/paper-first-pass/SKILL.md`, `skills/paper-second-pass/SKILL.md`, `skills/paper-third-pass/SKILL.md` 的 frontmatter `description` 改写为符合 `design.md` 边界的英文描述, 保持三遍阅读的触发阶梯与排除边界清晰区分. 验证: 对这 3 个目录逐一运行 `node skills/skill-creator/scripts/validate_skill.mjs <skill-dir> --strict` 均输出 `校验通过.`

## 3. 集成验证与仓库规范自查

- [x] 3.1 对全部 9 个 `skills/*` 目录运行 `validate_skill.mjs --strict`, 并运行 `node --test tests/skill_creator/` 验证全部契约与单元测试通过. 验证: 9 个 skill 严格校验退出码均为 0, 测试套件全部通过
- [x] 3.2 使用 `docs/skill-creator.md` 的 12 条触发语料对 9 个 skill 的英文 `description` 进行同级竞争复核, 并按 `AGENTS.md` 的 `## 变更检查` 核对 frontmatter, 使用文档, `README.md` 条目, 本地链接与标题锚点. 验证: 12 条语料归属无冲突且与预期一致, 所有相对链接与锚点可解析

## Workflow follow-up

- 实施并验证通过后归档本变更, 将 `specs/skill-creator/spec.md` 的增量同步至 `openspec/specs/skill-creator/spec.md`.
