# fs-pokedex-pipeline

This repository contains the Pokedex app and its CI/CD pipeline for the Full Stack Open course.

## Run locally

Run `npm install` to install dependencies.

- `npm start` starts the development server.
- `npm test` runs the unit tests.
- `npm run test:e2e` runs the browser tests.
- `npm run eslint` checks the JavaScript.
- `npm run build` creates the production build.
- `npm run start-prod` serves the production build.

## CI/CD

Pull requests run the build, lint, unit, and browser tests. Merging to `main` triggers a Render deployment after those checks pass.
