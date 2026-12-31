---
name: architecture-docs
description: Create, update, or audit a project's architecture documentation against its codebase. Use to write an initial architecture overview, sync docs/architecture.md after structural changes, or check for drift between documentation and implementation.
---

# Architecture Docs

Help a new contributor locate the modules involved in a change, understand how they interact, and identify the constraints they must preserve.

## Choose the task

Read the project instructions and any existing architecture overview. Use the path the user specifies. Otherwise, reuse the project's established location or default to `docs/architecture.md`.

+ **Create.** Trace the current system and write a concise overview. If one already exists, build on it and preserve accurate content.
+ **Update.** Start from the requested change or diff. Check which responsibilities, dependencies, runtime boundaries, data flows, or constraints changed. Edit only the affected text, links, and diagrams. If the overview is missing, create it for a material architectural change. Skip edits when the relevant description is still accurate.
+ **Audit.** On request, compare the overview with the implementation. Report only architectural discrepancies and important omissions. Leave unrelated code defects to code review. Keep files unchanged unless fixes were also requested. If the overview is missing, report that gap.

## Trace the evidence

Follow representative operations from entry points through module interfaces to storage or external systems. Check runtime wiring, configuration, and tests where they determine which path is active. For an update, follow the affected relationships beyond the changed files.

Describe what runs today. Keep proposals separate and label material inferences. Treat an observed pattern as a constraint only when the project explicitly requires or enforces it. Give reasons only when supported by evidence. If code conflicts with a documented rule, flag the discrepancy with evidence from both sides. Preserve the rule unless a change to it is confirmed.

## Write and verify

Default to Simplified Chinese with half-width punctuation unless the user or project specifies otherwise. Choose the topics that clarify this system, giving priority to relationships that are hard to see in a single file.

+ Define the system's purpose and boundaries. Explain the major runtime components and the role of key technologies.
+ Map module responsibilities to stable source paths. Show which interfaces cross boundaries, the direction of dependencies, and where important constraints apply.
+ Where useful, trace a critical flow, including who owns and writes shared data, when it becomes visible, and how consistency is maintained.

Link to relevant OpenSpec specifications, change designs, or architecture decision records (ADRs) for details. Leave command syntax and troubleshooting to usage guides. Skip directory inventories, API catalogs, and schema dumps. Use Mermaid when it makes a relationship or sequence easier to follow.

Check paths, links, and diagram arrows against the code and prose. Report the file and what changed, or explain why no edit was needed.

For an audit, pair each finding with a document section, source path or symbol, and suggested correction. State the scope checked and any unresolved questions, even when no drift was found.
