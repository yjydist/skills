---
name: skill-creator
description: Evaluate whether a request warrants a skill under the Agent Skills standard, gather real requests, design English descriptions and trigger corpora, allocate content across SKILL.md, scripts, references, or assets, scaffold directories, and run mechanical validation. Use when creating, improving, reviewing, or validating a skill, or when asking about SKILL.md structure, description writing, trigger corpora, or skill directory validation.
---

# Skill Creation and Validation

Turn requests that recur, contain non-obvious steps or domain knowledge, and have a recognizable trigger context into a skill. Depend only on the structure and fields defined by the Agent Skills standard so the output can move between clients.

## Prerequisites

+ Node.js 20 or later, 22+ recommended. Check the runtime exists first: `command -v node`; then compare the version: `node -e "process.exit(Number(process.versions.node.split('.')[0]) < 20 ? 1 : 0)"`. Either command returning non-zero counts as missing: the first means the command does not exist (the runtime is not installed or not on `PATH`, in which case later `node` commands only return 127), the second means the version is below 20. Neither command reads files, so both are independent of the current working directory. Use `node -v` only to display the current version, not as the decision criterion. When Node is missing or too old, the executor provides the repair command for the target platform (for example installing Node.js 20+ with nvm or the system package manager); do not install system programs automatically.
+ The third-party dependencies `yaml`, `mdast-util-from-markdown`, and `decode-named-character-reference` are installed in the skill directory's `node_modules`. The dependency list is authoritative in [dependency-list.mjs](scripts/dependency-list.mjs): `validate_skill.mjs`, `init_skill.mjs`, and `check_dependencies.mjs` all import the same array from that file, so adding or removing a dependency across the three scripts changes only that one place instead of keeping separate copies; also update this section's dependency entries and repair command (including the dependency notes in `docs/skill-creator.md`). Run the following command to check that the dependencies import; a non-zero status means they are missing:

  ```bash
  cd <skill 目录> && node scripts/check_dependencies.mjs
  ```

  The preferred form is `cd <skill 目录> && node scripts/check_dependencies.mjs`. Internally the script resolves dependencies upward from its own location, targeting the skill directory's `node_modules`, independently of the current working directory; the script path in the command must still be written for the current directory. Run `node scripts/check_dependencies.mjs` from the skill directory, run `node skills/skill-creator/scripts/check_dependencies.mjs` from the repository root, and from other directories, use an absolute path or a path that resolves to the script; copying the relative paths above fails because the module cannot be found. On success it prints the versions of the three packages; on failure report in five sections and keep the original error.
+ npm, installed with Node.js, used to install dependencies. Check: `npm -v`; a missing command or non-zero status counts as missing. When npm is missing, treat it as repairing the Node.js installation, with the executor providing the repair command for the target platform; do not install a separate system program. This check only looks for npm on `PATH`, is independent of the current working directory, and reads no project files.
+ No other external programs or authentication are required. Check: `true`; this command reads no files and depends on no other program on `PATH`, and exiting with status 0 means this item has no external programs or authentication to detect.
+ In this section the Node.js, npm, and dependency-import checks are written for a POSIX shell (sh/bash); Windows PowerShell uses the following equivalent commands with the same decision rules and exit statuses: on the PowerShell side a failed `Get-Command` sets `$?` to `False` and does not set `$LASTEXITCODE`, so the criterion is `$?`, not the process exit code. `$LASTEXITCODE` keeps the previous native command's stale value when it is not updated, so it cannot serve as the criterion; for native commands such as `node` and `npm`, `$?` is derived from their exit code, so testing `$?` is equally correct.

  ```powershell
  Get-Command node
  node -e "process.exit(Number(process.versions.node.split('.')[0]) < 20 ? 1 : 0)"
  Set-Location <skill 目录>
  node scripts/check_dependencies.mjs
  npm -v
  node -e "process.exit(0)"
  ```

  Here `Get-Command node` corresponds to `command -v node`; `Set-Location <skill 目录>` followed by `node scripts/check_dependencies.mjs` corresponds to `cd <skill 目录> && node scripts/check_dependencies.mjs` for the dependency-import check, and the two lines run separately rather than with the `&&` that Windows PowerShell 5.1 does not support; `npm -v` corresponds to the npm entry's existence and executability check; the last line, `node -e "process.exit(0)"`, replaces `true` for the "No other external programs or authentication are required" entry.
+ Check every item before running a script or producing a file; when any item is unmet, stop and do not continue producing. Report the check result in five sections: 缺少项, 检测结果, 要求, 修复命令, 影响. The repair command depends on the missing item: for a missing runtime or external program the executor provides it for the target platform, and for missing third-party dependencies use the npm install command given in this section.
+ Repair command for missing dependencies, with paths relative to this skill directory:

  ```bash
  npm install --no-save --no-package-lock --prefix <skill 目录> yaml mdast-util-from-markdown decode-named-character-reference
  ```

