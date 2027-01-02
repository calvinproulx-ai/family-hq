# Family HQ — notes for any AI or person working on it

The Family HQ is our family's home page. It is a launch pad with a quick snapshot: under the header it goes straight to a tile for each of the family's other pages (the nanny tracker, the family goals and the three to-do lists), with today's score on each to-do tile. Nothing is typed or changed on this page. It is published with GitHub Pages at `https://calvinproulx-ai.github.io/family-hq/`.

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
| `config.js` | The web app address, the tiles (and which ones show a score) and the version |
| `README.md` | A short description for people |
| `AGENTS.md` | One line that sends other assistants to this file |
| `mischief/index.html` | The sealed file: a one-season page for the parents, on its own address (`/family-hq/mischief/`). See "The sealed file" |

## What is on the page

- **Header.** A drawn beach scene (the sun on the water, a sandbar with two palms, an umbrella, a ball and a starfish, a sailboat, a green island with a striped lighthouse, waves) over a strip of sand with today's date and the title. Then a line that says when the page last heard from the Sheet, and a hibiscus.
- **No "Today at a glance".** Until 2026.12.09.1 a green panel here showed tonight's dinner and the next prep session, read from the meals site. Calvin had it removed on Dec 9, 2026 ("Go right to the tiles"). Don't bring it back, and don't put anything else between the header and the tiles, unless he asks. The page no longer reads anything from the meals site.
- **Tiles.** One for each entry in `cards` in `config.js` (now Nanny tracker, the sealed tile "Mischief Dept." through Dec 31, 2026, Family To Do, Tay To Do and Thermo To Do; each of those pages has a "Family HQ" button back to this one). The Meal planning tile was removed on Jan 2, 2027 at Calvin's request, when the meals site was put behind a password; don't add it back unless he asks. Icons available: `meals`, `nanny`, `tasks`, `prep`, `link`, `star`, `home`, `lock`. A card may have `from` and `until` (New York dates): outside them the tile is not shown, and an open page adds or drops it by itself when the day changes.
- **A tally on a tile.** A card with `tally: {list, first, days}` is wide and shows "3/14", a striped bar and one line of status ("First night: Fri, Dec 11", "Tonight's job is waiting", "Tonight's job is done", "Last day. Nothing to do tonight.", "All wrapped up"). It counts check-offs the page already has from `?hq=1`: one item named `d<date>` for each of `days` days from `first`, each ticked the evening before its day. It never reads or shows a word from the list behind it, and it never takes "Needs you most".
- **Today's score on a to-do tile.** A tile whose card has `bar` is wide and shows the percent done today, a bar, "4 of 14 done today", and "Needs you most" on the list with the smallest share done. See "The scores" below.
- **Nothing else.** The HQ used to hold shared task lists with a Mom / Dad switch (taken off in 2026.12.08.2) and quick links (taken off in 2026.12.08.3). Don't add them back; a new list gets its own page and a tile.

## What it reads

The page only reads. It never sends a change anywhere.

