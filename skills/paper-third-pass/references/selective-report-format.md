# Selective Deep-Reading Report Template

Used only for paper-third-pass's selective mode. The report body uses Simplified Chinese and keeps the necessary paper terminology. The title is `# 选择性深读报告` (Selective Deep-Reading Report); note the paper title and the sources actually read, and output the following four parts: 阅读范围 (Reading Scope), 逐问题分析 (Per-Question Analysis), 未解决问题 (Unresolved Questions), and 证据索引 (Evidence Index).

## 1. 阅读范围

+ List the concrete questions to answer this time, and state whether they come from the user or from the second pass's recommendation.
+ List the sections, equations, figures, tables, and code scope actually inspected. When code is not provided, is inaccessible, or was not inspected, state each case honestly.
+ State the scope not inspected explicitly. Read only the parts needed to resolve the questions plus necessary context; do not claim a full-paper audit was completed.

## 2. 逐问题分析

Analyze each question separately, covering the following:

+ Question and conclusion: answer the question directly; when it cannot be determined, state how far it can currently be determined.
+ Reasoning: show the necessary equation derivations, experimental comparisons, or code paths, and explain how the judgment was formed.
+ Evidence: give the in-paper or in-code locations actually read; key prior conclusions must be verified against the original paper.
+ Limitations: state missing information, variables not yet controlled, or other possible explanations; do not turn unreported information into facts.

Distinguish author claims, paper evidence, your own inference, and speculation. When questions share evidence, cross-reference it instead of repeating a full summary. Give reproduction steps or research extensions only when directly relevant to the question.

## 3. 未解决问题

List the parts still unanswerable in this round and why, and give concrete next steps that could close each gap. When there is no gap, say so honestly. When newly discovered questions fall outside the current scope, record them without automatically expanding into a full deep read.

## 4. 证据索引

Map key conclusions to Section, Page, Figure, Table, Equation, Appendix, or code file locations. Locations come from the material actually read this time; when a location cannot be given, state it explicitly and do not fabricate numbers or line numbers.
