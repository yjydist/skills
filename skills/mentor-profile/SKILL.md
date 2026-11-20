---
name: mentor-profile
description: Apply the advisor's personal visual preferences when drawing figures and diagrams by using solid-filled icons, limiting the palette to at most 5 colors chosen from black, white, red, orange, yellow, green, and blue, keeping uniform colors within each section, and separating sections with lines on a white background. Use when a visual deliverable explicitly targets the advisor or teacher (mentor), or when this skill is directly invoked.
---

# Mentor Profile

A summary of the mentor's personal preferences for deliverables, currently covering drawing only, so that an agent can follow them directly when producing figures for the mentor and reduce rework caused by mismatched style.

## Prerequisites

+ Runtime: none. Check: `true`; exiting with status 0 means this item has no runtime to detect.
+ Third-party dependencies: none. Check: `true`; exiting with status 0 means this item has no packages to install or import.
+ External programs and authentication: none. Check: `true`; exiting with status 0 means this item has no external programs or authentication to detect. This skill constrains only drawing style; the ability to read images and produce figures is provided by the execution tool, and no specific program is required.
+ The check commands are written for a POSIX shell (sh/bash). An entry that uses `true` as its check command means that item has no requirement, and in a shell that does not support `true` it is treated as passing.

## Applicability and Precedence

+ Applies when the user states that the deliverable targets the mentor (e.g. "这张图给老师看", "show this figure to the teacher"), or when this skill is explicitly invoked. Other drawing tasks are handled in the usual way; the profile is not applied by default.
+ The user's explicit requirements and any provided templates and assets take precedence. When they conflict with the profile, follow the user's requirements and explain where the result deviates from the profile.
+ Areas the profile does not cover are handled in the usual way; do not speculate about the mentor's preferences in other respects.
+ When the current tool cannot satisfy a requirement, state the limitation instead of silently ignoring it.

## Drawing Requirements

### Icons

+ Icons use a solid-filled (fill) style; do not use thin linear icons drawn with thin outlines.

### Color Palette

+ Apart from black and white, use at most 5 colors, and only red, orange, yellow, green, and blue; do not introduce gray or other colors.
+ Usually use 2-3 colors; you may also use 4 colors; 5 is the upper limit and is basically never used.
+ Light and dark variations within the same color family (e.g. dark blue and light blue) count as one color.

### Sections

+ Keep the color within a section uniform, including its text; prefer using only one color.
+ A section may use at most two colors, and one of them must clearly dominate; avoid two colors in comparable proportions.
+ Color is unified per section: do not use color to distinguish elements within a section or to convey meaning, and avoid a cluttered palette within a single section.
+ Separate sections with lines; do not fill section backgrounds and keep the default white background.
