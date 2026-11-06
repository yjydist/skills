---
name: to-github-issue
description: Summarize tasks, bugs, and ideas discussed in the current session into GitHub issue drafts without requiring repository access or gh authentication, and create issues or sub-issues via gh after confirming the target repository, labels, and drafts. Use when turning session discussions or todos into GitHub issue drafts or creating GitHub issues.
---

# 会话待办转 GitHub issue

把当前会话中的真实讨论整理成可执行的 issue. 每条对应一个明确目的, 标签优先复用目标仓库约定, 不虚构需求或把自己的推测当成用户结论.

## 前提条件

下面的 gh 与认证两项仅创建模式需要. 仅整理草稿不需要 GitHub CLI, 也不需要目标仓库或任何认证, 本节不阻断草稿交付.

+ 运行时: 无. 检查: `true`; 以状态 0 退出表示本项没有需要检测的运行时.
+ 第三方依赖: 无. 检查: `true`; 以状态 0 退出表示本项没有需要安装或导入的包.
+ 外部程序: GitHub CLI, 仅创建模式需要. 检查: `gh --version`; 命令不存在或状态非零按缺失处理. 未安装时由执行者按目标平台给出安装方式, 不自动安装系统程序.
+ 认证: 目标主机的 GitHub 认证, 仅创建模式需要. 必须是目标主机的认证, 而不是其他主机或 `github.com` 的默认认证. 检查: `gh auth status --hostname HOST`; 状态非零按缺少认证处理. 目标主机要等用户指定或从 origin 读取后才能确定, 因此本项检查紧跟 `git remote get-url origin` 执行, 命令见步骤 2.
+ 上述两项任一项不满足时停止创建, 不继续整理待创建内容. 报告按五段给出: 缺少项, 检测结果, 要求, 修复命令, 影响. 报告后询问用户选择修复后继续, 改为仅交付草稿或终止; 用户选择草稿时说明草稿未创建的原因, 未选择前不继续, 不默认降级.
+ 检查命令按 POSIX shell (sh/bash) 编写, 其中的 `git` 与 `gh` 命令在各平台一致. 以 `true` 作为检查命令的条目表示该项无要求, 在不支持 `true` 的 shell 中直接视为通过.

## 工作流程

### 1. 选择模式并收集内容

+ 仅草稿: 直接整理会话, 不要求 Git 仓库, gh 或认证, 跳过 "前提条件" 节的检查. 已有可靠仓库信息时可以采用, 否则将目标仓库和标签标为待确定, 不阻塞草稿交付.
+ 创建: 先完成 "前提条件" 节的检查, 全部通过后再整理内容并完成步骤 2 的只读检查, 最后集中展示完整草稿确认. 目标主机未知时, 先按步骤 2 的方式取得 `HOST`, 再检查该项认证. 未通过时停止创建, 按前提条件节报告缺少项并等待用户选择, 用户选择改为草稿时按其要求交付并说明未创建的原因. 用户已批准同一目标和同一版本草稿时沿用授权, 不重复确认; 实质调整的部分才需重新确认.
+ 请求不包含创建意图时, 默认只交付草稿. session 中没有可归纳的内容时直接说明.

从会话提取明确待办, 被延后的问题和用户认可的改进方向. 去重, 合并同一目的, 按 fix, enhancement, idea 区分问题性质. 需要正文结构或拆分依据时读取 [issue 撰写指南](references/issue-drafting.md).

仅在用户要求时扫描代码中的 TODO/FIXME. 不单独要求确认原始清单, 把信息缺口和可疑推测放入草稿一起核对.

### 2. 创建前的只读检查

仅创建模式需要本步骤. 用户明确指定的仓库优先; 未指定时从当前仓库的 origin 获取目标. 无仓库或 remote 时询问目标, 不猜测.

```bash
git remote get-url origin
gh auth status --hostname HOST
gh repo view HOST/OWNER/REPO --json nameWithOwner,viewerPermission,hasIssuesEnabled,isArchived
```

+ 确定 `HOST`, `OWNER`, `REPO` 后用于后续所有仓库命令. 用户只给 `OWNER/REPO` 时默认 `github.com`; 企业实例使用实际主机. `gh repo view` 通过位置参数指定仓库, 其他仓库命令使用 `--repo HOST/OWNER/REPO`, API 使用 `--hostname HOST` 和明确的仓库路径.
+ 仓库归档或未启用 Issues 时停止创建. 认证和网络检查失败时报告原因, 可保留已整理的草稿.
+ 仅本地 checkout 确实对应目标仓库时读取其中的 `.github/ISSUE_TEMPLATE/`; 否则通过目标仓库的只读 API 读取模板. 不把其他仓库的模板套到目标仓库.
+ 完整读取已有标签, 按实际操作检查权限, 并提前检查子 issue 创建方式. 具体命令和权限边界见 [标签与子 issue 指南](references/labels-and-sub-issues.md).
+ 创建任何标签或 issue 前先查重, 同时检查开放和关闭的记录:

```bash
gh issue list --repo HOST/OWNER/REPO --state all --search "关键词" --limit 100 --json number,title,state,url
```

若结果达到上限, 缩小关键词或继续查询, 不声称已完整排除重复. 将相似 issue 的链接和状态放入草稿确认中, 由用户决定是否仍创建; 不把已关闭等同于可自动重新建单.

### 3. 展示完整草稿并集中确认

每条展示类型, 标题, 完整正文, 目标仓库, 已有或计划新建的标签, 父子关系及待确认项. 标签权限不足时先说明实际可行的方案, 不创建后再静默丢掉标签.

仅草稿模式交付到此结束. 创建模式在写入前取得对这批具体草稿的确认, 包括新标签和重复 issue 的处理. 不将整个会话的泛泛认可当成对尚未展示草稿的批准.

### 4. 创建并记录结果

+ 依次创建已确认的新标签, 父 issue 或独立 issue, 最后创建子 issue 并挂接. 使用 [标签与子 issue 指南](references/labels-and-sub-issues.md) 的能力检查和命令.
+ 标题作为独立参数传入, 正文保存到临时文件, 通过 `--body-file` 传入; 不把原文拼进会展开反引号或 `$()` 的 shell 字符串.
+ 每次写操作后记录实际返回的编号和 URL. 命令失败或超时时先只读核对是否已创建, 不盲目重试产生重复条目.
+ 创建返回 403 或 422, 或子 issue 挂接失败时停止后续依赖操作, 汇报已完成和失败的部分. 不自动修改父正文, 不回滚删除已创建的 issue, 不自动换一种写操作尝试绕过失败.

### 5. 核对并汇报

对每个已创建的 issue 显式使用同一目标仓库核对正文, 标签和 URL:

```bash
gh issue view NUMBER --repo HOST/OWNER/REPO --json number,title,body,labels,url
```

存在父子关系时, 使用指南中的只读 API 核对真实挂接结果. 对照批准的草稿报告编号, 链接, 实际标签和父子关系. 未确认的结果写为未确认, 挂接失败的子 issue 写为已创建但未挂接, 不把部分成功报成完整完成.

## 操作边界

+ 只创建已确认的新 issue 和新标签, 以及本轮草稿已确认的父子关系. 不修改, 关闭, 重开或评论已有 issue, 不自动补写父 issue 正文.
+ 不设置 assignee, milestone 或 project, 除非用户明确要求. 不重命名, 改色或删除已有标签.
+ 不把密钥, 访问令牌或未公开的内部地址写入 issue. 不顺手追加会话之外的需求.
