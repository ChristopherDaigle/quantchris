# quantchris.com

Source for [quantchris.com](https://quantchris.com), built with [Quarto](https://quarto.org) and published to GitHub Pages by the workflow in `.github/workflows/publish.yml` on every push to `main`.

## Where things live

| Folder | What goes there | Shows up on |
|---|---|---|
| `posts/` | Essays and notes | Writing, and the home page |
| `teaching/` | Teaching material | Teaching, and the home page |
| `projects/` | Projects (`group: current` or `earlier`) | Projects, and the home page |
| `off-the-clock/` | Screen, Sound, Books, Thoughts | Off the Clock, and the home page |
| `assets/` | Images, PDFs, exported notebooks (uploads from Pages CMS go in `assets/images/uploads/`) | Linked from pages |

Name new files `YYYY-MM-DD-short-title.md`. Notebooks (`.ipynb`) and `.qmd` files can go in the same folders.

## Posting

- **From a phone or browser:** sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. The editor is configured by `.pages.yml`. New entries start as drafts; switch Draft off to publish.
- **From a computer:** add or edit a file in the right folder and push. The site rebuilds in a minute or two.

## Home page

- **Start here** shows up to three entries marked `featured: true` (the "Feature in Start here" switch in Pages CMS). Keep three switched on.
- Below it, each section shows its newest entries that aren't already featured. The home page shows no dates.
- An `image` becomes the entry's card. Without one, the card gets a colored tile for its section or shelf.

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
