# Haybale Games website

The studio site for haybalegames.com: a plain static site (no build step). Open `index.html` in a browser to see it.
It has a tab for each game plus a Launcher tab with the Windows download.

## Updating it

Everything you change lives in **games.js**:

- **New picture:** put the file in `images/<game folder>/` (JPG, about 1600 px wide) and add a line to that game's `pictures`.
- **New game:** copy a whole game block, change the words and its `folder`. Use the same `id` as in the launcher's
  `catalog.json` (hayride-launcher `phone/catalog.json`, served at apps.homegrowndiner.com). A tab appears by itself, but
  also add a link for it in the "Games" drop-down (`.menu`) of `index.html` and `privacy.html`.
- **Trailer:** put `video/<name>-trailer-<number>.mp4` (H.264, 30 fps, under 25 MB, about -15 LUFS) and a poster `.jpg` with the same
  name in `video/`, then set that game's `trailer`. Use a new number for every new version, because browsers keep the old file.
  Trailers only load and play when someone presses play. Music must be our own or free to use (see "Trailer music").
- **News:** add a line to that game's `news` (newest shows first).
- **Donate link:** change `donate` in games.js, and the two `data-donate` links in `index.html` (used if scripts are off).
  PayPal sends donors back to `haybalegames.com/?thanks=1`, which shows the thank-you message.
- **Coming soon:** add it to `soon` for a card on the home tab.
- **New launcher version:** change `launcher.version`, and take a new `images/launcher.png` if it looks different. The download itself stays on homegrowndiner.com
  (`downloads/HaybaleGamesSetup.exe`), because the launcher updates itself from there.

Then commit and push to `main`; Cloudflare republishes in a minute or two.

## Files

- `index.html` page layout, home tab, launcher tab and the drawn hay-field picture
- `style.css` colours, fonts, layout
- `site.js` builds the game tabs, cards and galleries from games.js and switches tabs (`#hayhem` etc. in the address)
- `nav.js` the Games drop-down
- `games.js` the list you edit
- `images/test` (Homegrown Diner), `images/slop` (Hayhem), `images/haybale`, `images/tram` screenshots; `images/launcher.png` the launcher
- `privacy.html` privacy page
- `404.html` shown for addresses that don't exist
- `wrangler.jsonc` Cloudflare settings; `.assetsignore` lists the files that are not published
- `worker/index.js` lets Safari and iPhones play the banner videos from Cloudflare

## Hosting

Cloudflare Workers serves the site (Worker `haybalegames-site`). It is connected to this repository, so a push to `main`
publishes by itself. Each file can be at most 25 MB.

## Link preview card

`images/share-v4.jpg` (1200×630) is what Discord and other apps show for a link. It's made by `tools/share-card.js`
(Node + Playwright): each game's own screenshot and characters in its half. Run `node tools/share-card.js`, then copy
`/tmp/card/share-split.jpg` over `images/share-vN.jpg` (bump N on every change so Discord refetches).

## Home banner scenes

Each half of the home banner plays its game's clips from `video/` in turn (the `data-reel` list on the
`.pan` link in `index.html`; site.js crossfades and shows each for at least 5 seconds). The left half is the
Homegrown Diner: its clips are cut from the remake trailer; Hayhem clips are recorded in the game (Godot 4.8, `godot/tests/banner_film.tscn` in the
Hayhem project; its `godot/docs/BANNER.md` says how to film and encode them). Give a changed clip a new
file name, so nobody keeps seeing the old one from their browser's cache.

## Trailer music

- Homegrown Diner: "Apple Cider" by Zane Little Music (CC0), from the game.
- Hayhem: "Sunny Side Up", our own, from the game's dance stage (its last chorus and ending, 2:40 to 3:12).
- Haybale Adventures: written for the teaser; played with the FluidR3 sound set (MIT).
- Tram Out: our own, from the game's Steam trailer.
