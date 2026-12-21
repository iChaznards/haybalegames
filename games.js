// ============================================================
//  HAYBALE GAMES WEBSITE: the only file you need to edit
// ============================================================
//
//  Each game below gets its own tab. Keep the same "id" as in
//  catalog.json (apps.homegrowndiner.com), so the site and the
//  launcher talk about the same game.
//
//  New screenshot?  Put it in images/<folder>/ (JPG, about
//                   1600 px wide) and add a line to "pictures".
//                   The first picture shows first.
//
//  New game?        Copy a whole { ... } block, change it, and
//                   add its pictures folder. A tab appears.
//
//  Coming soon?     "soon" shows a card on the home tab with no
//                   tab of its own.
// ============================================================

window.SITE = {
  updated: "December 2026",

  launcher: {
    version: "1.1.2",
    // The launcher lives on homegrowndiner.com so it keeps updating itself from there.
    setup: "https://homegrowndiner.com/downloads/HaybaleGamesSetup.exe",
    size: "about 240 KB"
  },

  games: [
    {
      id: "homegrown-diner",
      name: "Homegrown Diner",
      tagline: "Grow it, cook it, serve it.",
      accent: "#ffb627",
      folder: "diner",
      hero: "hero.jpg",
      status: "Testers now",
      platforms: ["Windows", "Haybale Games launcher"],
      play: { label: "Get the launcher", href: "#launcher" },
      more: { label: "homegrowndiner.com", href: "https://homegrowndiner.com/" },
      about: [
        { head: "Grow", line: "Tend the fields through every season." },
        { head: "Cook", line: "Turn the harvest into something good." },
        { head: "Share", line: "Open the doors and fill the tables." }
      ],
      how: [
        "Download the Haybale Games launcher for Windows.",
        "Pick Homegrown Diner on the left.",
        "Testers type their access code, then press Install and Play."
      ],
      news: [
        { date: "2026-12-12", tag: "Dev diary", title: "The menu is set",
          body: "The design questions are answered and the farm and diner loop is locked in." }
      ],
      pictures: [
        { file: "barn-and-friends.jpg", caption: "Welcome to the farm" },
        { file: "full-house.jpg",       caption: "A full house" },
        { file: "table-for-four.jpg",   caption: "Table for four" },
        { file: "farmhouse-path.jpg",   caption: "Home sweet farmhouse" },
        { file: "lunch-rush.jpg",       caption: "Lunch rush" },
        { file: "farm-truck.jpg",       caption: "The farm truck" },
        { file: "front-porch.jpg",      caption: "Front porch" },
        { file: "horse-and-cart.jpg",   caption: "Horse and cart" },
        { file: "golden-hour.jpg",      caption: "Golden hour" },
        { file: "into-town.jpg",        caption: "A trip into town" },
        { file: "evening-drive.jpg",    caption: "Evening on the farm" },
        { file: "winter-farm.jpg",      caption: "Snow season" }
      ]
    },
    {
      id: "slop-to-farm",
      name: "Slop to Farm",
      tagline: "A chaotic farm-city where everyone is your neighbor.",
      accent: "#ff5fa2",
      folder: "slop",
      hero: "plaza-hero.jpg",
      status: "Free to play now",
      platforms: ["Web browser", "Phone and tablet", "Haybale Games launcher"],
      play: { label: "Play in your browser", href: "https://farm.homegrowndiner.com/" },
      about: [
        { head: "Grow real food", line: "Everyone in Slop Town eats slop. Plant the Open Farms and sell the good stuff at the Big Market." },
        { head: "Guard your cash", line: "Bank it before the Bandits find it, pop the crows and smash the Gem Piñata." },
        { head: "Wreck the town", line: "Race buggies, beat the arcade and blow up the Mega Mixer with your neighbors." }
      ],
      how: [
        "Press Play: it opens right in your browser, no download.",
        "On a phone or tablet it works the same, in Safari or Chrome.",
        "Type a first and last name, and you're in Slop Town."
      ],
      news: [
        { date: "2026-12-15", tag: "Patch notes", title: "Towns and police arrive",
          body: "Build a house, plant crops, and try not to get arrested." }
      ],
      pictures: [
        { file: "plaza.jpg",   caption: "Slop Town square" },
        { file: "farm.jpg",    caption: "The Open Farms" },
        { file: "race.jpg",    caption: "Gravy Gulch Run" },
        { file: "cannery.jpg", caption: "The Mega Mixer" },
        { file: "arcade.jpg",  caption: "Pixel Barn Arcade" }
      ]
    },
    {
      id: "homegrown-diner-test",
      name: "Test Build",
      tagline: "The rebuilt Homegrown Diner, for testers.",
      accent: "#5cb944",
      folder: "test",
      hero: "morning-on-the-farm.jpg",
      status: "Testers only",
      platforms: ["Windows", "Haybale Games launcher", "Access code"],
      play: { label: "Get the launcher", href: "#launcher" },
      about: [
        { head: "A whole story", line: "Thirty-three quests take the diner from dusty to the best table in town." },
        { head: "Up to four friends", line: "Farm, cook and serve together in co-op." },
        { head: "A town that lives", line: "Townsfolk with routines, fairs, seasons and snow." }
      ],
      how: [
        "Download the Haybale Games launcher for Windows.",
        "Pick Test Build on the left and type your tester code.",
        "Press Install, then Play. Updates download by themselves."
      ],
      news: [],
      pictures: [
        { file: "morning-on-the-farm.jpg",     caption: "Morning on the farm" },
        { file: "golden-hour-harvest.jpg",     caption: "Golden hour harvest" },
        { file: "animals-by-the-barn.jpg",     caption: "Animals by the barn" },
        { file: "full-house-at-the-diner.jpg", caption: "Full house at the diner" },
        { file: "cooking-pancakes.jpg",        caption: "Cooking pancakes" },
        { file: "town-square.jpg",             caption: "Town square" },
        { file: "harvest-party.jpg",           caption: "Harvest party" },
        { file: "winter-farm.jpg",             caption: "Winter on the farm" }
      ]
    }
  ],

  soon: [
    { name: "Next game", tagline: "Something goofy is cooking.", accent: "#3ec1ff" }
  ]
};
