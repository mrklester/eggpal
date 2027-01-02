---
name: deploy-gh-pages
description: >-
  Builds the HabitPal frontend and publishes it to the gh-pages branch, which
  GitHub Pages serves as a website. Use when the user asks to deploy, publish
  or update the site on GitHub Pages, or to run gh-pages.
disable-model-invocation: true
---

# Deploy to GitHub Pages

Every push to `main` or `master` already deploys through `.github/workflows/deploy-gh-pages.yml`. Use this skill to deploy by hand, only when the user asks. The site is public.

## Before deploying

Run `git fetch origin`, then `git status -sb` and `git rev-list --left-right --count origin/main...HEAD`.

The deploy publishes whatever is in the working folder. If the branch is not `main`, there are uncommitted changes, or it differs from `origin/main`, say so and ask whether to publish it anyway. The next push to `main` will replace it.

## Deploy

From the repository root, run:

`npm run deploy`

This builds the app and pushes only the `dist` folder to the `gh-pages` branch. The build is part of deploying, not a verification step. Do not commit or push any other branch, and never edit `gh-pages` by hand.

## If it fails

- Build errors: show them and stop. Nothing was published.
- `gh-pages` not found: run `npm ci`, then try again.
- Push rejected or sign-in failed: report the error. Do not change the remote or credentials.

## After deploying

Give the user the link, https://mrklester.github.io/habitpal/, and say it can take a minute or two to update. If the page shows a 404, GitHub Pages may not be turned on: in the repository, Settings > Pages > Deploy from a branch > `gh-pages` and `/ (root)`.

GitHub Pages hosts only the frontend. Notes, activities and books need the API to be hosted too, with its address in `VITE_API_URL` and the site's origin in the API's `Cors:AllowedOrigins`.
