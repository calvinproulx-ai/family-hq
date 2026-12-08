// Family HQ settings. This is the only file to change when an address changes or a new card is wanted.
window.HQ_CONFIG = {
  // Raise this every time anything in this repository is published: the date, then a counter. It shows at the foot of the page.
  version: "2026.12.08.2",
  // The Google Apps Script web app that saves the quick links (ends in /exec). It is the same one the meals site uses.
  api: "https://script.google.com/macros/s/AKfycbyBN5lKj6bcXyeeNwbVkoERxZgcKDamEs_sM326OLiIuretNV1XspGPi3Uz30X0zn15KQ/exec",
  // The meals site. "Today at a glance" reads its data/week.json.
  meals: "https://calvinproulx-ai.github.io/family-meals/",
  // The big cards under "Today at a glance". To add a card, add a line. Icons: meals, nanny, tasks, prep, link, star, home.
  cards: [
    {title: "Meal planning", text: "This week’s menu, prep and groceries", url: "https://calvinproulx-ai.github.io/family-meals/", icon: "meals"},
    {title: "Nanny tracker", text: "Lily and Teddy’s daily plan", url: "https://calvinproulx-ai.github.io/lily-teddy-planner/", icon: "nanny"},
    {title: "Family To Do", text: "Household priorities and repeating chores", url: "https://calvinproulx-ai.github.io/family-to-do/", icon: "home"},
    {title: "Tay To Do", text: "Tay’s priorities and daily routines", url: "https://calvinproulx-ai.github.io/tay-to-do/", icon: "star"},
    {title: "Thermo To Do", text: "Work tasks and daily routines", url: "https://calvinproulx-ai.github.io/thermo-to-do/", icon: "tasks"}
  ]
};
