---
name: convenient-commit
description: Plan logical, reviewable Git commit boundaries, draft and validate commit messages, and create Git commits within the authorized scope. Use when committing code, splitting commits, organizing uncommitted changes, drafting commit messages (including Conventional Commits), or planning commit boundaries during development.
---

# Convenient Commits

Use the smallest complete logical change as the commit unit, so that commit messages accurately explain the purpose and result of a change and reduce the reviewer's cost of understanding.

## Prerequisites

+ Runtime: none. Check: `true`; exit status 0 means this item has no runtime to detect.
+ Third-party dependencies: none. Check: `true`; exit status 0 means this item has no packages to install or import.
+ External programs: Git, with no minimum version. The `git status`, `git diff`, `git add`, `git commit` and similar commands used by this skill are long-stable interfaces, so there is no version threshold to rely on. Check: `git --version`; treat a missing command or a non-zero status as missing. This command does not read repository files and is independent of the current working directory.
+ Access and write permission for the target repository: no mechanical check command. Local write permission on the target repository is needed only when committing, or splitting and committing; a request that only plans a split or drafts messages does not require write permission. Committing must also satisfy the validation environment the target repository itself requires (commit hooks, lint or test scripts); those requirements are determined in step 1 when reading repository instructions, contribution guides, and commit and test conventions, and are outside the mechanical checks in this section.
+ Check commands are written for a POSIX shell (sh/bash); the `git` commands in them behave the same on every platform. An entry whose check command is `true` means the item has no requirement; on a shell that does not support `true`, treat it as passing.
+ When any mechanical check item is not satisfied, stop committing and produce no commit record; report in five sections: 缺少项 (missing items), 检测结果 (check results), 要求 (requirements), 修复命令 (fix command), 影响 (impact). This rule does not apply when only planning or only drafting messages. After reporting, ask the user to choose between fixing and then continuing, authorized degradation, or termination; when no degradation path exists, offer only repair and termination, and do not continue before the user chooses and do not degrade by default.

## Core Principles

+ One commit serves one clear purpose. The implementation, call sites, tests that directly verify the behavior, and necessary documentation usually go together and may span multiple files or modules.
+ Every commit should hold on its own relative to its parent commit. It may rely on earlier complete changes and must not leave known build, type or test errors that a later commit has to repair. Special strategies explicitly requested by the user need their risks stated.
+ Interfaces and their callers that must change together, dependency declarations and lock files, and source code and generated files that the repository requires to be committed should stay consistent.
+ Draw boundaries by behavior and intent, not by mechanically splitting on files, technical layers or order of operations, and do not set fixed targets for line counts, file counts or commit counts.
+ Do not mix in unrelated formatting, renames, refactors, dependency upgrades or incidental fixes. A tiny adjustment that only serves the current change does not need a separate commit.

## Workflow

### 1. Confirm Authorization and Current State

Read the applicable repository instructions, contribution guides, and commit and test conventions, and follow higher-priority instructions.

Choose the execution scope according to the user's request:

| Request | Execution scope | Deliverable |
| --- | --- | --- |
| Only plan a split or review boundaries | Read-only inspection of the relevant diff, grouped per step 2, without staging or committing | Commit order, drafted titles, grouping rationale and validation suggestions |
| Only draft or check messages | Read-only inspection of the diff the user specified, reading the commit-message guide, without staging or committing | Message drafts or revision suggestions supported by an actual diff |
| Commit, or split and commit | Complete the following steps within the authorized scope, without asking for confirmation again for each routine commit | Actual commit records, validation results and remaining changes |

When the user asks for a feature but has not authorized committing, organize the changes with the core principles and do not create commits on your own. When only drafting messages, first determine whether the described object is the index, all uncommitted changes, or a specified range; clarify only when the request cannot decide this and it would change the meaning of the message.

Read-only inspect the current branch, working tree, index, untracked files and recent full commit messages. You may use:

```bash
git status --short --branch
git diff
git diff --cached
git ls-files --others --exclude-standard
git log -10 --format='%h%n%B'
```

Choose check commands according to the task scope. When the repository has no commits yet, state that there is no history to follow and do not treat a failing `git log` as a content error. Distinguish the user's existing changes, this round's changes, and the authorized scope. Untracked files need separate inspection; existing changes do not imply authorization to commit them. Read only relevant content and do not dump sensitive files indiscriminately. On unresolved conflicts or an in-progress merge or rebase, do not continue, terminate, or resolve it on the user's behalf without authorization.

