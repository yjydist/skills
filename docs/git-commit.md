# git-commit 使用文档

在目标仓库中显式调用 `$git-commit` 即可, 无需参数. **本次调用会直接创建本地提交**, 范围包括已暂存的改动, 未暂存的改动和所有未被忽略的新文件. 即使已经暂存了部分文件, 其余改动也会一起分析. 技能自行决定提交次数, 不先展示计划或逐条请求确认.

## 使用前提

+ 将 [SKILL.md](../skills/git-commit/SKILL.md) 放在客户端的 `git-commit/` 目录中. 只需要 Git, 不限定最低版本, 可用 `git --version` 检查. 无需额外运行时, 第三方包或远程认证.
+ 在目标仓库中运行 `git rev-parse --is-inside-work-tree` 应返回 `true`. 创建提交需要本地写入权限. 用 `git var GIT_AUTHOR_IDENT` 和 `git var GIT_COMMITTER_IDENT` 检查身份, 并满足该仓库的检查, 钩子和签名要求.

## 调用边界

只有用户在当前消息中明确要求运行该技能才算调用. 一般性的“帮我提交”, 询问用法, 引用示例或此前的调用均不触发. 仅需拆分建议或提交消息草案时, 直接提出需求即可.

+ [Claude Code](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill) 可用 `/git-commit` 调用. 入口中的 `user-invocable: true` 和 `disable-model-invocation: true` 允许用户调用并禁止模型自行调用.
+ [Codex](https://learn.chatgpt.com/docs/build-skills#optional-metadata) 可用 `$git-commit` 调用. 本仓库保留单文件形式, 通过描述和正文约束触发. 若需客户端强制关闭隐式调用, 可在部署时另建 `git-commit/agents/openai.yaml`, 将 `policy.allow_implicit_invocation` 设为 `false`.

这两个入口字段是客户端扩展. 其他工具可能忽略它们或拒绝加载文件. 此时应使用客户端提供的显式调用设置, 并遵守正文中的调用限制.

## 提交示例

假设解析器修复已暂存, 回归测试是新文件, 安装指南中还改了一个无关的错别字. 调用一次后, 修复和测试会一起提交, 错别字单独提交. 如果指南的改动也是为了说明本次修复, 三者可以合成一条提交.

技能按依赖顺序提交, 必要时把同一文件里的不同改动分开. 提交消息沿用仓库的语言和格式, 没有既定格式时使用 Conventional Commits. 完成后按顺序列出每条提交的短哈希和标题, 说明检查结果和剩余改动.

## 没有改动或遇到阻塞时

+ 没有改动时直接说明, 不创建空提交.
+ 遇到冲突, 正在进行的合并或变基, 疑似凭据, 或无法保留仅存在于暂存区的内容时, 停止并说明原因.
+ 检查或提交失败, 或出现意外改动时, 保留已成功的提交及剩余改动, 不跳过钩子. 技能不会推送, 改写历史, 丢弃改动或额外修改项目文件.