+ After reporting, ask the user to choose repair-then-continue, authorized degradation, or termination. When no degradation path exists, offer only repair and termination. Do not continue and do not degrade by default before the user chooses.
+ Do not install system programs automatically; the user may authorize running the repair command. When the dependency directory exists but packages are missing, install directly; when installation fails, treat it as a missing prerequisite and report the original error. Write only to the dependency directory inside the skill directory and modify no other path.
+ After the fix command succeeds, re-run every prerequisite check in this section: re-check that the Node executable exists (`command -v node`) and compare versions, then re-check the dependency directory, then re-check that the dependencies import, and finally re-check that npm is usable and that no other external programs or authentication are required; continue producing only after everything passes. If it still fails, treat it as an installation failure, keep the original error, block again, and wait for the user's choice.
+ When distributing this skill or the skills it produces, exclude dependency directories such as `node_modules` and do not ship the dependency directory in the distribution package; users check and install dependencies in the target environment per this section. When the target environment lacks dependencies, follow the blocking flow above instead of copying the dependency directory in place of installation.

## When to Create

+ Create only when all of the following hold: the request will recur; it contains non-obvious steps, judgment, or domain knowledge; the context of the user's request is recognizable and distinguishable from sibling skills.
+ Do not create in these cases: one-off tasks; model common knowledge; an existing skill already covers the main responsibility; the intent is only to store material or preferences long term. Explain the reason and suggest revising the old skill or using another form.
+ One-off task: explain that the request is not recurring and suggest completing the task directly without creating a directory.
+ Overlap with an existing skill: name the specific skill covering that responsibility and suggest modifying the existing skill instead of adding a new one.
+ When the user explicitly insists and accepts the cost, explain the cost and continue; do not judge business value on the user's behalf, and record the decision and the explained cost in the delivery notes.
+ Explaining the cost covers at least three items, each with a concrete judgment for the current request: long-term maintenance cost (the trigger corpus, reference files, and scripts must be kept in sync with standard and dependency changes); trigger conflict with sibling skills (an over-broad description steals requests that other skills should handle); per-activation context cost (the always-resident body and the on-demand reference files both occupy context). Do not substitute vague statements such as "it will be harder to maintain" for a concrete object.

## Intent Gathering

+ Collect a set of real or near-real requests, plus the expected output, inputs, and success criteria.
+ Extract recurring objects, actions, formats, and boundaries from the requests. This material serves the description, the body, and the trigger corpus at the same time.
+ Do not interrogate item by item. Ask only when the missing information would materially change the structure or the deliverable; otherwise adopt explainable defaults.
+ When a similar skill already exists, read its entry point and references first and decide whether to revise it or create a new one.

## Content Placement

| Content | Location | Test |
| --- | --- | --- |
| Decision rules used on every activation | `SKILL.md` | Execution behavior changes if removed |
| Deterministic, repeatable operations | `scripts/` | Success conditions can be judged mechanically |
| Details needed only on some branches | `references/` | The body states when to read them |
| Content that only enters the deliverable, not the context | `assets/` | Templates, images, and data files |

+ The body states only decisions and destinations. Leave out background, motivation, and history.
+ When details go into a reference file, state the reading condition in the body so the executor does not have to keep jumping.
+ Check whether each rule can change execution behavior. Remove the ones that cannot.

## Description and Triggers

+ `description` states both what the skill does and when to use it, uses English as its natural language, and contains the specific objects, actions, and format words from the user's requests; even when the target users' everyday requests or the trigger corpus are in Chinese or mixed Chinese and English, write `description` in English and map the task actions, objects, and deliverables in those requests to accurate English trigger phrases.
+ Check with a sibling competition test: looking only at the descriptions of all sibling skills, each target request should resolve to this skill alone.
+ Trigger conditions must be written into `description`; they cannot live only in the body.
+ The description formula, the competition test, and the corpus composition are in [Writing Method](references/writing.md).

## Body and Degrees of Freedom

+ Organize the body in execution order: purpose and boundaries, workflow, the judgment and failure handling of each step, pre-delivery checks.
+ For steps that are fragile, order-fixed, or prone to error, give the exact commands, parameters, and failure handling.
+ For steps with several valid approaches that depend on context, give the goal, constraints, and rationale and let the executor decide.
+ Do not require a single degree of freedom across the whole document.
+ Do not copy hard constraints from reference files or scripts. Field, naming, and directory constraints follow the [Specification](references/spec.md).

## Scaffolding and Validation

+ Run [init_skill.mjs](scripts/init_skill.mjs) when creating a directory. Names are normalized; the script refuses to overwrite an existing directory. Run it from the skill-creator directory:

  ```bash
  node scripts/init_skill.mjs <name> --path <parent> [--scripts] [--references] [--assets]
  ```

