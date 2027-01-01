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
//
//  Trailer?     video/<name>-trailer-<number>.mp4 plus a .jpg with the same
//               name, then "trailer": "<name>-trailer-<number>". Always use
//               a new number, so nobody keeps seeing the old one.
//  "launcher": true  lists the game on the Launcher tab.

window.SITE = {
  "updated": "December 2026",
  "launcher": {
    "version": "1.7.0",
    "setup": "https://homegrowndiner.com/downloads/HaybaleGamesSetup.exe",
    "size": "about 250 KB"
  },
  "donate": "https://www.paypal.com/donate/?hosted_button_id=T5VD6ZSSHHDJQ",
  "games": [
    {
      "id": "homegrown-diner-test",
      "name": "Homegrown Diner",
      "tagline": "Grow it. Cook it. Win the town back.",
      "ages": "Recommended for ages 13 and up. Online play lets friends see each other's names and messages.",
      "accent": "#5cb944",
      "folder": "test",
      "castFolder": "remake",
      "hero": "harvest-ready.jpg",
      "status": "Testers now",
      "platforms": [
        "Windows",
        "Haybale Games launcher",
        "Access code"
      ],
      "play": {
        "label": "Get the launcher",
        "href": "#launcher"
      },
      "about": [
        {
          "head": "Grow",
          "line": "Plant, water and harvest through all four seasons, with your dog along for the work."
        },
        {
          "head": "Cook",
          "line": "Cook what you grew, serve the town and earn your stars."
        },
        {
          "head": "Together",
          "line": "Play alone or with up to seven friends on one farm."
        }
      ],
      "how": [
        "Download the Haybale Games launcher for Windows.",
        "Type your tester code at the bottom left and press Unlock.",
        "Pick Homegrown Diner on the left, then press Install and Play. Updates download by themselves."
      ],
      "cast": [
        {
          "file": "farmer.png",
          "name": "You"
        },
        {
          "file": "dog.png",
          "name": "Your dog"
        },
        {
          "file": "bea.png",
          "name": "Bea"
        },
        {
          "file": "cal.png",
          "name": "Cal"
        },
        {
          "file": "june.png",
          "name": "June"
        },
        {
          "file": "maya.png",
          "name": "Maya"
        },
        {
          "file": "sam.png",
          "name": "Sam"
        },
        {
          "file": "mayor.png",
          "name": "The mayor"
        },
        {
          "file": "officer.png",
          "name": "The officer"
        },
        {
          "file": "kid_kite.png",
          "name": "Kite kid"
        }
      ],
      "news": [
        {
          "date": "2026-12-31",
          "tag": "News",
          "title": "This is Homegrown Diner now",
          "body": "Our first farm and diner game has retired. This one carries on as Homegrown Diner, with a new town and a new trailer."
        },
        {
          "date": "2026-12-21",
          "tag": "Launcher",
          "title": "Now in the launcher",
          "body": "Testers find it in the launcher as Homegrown Diner. Type your access code at the bottom left."
        }
      ],
      "pictures": [
        {
          "file": "harvest-ready.jpg",
          "caption": "Ready to harvest"
        },
        {
          "file": "stir-the-pancakes.jpg",
          "caption": "Stirring the pancakes"
        },
        {
          "file": "three-star-lunch.jpg",
          "caption": "A three-star lunch"
        },
        {
          "file": "diner-open.jpg",
          "caption": "Open for business"
        },
        {
          "file": "feeding-the-animals.jpg",
          "caption": "Feeding time"
        },
        {
          "file": "new-town-square.jpg",
          "caption": "Town square"
        },
        {
          "file": "main-street.jpg",
          "caption": "Main street"
        },
        {
          "file": "park-pond.jpg",
          "caption": "The pond in the park"
        },
        {
          "file": "morning-neighbor.jpg",
          "caption": "Morning, neighbor!"
        },
        {
          "file": "apple-season.jpg",
          "caption": "Apple season"
        },
        {
          "file": "snow-plough.jpg",
          "caption": "Clearing the snow"
        },
        {
          "file": "confetti.jpg",
          "caption": "The whole crew"
        },
        {
          "file": "town-feast.jpg",
          "caption": "The town feast"
        }
      ],
      "tab": "homegrown-diner",
      "oldTabs": [
        "homegrown-diner-test"
      ],
      "heroPhone": "hero-phone.jpg",
      "trailer": "homegrown-diner-trailer-1",
      "launcher": true
    },
    {
      "id": "slop-to-farm",
      "tab": "hayhem",
      "oldTabs": [
        "slop-to-farm"
      ],
      "name": "Hayhem",
      "tagline": "Farm hard. Cause chaos. Take over the city.",
      "accent": "#ff5fa2",
      "folder": "slop",
      "castFolder": "slop",
      "hero": "town-square.jpg",
      "status": "Free to play now",
      "platforms": [
        "Web browser",
        "Phone and tablet",
        "Haybale Games launcher"
      ],
      "play": {
        "label": "Play in your browser",
        "href": "https://hayhem.haybalegames.com/"
      },
      "more": {
        "label": "Get the launcher",
        "href": "#launcher"
      },
      "about": [
        {
          "head": "Grow real food",
          "line": "Everyone in Hayhem City eats gloop. Plant the Open Farms and sell the good stuff at the Big Market."
        },
        {
          "head": "Guard your cash",
          "line": "Bank it before the Bandits find it, pop the crows and smash the Gem Piñata."
        },
        {
          "head": "Wreck the town",
          "line": "Race buggies, beat the arcade and blow up the Mega Mixer with your neighbors."
        }
      ],
      "how": [
        "Press Play: it opens right in your browser, no download.",
        "On a phone or tablet it works the same, in Safari or Chrome.",
        "Or play it in its own window on Windows: get the launcher, pick Hayhem and press Install.",
        "Sign in or play without an account, and you're in Hayhem City."
      ],
      "cast": [
        {
          "file": "playera.png",
          "name": "You"
        },
        {
          "file": "clover.png",
          "name": "Clover"
        },
        {
          "file": "nana.png",
          "name": "Nana"
        },
        {
          "file": "pip.png",
          "name": "Pip"
        },
        {
          "file": "cop.png",
          "name": "The cop"
        },
        {
          "file": "bandit.png",
          "name": "A Bandit"
        },
        {
          "file": "skin_chef.png",
          "name": "Chef look"
        },
        {
          "file": "skin_cow.png",
          "name": "Cow look"
        }
      ],
      "news": [
        {
          "date": "2026-12-31",
          "tag": "Video",
          "title": "A first look in motion",
          "body": "Buggies, dragons and a dance or two: see the new trailer."
        },
        {
          "date": "2026-12-15",
          "tag": "Patch notes",
          "title": "Towns and police arrive",
          "body": "Build a house, plant crops, and try not to get arrested."
        }
      ],
      "pictures": [
        {
          "file": "town-square.jpg",
          "caption": "Hayhem City square"
        },
        {
          "file": "dragon-boss.jpg",
          "caption": "The dragon comes to town"
        },
        {
          "file": "buggy-jump.jpg",
          "caption": "Buggy jump"
        },
        {
          "file": "party-night.jpg",
          "caption": "Party night"
        },
        {
          "file": "open-farms.jpg",
          "caption": "The Open Farms"
        },
        {
          "file": "race.jpg",
          "caption": "Racing out of town"
        },
        {
          "file": "cannery.jpg",
          "caption": "The Mega Mixer"
        },
        {
          "file": "arcade.jpg",
          "caption": "Pixel Barn Arcade"
        },
        {
          "file": "volcano-night.jpg",
          "caption": "Volcano night"
        },
        {
          "file": "snow-dance.jpg",
          "caption": "Dancing in the snow"
        }
      ],
      "support": "Hayhem is free to play. If you're having fun, you can chip in to help us keep adding to it.",
      "trailer": "hayhem-trailer-1",
      "launcher": true
    },
    {
      "id": "haybale-adventures",
      "name": "Haybale Adventures",
      "tagline": "Tall tales. Real trouble. Bring a bucket.",
      "accent": "#ffb627",
      "folder": "haybale",
      "hero": "hero.jpg",
      "heroPhone": "hero-phone.jpg",
      "trailer": "haybale-adventures-trailer-1",
      "status": "In the making",
      "platforms": [
        "PC",
        "In the making"
      ],
      "play": {
        "label": "Watch the teaser",
        "href": "#haybale-adventures-trailer"
      },
      "about": [
        {
          "head": "A tall tale",
          "line": "A falling skillet knocks a new farmer into the tall tales that lie over the real farm, town and city."
        },
        {
          "head": "Farmyard armor",
          "line": "Milk-can plate, a bucket helmet and a big hammer, against pumpkins, goblins and the Straw King."
        },
        {
          "head": "Side by side",
          "line": "An open-world story RPG we're building for up to eight friends."
        }
      ],
      "news": [
        {
          "date": "2026-12-31",
          "tag": "New game",
          "title": "Haybale Adventures is a whole new game",
          "body": "We kept the name and started fresh. The teaser shows our first characters in the game engine, so a lot will still change."
        }
      ],
      "pictures": [
        {
          "file": "face-off.jpg",
          "caption": "Facing the Straw King"
        },
        {
          "file": "on-the-road.jpg",
          "caption": "Suited up in milk cans"
        },
        {
          "file": "straw-king.jpg",
          "caption": "The Straw King"
        },
        {
          "file": "scarecrow-and-goblins.jpg",
          "caption": "A scarecrow and his goblins"
        },
        {
          "file": "pumpkin-rollers.jpg",
          "caption": "Pumpkin Rollers"
        }
      ]
    },
    {
      "id": "tram-out",
      "name": "Tram Out",
      "tagline": "Hold off the dead. Catch the last tram.",
      "accent": "#ff6b4a",
      "folder": "tram",
      "hero": "hero.jpg",
      "heroPhone": "hero-phone.jpg",
      "trailer": "tram-out-trailer-1",
      "heroPosition": "100% 12%",
      "status": "In the making",
      "platforms": [
        "PC",
        "In the making"
      ],
      "play": {
        "label": "Watch the trailer",
        "href": "#tram-out-trailer"
      },
      "about": [
        {
          "head": "Survive",
          "line": "Your weapons fire on their own. You steer, grab gems and pick upgrades while the crowd closes in."
        },
        {
          "head": "Build",
          "line": "Chain gas, fire and lightning, and join weapons with upgrades into ultimates."
        },
        {
          "head": "Board or die",
          "line": "When the tram arrives you have 30 seconds to fight your way on."
        }
      ],
      "news": [
        {
          "date": "2026-12-31",
          "tag": "Video",
          "title": "Tram Out: Board or Die",
          "body": "Our first game that isn't about a farm. See how a night goes in the trailer."
        }
      ],
      "pictures": [
        {
          "file": "tram-arrives.jpg",
          "caption": "The tram is here"
        },
        {
          "file": "huge-wave.jpg",
          "caption": "A very big crowd"
        },
        {
          "file": "boss-warning.jpg",
          "caption": "Get out of the circle"
        },
        {
          "file": "level-up.jpg",
          "caption": "Pick a card"
        },
        {
          "file": "inside-the-tram.jpg",
          "caption": "Inside your tram"
        },
        {
          "file": "stepping-off.jpg",
          "caption": "Stepping off in Iron Hollow"
        },
        {
          "file": "boarded-ticket.jpg",
          "caption": "Boarded"
        }
      ]
    }
  ],
  "soon": []
};
