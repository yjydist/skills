# Commit Boundary Guide

Use when handling mixed changes, when boundaries are hard to judge, or when hunk staging is needed in a non-interactive environment. Judge whether a split reduces the cost of understanding while keeping each commit logically complete.

## Split or Merge

| Decision | When it applies | Handling |
| --- | --- | --- |
| Split | There are independent purposes that can be explained, validated and reviewed separately | Group by purpose, then order by dependency |
| Merge | A fragment has no independent meaning, or the same behavior can only be judged across several diffs | Keep the complete change and its necessary companions |
| Keep | It is already one coherent change and splitting only adds navigation and explanation cost | Keep the current boundary; do not keep splitting to satisfy a line-count or file-count requirement |

When reviewing each commit, use its parent commit as context. Later commits may rely on completed preparation work; there is no requirement that every commit be arbitrarily reorderable or `cherry-pick`ed alone. Earlier commits must be understandable and verifiable without reading future repairs.

Pure refactors or mechanical changes that can be explained and validated independently are usually kept separate from behavior changes. Adding passing characterization tests for existing behavior can also serve as a preparation commit for a later refactor. Tiny helper functions or local adjustments that only serve the current implementation need not be split out forcibly.

## Five Boundary Examples

### 1. Fixing One Boundary Condition

Change the boundary check, update the affected call sites, and add a regression test.

Keep one commit. The implementation and the test complete this fix together; do not split them just because they span files, and do not split them into a condition change and a test addition that patch each other up.

### 2. Refactor First, Then Add Behavior

First extract the duplicated parsing logic, keeping behavior unchanged and existing tests passing; then support the new input format and add tests.

This may be two commits. The first completes a verifiable refactor and the second depends on it to add behavior. If the extraction is only a few local lines of the new behavior with no independent value, keep it in the same commit.

### 3. Interface and Caller Change Together

Change the interface field and update the types, callers and related tests at the same time.

Usually keep one commit and do not mechanically split it into server, types and client. If there are separately verifiable backward-compatibility steps, you may first add compatibility support, then migrate the callers, and finally remove the old path. Every step must stay complete and must not leave an intermediate state with a broken interface.

### 4. New Feature Carrying Whole-File Formatting

Add a cache feature and reformat the whole module at the same time.

Keep the cache logic and its tests together. Leave unrelated formatting in the working tree, or commit it separately within the authorized scope while preserving the user's existing changes. A small formatting adjustment that directly serves this code needs no separate commit. When it cannot be separated reliably, re-check the plan rather than manufacturing a boundary by discarding content.

### 5. One Larger Feature

First look for behavior increments that each hold on their own and can be validated, for example supporting one input first and then extending to another.

Do not mechanically split into defining types, adding empty implementations, wiring up call sites and adding tests. When no reasonable intermediate state exists, keep the complete change and explain why. Independent configuration, documentation or maintenance changes are still judged by their own purpose and are not merged automatically just because they belong to the same large task.

## Non-Interactive Hunk Staging

Use only when committing or staging is already authorized and the ownership of existing staged content has been confirmed. A successful patch application only shows that it can be written into the index; it does not mean the commit boundary is complete or that validation passes.

1. Use `git diff -- <路径>` to read the unstaged diff relative to the current index, and also confirm the already staged part with `git diff --cached -- <路径>`. Choose the hunks the current purpose needs from the real diff and do not rewrite content from memory.
2. Write the selected patch into a temporary file outside the repository. Keep the file header, context and correct hunk line counts. When splitting one hunk, make sure the patch is based on the current index and that the resulting file still has complete meaning.
3. Read the patch content to confirm it carries no unrelated changes, then check and apply the same patch. The variables below should point to the temporary patch file actually created, and be executed in order, applying only after the check succeeds:

```bash
git apply --cached --check -- "$commit_patch"
git apply --cached -- "$commit_patch"
```

4. Verify the selected and the remaining content separately with `git diff --cached -- <路径>` and `git diff -- <路径>`, then return to the main workflow to check the full staged snapshot. If the index changes after the check, regenerate and check the patch.

+ `git apply --cached` changes only the index and does not modify the working-tree files. Do not drop `--cached` and retry, or the user's working tree would be modified.
+ When the check fails, re-confirm the current index and the patch context; do not force-apply or discard the remaining changes to make the error go away.
+ Untracked files do not appear in a plain `git diff`. When a whole file belongs to the current commit, stage it directly by path; when it really must be split, construct a new-file patch containing `new file mode`, `--- /dev/null` and the correct target path, and check its content and file mode. Do not mark every untracked file indiscriminately just to obtain a diff.
+ When unrelated content is already staged, applying only the selected patch does not isolate it. Still follow the main workflow's requirement to protect existing staged content; when it cannot be isolated safely, report the blocker.
