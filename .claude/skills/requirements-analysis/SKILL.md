---
name: requirements-analysis
description: >-
  Clarifies a feature or change before any code is written. Asks about the
  goal, requirements and expected output one question at a time, and finds
  missing requirements, assumptions, edge cases and dependencies. Use when the
  user asks to analyze or gather requirements, plan or scope a feature, or be
  asked questions before building.
disable-model-invocation: true
---

# Requirements analysis

Reach a shared, written understanding of what to build. Do not write or change code during the analysis.

## Before asking

Read the code the request touches, in both habitpal and habitpalAPI when it affects both. Never ask the user for something the code, database scripts or earlier messages already answer.

## Ask one question at a time

Ask a single question, then stop and wait for the answer. Never list upcoming questions or join two questions together.

For each question:

- Use plain words and keep it short.
- Offer two to four choices when that makes answering easier, and say which one you recommend and why.
- Let the last answer decide the next question. If an answer is unclear or conflicts with an earlier one, ask about that first.

Go in this order, and skip anything already clear:

1. **Goal:** what problem this solves, for whom, and why now.
2. **Expected output:** what the user should see or be able to do when it is finished.
3. **Requirements:** what it must do, what data it needs, and what is out of scope.
4. **Missing requirements:** things the request does not mention but the work needs, such as validation, permissions, or loading, empty and error states.
5. **Edge cases:** unusual input or situations where the right behavior is not obvious.
6. **Dependencies:** database tables, endpoints, packages, settings, hosting, or other work that must come first.

Ask only when the answer would change what gets built. For small details, choose a sensible default and record it as an assumption. A small change may need only two or three questions.

If the user says to stop asking or to just decide, record the open points as assumptions and go to the summary.

## Summarize

When nothing important is open, give this summary. Leave out empty sections.

- **Goal**
- **Expected output**
- **Requirements**
- **Out of scope**
- **Edge cases:** each with the agreed behavior
- **Dependencies:** including anything the user must do, such as running a SQL script
- **Assumptions:** everything decided without asking
- **Done when:** a short list of checks the user can do

Then ask whether it is correct. Update it if the user changes something. Start building only after the user confirms it and wants it built.
