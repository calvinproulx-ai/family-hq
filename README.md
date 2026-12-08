# Family HQ

Our family's home page: what's for dinner tonight, the next prep session, quick links, and doors to the meal planner, the nanny tracker, Family To Do, Tay To Do and Thermo To Do. Each of those pages has a "Family HQ" button that comes back here.

- Live page: https://calvinproulx-ai.github.io/family-hq/
- Meal planning: https://calvinproulx-ai.github.io/family-meals/
- Nanny tracker: https://calvinproulx-ai.github.io/lily-teddy-planner/
- Family To Do: https://calvinproulx-ai.github.io/family-to-do/
- Tay To Do: https://calvinproulx-ai.github.io/tay-to-do/
- Thermo To Do: https://calvinproulx-ai.github.io/thermo-to-do/

## What's in this repository

- `index.html`: the whole page
- `config.js`: the addresses the page uses, the cards it shows and its version number
- `CLAUDE.md`: the working notes for whoever changes the page, person or AI assistant (`AGENTS.md` points to it)

There is nothing to build. The page runs on GitHub Pages from the `main` branch.

## Where things are saved

Quick links are saved to the "Family meals" Google Sheet, in a tab named **Links**, through the same Google Apps Script web app the meals site uses. That script lives in the meals repository (`apps-script/Code.gs`). The task lists that used to be on this page now have their own pages, each behind a card.

## On each phone

Nothing to set up. Open the page. Tip: add it to your home screen.

## Privacy

This repository is public and the page has no password, the same as the meals site and the nanny tracker. Anyone who has the page's address can see and change the quick links, so keep private details out of them.
