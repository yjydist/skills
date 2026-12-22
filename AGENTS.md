# Skill 编写规范

+ 每个技能以 `skills/<name>/SKILL.md` 为入口. 名称用小写字母和数字, 单词间用连字符. 优先完善已有技能, 避免职责重叠.
+ 文件开头使用 YAML frontmatter. `name` 与目录名一致, `description` 用英文写清用途和触发条件.
+ 正文写清所需输入, 执行步骤和交付结果. 只写实际需要的依赖, 权限和限制.
+ 简单技能只需 `SKILL.md`. 按需将参考资料放入 `references/`, 脚本放入 `scripts/`, 模板和素材放入 `assets/`. 在入口中用相对路径说明何时使用.
+ `skills/` 下的 Markdown 用英文, `README.md`, `AGENTS.md` 和 `docs/` 用简体中文. 无序列表用 `+`, 任务列表用 `+ [ ]` 或 `+ [x]`. 代码保留原语法.
+ 在 [README](README.md) 中列出技能入口和简介. 需要额外说明或示例时再写 `docs/<name>.md` 并附链接. 改名或删除时同步更新引用.
