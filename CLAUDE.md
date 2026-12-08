# Family HQ — notes for any AI or person working on it

The Family HQ is our family's home page. It shows today at a glance, holds quick links, and opens the family's other pages: the meal planner, the nanny tracker and the three to-do lists. It is published with GitHub Pages at `https://calvinproulx-ai.github.io/family-hq/`.

The file is named `CLAUDE.md` so it matches the meals repository. It is the guide for every assistant, whichever one you are, and `AGENTS.md` points here.

## Working together

Calvin and his wife both work on this, each with their own AI assistant, and both publish to the same repository.

1. **Start from the newest copy.** Pull or re-read `main` before every change and read the last few commit messages.
2. **Raise `version` in `config.js` on every publish** (the date, then a counter: `2026.12.07.2`) and put it in the commit message. The page shows it at the foot, so either person can tell whether a phone has the latest.
3. **Update this file in the same commit** when you add a feature or change how something is saved.
4. **Say what you changed** in the commit message, in plain words.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page: HTML, CSS and JS in one file. Nothing to build |
| `config.js` | The web app address, the meals site address, the cards and the version |
| `README.md` | A short description for people |
| `AGENTS.md` | One line that sends other assistants to this file |

## What is on the page

- **Header.** Today's date, the title and the seasonal ornament.
- **Today at a glance.** Two rows, each a link:
  - *Dinner tonight* and dessert, read from the meals site's `data/week.json` (`plan` rows with `who: "Family"` and `slot: "Dinner"` or `"Dessert"` for today's date). If today is outside the posted week, the row says the plan isn't posted yet.
  - *Prep today* or *Next prep*: the first prep session dated today or later in `week.json`, with how many of its tasks are checked (from the Sheet's `Ticks`, list `prep:<week_start>`).
- **Cards.** One big link for each entry in `cards` in `config.js` (now Meal planning, Nanny tracker, Family To Do, Tay To Do and Thermo To Do; each of those pages has a "Family HQ" button back to this one). To add a section of the HQ that lives on another page, add a line there. Icons available: `meals`, `nanny`, `tasks`, `prep`, `link`, `star`, `home`.
- **No task lists.** The HQ used to hold shared task lists with a Mom / Dad switch. They were taken off the page in version 2026.12.08.2, because each list now has its own page (Family To Do, Tay To Do, Thermo To Do) behind a card. Don't add tasks back here; add a card for a new list instead.
- **Quick links.** Named links both of us open often. Edit shows the add form and a Remove button on each. Only `https://` addresses are accepted, and each link shows its site name so it can't hide where it goes.

## How it saves

The page talks to the same Google Apps Script web app as the meals site. The script's code is `apps-script/Code.gs` **in the `family-meals` repository**; change it there, never here, and follow that repository's notes for redeploying.

- Read: `GET <api>?hq=1` returns `{ok, hq: true, tasks: [...], links: [...], ticks: [...]}`. The page uses `links` and `ticks`. The script still sends `tasks` (the old HQ lists, kept in the Sheet's `Tasks` tab); the page ignores it.
- Write: `POST <api>` with a JSON body. Every reply is the full state again.
  - `{action: "link", op: "save", id, label, url}`: `url` must start with `https://`.
  - `{action: "link", op: "delete", id}`.
- The page makes up each `id` (6 to 24 lowercase letters and digits).
- Sheet tab: `Links` (`id, label, url, updated`). Don't rename the tab or its columns. The `Tasks` tab from the old HQ lists is still in the Sheet and the script still accepts the `task` action, but nothing on this page reads or writes it any more.
- A reply without `hq: true` means the deployed script is older than the code in the repository. The page then says the script needs its newest version.
- The last good copy is kept in the browser (`hq:state`), so the page still shows something when the Sheet can't be reached.

## Look and feel

The HQ uses the meals site's warm cookbook look: the same CSS variables (`--paper`, `--card`, `--panel`, `--terra`, `--green`, `--gold`, `--beet`), the same typefaces (Fraunces and Instrument Sans), a dark set for night mode, and the same seasonal ornament and accent color chosen by month. If the look changes on one site, change the other to match.

Two class names are taken by the drawn icons and must not be reused for anything else: `.t` (an icon's tint) and `.seg` (lines in the winter ornament). A style rule on either one distorts the icons.

## Don'ts

- Don't add a password or a settings screen. The web app address lives in `config.js` on purpose, so the page works with nothing to set up on a phone. The price is that anyone who has the page's address can read and change the quick links.
- Don't put anything private on the page or in this repository: no medical details, account numbers, passwords or door codes. It's public.
- Don't put text from the Sheet into the page as HTML. Everything people type is shown as plain text, and links are only ever `https://`.
- Don't copy the script into this repository. One copy, in `family-meals`.
