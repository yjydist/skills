# Design red flags

Use a symptom to form a question. Trace a concrete path and identify who pays the cost. Then look for evidence against the finding. Which contract, test, or caller would break if the suspected problem were removed? Keep a justified boundary. If a risk depends on an unverified assumption, state what would confirm it.

| Symptom | What to check | Possible improvement |
| --- | --- | --- |
| Shallow module or excessive abstraction | Does using a helper require learning nearly every detail of its implementation? | Fold it into its owner or let it handle a complete operation. |
| Information leakage | Would a private representation change force edits in unrelated callers? | Move interpretation behind the module that owns the representation. |
| Temporal decomposition | Do separate read, validate, and write stages all encode the same format rules? | Keep the rules in one format module even if processing remains staged. |
| Overexposure | Must ordinary callers configure a rare case or know internal tuning values? | Provide a safe default and reserve explicit choices for callers that need them. |
| Pass-through method or variable | Does a layer merely relay arguments? Would removing it drop authorization, translation, or a compatibility guarantee? | Remove empty forwarding or supply the dependency where it is used. Preserve real boundary checks. |
| Repetition and change amplification | Does changing one policy require matching edits in several places? Could the policies legitimately differ? | Centralize only the shared decision. |
| General and special logic mixed | Does a reusable mechanism branch on a particular screen, customer, or workflow? | Move that choice to the policy owner and pass the mechanism the decision it needs. |
| Growing special cases | Do callers repeat checks for empty, missing, or already completed states? | Define outcomes for those states once. Keep distinctions that affect correctness. |
| Conjoined methods | Can a caller safely use one method without reading the other or remembering an undocumented sequence? | Combine inseparable steps or model the valid states explicitly. |
| Hard to name or describe | Does a name like `process` hide several independent responsibilities? | State the observable outcome and separate responsibilities that change independently. |
| Comment repeats code | Would deleting the comment lose any guarantee or rationale? | Document the constraint or reason that the code cannot convey. |
| Nonobvious code or inconsistency | Do similar operations silently use different units, ordering, or failure conventions? | Use domain names, align semantics, or make the necessary difference visible. |
| Dependency cycle | Does each module need the other's internals to initialize or change? | Locate the shared decision and give it one owner. |
| Hidden state | Does a test pass alone but fail after a different call or under concurrency? | Make ownership, lifetime, and cleanup explicit. Recheck the failing sequence. |

## Calibrate a finding

Suppose a client continues while `items` is nonempty.

+ **Confirmed defect.** The service allows empty pages with a continuation token. Identify the loop, show how it skips later records, and test an empty intermediate page followed by a record.
+ **Open question.** The contract is silent and the examples show only full pages. Check the provider or fixtures before claiming data loss.
+ **No finding.** The service guarantees that an empty page is terminal. The loop satisfies that contract. Avoid adding speculative handling.
