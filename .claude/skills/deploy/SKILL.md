---
name: deploy
description: Runs lint and builds the production bundle, then pushes to staging.
---

# Deploy

Deploy the app to staging by running tests, building the production bundle, and pushing to the staging area.

## Steps

1. **Run tests** — execute `npm run lint` to catch any errors. If lint fails, stop and report the issues; do not proceed.

2. **Build production bundle** — run `npm run build`. If the build fails, stop and report the error; do not proceed.

3. **Push to staging** — run `npm run preview` to verify the production build locally, then notify the user the build is ready for staging deployment and show the output directory (`dist/`).

Report the result of each step clearly. If any step fails, show the error output and stop.
