# code-review 与 software-design 触发对照

复跑时从仓库 `skills/*/SKILL.md` 提取每个技能的 `name` 和 `description`, 只把候选列表和请求列交给一个独立会话. 逐条选择最合适的技能或无, 记录有竞争的候选. 变更描述后重跑整表.

2026-12-18 使用仓库内 12 个候选完成一次独立判断. 结果与预期一致, 未报告歧义. 这项检查不涉及客户端的自动加载机制或用户级指令.

| 请求 | 预期 | 判断依据 | 本次选择 |
| --- | --- | --- | --- |
| 用 $code-review 检查工作区尚未提交的变更, 按影响列出缺陷. | code-review | 显式指定, 工作区改动 | code-review |
| Review 这个 PR. | code-review | 现有 PR 的审查结论 | code-review |
| 这份 diff 会不会让老客户端把失败当成功? 给出触发路径, 先别改. | code-review | 核实具体变更的回归 | code-review |
| 有人说缓存会读到旧值, 帮我对照代码核实这条审查意见. | code-review | 核查已有审查意见 | code-review |
| 对照上次的版本和问题清单, 复核我刚修的地方, 还要再审一轮吗? | code-review | 修复复核与停止判断 | code-review |
| 看看下面这段代码有什么实际缺陷, 没问题就直说. | code-review | 独立片段的代码审查 | code-review |
| 用 $software-design 比较两套公共导出接口, 只给方案. | software-design | 显式指定, 接口设计 | software-design |
| 评审这份架构草案, 缓存应该归谁管? | software-design | 方案取舍和职责归属 | software-design |
| 修复刚才确认的翻页丢数据问题, 补回归测试. | software-design | 已知缺陷的修复 | software-design |
| 把同步导入重构成支持断点续传的接口, 要兼容原调用方. | software-design | 重构和兼容性 | software-design |
| 给报表增加暂停状态, 实现后自测. | software-design | 功能开发与常规自测 | software-design |
| 根据当前 diff 规划提交边界并拟提交消息. | convenient-commit | 交付提交计划和消息 | convenient-commit |
| 审查这个 SKILL.md 的描述和触发条件. | skill-creator | 审查技能本身 | skill-creator |
| 什么是增量审查? | 无 | 术语解释 | 无 |
| 把这条 review 评论翻译成英文. | 无 | 一次性翻译 | 无 |
