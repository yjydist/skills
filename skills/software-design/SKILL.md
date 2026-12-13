---
name: software-design
description: Design, implement, and review software changes. Use for architecture and public API decisions, feature development, bug fixes, refactoring, and code review. Diagnose complexity across callers, compare module boundaries, decide whether to introduce an abstraction, and preserve error semantics and compatibility. Exclude visual layout, commit planning, and standalone definitions of programming terms.
---

# Software Design

Apply John Ousterhout's *A Philosophy of Software Design* to the requested work. Minimize the total effort to understand, change, and verify the system, including the work every caller must do. Treat correctness, reliability, security, data integrity, and the project's explicit constraints as requirements. Adopt a pattern only when it makes the system simpler.

## Prerequisites

+ This instruction-only skill requires no runtime or minimum version, third-party packages, external programs, or authentication. The no-op check is `true` in a POSIX shell or `$true` in PowerShell.

Use the target project's own prerequisites and commands for any builds or tests.

## Establish the contract and choose the depth

1. Identify the requested outcome and the behavior that must stay stable. For design advice or review alone, leave files unchanged.
2. Read the applicable project rules. Trace a representative use from the caller through the implementation to its effects. Check other callers, tests, existing helpers, and local edits before changing code. For a new system, work from concrete usage examples.
3. Choose the depth internally by impact, reversibility, and cost of failure. Give high risk precedence. Reassess as you discover callers or constraints. Ask only if missing information materially changes the decision.

| Depth | Use when | Work to do |
| --- | --- | --- |
| Deep | A public contract, shared invariant, architectural boundary, or costly failure is at stake, even in a one-line diff. | Do the Standard checks, design consequential decisions twice, and check compatibility, recovery, and migration where applicable. |
| Lightweight | The change is local, reversible, and follows a proven pattern with no wider contract impact. | Reuse the pattern and verify affected behavior. Skip the design comparison and extra reporting. |
| Standard | Other work, including features and refactors that change how modules share a decision or manage state. | Diagnose complexity before and after, define the contract, and check for design red flags. |

## Diagnose complexity and justify abstractions

For Standard and Deep work, use [Design principles](references/design-principles.md). Trace one realistic change and one typical call. Identify which modules must change together, what callers must remember, and what dependencies or assumptions are easy to miss. Keep these same scenarios for verification.

Before adding an interface, class, module, option, or layer, identify the concrete problem with direct use. What knowledge would the abstraction hide? What work disappears, what new concepts must callers learn, and what would be lost if it were removed? Keep the simpler design unless the benefit pays for the extra machinery. Similar code can implement independent policies.

When deciding whether to merge similar code, expose a low-level operation, or leave a design alone, consult the relevant [worked examples](references/design-examples.md).

## Design it twice

Use this comparison for consequential decisions at Deep scope. A review can assess the proposed change against the current behavior without designing a replacement system.

1. Start with the current design or its smallest compatible extension. Consider how the system might look if it had supported the requirement from the start.
2. Compare at least two viable designs that differ in ownership, interface, or failure behavior. Count the baseline only if it meets the requirements. If a hard constraint rules out every alternative, explain it instead of inventing a weak contender.
3. Walk the same caller, failure, and future change through each candidate. Compare caller obligations, hidden details, affected modules, migration, and ongoing cost. Give each option its strongest case.
4. Find a drawback of the preferred option and a concrete condition that would favor another. Choose the simplest reliable solution, including keeping the current design when it wins. State the decisive trade-off briefly. Record lasting cross-module decisions in the project's existing design notes when implementing them.

## Carry out the request

+ **Design advice.** Show the proposed boundary, a typical call, failure behavior, and the trade-off. Identify any migration or verification needed. Mark assumptions that the available code cannot confirm.
+ **Implementation or refactoring.** Draft the interface comment before implementing a nontrivial contract. Change the module that owns the rule. Update affected callers, tests, and documentation together. Preserve unrelated edits. Keep existing external behavior unless the request explicitly changes it.
+ **Bug fix.** Reproduce the failure or trace it to a violated invariant. Check every path using the faulty rule. Fix it at its source and add a regression test that distinguishes the old and new behavior where feasible.
+ **Code review.** Use [Design red flags](references/design-red-flags.md) to investigate concrete problems. Lead with findings ordered by impact. Give the location, triggering scenario, consequence, and smallest effective remedy. Separate open questions from confirmed findings. If none are supported, say so.

## Verify before delivery

For a proposal, walk the examples through the contract. For code changes, use project checks to exercise observable behavior in the normal case, at relevant boundaries, and on likely failure paths.

For Standard and Deep work, replay the original scenarios against the proposal or diff. Compare affected modules, caller knowledge, and hidden assumptions. If complexity merely moved, revisit the boundary or explain the guarantee that justifies it. Check [design red flags](references/design-red-flags.md) for evidence of regressions. Remove additions that deliver no observable benefit or necessary guarantee.

Report the outcome, material trade-offs, verification actually performed, and remaining risks. Name blocked checks and what they leave uncertain. Keep the depth selection and routine checklists internal.
