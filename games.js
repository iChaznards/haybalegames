// ============================================================
//  HAYBALE GAMES WEBSITE: the only file you need to edit
// ============================================================
//
//  Each game below gets its own tab. Keep the same "id" as in
//  catalog.json (apps.homegrowndiner.com), so the site and the
//  launcher talk about the same game. "tab" is the name in the
//  web address (#hayhem) when it should be another one, and
//  "oldTabs" are earlier names that still open it.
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
    version: "1.7.0",
    // The launcher lives on homegrowndiner.com so it keeps updating itself from there.
    setup: "https://homegrowndiner.com/downloads/HaybaleGamesSetup.exe",
    size: "about 250 KB"
  },

  // Every Donate button on the site opens this PayPal page. A game with "support" also gets one on its own tab.
  donate: "https://www.paypal.com/donate/?hosted_button_id=T5VD6ZSSHHDJQ",

  games: [
    {
      id: "homegrown-diner",       // the launcher's name for it, from before it was called Haybale Adventures: keep it
      tab: "haybale-adventures", oldTabs: ["homegrown-diner"],
      name: "Haybale Adventures",
      tagline: "Grow it, cook it, serve it.",
      accent: "#ffb627",
      folder: "diner",
      hero: "hero.jpg", heroPhone: "hero-phone.jpg",   // the tall one shows on phones
      status: "Testers now",
      platforms: ["Windows", "Haybale Games launcher"],
      play: { label: "Get the launcher", href: "#launcher" },
      more: { label: "Visit the website", href: "https://haybaleadventures.haybalegames.com/" },
      about: [
        { head: "Grow", line: "Tend the fields through every season." },
        { head: "Cook", line: "Turn the harvest into something good." },
        { head: "Share", line: "Open the doors and fill the tables." }
      ],
      how: [
        "Download the Haybale Games launcher for Windows.",
        "Testers type their access code at the bottom left and press Unlock.",
        "Pick Haybale Adventures on the left, then press Install and Play."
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
      id: "slop-to-farm",          // the launcher's name for it, from before it was called Hayhem: keep it
      tab: "hayhem", oldTabs: ["slop-to-farm"],
      name: "Hayhem",
      tagline: "Farm hard. Cause chaos. Take over the city.",
      accent: "#ff5fa2",
      folder: "slop",
      castFolder: "slop",
      hero: "town-square.jpg",
      status: "Free to play now",
      platforms: ["Web browser", "Phone and tablet", "Haybale Games launcher"],
      play: { label: "Play in your browser", href: "https://hayhem.haybalegames.com/" },
      more: { label: "Get the launcher", href: "#launcher" },
      about: [
        { head: "Grow real food", line: "Everyone in Hayhem City eats gloop. Plant the Open Farms and sell the good stuff at the Big Market." },
        { head: "Guard your cash", line: "Bank it before the Bandits find it, pop the crows and smash the Gem Piñata." },
        { head: "Wreck the town", line: "Race buggies, beat the arcade and blow up the Mega Mixer with your neighbors." }
      ],
      how: [
        "Press Play: it opens right in your browser, no download.",
        "On a phone or tablet it works the same, in Safari or Chrome.",
        "Or play it in its own window on Windows: get the launcher, pick Hayhem and press Install.",
        "Sign in or play without an account, and you're in Hayhem City."
      ],
      cast: [
        { file: "playera.png", name: "You" }, { file: "clover.png", name: "Clover" }, { file: "nana.png", name: "Nana" },
        { file: "pip.png", name: "Pip" }, { file: "cop.png", name: "The cop" }, { file: "bandit.png", name: "A Bandit" },
        { file: "skin_chef.png", name: "Chef look" }, { file: "skin_cow.png", name: "Cow look" }
      ],
      news: [
        { date: "2026-12-15", tag: "Patch notes", title: "Towns and police arrive",
          body: "Build a house, plant crops, and try not to get arrested." }
      ],
      pictures: [
        { file: "town-square.jpg", caption: "Hayhem City square" },
        { file: "open-farms.jpg",  caption: "The Open Farms" },
        { file: "race.jpg",    caption: "Racing out of town" },
        { file: "cannery.jpg", caption: "The Mega Mixer" },
        { file: "arcade.jpg",  caption: "Pixel Barn Arcade" }
      ],
      support: "Hayhem is free to play. If you're having fun, you can chip in to help us keep adding to it."
    },
    {
      id: "homegrown-diner-test",
      name: "Homegrown Diner",
      tagline: "The rebuilt Homegrown Diner, for testers.",
      ages: "Recommended for ages 13 and up. Online play lets friends see each other's names and messages.",
      accent: "#5cb944",
      folder: "test",
      castFolder: "remake",
      hero: "morning-on-the-farm.jpg",
      status: "Testers only",
      platforms: ["Windows", "Haybale Games launcher", "Access code"],
      play: { label: "Get the launcher", href: "#launcher" },
      about: [
        { head: "A whole story", line: "Quest driven storyline that takes the diner from dusty and forgotten to the best table in town." },
        { head: "Up to four friends", line: "Farm, cook and serve together in co-op." },
        { head: "A town that lives", line: "Townsfolk with routines, fairs, seasons and snow." }
      ],
      how: [
        "Download the Haybale Games launcher for Windows.",
        "Type your tester code at the bottom left and press Unlock.",
        "Pick Homegrown Diner on the left, then press Install and Play. Updates download by themselves."
      ],
      cast: [
        { file: "farmer.png", name: "You" }, { file: "dog.png", name: "Your dog" }, { file: "bea.png", name: "Bea" },
        { file: "cal.png", name: "Cal" }, { file: "june.png", name: "June" }, { file: "maya.png", name: "Maya" },
        { file: "sam.png", name: "Sam" }, { file: "mayor.png", name: "The mayor" }, { file: "officer.png", name: "The officer" },
        { file: "kid_kite.png", name: "Kite kid" }
      ],
      news: [
        { date: "2026-12-21", tag: "Launcher", title: "Now in the launcher",
          body: "Testers find it in launcher 1.2.0 as Homegrown Diner. Type your access code next to it." }
      ],
      pictures: [
        { file: "morning-on-the-farm.jpg",     caption: "Morning on the farm" },
        { file: "golden-hour-harvest.jpg",     caption: "Golden hour harvest" },
        { file: "animals-by-the-barn.jpg",     caption: "Animals by the barn" },
        { file: "full-house-at-the-diner.jpg", caption: "Full house at the diner" },
        { file: "cooking-pancakes.jpg",        caption: "Cooking pancakes" },
        { file: "diner.jpg",                   caption: "Out front of the diner" },
        { file: "town-bus.jpg",                caption: "The town bus" },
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