+ `--path` points to the parent directory of the new skill and should normally be passed explicitly. When omitted, the script uses the current directory: copying the command verbatim inside the skill-creator directory creates the new skill there as a nested skill-creator/<name>. The same holds when running the script from another location, so confirm that the current directory is the intended parent first.
+ Add `--scripts`, `--references`, `--assets` as needed. The scaffold's `description` is empty and its body is a `## Prerequisites` placeholder section with TODOs and placeholders. Filling in `description` and passing mechanical validation is not completion: replace the placeholder content, add the actual workflow body, and delete both TODOs, because placeholders must not remain in the deliverable.
+ A new skill's `SKILL.md` must include `## Prerequisites` and must use it to list the runtime, minimum version, third-party dependencies, external programs, and authentication required by all execution paths, per [Runtime Prerequisites](references/spec.md#runtime-prerequisites), each with an executable check command. The scaffold already generates this section's placeholder content, so keep the section after filling it in. Do not deliver it without this section.
+ After writing, run validation [validate_skill.mjs](scripts/validate_skill.mjs): from the skill-creator directory run `node scripts/validate_skill.mjs <skill-dir>`; from the repository root run `node skills/skill-creator/scripts/validate_skill.mjs <skill-dir>`. Errors must be fixed; warnings do not block by default and are judged one by one before delivery.
+ Add `--strict` when warnings should also count as failure.
+ When the environment lacks Node.js or dependencies, follow the blocking flow in "Prerequisites" and do not run scripts. After the user authorizes degradation, create the directory and minimal frontmatter by hand (see the minimal example in the [Specification](references/spec.md)), then verify item by item against the manual checks listed in item 1 of the "Verification" section.

## Verification

+ Prefer mechanical validation. When the validation script is not run, state in the delivery notes that both scaffolding and validation were performed manually, name the specific reason (missing Node.js, missing dependencies, or permission limits), and list each checked item and its result. The scope is equivalent to [Checks Covered by the Validation Script](references/spec.md#checks-covered-by-the-validation-script); do not write "manually verified" without listing items, because that pointer is the source of the checklist and the judgment details are not duplicated here.
+ After the script passes, still confirm manually the items marked as requiring manual review in the [Specification](references/spec.md#checks-covered-by-the-validation-script), at least CommonMark autolinks, fragment anchors, collapsed and shortcut references, and plain-text cross-references between references; a passing script does not mean those items are covered.
+ Prepare a trigger corpus: positives cover different phrasings; negatives are near-misses that should go to another skill or tool, requests needing only model common knowledge or a single inference, and one-off tasks. A request too simple to need a skill is not a positive, but it works as a negative that rules out an over-broad description.
+ When an independent session can be started, trial-run in a fresh context and compare against the result with no skill or with the previous version where possible. When that is not possible, judge manually and mark the result as not automatically verified.
+ When positives fail to resolve, revise the description or the responsibility boundary and re-run the whole corpus.
+ Separate verified items from unverified items in the verification results.

## Improving Existing Skills

+ Read the existing entry point and references first, and keep `name` and the directory unchanged.
+ If an existing skill lacks `## Prerequisites`, add it, listing the runtime, minimum version, dependencies, external programs, and authentication required by all execution paths per [Runtime Prerequisites](references/spec.md#runtime-prerequisites), and do not trim it to the current request.
+ Prefer deleting instructions that do not change behavior, then generalize from usage feedback instead of targeting a single example.
+ After modifying, re-run the same corpus and tasks as before and confirm there is no regression.
+ When the user asks for a rename, explain that it changes the trigger identity and requires adjusting both the directory name and `name`.

## Delivery Notes

+ List the files created or modified.
+ List the results of mechanical validation, the trigger corpus, and trial runs, separating verified items from unverified ones. When the validation script was not run, state the reason and list the manually checked items one by one; when trial runs were not performed, give the reason and the basis for the manual judgment as well.
+ State the prerequisite check results. When the user authorizes degradation, record the missing items, skipped steps, unverified items, and impact on the deliverable.
+ When the hosting repository has extra rules for skill directories, follow them and list them in the delivery notes. When they were not applied, explain why.
+ State whether the output depends only on standard content, and which client-specific mechanisms are used with their alternatives.
+ When the threshold is unmet but the user explicitly insists on creating the skill, record that decision and the explained cost.
+ When using non-standard fields or vendor mechanisms, record the fields, the affected clients, the risk of being ignored or rejected, and the alternatives.

## Operating Boundaries

+ Do not create a skill when the threshold is unmet, and do not repackage one-off tasks, model common knowledge, or responsibilities already covered by an existing skill as a new skill; when the user explicitly insists, follow the cost explanation and recording flow in "When to Create".
+ Do not copy hard constraints into the body, and do not pile details into the entry document.
+ Do not assume the existence of sub-agents, a browser, or specific commands; when one is genuinely needed, mark the applicable tool and give an alternative under the standard structure.
+ Do not write validation or trial runs that were not performed as verified.
+ Do not modify files unrelated to the current skill.
