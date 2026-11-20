---
name: to-github-issue
description: Summarize tasks, bugs, and ideas discussed in the current session into GitHub issue drafts without requiring repository access or gh authentication, and create issues or sub-issues via gh after confirming the target repository, labels, and drafts. Use when turning session discussions or todos into GitHub issue drafts or creating GitHub issues.
---

# Turning Session Todos into GitHub Issues

Turn the real discussions in the current session into actionable issues. Each one corresponds to one clear purpose; prefer reusing the target repository's label conventions, and do not invent requirements or treat your own speculation as the user's conclusion.

## Prerequisites

The gh and authentication items below are needed only in creation mode. Organizing drafts alone requires neither the GitHub CLI nor a target repository or any authentication, and this section does not block draft delivery.

+ Runtime: none. Check: `true`; exiting with status 0 means this item has no runtime to check.
+ Third-party dependencies: none. Check: `true`; exiting with status 0 means this item has no packages to install or import.
+ External programs: GitHub CLI, needed only in creation mode. Check: `gh --version`; treat a missing command or a non-zero status as missing. When it is not installed, the executor provides the installation method for the target platform and does not install system programs automatically.
+ Authentication: GitHub authentication for the target host, needed only in creation mode. It must be the target host's authentication, not another host's or `github.com`'s default authentication. Check: `gh auth status --hostname HOST`; a non-zero status is treated as missing authentication. The target host can only be determined after the user specifies it or it is read from origin, so this check runs right after `git remote get-url origin`; see step 2 for the command.
+ If either of the two items above is not satisfied, stop creating and do not continue organizing content to be created. Report in five sections: 缺少项 (missing items), 检测结果 (check results), 要求 (requirements), 修复命令 (fix commands), 影响 (impact). After the report, ask the user to choose between fixing and continuing, delivering drafts only, or terminating; when the user chooses drafts, explain why no draft was created. Do not continue before the user chooses, and do not degrade by default.
+ Write check commands for a POSIX shell (sh/bash); the `git` and `gh` commands in them are the same across platforms. An entry whose check command is `true` means that item has no requirement, and shells that do not support `true` treat it as passing.

## Workflow

### 1. Choose a Mode and Gather Content

+ Draft only: organize the session directly; no Git repository, gh, or authentication is required, and skip the checks in the "Prerequisites" section. When reliable repository information already exists, use it; otherwise mark the target repository and labels as to be determined and do not block draft delivery.
+ Create: first complete the checks in the "Prerequisites" section, then organize the content once all of them pass and finish the read-only checks in step 2, and finally show the complete draft for confirmation in one place. When the target host is unknown, first obtain `HOST` as described in step 2, then check that item's authentication. If it does not pass, stop creating, report the missing items as the Prerequisites section requires, and wait for the user's choice; when the user switches to drafts, deliver as requested and explain why nothing was created. When the user has already approved the same target and the same version of the draft, reuse that authorization and do not confirm again; only substantively adjusted parts need re-confirmation.
+ When the request contains no intent to create, deliver drafts only by default. When the session has nothing to summarize, say so directly.

Extract explicit todos, deferred problems, and user-endorsed improvement directions from the session. Deduplicate, merge items with the same purpose, and classify the nature of each problem as fix, enhancement, or idea. When you need the body structure or the basis for splitting, read the [issue drafting guide](references/issue-drafting.md).

Scan code for TODO/FIXME only when the user asks. Do not ask for confirmation of the raw list separately; put information gaps and suspicious speculation into the draft and check them together.

### 2. Read-Only Checks Before Creating

This step is needed only in creation mode. A repository the user explicitly names takes precedence; when none is named, get the target from the current repository's origin. When there is no repository or remote, ask for the target; do not guess.

```bash
git remote get-url origin
gh auth status --hostname HOST
gh repo view HOST/OWNER/REPO --json nameWithOwner,viewerPermission,hasIssuesEnabled,isArchived
```

+ After determining `HOST`, `OWNER`, and `REPO`, use them for all later repository commands. When the user gives only `OWNER/REPO`, default to `github.com`; enterprise instances use the actual host. `gh repo view` takes the repository as a positional argument, other repository commands use `--repo HOST/OWNER/REPO`, and API calls use `--hostname HOST` with an explicit repository path.
+ Stop creating when the repository is archived or Issues are not enabled. When authentication or network checks fail, report the reason; you may keep the drafts already organized.
+ Read `.github/ISSUE_TEMPLATE/` from the local checkout only when it really corresponds to the target repository; otherwise read the templates through the target repository's read-only API. Do not apply another repository's templates to the target repository.
+ Read all existing labels completely, check permissions against the actual operations, and check how sub-issues are created in advance. See the [labels and sub-issues guide](references/labels-and-sub-issues.md) for the exact commands and permission boundaries.
+ Before creating any label or issue, check for duplicates, covering both open and closed records:

```bash
gh issue list --repo HOST/OWNER/REPO --state all --search "关键词" --limit 100 --json number,title,state,url
```

If the results reach the limit, narrow the keyword or keep querying, and do not claim duplicates have been fully excluded. Put the links and states of similar issues into the draft confirmation and let the user decide whether to create anyway; do not treat closed as automatically re-creatable.

### 3. Show the Complete Draft and Confirm in One Place

For each entry show the type, title, full body, target repository, existing or planned labels, parent-child relationships, and items to be confirmed. When label permissions are insufficient, explain the actually feasible plan first; do not silently drop labels after creating.

Draft-only mode delivery ends here. Creation mode obtains confirmation of this specific batch of drafts before writing, including new labels and the handling of duplicate issues. Do not treat general approval of the whole session as approval of drafts that have not been shown.

### 4. Create and Record Results

+ Create confirmed new labels, then parent or standalone issues in order, and finally create sub-issues and attach them. Use the capability checks and commands in the [labels and sub-issues guide](references/labels-and-sub-issues.md).
+ Pass the title as a separate argument, save the body to a temporary file, and pass it via `--body-file`; do not splice the raw text into a shell string that expands backticks or `$()`.
+ After each write operation, record the number and URL actually returned. When a command fails or times out, first verify read-only whether the item was already created; do not retry blindly and produce duplicate entries.
+ When creation returns 403 or 422, or sub-issue attachment fails, stop subsequent dependent operations and report what was completed and what failed. Do not modify the parent body automatically, do not roll back and delete created issues, and do not automatically try another write operation to work around the failure.

### 5. Verify and Report

For each created issue, explicitly verify the body, labels, and URL against the same target repository:

```bash
gh issue view NUMBER --repo HOST/OWNER/REPO --json number,title,body,labels,url
```

When parent-child relationships exist, use the read-only API in the guide to verify the actual attachment result. Report numbers, links, actual labels, and parent-child relationships against the approved draft. Write unconfirmed results as unconfirmed and a sub-issue whose attachment failed as created but not attached; do not report partial success as complete.

## Operating Boundaries

+ Create only confirmed new issues and new labels, and the parent-child relationships confirmed in this round's draft. Do not modify, close, reopen, or comment on existing issues, and do not automatically fill in the parent issue body.
+ Do not set assignee, milestone, or project unless the user explicitly asks. Do not rename, recolor, or delete existing labels.
+ Do not write secrets, access tokens, or unpublished internal addresses into issues. Do not casually append requirements beyond the session.
