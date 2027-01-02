---
name: feature-branch
description: >-
  Generates a short Git feature branch name in the form
  US{number}_{ShortGoalName} from the purpose of the code changes, then
  creates that branch. Use when the user asks to create a feature branch,
  name a branch, start a branch, or move current work onto a new branch.
disable-model-invocation: true
---

# Feature branch

When the user asks to create a feature branch, name one and create it. When they only ask for a name, return the name and do not create the branch.

Goal: Automatically generate a short, meaningful Git feature branch name based on the purpose of the code changes.

Naming Convention

Use this format:

US{number}_{ShortGoalName}

Examples:

US1_FBName

US2_ConfigurePrettier

Naming Rules

Always use the US{number}_ prefix.

Use PascalCase for the goal name.

Avoid unnecessary words.

Prefer action-oriented names such as Add, Update, Fix, Configure, or Refactor.

Focus on the primary purpose, not individual filenames.

Do not use long descriptions or complete sentences.

If multiple files are changed, identify their common purpose and create one branch name representing the overall goal.

## Number

Use the number the user gives. Otherwise run `git branch -a` and take one higher than the highest existing `US{number}_` branch, local or remote. Start at `US1` when none exist.

## Create

1. Derive one name from the purpose of the changes. Match `^US[0-9]+_[A-Z][A-Za-z0-9]*$`.
2. Create it from the current HEAD so in-progress changes stay in the working tree: `git checkout -b <name>`.
3. If that name already exists, stop and report it. Do not rename or replace the existing branch.
4. Do not push unless the user asks.
5. Tell the user the branch name.
