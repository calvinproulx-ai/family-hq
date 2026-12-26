// Family HQ settings. This is the only file to change when an address changes or a new card is wanted.
window.HQ_CONFIG = {
  // Raise this every time anything in this repository is published: the date, then a counter. It shows at the foot of the page.
  // It must match the ?v= on index.html's <script src="config.js?v=..."> tag: that query is what makes a phone
  // holding an old copy fetch the new one, and the page compares the two to know it is out of date.
  version: "2026.12.26.2",
  // The Google Apps Script web app the page reads from (ends in /exec): the to-do lists and the check-offs a tally tile counts. It is the same one the meals site uses.
  api: "https://script.google.com/macros/s/AKfycbyBN5lKj6bcXyeeNwbVkoERxZgcKDamEs_sM326OLiIuretNV1XspGPi3Uz30X0zn15KQ/exec",
  // The tiles. They come right after the header. To add a tile, add a line. Icons: meals, nanny, tasks, prep, link, star, home, lock.
  //   archive: true            the tile moves to the quiet "Finished" group at the foot of the page, in a lighter font
  // A to-do list gets `bar`, which shows today's score on its tile:
  //   bar: {plan: "name"}              the list is kept by the family web app under that name
  //   bar: {plan: "name", once: true}  the same, and a repeating chore that was missed several times counts once (Family To Do's rule)
  //   bar: {page: true}                the list has a Sheet of its own, and the HQ asks the list's page where it is (Tay To Do)
  // A tile can show how far along a set of goals is, again without reading any words:
  //   goals: {board: "Proulx", years: [2027, 2026]}   counts from the Goals tab; the first year with any goals is the one shown.
  //                                                   One tile is enough: the goals page switches board and year itself.
  //                                                   The tile hides itself while that board is empty.
  // A tile can also show a plain tally of check-offs, without reading any words:
  //   tally: {list: "name:YYYY-MM-DD", first: "YYYY-MM-DD", days: 14}   one check-off per day ("d" + the date), each ticked the evening before
  // and a tile can come and go by date (New York): from: "YYYY-MM-DD", until: "YYYY-MM-DD" (the last day it shows).
  // Where the goals themselves live. Only this link travels to the goals page; opening it needs a Google sign-in.
  goalsSheet: "https://docs.google.com/spreadsheets/d/18JrCPXWIktyemNOpx0eCDGRW1aK46SmbA9Jw-rOuveY/edit#gid=526120363",
  cards: [
    {title: "Meal planning", text: "This week’s menu, prep and groceries", url: "https://calvinproulx-ai.github.io/family-meals/", icon: "meals"},
    {title: "Nanny tracker", text: "Lily and Teddy’s daily plan", url: "https://calvinproulx-ai.github.io/lily-teddy-planner/", icon: "nanny"},
    {title: "Mischief Dept.", text: "December 2026", url: "https://calvinproulx-ai.github.io/family-hq/mischief/", icon: "lock", tally: {list: "elves:2026-12-12", first: "2026-12-12", days: 14}, archive: true},
    {title: "Family goals", text: "Ours, Tay’s and mine — switch on the page", url: "https://calvinproulx-ai.github.io/family-hq/goals/", icon: "star", goals: {board: "Proulx", years: [2027, 2026]}},
    {title: "Family To Do", text: "Household priorities and repeating chores", url: "https://calvinproulx-ai.github.io/family-to-do/", icon: "home", bar: {plan: "family", once: true}},
    {title: "Tay To Do", text: "Tay’s priorities and daily routines", url: "https://calvinproulx-ai.github.io/tay-to-do/", icon: "star", bar: {page: true}},
    {title: "Thermo To Do", text: "Work tasks and daily routines", url: "https://calvinproulx-ai.github.io/thermo-to-do/", icon: "tasks", bar: {plan: "thermo"}}
  ]
};
