# Skill Writing Method

This file answers "how to write a skill that is actually usable".

## 1. Description Formula and Sibling Competition Test

`name` and `description` enter the skill list; `description` carries the matching and is the only natural-language matching signal before activation. It carries two things at once: what the skill does, and when to use it.

Basic formula:

```text
<What the skill does and outputs>. Use when <user requests, objects, actions, or formats>.
```

How to write it:

+ Start with a third-person or imperative verb phrase; do not write "I can help you" or "You can use this".
+ Write the concrete nouns and verbs of the user's request, not just the domain name.
+ Describe the boundary against adjacent requests so requests that should not trigger can be excluded.
+ Always use English as the natural language. Even when the target users' everyday requests are in Chinese or mixed Chinese and English, write `description` in English and map the concrete objects, actions, format words, and exclusion boundaries in those requests to accurate English trigger phrases.
+ Put the most critical trigger words first. Some clients compress or truncate descriptions.

Comparison example:

```yaml
# Only a topic; cannot tell when to use it
description: Helps organize meeting content.

# Has action, object, and trigger context
description: Turn meeting notes into structured minutes, extract decisions and action items, and assign owners and due dates. Use when the user shares meeting notes, mentions action items, or asks to organize follow-up tasks.
```

### Sibling Competition Test

Test only with `description`, without reading the body. Clients cannot see the body when choosing a skill, so a clear body cannot compensate for a weak description.

1. List the `name` and `description` of every skill in the same repository or installation location. The competition scope is the user-facing skills in this repository or installation location; tool skills shipped with external tools (for example the OpenSpec skills under `.agents/skills`) do not join user-skill trigger competition by default, and are tested separately if the target distribution environment loads them.
2. Prepare a set of target requests, keeping the user's real request language (such as casual Chinese or mixed Chinese and English) and covering different phrasings.
3. For each request, judge only from each skill's English `description` which skills match, and pick the most suitable one.
4. Pass criterion: each target request resolves to this skill alone; a request that this skill should not handle does not resolve to it.
5. When two skills match at once, adjust the responsibility boundary or the description wording until only one matches.

Record example:

| Request | Possible match | Conclusion | Basis |
| --- | --- | --- | --- |
| 把这次会议的待办整理出来 | This skill | This skill | The English description contains `meeting notes`, `minutes`, `action items`, `follow-up tasks` |
| 给这次改动写提交消息 | A commit skill | Another skill | This skill's description contains neither `commit` nor code changes |
| 解释一下什么是行动项 | None | No trigger | It is model common knowledge, and the description does not ask for concept explanations |

The last row is also a negative example: the description should not be so broad that it pulls in common-knowledge Q&A.

## 2. Trigger Corpus Composition

The trigger corpus verifies whether the description resolves reliably. The corpus is not a unit test and does not need to cover every branch, but it must cover real phrasing differences.

Take 5-10 positives covering:

+ Requests that explicitly name the skill.
+ Everyday user phrasing that does not contain the skill name.
+ Short requests that give only a keyword or an object name.
+ Requests with full context and delivery requirements.
+ Requests synonymous with the target request but worded differently.

Take 3-5 negatives covering:

+ Requests close to the target domain that an adjacent skill should handle.
+ Requests needing only model common knowledge or a single inference.
+ One-off tasks not worth activating a skill for.
+ Requests needing another tool or another kind of deliverable.

Do not use requests that are too simple to need a skill as positives. They make the description look over-broad and cannot show that the skill has value; they are effective negatives that rule out an over-broad description.

Record each corpus entry as:

| Field | Content |
| --- | --- |
| Request | The user's wording or something close to it |
| Expected owner | This skill, another skill, or none |
| Basis for judgment | Which word or boundary in the description supports this judgment |
| Actual result | The automatic or manual judgment result |

After changing the description, re-run the whole corpus rather than only the failing entry. Fixing a single case tends to push the description to another extreme and break other requests.

When an independent session cannot be started, the executor judges manually from the description, marks the result 人工判断 (manual judgment), and does not write it as automatically verified.

## 3. Body Patterns

Organize the body in execution order, with this common structure:

1. Purpose and applicable boundaries.
2. Workflow, numbered by step.
3. The input, judgment conditions, and failure handling each step needs.
4. Pre-delivery checks or operating boundaries.

Writing requirements:

