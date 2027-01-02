---
name: html-plan
description: >-
  Turns a plan into a short, visual HTML page with an overview, an
  implementation flow, screen mockups and short code excerpts, then opens it in
  the browser. Use when the user asks for a plan, asks how something will be
  built, or wants to see or visualize a change before it is built. Do not use
  for a change small enough to explain in two or three sentences.
disable-model-invocation: true
---

# HTML plan

The user finds long written plans hard to read. Show the plan instead of describing it: they should understand it in about a minute by looking at the pictures and headings.

Making a plan does not include building it. Do not change the app's code until the user says to go ahead.

## 1. Look first

Read the code the plan touches, in both EggPal and `../EggPalAPI` when it affects both. Plan from what is really there: real file names, real screen text, and the components that already exist. If something only the user can decide would change the whole plan, ask that one question first.

## 2. Make the page

Copy `template.html` from this skill's folder to `plans/{ShortName}.html` in the EggPal folder, using PascalCase, such as `plans/FirstEggCard.html`. If that file exists, it is an earlier version of the plan: update it only if it is about the same feature, otherwise pick another name.

Replace every `[[placeholder]]`, and repeat or remove blocks as needed. Keep the sections in this order:

| Section | What goes in it | Limit |
|---|---|---|
| Overview | What changes and why, then Now and After side by side | 2 sentences, plus 1 line each |
| Mockups | What the user will see, one for each important state, such as empty, normal and error | 1 to 4 mockups |
| Implementation flow | The build steps in order, each marked Database, API, App or You | 3 to 7 steps, 1 line each |
| Excerpts | Only the code that matters most, with its file name and one line on what it does | 1 to 3, up to 12 lines each |
| Watch out | Risks and limits that could surprise the user | 0 to 3, 1 line each |
| Your decision | The questions that need an answer, with the recommended choice | 0 to 2 |

Remove Watch out or Your decision when empty. If nothing changes on screen, replace Mockups with a small before-and-after example of the data, and rename the heading.

If the plan does not fit these limits, it is too big for one page. Plan the first useful part and name the rest in one line under Overview.

### Rules

- Use plain words and short sentences. Explain a technical word the first time, or leave it out.
- Build mockups with the HTML and classes in the template so they look like EggPal. Use the real labels and realistic numbers. Outline the new part with the `new` class.
- Mark steps the user must do, such as running a SQL script in SSMS, as You.
- Excerpts show planned code, not finished code. Follow the style of the existing files.
- Escape `<`, `>` and `&` inside excerpts as `&lt;`, `&gt;` and `&amp;`.
- Keep everything in the one file: no scripts, outside links, web fonts or images from the internet.
- Do not put passwords, connection strings or real customer details in the page.

## 3. Check and open it

1. Search the file for `[[`. Nothing should be left.
2. If a browser tool is available, take a screenshot and fix anything cut off or overlapping.
3. Open it in PowerShell: `Invoke-Item plans/{ShortName}.html`

## 4. Reply

Keep the reply to a few lines, because the page is the plan. Give a link to the file, one sentence on what it proposes, and any question from Your decision. Do not repeat the plan in the chat. End by asking whether to build it.

When the user asks for changes, update the same file and say in one line what changed. Do not commit the file unless asked.
