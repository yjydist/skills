# Labels and Sub-Issues Guide

The commands below are needed only in creation mode. `HOST`, `OWNER`, and `REPO` come from the same target already confirmed by the main flow, and all numbers are interpreted within that repository.

## Reading and Matching Labels

Read all existing labels with pagination; do not judge that a label does not exist from a default list result that returns only 30 items:

```bash
gh api --hostname HOST --paginate 'repos/OWNER/REPO/labels?per_page=100' --jq '.[] | {name,description,color}'
```

The matching order is exact same name, synonymous name, then semantic equivalence expressed in the description. For example, `bug` or `fix` means a fix, `enhancement` or `feature` means an improvement, and `idea`, `proposal`, or `rfc` means a proposal. Each issue has at most one type label; use other labels such as module or priority only when their meaning is clear.

Consider creating a new label only when no equivalent label is found. Use lowercase English names that follow the repository style, with a purpose description. The default colors are fix `d73a4a`, enhancement `a2eeef`, and idea `d4c5f9`. When a label with the same name exists but its meaning does not match, do not change or misuse it; explain this in the draft.

## Checking Permissions by Operation

`viewerPermission` is a hint about the repository role and does not mean the token has all required permissions. Check it together with the authentication information and the target repository settings; do not probe permissions with trial write operations.

| Operation | Standard Repository Role Requirement |
| --- | --- |
| Create an issue | The Read role can create issues; do not refuse merely because Write is missing |
| Apply existing labels | Triage or higher |
| Create a new label | Write or higher |
| Add a sub-issue | Triage or higher |

Also consider the token's Issues write permission and repository restrictions. When read-only information cannot determine this, state it honestly and do not treat the role as a guarantee that the operation will succeed. If only plain issues can be created, explicitly propose in the draft confirmation a plan without labels or without parent-child relationships; do not degrade silently.

Permission references: [repository roles](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization), [sub-issue permissions](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues).

## Creating Labels and Sub-Issues

Execute only write operations that have already been confirmed. Example of creating a label:

```bash
gh label create NAME --repo HOST/OWNER/REPO --color d73a4a --description "标签用途"
```

First read the local capabilities; do not probe with a failing create command:

```bash
gh issue create --help
```

When the help includes `--parent`, use it to create and link the sub-issue:

```bash
gh issue create --repo HOST/OWNER/REPO --title "标题" --body-file /path/to/body.md --parent PARENT_NUMBER
```

When `--parent` is not supported, first create the sub-issue with a plain `gh issue create`, record the returned number, then read the internal id and attach it:

```bash
gh issue create --repo HOST/OWNER/REPO --title "标题" --body-file /path/to/body.md
gh api --hostname HOST repos/OWNER/REPO/issues/CHILD_NUMBER --jq .id
gh api --hostname HOST --method POST repos/OWNER/REPO/issues/PARENT_NUMBER/sub_issues -F sub_issue_id=CHILD_ID
```

+ Add `--label` to the create commands as the confirmed draft requires; a label omitted from an example does not mean it may be discarded.
+ `CHILD_ID` is the integer id actually obtained in the previous step; do not substitute the issue number. The parent object must be an issue, not a PR.
+ GitHub supports at most 100 sub-issues per parent issue and at most 8 levels of nesting. Enterprise instances also need to consider what the actual version supports.
+ When capabilities are insufficient, explain this before confirmation. Permission, API, or linking failures during execution do not trigger a degradation that rewrites the parent body.

## Verification and Partial Failures

Read all sub-issues of each parent issue and verify the links against the returned numbers and URLs:

```bash
gh api --hostname HOST --paginate 'repos/OWNER/REPO/issues/PARENT_NUMBER/sub_issues?per_page=100' --jq '.[] | {number,html_url}'
```

+ Created successfully but linking failed: report the URLs of both the parent and the child and the reason for the failure, mark the sub-issue as not attached, and do not recreate it or automatically modify the parent body.
+ Command failed but a URL was returned: first read the actual issue and linking state; do not equate a non-zero exit code with no write having occurred.
+ 403 or 422: report the error and stop subsequent dependent operations. When labeling fails, do not change it to unlabeled creation on your own.
+ Network interruption leaves the state unknown: verify read-only first; when you cannot confirm, list it as unconfirmed and do not automatically retry write operations.
+ A highly similar issue already exists: provide the link in the draft for the user to decide, and do not automatically append to the existing issue.
