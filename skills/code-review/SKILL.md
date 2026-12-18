---
name: code-review
description: Review code, diffs, pull requests and local changes for actionable defects and regressions. Use for a code review, triage of review findings, or a follow-up to verify fixes and decide whether another pass is warranted. Leave design proposals, implementation and routine self-checks to the development workflow.
---

# Code Review

Assess the requested behavior and give the author enough evidence to act. A review alone leaves the code unchanged. If the user also requested fixes, finish collecting and checking findings on the same version before editing.

## Prerequisites

+ This instruction-only skill requires no runtime or minimum version, third-party packages, external programs, or authentication. The no-op check is `true` in a POSIX shell or `$true` in PowerShell.

Use the target project's prerequisites for any checks you run. A supplied snippet or diff can be reviewed directly.

## Choose the scope

1. Identify the requested scope, applicable contract, and version under review. For a change, compare with its base and focus on defects introduced or exposed by the change. Distinguish unrelated pre-existing behavior. For a standalone snippet, assess current behavior without inventing a history.
2. For a re-review, a disputed finding, or a decision to stop iterating, use [Follow-up reviews](references/follow-up.md) to choose the comparison and reconcile earlier decisions.
3. Trace a representative call through the affected paths, including unchanged callers that depend on the result. For consequential changes, examine failure, cancellation, state ownership and compatibility where relevant. If independent reviewers are available, split complex work by risk on the same snapshot. Otherwise check those risks in separate passes. Recheck affected conclusions if the snapshot changes.

## Challenge each candidate

+ Establish a reachable input or event sequence, the expected behavior and its source, and the observable consequence. Prefer a focused reproducer or a decisive trace through the code.
+ Try to disprove the claim. Check caller guarantees, earlier guards, recovery paths, existing tests and intentional contract changes. Discard contradicted claims. If a material assumption remains open, name the missing evidence and the smallest check that would settle it.
+ Trace the violated rule across related paths in scope. Combine symptoms that share a cause and remedy, preserving each affected location and outcome. Keep independently fixable failures separate. Multiple reviewers agreeing cannot substitute for evidence.

## Deliver the review

Lead with confirmed findings ordered by impact. For each, identify the file and line or symbol, trigger, violated guarantee, effect, and smallest effective remedy or regression check. Anchor a diff finding to the change that caused it, even if the symptom appears elsewhere.

Separate material open questions from confirmed defects. Keep optional improvements nonblocking and omit style preferences unless requested or required by the project. Say when no finding is supported. State what was actually checked and any limits that affect the conclusion. A clean pass covers only the behavior examined.

When fixes are in scope, address the shared cause, preserve unrelated edits and add a focused regression test where feasible. Verify the original failure and the changed paths using the [follow-up procedure](references/follow-up.md). Report any remaining blockers.
