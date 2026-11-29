# quantchris.com

Source for [quantchris.com](https://quantchris.com), built with [Quarto](https://quarto.org) and published to GitHub Pages by the workflow in `.github/workflows/publish.yml` on every push to `main`.

## Where things live

| Folder | What goes there | Shows up on |
|---|---|---|
| `posts/` | Essays, notes, and explainers (`explainer: true` lists a piece under Explainers) | Writing, and the home page |
| `projects/` | Research, analysis, and things built (`group: current`), in the order set by `position` ("Position on the Projects page"); `group: earlier` is kept for anything that should sit under Earlier work | Projects, and the home page |
| `off-the-clock/` | Seen, Heard, Read, Thought (the Shelf field) | Off the Clock only; the home page shows the four shelves |
| `assets/` | Images, PDFs, exported notebooks (uploads from Pages CMS go in `assets/images/uploads/`) | Linked from pages |

Name new files `YYYY-MM-DD-short-title.md`. Notebooks (`.ipynb`) and `.qmd` files can go in the same folders.

## Posting

- **From a phone or browser:** sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. The editor is configured by `.pages.yml`. New entries start as drafts; switch Draft off to publish.
- **From a computer:** add or edit a file in the right folder and push. The site rebuilds in a minute or two.

## Home page

- **Start here** shows up to three entries marked `featured: true` (the "Feature in Start here" switch in Pages CMS). Keep three switched on, and set "Position in Start here" (`start-order`: 1, 2, 3) to choose their order.
- Below it, Writing and Projects each show three finished entries: not featured, not a working draft, and not marked `home: false` ("Show on the home page" off in Pages CMS). They are ordered by `position` ("Position on the home page" for Writing, "Position on the Projects page" for Projects), 1 first. An entry with no position comes after every positioned one, so to put a new piece on the home page, give it a position and renumber the others. Working drafts appear on the home page only through Start here. Off the Clock shows its four shelves in a band at the bottom. The home page shows no dates.
- A post marked `in-progress: true` ("Working draft" in Pages CMS) is published with a note at the top saying it may change. Switch it off when the piece is final.
- An `image` becomes the entry's card. Without one, the card gets a colored tile for its section or shelf.

## Off the Clock

Each shelf is a tab, and `off-the-clock.html#heard` (or `#seen`, `#read`, `#thought`) opens that shelf directly.

## Interactive pages

A page with sliders or live charts needs two things:

1. `interactive: true` in its front matter. Only that page's security policy then allows the in-browser compiling the charts need (`'unsafe-eval'`); every other page keeps the strict policy.
2. `{{< include /_includes/interactive.qmd >}}` near the top, which loads d3, Plot and Inputs from `assets/vendor/observable/` instead of an outside server.

Don't put comments, forms, or anything readers can submit on an interactive page.

## Security

The policy lives in `_partials/metadata.html` (first thing in every page's head). Everything loads from this site: no outside fonts, scripts, images or trackers. Vendored libraries are pinned versions whose checksums were checked against npm.

## Preview locally (optional)

Install Quarto, then run `quarto preview` in this folder.

## License

Code and configuration: MIT (`LICENSE`). Writing, images, and the resume: all rights reserved (`LICENSE-CONTENT.md`); ask before reusing.
