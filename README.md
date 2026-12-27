# Haybale Games website

The studio site for haybalegames.com: a plain static site (no build step). Open `index.html` in a browser to see it.
It has a tab for each game in the Haybale Games launcher plus a Launcher tab with the Windows download.

## Updating it

Everything you change lives in **games.js**:

- **New picture:** put the file in `images/<game folder>/` (JPG, about 1600 px wide) and add a line to that game's `pictures`.
- **New game:** copy a whole game block, change the words and its `folder`. Use the same `id` as in the launcher's
  `catalog.json` (hayride-launcher `phone/catalog.json`, served at apps.homegrowndiner.com). A tab appears by itself, but
  also add a link for it in the `<nav>` of `index.html` and `privacy.html`.
- **News:** add a line to that game's `news` (newest shows first).
- **Donate link:** change `donate` in games.js, and the two `data-donate` links in `index.html` (used if scripts are off).
  PayPal sends donors back to `haybalegames.com/?thanks=1`, which shows the thank-you message.
- **Coming soon:** add it to `soon` for a card on the home tab.
- **New launcher version:** change `launcher.version`, and take a new `images/launcher.png` if it looks different. The download itself stays on homegrowndiner.com
  (`downloads/HaybaleGamesSetup.exe`), because the launcher updates itself from there.

Then commit and push; GitHub Pages republishes in a minute or two.

## Files

- `index.html` page layout, home tab, launcher tab and the drawn hay-field picture
- `style.css` colours, fonts, layout
- `site.js` builds the game tabs, cards and galleries from games.js and switches tabs (`#hayhem` etc. in the address)
- `games.js` the list you edit
- `images/diner`, `images/slop`, `images/test` screenshots; `images/launcher.png` the launcher
- `privacy.html` privacy page
- `CNAME` tells GitHub Pages the site's address (haybalegames.com)

## Going live on GitHub Pages

1. Buy `haybalegames.com` at any registrar (Cloudflare Registrar sells at cost).
2. Make this repository **public** (Pages on a free account needs a public repo).
3. Repo Settings > Pages: deploy from branch `main`, folder `/ (root)`. Custom domain: `haybalegames.com`.
4. At the registrar's DNS page add:
   - four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - one `CNAME` record for `www` pointing to `ichaznards.github.io`
5. When GitHub shows the domain as verified, tick **Enforce HTTPS** (can take up to a day to appear).

## Link preview card

`images/share-v4.jpg` (1200×630) is what Discord and other apps show for a link. It's made by `tools/share-card.js`
(Node + Playwright): each game's own screenshot and characters in its half. Run `node tools/share-card.js`, then copy
`/tmp/card/share-split.jpg` over `images/share-vN.jpg` (bump N on every change so Discord refetches).

## Home banner scenes

Each half of the home banner plays its game's clips from `video/` in turn (the `data-reel` list on the
`.pan` link in `index.html`; site.js crossfades and shows each for at least 5 seconds). The left half is the
Homegrown Diner Remake: its clips are cut from the remake trailer; Hayhem clips are recorded in the game (Godot 4.8, `godot/tests/banner_film.tscn` in the
Hayhem project; its `godot/docs/BANNER.md` says how to film and encode them). Give a changed clip a new
file name, so nobody keeps seeing the old one from their browser's cache.
