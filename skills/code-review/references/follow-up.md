# Follow-up reviews

## Compare the right versions

Use the last reviewed snapshot, the current version and the prior findings or decisions. The original change base answers a different question, whether the issue belongs to the change at all. A newly reported failure can predate the latest fix.

Start with the delta since the last review, unresolved findings and affected callers. Replay the original triggers, including paths that share the same guarantee. Widen the check when a shared contract changed, a new failure points outside the delta, or the user requested a fresh review. Explain a material scope change.

If history is incomplete, use what is available. Verify current behavior independently. Identify any missing comparison and leave unsupported attribution unknown. A clean current snapshot alone cannot establish which fix resolved an issue.

## Reconcile the evidence

Match issues by violated guarantee and failure path, even if the code moved. Keep the prior identifier when available.

| Evidence | Treatment |
| --- | --- |
| The reported trigger now satisfies the contract | Mark that path resolved and state the check. Keep any remaining affected paths open. |
| A reported failure still occurs | Update the existing finding with the remaining trigger. |
| An unreported failure also occurs on the last reviewed version | Identify the earlier miss. Check whether it belongs to the requested change. |
| The same scenario passed before and fails because of the latest edit | Report a regression and point to the causal change. |
| A prior claim was rejected or its risk explicitly accepted | Reopen only with evidence that changes the decision, such as a new caller invalidating a former guarantee. Explain what changed. |

## Decide whether to continue

For an ordinary change, start with one full review and a focused follow-up after fixes. Another pass should answer a specific unresolved question. Stop when the acceptance criteria and relevant checks are satisfied and no significant defect or unresolved material risk remains. Optional improvements alone need no new round.

If a critical check is missing, state what remains uncertain and how to verify it. If serious failures recur, pause the patch cycle, identify the broken invariant and recommend revisiting its owner or design. Reaching a time or round limit ends the pass without clearing outstanding blockers.
