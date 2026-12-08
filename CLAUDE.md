# Family HQ — notes for any AI or person working on it

The Family HQ is our family's home page. It is a quick snapshot and a launch pad: today at a glance, then a tile for each of the family's other pages (the meal planner, the nanny tracker and the three to-do lists), with today's score on each to-do tile. Nothing is typed or changed on this page. It is published with GitHub Pages at `https://calvinproulx-ai.github.io/family-hq/`.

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
| `config.js` | The web app address, the meals site address, the tiles (and which ones show a score) and the version |
| `README.md` | A short description for people |
| `AGENTS.md` | One line that sends other assistants to this file |

## What is on the page

- **Header.** A drawn scene (sunrise over the bay, the fort's corner with its watchtower, a palm, a sailboat, the old town and the striped lighthouse, waves) over a navy plate with today's date and the title. Then a compass and a line that says when the page last heard from the Sheet.
- **Today at a glance.** Two rows, each a link:
  - *Dinner tonight* and dessert, read from the meals site's `data/week.json` (`plan` rows with `who: "Family"` and `slot: "Dinner"` or `"Dessert"` for today's date). If today is outside the posted week, the row says the plan isn't posted yet.
  - *Prep today* or *Next prep*: the first prep session dated today or later in `week.json`, with how many of its tasks are checked (from the Sheet's `Ticks`, list `prep:<week_start>`).
- **Tiles.** One for each entry in `cards` in `config.js` (now Meal planning, Nanny tracker, Family To Do, Tay To Do and Thermo To Do; each of those pages has a "Family HQ" button back to this one). Icons available: `meals`, `nanny`, `tasks`, `prep`, `link`, `star`, `home`.
- **Today's score on a to-do tile.** A tile whose card has `bar` is wide and shows the percent done today, a bar, "4 of 14 done today", and "Needs you most" on the list with the smallest share done. See "The scores" below.
- **Nothing else.** The HQ used to hold shared task lists with a Mom / Dad switch (taken off in 2026.12.08.2) and quick links (taken off in 2026.12.08.3). Don't add them back; a new list gets its own page and a tile.

## What it reads

The page only reads. It never sends a change anywhere.

- `GET <api>?hq=1` on the family web app returns `{ok, hq: true, ticks: [...], ...}`. The page uses `ticks` for the prep row. (The script still sends `tasks` and `links` and still accepts the `task` and `link` actions; the tabs are kept, nothing uses them.) The script's code is `apps-script/Code.gs` **in the `family-meals` repository**; change it there, never here.
- `GET <api>?plan=family` and `?plan=thermo` return those two lists as `{ok, plan, items: [{id, json}]}`.
- Tay To Do's list is in a Sheet of its own, set up by Taylor's assistant. The HQ fetches the Tay To Do page (same web address, so the browser allows it), finds the web app address and the access key that page holds, and asks for the list the same way that page does (`POST {key, action: "read"}`). The address and key are **not** copied into this repository. If the Tay To Do page changes how it syncs, `readTay()` and `fromTay()` here need to follow; until then that one tile says it can't read the list.
- The last good answers are kept in the browser: `hq:state` (prep check-offs) and `hq:bars` (each list's score with its day). A score from another day is never shown as today's.

## The scores

`dayScore(tasks, T, once)` counts the boxes ticked and the boxes in all for today, by the same rules the list pages use (see "How days work" in `thermo-to-do` and `family-to-do`): everything still open carries forward, what was finished today counts as done, daily routines count on the days they run. With `once` (Family To Do), a repeating chore that was missed several times counts as one box. The day is New York's, wherever the phone is. The percent is rounded down, so it says 100% only when every box is ticked.

- If a list page's rules change, change `dayScore()` to match and run the check that compares the HQ's numbers with the pages' own (see "Check before publishing").
- The HQ keeps only dates and ticks from the lists, never what a task says: no task words on the page, in its storage or in this repository.
- When a list can't be read, its tile keeps today's last known score and says "(last known)", or says it can't read the list. The other tiles carry on.
- The scores refresh when the page opens, when it comes back to the front, and every minute while it is in view.

## Look and feel

Since 2026.12.08.3 the HQ has its own look, all year: St. Augustine by the sea. Navy, gold and teal on cream, with coquina stone in the header. It no longer follows the meals site or the seasons.

- Colors are CSS variables at the top of the style block (`--navy`, `--gold`, `--gold2`, `--teal`, `--teal2`, `--paper`, `--card`, `--ink`, `--muted`), with a dark set for night mode. Change colors there. Gold is for trim and for text on navy; on cream, text is navy or teal so it stays readable.
- The header scene is one SVG drawn for this page. The sun's rays turn, the boat bobs, the palm sways and the waves roll; `prefers-reduced-motion` stops all of it. Every drawing here is our own: don't add logos or artwork from any company or from anyone's logo designs.
- Typefaces: Fraunces for headings and Instrument Sans for text, from Google Fonts.
- One class name is taken by the drawn icons and must not be reused for anything else: `.t` (an icon's tint).
- Check at 320px wide and up, on a wide screen, and in dark mode. Nothing should scroll sideways.

## Check before publishing

With stand-ins for the web app, the meals site and the Tay To Do page (never the real ones), and made-up lists:

1. Each to-do tile shows the same "N of M" as that list's own page shows for the same list, for a list with open, finished, skipped, repeating and daily entries.
2. A tick made on a list shows on the HQ within a minute.
3. With one list unreadable, its tile keeps the last known score and the others still update.
4. With everything unreadable and nothing remembered, the page says so in plain words and shows no error.
5. No request other than reads, no task words anywhere on the page or in its storage, no errors in the console.

## Don'ts

- Don't add anything that is typed, saved or checked off on this page. It is a snapshot and a launch pad.
- Don't add a password or a settings screen. The addresses live in `config.js` on purpose, so the page works with nothing to set up on a phone. Anyone who has the page's address can see it.
- Don't put anything private on the page or in this repository: no task words, medical details, account numbers, passwords or door codes. It's public.
- Don't copy the Tay To Do access key or web app address into this repository.
- Don't put text from the Sheet into the page as HTML. Everything read is shown as plain text.
- Don't copy the script into this repository. One copy, in `family-meals`.
