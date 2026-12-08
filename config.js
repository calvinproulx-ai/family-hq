// Family HQ settings. This is the only file to change when an address changes or a new card is wanted.
window.HQ_CONFIG = {
  // Raise this every time anything in this repository is published: the date, then a counter. It shows at the foot of the page.
  version: "2026.12.08.4",
  // The Google Apps Script web app the page reads from (ends in /exec): prep check-offs and the to-do lists. It is the same one the meals site uses.
  api: "https://script.google.com/macros/s/AKfycbyBN5lKj6bcXyeeNwbVkoERxZgcKDamEs_sM326OLiIuretNV1XspGPi3Uz30X0zn15KQ/exec",
  // The meals site. "Today at a glance" reads its data/week.json.
  meals: "https://calvinproulx-ai.github.io/family-meals/",
  // The tiles under "Today at a glance". To add a tile, add a line. Icons: meals, nanny, tasks, prep, link, star, home.
  // A to-do list gets `bar`, which shows today's score on its tile:
  //   bar: {plan: "name"}              the list is kept by the family web app under that name
  //   bar: {plan: "name", once: true}  the same, and a repeating chore that was missed several times counts once (Family To Do's rule)
  //   bar: {page: true}                the list has a Sheet of its own, and the HQ asks the list's page where it is (Tay To Do)
  cards: [
    {title: "Meal planning", text: "This week’s menu, prep and groceries", url: "https://calvinproulx-ai.github.io/family-meals/", icon: "meals"},
    {title: "Nanny tracker", text: "Lily and Teddy’s daily plan", url: "https://calvinproulx-ai.github.io/lily-teddy-planner/", icon: "nanny"},
    {title: "Family To Do", text: "Household priorities and repeating chores", url: "https://calvinproulx-ai.github.io/family-to-do/", icon: "home", bar: {plan: "family", once: true}},
    {title: "Tay To Do", text: "Tay’s priorities and daily routines", url: "https://calvinproulx-ai.github.io/tay-to-do/", icon: "star", bar: {page: true}},
    {title: "Thermo To Do", text: "Work tasks and daily routines", url: "https://calvinproulx-ai.github.io/thermo-to-do/", icon: "tasks", bar: {plan: "thermo"}}
  ]
};
