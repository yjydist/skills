# Design principles

## Diagnose complexity

Pick a real change to a rule and a call that depends on it. For a new system, start with the simplest plausible implementation. Capture concrete observations for the same scenarios before and after the design change.

| Symptom | Evidence to look for | What would improve it? |
| --- | --- | --- |
| Change amplification | Which independent modules, callers, or configurations must change in lockstep when one rule changes? | A rule change stays with its owner. Callers that rely only on the stable contract keep working. |
| Cognitive load | What order, units, flags, error distinctions, or cleanup steps does a caller need to remember? | A typical call expresses the caller's intent and makes the remaining obligations visible. |
| Unknown unknowns | Which unadvertised side effect, lifetime, or dependency could a competent caller miss? Check tests, other entry points, and failure paths for surprises. | The design removes the surprise or exposes it in the contract where the caller makes the decision. |

Trace each symptom to **dependencies** or **obscurity**, often both. If two modules must agree on an internal fact, find who can own it. If essential knowledge is hard to discover, first see whether the interface can express it directly. Document any unavoidable constraint. Distinguish observed problems from unconfirmed risks.

Compare the same work on both sides of the boundary. A shorter call that silently acquires a resource can create a hidden cleanup obligation. Count the new obligation, including who must handle failure. Avoid scoring complexity by the number of files, functions, or lines.

## Deep modules and information hiding

Pick a rule that might change, such as the meaning of an absent field. Trace who reads, writes, validates, and interprets it. If changing the rule requires synchronized edits, give one module responsibility for it. Similar code that implements independent policies can evolve separately.

Judge a module's depth by how much useful behavior callers get for the concepts they must learn. Keep a format's reader and writer together when they share encoding rules. Separate an application's retention policy from the storage mechanism when each can change independently. Require a concrete benefit from each new layer, such as translating between domain operations and storage operations.

## Design from the caller

Write the common call first. Remove parameters the implementation can infer safely. Expose choices that belong to the caller, especially when they affect cost, durability, or visible behavior. Keep rare features off the common path. Aim for a somewhat general-purpose interface that fits today's callers without predicting future extensions.

## Specify the contract before coding

Draft a short interface comment in domain language. Cover the outcome, required inputs, guarantees, and any surprising side effects, ordering, ownership, or failure behavior. If the comment must explain private steps, try a different boundary.

Use the same terms in names, tests, and documentation. Name the parts of a compound result when callers could confuse them. Explain subtle implementation choices where they occur. Keep a cross-module decision in one authoritative place and point to it from the affected code.

## Make boundary behavior explicit

+ Choose semantics that cover ordinary edge cases. A request to ensure absence can succeed when an item is missing. A request to return the removed item needs a distinguishable missing outcome. Respect the existing contract.
+ Recover locally only when the module can guarantee the outcome. Bound retries and check that repeating an operation is safe. A timeout after a write may leave its outcome unknown.
+ Handle failures with the same recovery policy together. Keep diagnostics and propagate enough information for the caller to act. Stop the affected operation when its guarantees cannot be met. Never turn partial work into apparent success.
+ Give mutable state and resources a clear owner. Trace cleanup on success, failure, and cancellation. Check concurrent updates, authorization, and validation where the system accepts inputs or changes state.

## Invest where the change pays off

Use roughly 10-20% of development effort as a guide for improving the affected design. A focused change might remove a duplicated rule or document an invariant. Keep the work proportional to the risk and leave unrelated cleanup alone.

Before adding a dependency, compare existing facilities and mature alternatives on compatibility, maintenance, security, and the complexity each removes. For performance requirements, choose a representative workload, measure before and after, and keep optimization details behind the interface.
