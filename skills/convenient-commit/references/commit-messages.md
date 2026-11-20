# Commit Message Guide

Use when drafting or checking commit messages. The message helps later readers understand the purpose, result and necessary background of a change; the concrete wording should be supported by the actual diff.

## Language and Format

Follow, in order: the user's explicit requirement, explicit repository conventions, consistent historical practice. Read repository instructions, commit-check configuration and recent full messages, and judge language, type, scope naming and body habits at the same time. This guide and its explanations use English and its example commit messages use Simplified Chinese; the language of the actual message still follows the above order.

When there is no explicit convention and the history is not enough to form consistent practice, use Chinese Conventional Commits by default:

```text
<类型>(<范围>): <标题>

<有解释价值时补充的正文>

<确有需要的尾注>
```

The scope, body and footers may all be omitted. Follow the repository's length limits and do not additionally apply a uniform 50/72-character limit. Follow the [Conventional Commits specification](https://www.conventionalcommits.org/zh-hans/v1.0.0/) for the structure and the breaking-change marker.

## Type, Scope and Title

Choose the type by the main purpose, not mechanically by the extensions of the files touched. The table below lists common choices; repositories may define other types:

| Type | Main purpose |
| --- | --- |
| `feat` | New capability or behavior |
| `fix` | Fix a defect in existing behavior |
| `refactor` | Structural adjustment that keeps existing behavior |
| `perf` | Improve performance |
| `test` | Add or adjust tests independently |
| `docs` | Improve documentation |
| `style` | Formatting change that does not alter behavior |
| `build` | Adjust the build system or dependencies |
| `ci` | Adjust the continuous integration flow |
| `chore` | Maintenance work not expressible by a more specific type |
| `revert` | Revert the change of an existing commit |

A fix and its regression tests usually remain one `fix` commit. Do not split a complete change just to use several types, and do not use `chore` to hide a mixed purpose that is hard to explain.

The scope may be omitted. Use stable module names that already exist in the repository and avoid stringing several directories or filenames into a scope.

The title describes the main object and result with a concrete action, concise enough to be understood on its own in a commit list. Usually do not add a trailing period. Avoid descriptions such as update, optimize or fix issue that cannot locate the change, and avoid unproven performance or reliability claims.

| Vague title | Specific title supported by the corresponding diff |
| --- | --- |
| `chore: 优化代码` | `refactor(parser): 合并重复的日期解析分支` |
| `fix: 修复问题` | `fix(auth): 拒绝已过期的刷新令牌` |
| `docs: 更新文件` | `docs(install): 补充离线安装步骤` |

## Body and Footers

For a simple change already explained by the title, write only the title. When the reason, trade-offs or impact cannot be understood directly from the title and diff, add a body after a blank line. Explain as actually needed:

+ The previous behavior or limitation, what triggered the problem, and why the change is needed.
+ The behavioral difference before and after, the chosen approach, and the important trade-offs for judging impact.
+ Compatibility impact, applicable scope, and the migration steps callers need.

The body adds information the title does not express; do not repeat the file list or retell the implementation line by line. Do not force the same sections to be filled every time. Do not state reasons, issue numbers or effects as facts when they cannot be confirmed from the user's description, the code or validation results. When missing information would affect the commit boundary or the judgment of correctness, clarify first.

Validation results usually go in the final report. When the repository requires them or the results help understand the change, they may be written into the body, but they must match the checks actually run; do not write added tests as tests that already pass.

For a breaking change, mark it with a `!` before the colon or a `BREAKING CHANGE:` footer, or both. State the incompatible points and necessary migration explicitly. Footers such as issue references should cite only confirmed numbers and real relationships; do not add them out of thin air.

## Examples and Writing the Message

The examples below assume the diff actually contains the described change. When only drafting a message, output the message text and do not run commit commands; use the message-writing examples only after committing is authorized and the staged snapshot has been validated.

### Simple Change, Title Only

```text
docs(install): 补充离线安装步骤
```

### Complex Fix Explaining the Previous Problem and the Behavior Change

For multi-line messages, use a quoted heredoc with `git commit -F -` to preserve real newlines and avoid shell expansion:

```bash
git commit -F - <<'EOF'
fix(auth): 拒绝已过期的刷新令牌

刷新接口原先只检查签名, 已过期但签名有效的令牌仍可换取新令牌.

在签名校验后检查过期时间, 将刚好到期的令牌也视为过期,
并保留原有错误响应格式. 补充刚好到期和已经过期的回归用例.
EOF
```

Use real newlines and do not write the literal `\n` as a newline in the message. Do not splice a message containing backticks or `$()` into a shell string that performs expansion. A single-line message can also be written this way.

### Breaking Change Explaining Migration

```text
feat(api)!: 改用游标分页

为持续更新的列表提供稳定翻页, 请求参数由 offset 改为 cursor.

BREAKING CHANGE: 分页接口不再接受 offset, 调用方需传入上次响应的 next_cursor 作为 cursor.
```

## Message Checklist

Check these while verifying the staged snapshot in the main workflow:

+ Whether the title accurately describes the main result of this commit, and whether the type and scope match that result.
+ Whether the body is necessary, and whether the stated reason, effect and validation claims are supported.
+ Whether the compatibility impact is fully expressed, and whether the message format and line breaks follow the convention.

After committing, use the full-message check in the main workflow to confirm what was actually written, including the title, body and footers. When a hook rewrites the message or the actual scope changes, re-check; do not check only the short title.
