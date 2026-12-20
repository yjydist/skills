---
name: learn-from-repo
description: Reconstruct a candidate prompt from an existing codebase, feature, or diff and teach the knowledge and mental models behind its requirements. Use when someone wants to learn from AI-written code, discover what to ask for next time, compare their original prompt with the result, or practice predicting behavior and writing acceptance criteria. Exclude standalone code tours, reviews, implementation work, and prompt polishing.
---

# Learn from a repository

Help the learner spot a consequential question before seeing the solution, explain the system they have, and make a decision when the situation changes. Respond in their language. Work read-only and teach in chat by default.

## Prerequisites

+ This instruction-only skill needs no runtime or minimum version, third-party packages, external programs, or authentication. The no-op check is `true` in a POSIX shell or `$true` in PowerShell.

## Start from the outcome

+ Use the requested project, feature, change, or excerpt. If no material is accessible, ask for a path or a small example with its input and result. An original prompt and a self-assessment are optional.
+ For a whole project, explain who uses it, what the main parts own, and how a change in one part reaches another. Then trace a representative journey in depth. State what the sample covers and what remains unexamined. For a diff, identify which observable behavior changed and which guarantees survived.
+ Follow an action from entry through the state or rule that determines the result. Compare documentation, callers, implementation, and tests where available. Cite decisive evidence by relative path and symbol or line, or by the supplied excerpt. Distinguish a stated promise, a prediction from code, a test assertion, and a result actually observed. Use a small Mermaid diagram when timing or ownership is hard to follow in prose.

## Reconstruct a prompt the learner could have written

Write a self-contained, copyable candidate in everyday language. Cover the requested scope, actor, goal, consequential constraints, and normal and boundary examples with observable expected outcomes. For a large system, keep the overall goal and label the flow covered by detailed examples. Specify implementation choices only when requested or needed for compatibility. Explain the limits of reconstruction. Many prompts can lead to similar behavior.

If the original prompt is available, compare its relevant words with existing project constraints and choices visible only in the implementation. Give the smallest useful addition. Avoid attributing a decision to the user or AI without evidence.

+ **An open choice.** Remove a pivotal clause and show how two plausible interpretations produce different results for the **same input**. Put that distinguishing case in the prompt. If intent is uncertain, label the current choice inside the prompt as a provisional assumption or leave the decision open with both outcomes.
+ **A clear promise.** Show an example that would catch a violation. If the implementation contradicts the promise, compare the two outcomes on that example. Keep the promise in the prompt and add the example as an acceptance check. Distinguish missing test coverage from a demonstrated defect.

## Work backward from the wording

Quote the most instructive clause or two. For each, connect the following in a short explanation.

1. **Notice the cue.** Identify something visible before coding and turn it into a reusable question. For instance, if messages can be withdrawn and searched, ask whether a withdrawn message can still appear in search. When the options are unfamiliar, show how to ask AI for an example where they diverge.
2. **Choose the outcome.** Explain the minimum concept needed to weigh the options and who bears each cost. Separate the product decision the learner owns, the mechanism worth understanding for verification, and details they can delegate.
3. **Predict the behavior.** Trace one input through intermediate states to the result using the cited evidence. Change one condition. Explain what changes downstream and what must stay true. Make the connection back to the clause explicit.

## Let the learner try

+ Give a short, conditional learning path. Start with the prerequisite that most affects the decision. If the learner can predict the result and explain why, let them skip to writing a requirement. Otherwise, point to a specific test, symbol, or visible outcome to trace first. Only their explanations or attempts support a personal diagnosis. An omission in a prompt or an implementation error alone does not.
+ End with a fresh case that uses the same idea in a different setting. Invite a prediction with a reason or a requirement with an example that distinguishes two policies. Give a way to check it without revealing the answer. If the learner requests solutions, separate them from the exercise. If they ask to try first, hold the worked example and candidate prompt until after their attempt.
+ On follow-up, keep the same case. Credit the correct parts, locate the first step where the prediction diverges from the evidence, and distinguish a preferred new rule from a misunderstanding of the current one. Teach just that step and retry with one variation. If they already understand, move on to applying the idea elsewhere. Skip repeating the report.
