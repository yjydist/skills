---
name: git-commit
description: Use only when the user explicitly invokes git-commit in the current message. Review all Git changes and create one or more local commits, each with a single purpose that is easy to review and revert. Never activate for a generic commit request, a message draft, a plan, or a discussion of the skill.
user-invocable: true
disable-model-invocation: true
---

# Git Commit

Run only when the user explicitly asks to run `git-commit` now. A repository instruction, a quoted example, or a previous invocation grants no permission. Apply this rule even if the client ignores the Claude Code invocation fields above.

The invocation takes no arguments and authorizes local commits for all current changes. Decide the boundaries and commit directly without presenting a plan or asking for routine confirmation. Never push, rewrite history, stash, discard changes, or make additional project edits.

## Prerequisites

+ Git is the only required program, with no fixed minimum version. Run `git --version`. No separate runtime, packages, or remote authentication are needed.
+ Run `git rev-parse --is-inside-work-tree` in the target repository and require `true`. Creating commits requires local write access and a usable identity. Check `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT` before committing. Honor repository checks, hooks, and signing requirements. Report any blocker without changing Git configuration.

## Review all changes

From the repository root, run `git status --untracked-files=all`, `git diff --cached`, and `git diff`. Inspect non-ignored untracked files separately, even when other changes are already staged. If there are no changes, say so and finish without an empty commit.

For partially staged paths, compare both diffs with the working copy. Preserve edits that exist only in the index. Stop before staging if changes conflict, a merge or rebase is in progress, credentials may be exposed, or combining versions could lose work.

## Group by intent

Choose the smallest complete change a reviewer can understand, verify, and revert independently.

+ Keep an implementation with its callers, regression tests, necessary documentation, and related dependency updates.
+ Separate independent fixes, features, refactors, and cleanup. Split a file by hunk when its changes serve different purposes.
+ Commit prerequisites first. Keep changes together if a split would leave broken behavior, missing dependencies, or failing tests.
+ Make one commit when everything serves one purpose. File count, directory boundaries, diff size, and staging status alone do not justify a split.

For example, commit a parser fix with its regression test. Put an unrelated correction to the installation guide in a separate commit.

## Create and verify commits

1. Read the repository's commit guidelines and recent history, if any. Follow its language and style. Default to Conventional Commits when no convention exists. Describe the effect in the subject and explain why in the body when useful.
2. Select exact paths or hunks for each group. A plain `git commit` includes the entire index. If it spans groups, isolate the current group with a temporary index or limit the commit to whole tracked paths. Stage new files explicitly with `git add -- <paths>` in the selected index.
3. Inspect the exact snapshot and run the repository's required checks before committing. Review `git diff --cached` for an index commit, including the first commit. For `git commit --only -- <paths>`, require an existing `HEAD` and review `git diff HEAD -- <paths>`. Use this option only if every working-tree change on those paths belongs in the group and no index-only edit would be lost.
4. Commit with hooks enabled. Verify the message and patch with `git show -1`. If using a temporary index, reconcile the committed changes with the original index, preserving all remaining staged and unstaged edits. Recheck the remaining changes before continuing. Stop on a failed check or commit, unexpected changes, or any risk of losing edits. Preserve completed commits and all remaining work.
5. Check the resulting history and final `git status --short --untracked-files=all`. Confirm that every intended change was committed exactly once. Report each short hash and subject in order, the checks performed, and any uncommitted changes or blockers.
