# Slesdrafts home page

Workshop for the home page of [slesdrafts.com](https://slesdrafts.com). You can change anything in `home/`, nothing here goes live by itself.

## Start

Node 18 or newer, no install:

```bash
node server.js
```

- Desktop: http://localhost:5173/
- Mobile: http://localhost:5173/m

Reload the page after a change.

## What to edit

| File | What it is |
|---|---|
| `home/home.js` | "Who do you pick?", "Which map is next?", "And more" |
| `home/home.css` | the style of these sections |
| `home/extra.css` | style for everything else: title, header, sections below, footer |
| `home/extra.js` | small script for everything else |

`base/` is the current site as visitors get it (build 903). It is only there so the preview looks real. Please don't edit it, changes there can't be taken over.

Good to know:

- Write plain selectors in the two CSS files. `tools/css.js` makes them win against the old global CSS, so no `!important`.
- Text is always written twice: `T("deutsch","english")`. If you don't speak German, put the English text in both, we translate it.
- The class `sd-klar` on `body` is the default look. A selector starting with `.klar0 ` only applies to the second look, "Bold".
- Data is a small recorded sample, player names are replaced. Login, Slengine and other pages don't work here.
- Pictures are loaded from the live site.

## How we work

1. Fork the repo, make a small change on a new branch, open a pull request with a before and after screenshot (desktop and mobile).
2. Slesta decides what goes in. Accepted changes are moved into the real site by hand and go live with the next build.
3. Ask before you start something big.

By opening a pull request you agree that Slesdrafts may use, change and publish your contribution for as long as it wants. You can always show your work as your own. This is a free fan project, there is no pay.

Slesdrafts is unofficial and not endorsed by Supercell. Brawl Stars and its art belong to Supercell. The code is public so you can contribute, but it is not open source: please don't reuse it for another site. See [LICENSE](LICENSE).