+ Every rule should be able to change execution behavior. Delete paragraphs that only explain origin, history, or motivation.
+ Keep decision rules in the body, because they are used on every activation.
+ Put deterministic, repeatable operations in `scripts/`, and state in the body when to call them and how to read the result.
+ Put details needed only on some branches in `references/`, and state the reading condition in the body.
+ Do not copy hard constraints from reference files or scripts. Point to the single source when needed, to avoid drift between two copies.
+ State the reading condition of each reference file in the body so the executor does not have to keep hunting for an entry point among reference files.
+ Use tables for parameters and branches, numbered lists for steps with a fixed order, and checklists for pre-delivery checks.
+ Do not write boilerplate sections. Scaffolding is rarely deleted once it exists and easily leaves paragraphs unrelated to the skill.

Comparison example:

```markdown
# Bad: only explains background, does not change execution
PDF is a common document format that contains text and images. Processing PDFs involves many libraries,
and choosing the right one requires understanding their history and differences.

# Good: gives the judgment and the action directly
Use pdfplumber when you need to extract text. Keep the original rows and columns when outputting tables,
and confirm page order before merging pages.
```

## 4. Assigning Degrees of Freedom per Step

Within one skill, different steps need different levels of specificity. Do not write every step at the same level.

| Degree of freedom | Applicable steps | How to write | Example |
| --- | --- | --- | --- |
| Low | Fragile results, fixed order, error-prone, success conditions mechanically judgeable | Give the exact commands, parameters, judgment conditions, and failure handling | Run a fixed validation command after generating a file; stop on a compile failure instead of delivering a partial artifact |
| Medium | A preferred pattern exists and limited variation is acceptable | Give a template or pseudocode and mark the adjustable parameters and constraints | Output according to the given table structure with fixed columns and order, and content determined by the input |
| High | Several approaches are valid and context decides | Give the goal, constraints, and rationale, and let the executor choose | When reviewing a document structure, describe the dimensions to check without prescribing a single fix |

Judgment order:

1. Can the success condition be judged mechanically? If so, use low freedom.
2. Is there an obvious preferred pattern? If so, use medium freedom.
3. Does the approach vary with input, environment, or user goal? If so, use high freedom.

Counterexamples:

+ Giving a single command for a design task that needs adjustment per input leaves the executor to comply mechanically or disobey.
+ Writing only "handle carefully" for migration steps that must run in a fixed order makes every run produce a different result.
+ Writing only principles across the whole skill, with no executable steps.
+ Writing only fixed commands across the whole skill, with no guidance on when to change approach.

## 5. Common Failure Checklist

| Symptom | Basis for judgment | Fix |
| --- | --- | --- |
| The description names only a domain | The description has no action, object, or trigger context | Complete it with the description formula and check with the sibling competition test |
| Trigger information lives only in the body | The description cannot resolve the request, so the body must be read to learn when to use the skill | Move the trigger conditions into the description and keep only execution details in the body |
| The body copies hard constraints | Name rules, field lengths, or the directory table appear in both the body and a reference or script | Delete the body copy and point to the single source |
| Reference files reference each other | Finding a rule requires jumping from one reference file to another | Do not link reference files to each other; have `SKILL.md` point to everything one level deep |
| Template leftovers | The body still has placeholders, TODO sections, or sections unrelated to the skill | Delete unused content and keep only rules that change behavior |
| Dependence on vendor mechanisms | The body requires a client-proprietary tool name, variable, metadata, or invocation method | Mark the applicable scope and give an alternative under the standard structure |
| The body explains motivation | A paragraph says why something is done but not what to do | Delete it or condense it into one judgment condition |
| Every step has the same degree of freedom | Fragile steps have no exact command, or flexible steps are locked into one approach | Reassign the degree of freedom per step |
| Unreferenced files | `scripts/` or `references/` holds a file that `SKILL.md` neither references nor mentions | Delete it, or state in the body when to use it |
| Only one case was fixed | Only the failing corpus entry was re-run after the change | Re-run the whole corpus and confirm there is no regression |
| A one-off task was made into a skill | The request does not recur, or needs only model common knowledge | Explain that a new skill is not suitable, then complete the task directly or use another form |
| Tests stand in for running the skill | Only unit tests were run; no script was actually executed and no workflow was walked through | Run it the way it is actually used and record the real result |
| The body is too long | The entry point approaches or exceeds the recommended length and mixes details with decisions | Move details into reference files or scripts and keep decisions and destinations |
| The delivery notes overstate the work | Executed checks are written as verified, or unverified items are omitted | List verified and unverified items separately, with reasons |