### 2. Group by Purpose and Draft Messages

Understand all relevant diffs, group by purpose and order by dependency. When handling mixed changes or when a boundary is hard to judge, read the [commit-boundary guide](references/commit-boundaries.md).

When drafting or checking messages, read the [commit-message guide](references/commit-messages.md). Draft one concrete title for each group first and use it to test whether the purpose is single. If describing a group requires listing unrelated results, re-check the boundary.

Briefly state the commit order, including the drafted title, main scope, grouping rationale or prerequisite, and validation method for each item. One or two sentences suffice for simple tasks. Stop here when only planning; do not generate or imply real commit hashes. Continue executing when committing is authorized. When new information changes the plan, briefly state why.

### 3. Implement in Order or Stage Precisely

When both development and committing are authorized, prefer completing one complete change in order, validating and committing it, then handling the next group. For mixed changes that already exist, choose files or hunks logically; one file may belong to several commits, but the content selected each time must form a valid intermediate state.

+ When a whole file belongs to the current commit, use `git add -- <路径>` with an explicit path; when you need hunk staging and the tool supports interaction, use `git add -p -- <路径>`.
+ When hunk staging is needed in a non-interactive environment, read the [commit-boundary guide](references/commit-boundaries.md#non-interactive-hunk-staging), check the patch first, then apply it to the index.
+ Do not blindly use `git add .`, `git add -A` or `git commit -a`.
+ If splitting requires heavy manual stitching, repeated file restoration, or leaves fragile intermediate states, re-check the boundary.

**A plain `git commit` includes all staged content.** When staged content exceeds the authorized scope, isolate it safely and preserve the user's existing content and staging choices. When it cannot be isolated safely, report the specific blocker and do not clear, unstage or include it in the commit on your own.

### 4. Validate the Snapshot and Calibrate the Message

Inspect the full staged diff:

```bash
git diff --cached --stat
git diff --cached --check
git diff --cached
```

Confirm that every change serves the current purpose, that companion updates are complete, and that there is no unrelated content, credentials or temporary files. Calibrate the title and body per [Message Checklist](references/commit-messages.md#message-checklist); when the scope does not match, adjust the message or the commit boundary. When there is nothing to commit, say so directly and do not create an empty commit.

Run the tests, builds, type checks or static checks relevant to the current change per repository convention, and widen the scope when necessary.

**The validated object must correspond to the snapshot being committed.** When the working tree contains code for later commits, testing the whole working tree alone does not prove that the current staged snapshot holds. Implement and validate in order, or rebuild and validate the pending snapshot in an isolated directory that does not affect the original working tree. Do not empty the working tree with destructive operations or by stashing the user's changes on your own. Each commit needs its necessary validation; a passing final state cannot substitute for validating intermediate commits.

When checks cannot run, record the unverified items and the reason. On baseline failures, use comparative evidence to separate pre-existing problems from problems introduced by this change. When necessary validation cannot be obtained, disclose the risk; if the user has not authorized committing with risk, treat the commit conditions as unmet.

### 5. Commit and Verify the Result

Write the calibrated message per the message guide. If a hook modifies files or the commit fails, re-check the diff and validation results. Include in the retry only corrections that serve the current purpose and are within the authorized scope; do not blindly stage everything the hook produced. When it cannot be fixed within the current scope, report the blocker and do not bypass the failure or report a failed attempt as committed.

After committing, verify the full message, the actual change and the remaining working-tree state:

```bash
git log -1 --format='%h%n%B'
git show --format= --stat --patch HEAD
git status --short
```

Report the actual short hashes, titles, individual purposes and validation results in commit order, and state any checks not run, remaining changes and blockers.

## Operating Boundaries

+ By default create only new local commits. Creating a commit does not imply authorization to push.
+ Without explicit authorization, do not run `amend`, `rebase`, `squash`, history rewriting or force pushes. Splitting already committed history needs separate authorization.
+ Do not stash, discard or overwrite the user's changes on your own, and do not use destructive operations such as `git reset --hard` or `git clean` to organize commits.
+ Do not automatically change Git identity, signing, hooks or repository configuration, and do not bypass checks with `--no-verify`.
+ Do not commit private keys, access tokens or other credentials. Leave unrelated problems as they are and mention them only when necessary.