- `GET <api>?hq=1` on the family web app returns `{ok, hq: true, ticks: [...], ...}`. The page uses `ticks` only for a tally tile. (The script still sends `tasks` and `links` and still accepts the `task` and `link` actions; the tabs are kept, nothing uses them.) The script's code is `apps-script/Code.gs` **in the `family-meals` repository**; change it there, never here.
- `GET <api>?plan=family` and `?plan=thermo` return those two lists as `{ok, plan, items: [{id, json}]}`.
- Tay To Do's list is in a Sheet of its own, set up by Taylor's assistant. The HQ fetches the Tay To Do page (same web address, so the browser allows it), finds the web app address and the access key that page holds, and asks for the list the same way that page does (`POST {key, action: "read"}`). The address and key are **not** copied into this repository. If the Tay To Do page changes how it syncs, `readTay()` and `fromTay()` here need to follow; until then that one tile says it can't read the list.
- The last good answers are kept in the browser: `hq:state` (check-offs) and `hq:bars` (each list's score with its day). A score from another day is never shown as today's.

## The scores

`dayScore(tasks, T, once)` counts the boxes ticked and the boxes in all for today, by the same rules the list pages use (see "How days work" in `thermo-to-do` and `family-to-do`): everything still open carries forward, what was finished today counts as done, daily routines count on the days they run. With `once` (Family To Do), a repeating chore that was missed several times counts as one box. The day is New York's, wherever the phone is. The percent is rounded down, so it says 100% only when every box is ticked.

- If a list page's rules change, change `dayScore()` to match and run the check that compares the HQ's numbers with the pages' own (see "Check before publishing").
- The HQ keeps only dates and ticks from the lists, never what a task says: no task words on the page, in its storage or in this repository.
- When a list can't be read, its tile keeps today's last known score and says "(last known)", or says it can't read the list. The other tiles carry on.
- The scores refresh when the page opens, when it comes back to the front, and every minute while it is in view.

## Look and feel

The HQ has its own look, all year, and does not follow the meals site or the seasons. Since 2026.12.08.4 it is an island beach: turquoise water, palm and lagoon greens and warm sand, with coral and a mango-yellow sun for accents. (2026.12.08.3 was navy, gold and teal with a stone fort in the header. Calvin asked for the change the same day because it looked too much like his business website. Don't bring navy and gold, the fort or a compass back.)

- Colors are CSS variables at the top of the style block, with a dark set for night mode. Change colors there. For words: `--ink`, `--muted`, `--title` (the title and date), `--accent` (small labels), `--green` (the percent) and `--coral` ("HQ" and "Needs you most"); each is 4.5:1 or better on its background, except the large "HQ". For decoration only, never for small words: `--aqua`, `--aqua2`, `--leaf`, `--sun`, `--coral2`, `--sky`. `--beach1` and `--beach2` are the sand under the title, and the last wave in the scene is filled with `--beach1` so the water meets the sand.
- Each tile takes the next color in turn for its top edge and icon (`--edge`: coral, sun, leaf, aqua, sky). A finished list's bar runs from green to sun yellow. The list that needs you most gets a coral ring.
- The header scene is one SVG drawn for this page. The sun's rays turn, the boat bobs, the palms sway and the waves roll; `prefers-reduced-motion` stops all of it. On a wide screen only the lower part of the scene shows, so keep what matters below the middle. In night mode a dark wash (`.dusk`) sits over the scene. Every drawing here is our own: don't add logos or artwork from any company or from anyone's logo designs.
- Typefaces: Fraunces for headings and Instrument Sans for text, from Google Fonts.
- One class name is taken by the drawn icons and must not be reused for anything else: `.t` (an icon's tint).
- Check at 320px wide and up, on a wide screen, and in dark mode. Nothing should scroll sideways.

## Check before publishing

With stand-ins for the web app and the Tay To Do page (never the real ones), and made-up lists:

1. Each to-do tile shows the same "N of M" as that list's own page shows for the same list, for a list with open, finished, skipped, repeating and daily entries.
2. A tick made on a list shows on the HQ within a minute.
3. With one list unreadable, its tile keeps the last known score and the others still update.
4. With everything unreadable and nothing remembered, the page says so in plain words and shows no error.
5. No request other than reads, no task words anywhere on the page or in its storage, no errors in the console.

## The sealed file (`mischief/`)

A page for the parents only, for one season (December 2026). It is in this repository so it needs no setup of its own; it loads `../config.js` for the web app address and has its own `VERSION` at the top of its script. **Raise that `VERSION` whenever the page changes.**

- **Nothing of the plan is in this repository, and nothing may be added.** The titles, setups, notes and supplies live in the family Google Sheet (tab `Elves`, through the web app's plan service: `GET ?plan=elves`, entries `meta`, `supplies` and one `d<date>` per morning, each a JSON object). Calvin chose this on Dec 9, 2026 so the words are not in public code. Don't paste any of them into a file, a comment, a test kept here or a commit message.
- **The cover gives nothing away.** Before the check the page shows only "Sealed file / Grown-ups only" and a times-table question; it fetches nothing and holds no words of the plan. The browser tab's title stays "Mischief Dept." The HQ tile shows a padlock, a count and a status line. Keep all of that free of anything a child could read as a spoiler.
- **The check** is a speed bump for small children, not security: anyone who can do the sum, or who has the web app's address, can read the plan. Three misses pause the keypad for a few seconds. The file stays open in that tab for 30 minutes, closes itself after 5 minutes in the background, and "Hide" closes it at once and takes the words off the page.
- **Check-offs** use the web app's tick service, list `elves:2026-12-12`: item `d<date>` when that morning's adventure is set up, `s:<supply name in lower case>` for a supply. The HQ tile counts the `d` items. A tick is shown at once, sent in order, and taken back with a message if it cannot be saved.
- **Days** are New York's. "Tonight's mission" is tomorrow morning's entry.
- **Editing a night** (Edit in its file) saves that one entry back through the plan service. Supplies in the checklist are edited in the Sheet (or ask an assistant).
- **Printing** ("Print note" on a night, "Print every note" at the foot) opens a print screen first. Each page is drawn there as a picture, a Letter page at 200 dots to the inch: every note is a card with a striped border, the two helpers and the heading the Sheet gives, the note in the largest type that fits, and a seal; short notes go two to a page with a cut line, a long one gets a page of its own, and a small date label sits outside each card. "Print" prints only those pictures. "Share" (or "Save pictures" where the device has no Share) hands the same pictures over, which is the way to print from a phone when the page was opened from a Home Screen icon, where Print often does nothing. Calvin reported on Dec 9, 2026 that the first version's plain print did not work for him; that is why pages are pictures now. Don't go back to printing page text directly. The drawings on the cards are painted from this page's own inline SVG (`paintSvg`), and the pictures are thrown away when the screen is closed or the file is hidden.
- Text from the Sheet is always put on the page as text, never as HTML.
- After the season: the HQ tile hides itself after `until`. The page and the Sheet tab can stay; nothing repeats.

Check before publishing a change to it (stand-in web app, made-up plan): the cover fetches nothing and shows no plan words; each kind of day (before, a setup night, the last morning, after) shows the right card; a tick reaches the Sheet and comes back on a second phone; Hide and the background timer clear the page; edit and copy carry a note exactly; the print screen makes the right number of pages, a real print of it has that many sheets and nothing else on them, and Share or Save hands over the same pictures; nothing scrolls sideways from 320px up.

## Don'ts

- Don't add anything that is typed, saved or checked off on the HQ page itself. It is a snapshot and a launch pad. (The sealed file is its own page.)
- Don't add a password or a settings screen. The addresses live in `config.js` on purpose, so the page works with nothing to set up on a phone. Anyone who has the page's address can see it.
- Don't put anything private on the page or in this repository: no task words, medical details, account numbers, passwords or door codes. It's public.
- Don't copy the Tay To Do access key or web app address into this repository.
- Don't put text from the Sheet into the page as HTML. Everything read is shown as plain text.
- Don't copy the script into this repository. One copy, in `family-meals`.
