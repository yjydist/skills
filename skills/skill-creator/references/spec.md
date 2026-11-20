# Agent Skills Specification

This file consolidates the hard constraints defined by the [Agent Skills specification](https://agentskills.io/specification) and serves as the single source of rules when skill-creator creates and validates a skill.

The standard constrains only the directory shape and the `SKILL.md` frontmatter. Body format, script language, load timing, invocation method, and distribution format are decided by each client and are not part of the standard.

## Directory Structure

A skill is a directory containing at least `SKILL.md`:

```text
skill-name/
|-- SKILL.md          # required: metadata + instructions
|-- scripts/          # optional: executable code
|-- references/       # optional: docs loaded on demand
|-- assets/           # optional: templates, images, data
`-- ...               # additional files or directories
```

+ `SKILL.md` is the entry point. Clients read the complete body when they activate the skill.
+ `scripts/`, `references/`, and `assets/` are convention directories recommended by the standard, not mandatory.
+ The standard allows other files or subdirectories in the directory. Whether they are loaded or executed depends on the client.
+ The directory name must equal the frontmatter `name` (compared after NFKC normalization on both sides).

Minimal `SKILL.md`:

```markdown
---
name: skill-name
description: Describe what this skill does and when to use it.
---

## Prerequisites

+ <runtime name and minimum version>.
  Check: `<executable version-check command>`
+ <third-party dependency packages; write "None" when there are none>.
  Check: `<executable dependency-check command>`
+ <external programs and authentication; write "None" when there are none>.
  Check: `<executable check command>`

## Workflow

1. Read the required input.
2. Execute the steps and produce the result.
```

The section `## Prerequisites` is mandatory for this workflow, not an Agent Skills standard requirement: the standard constrains only the directory shape and the frontmatter, and the minimal example keeps that section to stay consistent with the requirements below. When creating or improving a skill, fill it in from the actual runtime, dependencies, external programs, and authentication; do not delete this section, and do not leave placeholders in a deliverable.

## Runtime Prerequisites

skill-creator and the skills it produces declare, in the `## Prerequisites` section of `SKILL.md`, the runtime, minimum version, third-party dependencies, external programs, and authentication required by all execution paths of the whole skill; listing only the items the current request uses is not enough. This requirement applies to skill-creator itself and to skills that this workflow creates or improves; an unmodified existing skill is not retroactively forced to add the section by this specification update, but the next improvement to that skill must add it. Every entry gives an executable check command. Write check commands for the target platform; when the platform is not unique, state the shell used and give equivalent commands where needed (for example POSIX shell (sh/bash) and Windows PowerShell). Write a command's own script path for the directory it is run from; when a command points to another file inside the skill or to a dependency directory, base the path on the skill directory. At runtime the script resolves skill-internal paths from its own location and does not use the current working directory as the base for skill-internal paths. Documents state the correct form both inside the skill directory and from other directories. Treat an installed version below the requirement as missing.

When third-party dependencies must be installed, the package manager used for the installation (for example `npm`) is also an external program and must be listed in `## Prerequisites` with an executable check command; a missing command counts as missing. This is this workflow's requirement for skills, not a mandatory item of the Agent Skills standard, so do not present it as a standard requirement when writing.

Check order: runtime → version comparison → dependency directory → packages importable → external programs and authentication. When any item is unmet, stop execution, do not continue producing, and report in five sections: 缺少项, 检测结果, 要求, 修复命令, 影响. Then ask the user to choose repair-then-continue, authorized degradation, or termination; when no degradation path exists, offer only repair and termination. Do not continue and do not degrade by default before the user chooses.

Install third-party dependencies only from the list in `## Prerequisites`. A skill may create a dependency directory inside its own directory and install into it as needed, but it must not commit `package.json`, a lock file, or any other dependency manifest to the repository. When the dependency directory exists but packages are missing, install directly; when the installation fails, treat it as a missing prerequisite and report the original error. After the repair command succeeds, re-run every prerequisite check in this section (runtime, version comparison, dependency directory, packages importable, external programs and authentication); continue only after everything passes, and when the re-check still fails treat it as an installation failure and block again. Paths outside the dependency directory are not modified automatically.

When distributing a skill, exclude dependency directories such as `node_modules` and do not ship the dependency directory in the distribution package; users reinstall dependencies in the target environment per `## Prerequisites` instead of copying the dependency directory in place of installation.

## SKILL.md Format

`SKILL.md` consists of YAML frontmatter followed by a Markdown body. The frontmatter starts with a `---` line on its own and ends with a `---` line on its own.

### frontmatter Fields

| Field | Required | Constraint |
| --- | --- | --- |
| `name` | yes | After NFKC normalization, 1-64 characters; only Unicode lowercase letters and digits, plus the hyphen `-`; does not start or end with a hyphen; contains no consecutive hyphens; equal to the parent directory name after NFKC normalization. |
| `description` | yes | 1-1024 characters; non-empty; uses English as its natural language and states what the skill does and when to use it. |
| `license` | no | A license name, or a reference to a license file inside the skill directory. |
| `compatibility` | no | 1-500 characters; describes runtime environment requirements such as target products, system packages, and network access. |
| `metadata` | no | A mapping from string keys to string values. |
| `allowed-tools` | no | A space-separated string of tool names; an experimental field whose support varies by client. |

### name

+ Following the official `skills-ref` reference implementation, strip leading and trailing whitespace and apply NFKC normalization before validating; every later check and length count applies to that result.
+ After stripping leading and trailing whitespace, the Unicode lowercase letter, digit, and hyphen rules below must hold. Stripping only ignores surrounding whitespace; it does not relax the character set: `name: " pdf-processing "` normalizes to `pdf-processing` and is valid, but `pdf processing` still contains a space in the middle after stripping and remains invalid.
+ Length 1-64 characters, counted in characters after normalization, not in bytes.
+ Only Unicode lowercase letters and digits, plus the hyphen `-`. For example `a-z`, `é`, and `技能` are all valid; with compatibility characters, judge by the NFKC-normalized result.
+ Everything must be lowercase; uppercase letters are not allowed.
+ Must not start or end with a hyphen.
+ Must not contain consecutive hyphens.
+ Must exactly match the parent directory name after NFKC normalization. This lets the NFC and NFD spellings of the same name match the same directory. The parent directory name is only NFKC-normalized and does not go through the `name` field's whitespace-stripping step, so a directory name with leading or trailing whitespace counts as a mismatch. Validation uses the resolved actual directory name: when invoked through a symbolic link, the comparison target is the directory name the link points to, not the link name.

Valid examples:

```yaml
name: pdf-processing
name: data-analysis
name: 技能
name: café
```

Invalid examples:

```yaml
name: PDF-Processing   # contains uppercase letters
name: -pdf             # starts with a hyphen
name: pdf--processing  # contains consecutive hyphens
name: pdf_processing   # contains an underscore
name: 技能!            # contains non-alphanumeric characters
```

### description

+ Length 1-1024 characters and must not be empty.
+ Uses English as its natural language and states what the skill does and when to use it.
+ Contains the specific object names, actions, and format words that help clients recognize relevant tasks; even when the target users' everyday requests are in Chinese or mixed Chinese and English, write `description` in English and map the task actions, objects, and deliverables in those requests to accurate English trigger phrases.
+ The description enters the client's skill list and is the only matching signal available before activation.

Valid example:

```yaml
description: Extract text and tables from PDFs, fill forms, and merge documents. Use when working with PDF files, forms, or document extraction requests.
```

Invalid example:

```yaml
description: Helps with PDFs.
```

The invalid example names only a domain, with no specific action or trigger context.

### license

+ Optional.
+ Write a license name, or point to a license file inside the skill directory.
+ The standard defines neither a length nor fixed values.
+ Keep it short by default.

Example:

```yaml
license: Apache-2.0
```

### compatibility

+ Optional.
+ Length 1-500 characters when provided.
+ Describes the target product, required system packages, network access, or other environment prerequisites.
+ Most skills do not need this field.

Example:

```yaml
compatibility: Requires Python 3.9+ and git.
```

### metadata

+ Optional.
+ Must be a mapping whose keys and values are both strings.
+ The standard lets clients store extra properties in this field.
+ Keep key names unique by default to avoid conflicts with other skills or clients.
+ Unquoted numbers and booleans are parsed by YAML as non-strings; quote them when necessary.

Example:

```yaml
metadata:
  author: example-org
  version: "1.0"
```

### allowed-tools

+ Optional.
+ Must be a space-separated string, not a list.
+ Declares the tools the skill may be pre-authorized to use.
+ This is an experimental field with differing support across clients; do not assume every client honors the declaration.

Example:

```yaml
allowed-tools: Bash(git:*) Read
```

### Non-standard Fields

The standard defines no frontmatter fields beyond the six above. Clients may ignore fields they do not recognize, or may interpret them on their own. Therefore:

+ A non-standard field cannot be a precondition for the skill to run correctly.
+ When relying on a non-standard field, mark the applicable client and provide an alternative that does not depend on it.
+ `scripts/validate_skill.mjs` reports non-standard fields as warnings and treats them as errors in strict mode.

### Body

+ The Markdown body follows the frontmatter; the standard does not constrain its format.
+ Clients load the complete body when they activate the skill.

## Progressive Disclosure

The standard recommends organizing content in three layers:

1. metadata: `name` and `description`, loaded at startup, about 100 tokens.
2. instructions: the `SKILL.md` body, loaded on activation, recommended under 5000 tokens.
3. resources: files in `scripts/`, `references/`, and `assets/`, loaded on demand.

Keep the `SKILL.md` body within 500 lines by default. When it grows beyond that, move details into reference files or scripts.

## File References

The Agent Skills specification recommends paths relative to the skill root. The reference check in `scripts/validate_skill.mjs` is primarily based on that: resolve against the skill root first, then against the directory of the file containing the link.

This fallback is a compatibility behavior of the validator, not a standard requirement: a skill written to the standard should use only paths relative to the skill root so that another client resolves the same target. Both forms pass this skill's validator, but a link that can only be resolved from its own file's directory gets a warning suggesting the skill-root-relative form. The target of an absolute-path link (`/...`) must really exist: a nonexistent target is reported as a local link target that does not exist, and only an existing target gets a portability warning. Links that resolve outside the skill directory also pass validation but get a portability warning.

+ When referencing from `SKILL.md`, use paths relative to the skill root, such as `references/REFERENCE.md` or `scripts/extract.py`. `SKILL.md` sits at the root, so relative to the file and relative to the skill root are the same location for it.
+ When files inside `references/` link to each other, the standard form is still relative to the skill root: link a sibling `b.md` as `references/b.md` and `scripts/extract.py` as `scripts/extract.py`. The file-relative forms (`b.md`, `../scripts/extract.py`) are accepted only by this skill's validator, may break in another client, and trigger a warning.
+ Do not use absolute-path links starting with `/`, Windows drive letters (such as `C:\work\demo.md`), or UNC paths (backslash form such as `\\server\share\demo.md`, forward-slash form such as `//server/share/demo.md`), and do not link to files outside the skill directory: after distribution they cannot resolve to the same target. A nonexistent absolute-path link target is a direct error (treated as a local link target that does not exist), an existing one gets a portability warning; Windows drive-letter or UNC paths always get a portability warning; out-of-directory links get a portability warning.
+ Write each link against exactly one base; do not mix the two bases.
+ Reference directly from `SKILL.md` and keep it one level deep.
+ Avoid reference files that reference further reference files, which creates multi-level chains.
+ When a reference file must be read, state the reading condition and purpose in the body.

Example (the form used in `SKILL.md`):

```markdown
Read `references/spec.md` when you need the full field table.
Run `scripts/validate_skill.mjs` after generating a file.
```

## Resource Directory Responsibilities

| Directory | What goes in it | How it is loaded or executed | Constraint |
| --- | --- | --- | --- |
| `scripts/` | Deterministic, repeatable code | Run by the executor, does not enter the context | Self-contained or explicitly declaring dependencies; actionable error messages; handles edge cases |
| `references/` | Documents, specifications, and template descriptions read on some branches | Read when needed | Keep each file focused; smaller files save context when loaded on demand |
| `assets/` | Static resources that enter the deliverable | Usually read by scripts, does not enter the context directly | Templates, images, and data files; paths referenced explicitly by a script or the body |

Script languages are not restricted by the standard. Common choices are Python, Bash, and JavaScript; actual support depends on the client.

## Standard Fields and Vendor Extensions

### Portable Standard Content

+ The six standard frontmatter fields.
+ A directory name matching `name`.
+ The `SKILL.md` plus `scripts/`, `references/`, `assets/` directory convention.
+ One-level file references relative to the skill root.
+ Steps and explanations in the Markdown body.

When a skill depends only on these, it can move between clients.

### Common Vendor Extensions

The table below describes differences only and is not a recommendation. Follow the target client's current documentation for its actual behavior (table information current as of 2026-10).

| Source | Mechanism | Behavior in other clients |
| --- | --- | --- |
| Claude Code | Extra frontmatter such as `disable-model-invocation`, `user-invocable`, `argument-hint`, `context`, `agent`, `hooks`, `model`, `disallowed-tools`, `shell` | Local loading usually ignores unrecognized fields, so the same invocation control or execution behavior is not obtained; but claude.ai upload, the Skills API, and `package_skill.py` reject non-standard fields with `Unexpected key(s)`, so do not assume every path ignores them |
| Claude Code | Variable substitution such as `${CLAUDE_SKILL_DIR}`, and dynamic context injection such as `` !`command` `` | Not substituted or executed; the text may appear verbatim |
| Codex and ChatGPT | An optional `agents/openai.yaml` holding UI metadata, invocation policy, and tool dependencies | The file is ignored; UI and invocation policy have no effect |
| Claude Code, Codex, Vercel | A plugin or plugin directory, and a marketplace manifest | Installation and distribution differ and are not part of the Agent Skills standard |
| Various clients | The concrete syntax and permission semantics of `allowed-tools` | The field is standard, but support and interpretation differ, so uniform permission behavior cannot be relied on |

When using vendor extensions:

+ The core workflow must depend only on standard content.
+ Mark the applicable client for the extension in the body.
+ Provide alternative steps for when the extension is unavailable.
+ Do not present a vendor's tool names, metadata files, or invocation method as a general rule.
+ Do not treat "ignored" as the only behavior: some upload or packaging paths reject unknown fields outright, so verify against the target distribution path before use.

## Checks Covered by the Validation Script

The presence and content of the `## Prerequisites` section are outside the automatic checks of `scripts/validate_skill.mjs` and must be confirmed manually; that section is mandatory for this workflow, not a requirement of the Agent Skills standard, so the script printing `校验通过.` only means the standard constraints pass and does not mean the section is satisfied.

`scripts/validate_skill.mjs` treats clear violations of the standard as errors:

+ Missing or unparsable frontmatter.
+ `name` missing, not a string, invalid in length or character set, or inconsistent with the directory name.
+ `description` missing, not a string, empty, or too long.
+ Invalid type, length, or space-separated format for `license`, `compatibility`, `metadata`, or `allowed-tools`. `allowed-tools` is a space-separated string; a comma, semicolon, or whitespace character other than a space (such as a tab) is an error.
+ Empty body.
+ A local link target in `SKILL.md` or in a Markdown reference file (`*.md`) under `references/` that does not exist, including an absolute-path link starting with `/` that points to a nonexistent target. Local links resolve against the skill root first, then against the directory of the file containing the link. Before resolving a path, decode HTML entities and percent escapes in the target: named HTML entities are decoded using the full entity table (`decode-named-character-reference`), for example `&sol;` becomes `/` and `&amp;` becomes `&`; numeric entities are decoded by code point, and invalid code points (NUL, the surrogate range U+D800-U+DFFF, anything above U+10FFFF) are replaced with U+FFFD, consistent with Python `html.unescape`. As with Python `html.unescape`, legacy named entities (such as `&amp`, `&lt`, `&gt`, `&quot`, `&nbsp`, `&copy`, `&reg`) and numeric entities (such as `&#65`, `&#x41`) may omit the closing semicolon: a named entity is looked up by full name first, and when that fails the longest legacy name prefix is taken and the remaining characters are kept verbatim, so `&ampb` is treated as `&b` and `&#65b` as `Ab`; a non-legacy name without a semicolon is not decoded (for example `&hellip` is kept verbatim), and unknown entities are kept verbatim. `%20` becomes a space, `%25` becomes `%`, and other percent escapes work the same way. So write `%20` in a link when the filename contains a space and `%25` when it contains `%`. The link check uses CommonMark parsing: it covers Markdown links and inline HTML attributes and skips content in external links, pure anchors, inline code, fenced code blocks, indented code blocks, HTML comments, and raw HTML blocks; links inside raw HTML blocks are not checked, while links outside those blocks are checked as usual. Multiple links on the same line pointing to the same target are deduplicated by "line number plus the full decoded target (including fragment and query)" and reported once, while different lines or different targets are reported separately; the same path with a different fragment or query is reported separately. Link label backtracking has no fixed length limit and terminates at a blank line or the start of the text. Inline `<a href>` and `<img src>` targets are also checked as local links. An inline tag may span lines (as long as CommonMark still recognizes the whole span as inline HTML), attributes may appear on any line inside the tag, and a missing target is reported with the line number of the line holding the attribute value; the total length from after the tag name to `>` is capped (2048 characters), and beyond that the span is treated as ordinary text to stop an unclosed `<a` from swallowing the rest of the document. Newlines inside an attribute value follow HTML rules: a newline inside quotes belongs to the value, and an unquoted value ends at whitespace such as a newline. A backslash-escaped HTML tag (such as `\<a href="x">`) is literal text in CommonMark, not a tag, so it is not checked as a link. CommonMark autolinks (such as `<https://example.com>`) and fragment anchors (`#...`) are not checked automatically and need manual review: the script neither judges whether an external URL is reachable nor verifies that a heading anchor exists. A pure anchor skips only the existence check; control characters in it are still checked by the rule below. A footnote label (`[^1]: ...`) is not treated as a reference definition. The reference-file link scan covers only `.md` files under `references/` that are not in hidden files or dependency directories; links in other text files under `references/` (such as `references/a.txt`) are not checked automatically and need manual review.
+ A local link target containing NUL or a Unicode Cc control character (including C0, DEL, and C1). The check applies to the complete link target, including the fragment after `#` and the query after `?`, and is not truncated by path resolution, so control characters in a fragment or query are errors too; HTML entities and percent escapes are decoded in the same order as path resolution before judging. Pure anchors and targets containing only a query are checked as well and are not exempted by skipping the existence check; external links still get no control-character check: targets with a scheme (such as `http:`, `https:`) and `//`-prefixed targets that do not form a Windows UNC path are both external links, while a forward-slash UNC form (`//host/share/...`) is not an external link and is checked for control characters like a Windows drive-letter path, with a non-portable-path warning. Such targets never reach a filesystem call; they are reported directly as errors together with the escaped target. Inline link targets, inline HTML attribute targets, and reference definition targets (`[标签]: 目标`) are all checked: even when a definition target was not parsed by CommonMark because of control characters, it is still scanned as raw text from the definition's start line and the same error is reported, and the label still counts as defined, so a reference to it is not reported as a missing definition; a footnote definition (`[^1]: 目标`) is not a link and is not checked. Raw-text scanning treats only targets with an unescaped `[` or `![` before the `]` as inline links; a closing bracket immediately followed by a parenthesis in ordinary text is not a link and is not checked. CommonMark allows a target on the next line: an inline link may break once after the opening parenthesis `(`, a reference definition may break once after the colon, and continuation indentation may contain any spaces and tabs; only one newline is allowed and the target itself must still fit on one line. A control-character error for such a multi-line target is reported at the link's or definition's start line, not at the continuation line holding the target. That fallback applies only when the rest of the target line is empty or holds a valid title; other text after the target means the line is not a definition and the definition is reported as missing.
+ Missing reference link definitions. A reference link of the form `[文本][标签]` in the body with no corresponding `[标签]: 目标` definition is an error. When the definition exists, its target is checked by the local link rules above without a duplicate error. The same masked text is used as in the link check, so `[文本][标签]` inside code blocks and raw HTML blocks does not count; collapsed references with an empty label (`[文本][]`) and shortcut references (`[标签]`) get no existence check and need manual review. A definition label may contain backslash escapes (such as `[a\]b]: 目标`), and only an unescaped `]` closes the label. A definition may be written on one line or with the target on the next line; definitions inside list items and block quotes are recognized by CommonMark rules. An optional title may follow the target (`"标题"`, `'标题'`, or `(标题)`), on the same line, on its own line immediately after, or closed on a later line. Missing definitions are scanned only in text that the AST did not parse as a link, so the result matches CommonMark parsing. Three forms still do not register a definition and make the referring side report `引用式链接定义不存在`; these are errors rather than warnings, cannot be cleared by manual review, and must be rewritten: a `[标签]: 目标` immediately after an ordinary paragraph line or list-item line (such as `Some text` then a newline and `[标签]: real.md`) is a lazy continuation of the paragraph, and a definition cannot interrupt a paragraph, so place the definition flush at the start of a block, that is with a blank line between it and the previous paragraph, or move it to the start of the document or section. A `[文档]: 目标` inside list-item content indented 4 spaces relative to that content is indented code, so write it on the same line as `- [文档]: 目标`, or move the definition outside the list and flush left. When `[标签]:` is immediately followed by a block-level marker such as `---`, `===`, `==`, or `# 标题`, the line is treated as a Setext heading underline, a thematic break, or an ATX heading and does not form a definition, so write the target and title on the same line (for example `[标签]: 目标 "标题"`) and do not rely on a block-level marker on a separate line.

The script treats portability and redundancy problems as warnings:

+ Non-standard frontmatter fields.
+ Files in `scripts/` or `references/` that `SKILL.md` neither references directly nor mentions in the body. Only Markdown links, inline HTML links, and plain-text mentions in `SKILL.md` itself exempt a file; links between reference files (including inline HTML links) do not count and are used only for cross-referencing and link existence checks. Top-level files, `assets/`, hidden files, dependency directories, `__pycache__` directories, and `.pyc` files are not checked: `assets/` resources may have their paths assembled by scripts at runtime, top-level files such as `LICENSE` are material distributed with the skill rather than context loaded on activation, dependency directories are produced by an install command and are not source files, and `__pycache__` and `.pyc` are bytecode caches generated by a local Python interpreter, not source files. A dependency directory is one where any path component belongs to the fixed set `node_modules`, `vendor`, `third_party`, `venv`, `virtualenv`, `site-packages`; that set is this validator's convention, not a requirement of the Agent Skills standard, and directories outside the set (such as `references/custom/`) are still checked as unreferenced files.
+ Exception: when the frontmatter `license` value as a whole points to an existing file inside the skill directory, that file counts as referenced. Ordinary license names (such as `MIT`, `Apache-2.0`) are unaffected.
+ Reference files referencing each other.
+ Absolute-path links (`/...`, excluding targets that start with `//`: those forming a UNC path are handled by the Windows path rule below and the rest are skipped as external links), reported only when the target exists: non-portable. A nonexistent target is handled by the link error above.
+ Windows drive-letter paths (such as `C:\work\demo.md`) or UNC paths (backslash form such as `\\server\share\demo.md`, forward-slash form such as `//server/share/demo.md`): non-portable. Such paths cannot be resolved on other platforms, so they always get a warning and no target existence check. A forward-slash UNC form (`//host/share/...`) is treated as a Windows UNC path, not an external link; external links with a protocol (such as `http://example.com/a.md`, `https://example.com/a.md`) are still skipped as external links.
+ Links that resolve outside the skill directory: non-portable.
+ A link path whose case differs from the disk: when the exact path does not exist but a case-folded lookup finds a path with the same name on disk, report a portability warning and still treat the target as referenced. The conclusion above holds on POSIX filesystems: the same document reaches consistent conclusions on case-sensitive and case-insensitive filesystems. On a case-insensitive filesystem the resolution may return the disk's canonical case first and the warning may not trigger, so confirm manually on the target platform; a case mismatch in a path component may break after distribution.
+ Links in reference files that can only be resolved from their own file's directory: suggesting the skill-root-relative form. No warning is given when both bases resolve; links inside `SKILL.md` do not trigger this warning.
+ A body longer than 500 lines.

For cross-references between reference files, the script checks Markdown links and inline HTML link forms; plain-text mentions in the body do not trigger the warning and need manual review.

The frontmatter is parsed by the `yaml` package against the YAML 1.2 core schema, supporting the full YAML syntax that library accepts. This differs from PyYAML's YAML 1.1 behavior:

+ `yes`, `no`, `on`, and `off` are treated as strings and no longer converted to booleans; scalars that look like dates are treated as strings and no longer converted to dates; sexagesimal integers and floats are no longer recognized. These differences affect only field type judgment and are not parse errors.
+ Duplicate keys are treated as parse errors: when a key repeats in the same mapping, the frontmatter counts as unparsable, validation fails, and the process exits with status 1. PyYAML accepts duplicate keys and lets the later one override the earlier one without an error or warning, so the same frontmatter passes under YAML 1.1 but is an error in this validator.
+ The `<<` merge key is no longer expanded: the YAML 1.2 core schema does not include merge keys, so `<<` is treated as an ordinary mapping key and its value is not merged into the containing mapping. Therefore the `<<` in `metadata: {<<: *defaults}` is an ordinary key whose value is a mapping, and this validator reports `metadata.<< 的值必须是字符串` and exits with status 1; PyYAML expands the merge per YAML 1.1 and the same frontmatter passes under 1.1. When fields must be shared or reused, write every key and value explicitly instead of using `<<`.
+ Parse error messages come from the `yaml` library and differ from PyYAML. For example a duplicate key reports `无法解析 frontmatter: Map keys must be unique`; this validator supplies the error prefix and line number, while the library provides the specific reason after the colon.

These are behavior changes relative to YAML 1.1, so write frontmatter to the new semantics: keep the keys of each mapping unique and do not rely on the override order of duplicate keys; do not use `<<` merge keys and write reused fields explicitly; and read scalar types according to the YAML 1.2 core schema. With `--verbose` the output includes `frontmatter 解析器: yaml <版本>`.

By default warnings do not affect the exit status; `--strict` promotes warnings to errors.
