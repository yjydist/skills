# Issue Drafting Guide

This document explains how to turn discussions in a session into issues: information sources, deduplication and merging, type classification, title and body conventions, and when to split sub-issues.

## Information Sources and Collection

Issue material in a session usually appears in the following places:

+ Requirements the user states explicitly: "记得修一下", "这里以后要支持", "把这个记下来".
+ Bugs deferred during discussion: the user pointed out a problem but the current task did not handle it, or the fix was moved out of this round's scope.
+ Approaches that were shelved or simplified: paths bypassed to finish the task first, such as "先用硬编码顶替" and "这块错误处理后面再补".
+ Problem descriptions the user endorses: something both sides confirmed exists in discussion but that was not implemented in this change.

When reviewing, distinguish three levels: what the user said explicitly, what was implicitly endorsed in discussion, and what you inferred yourself. The first two may go into the list; the third must be marked as speculation and confirmed with the user, and must not be written as a conclusion.

## Deduplication and Merging

+ When the same problem is mentioned several times from different angles in a session, merge it into one entry and keep the most complete statement.
+ Merge multiple symptoms of the same root cause into one issue and list each symptom in the body.
+ The basis for merging is "fixing it once solves all of them". Keep two symptoms with different fix approaches separate.
+ After merging, note in the body which discussion points in the session the information came from, so the user can check.

## Type Classification

| Type | Criteria | Example |
| --- | --- | --- |
| fix | Existing behavior does not match expectations, with a clear erroneous symptom | 重试逻辑在超时后仍继续请求 |
| enhancement | The existing function works, but there is a clear improvement direction | 配置项缺少校验, 非法值静默通过 |
| idea | No clear problem yet; an idea for the next step | 支持 导出为 CSV 的可能性 |

For edge cases, classify by the tendency of the user's wording; when the user has no tendency, problems that have occurred are classified as fix, and ideas that have not occurred as idea. The type determines the default label; existing repository labels take precedence.

## Title Conventions

+ Specific enough to be understood on its own; it should be clear what needs to be done without the session context.
+ Start with the symptom or goal, not with the discussion process. Write "分页参数为 0 时返回全部数据", not "今天讨论的那个分页问题".
+ Do not stack multiple topics in one title. One issue, one topic; put anything that does not fit in the body.

## Body Structure

Recommended structure:

```markdown
## 背景

<问题或想法来自哪次讨论, 简述当时的上下文.>

## 问题 / 目标

<fix 写当前错误表现和触发条件; enhancement 和 idea 写期望达到的状态.>

## 建议方案

<session 中讨论过的处理思路. 没有讨论过方案时写 "方案待定", 不编造.>
```

Handling when information is insufficient:

+ When key information such as trigger conditions or expected behavior is missing, add a line at the end of the corresponding subsection: `> 待确认: <缺什么>`.
+ It is also acceptable to list several information gaps together in a "待确认" (to be confirmed) section at the end of the body, keeping the style consistent within one issue.
+ Items marked 待确认 (to be confirmed) must also be flagged to the user when the draft is shown; fill in on the spot anything the user can supply.

## Sub-Issue Split Criteria

The criterion is "contains multiple independently executable and independently acceptable work items", not a word-count or line-count threshold.

Consider splitting when any of the following signals holds:

+ The body lists more than 3 independent subtasks that belong to different modules.
+ Different subitems would clearly form different PRs, handled by different people or at different times.
+ The parent issue describes a direction or goal, and the concrete work needs to be carried out item by item.

When none holds, keep a single issue and express the subitems in the body with a task list (`+ [ ]`). After splitting, the parent issue states the overall goal and acceptance criteria, each sub-issue carries only one work item, and the parent issue body explains the split relationship.
