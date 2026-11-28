# quantchris.com

Source for [quantchris.com](https://quantchris.com), built with [Quarto](https://quarto.org) and published to GitHub Pages by the workflow in `.github/workflows/publish.yml` on every push to `main`.

## Where things live

| Folder | What goes there | Shows up on |
|---|---|---|
| `posts/` | Essays and notes | Home page and Writing |
| `teaching/` | Teaching material | Home page and Teaching |
| `projects/` | Projects (`group: current` or `earlier`) | Projects |
| `off-the-clock/` | Screen, Sound, Page, Thoughts | Off the Clock only |
| `assets/` | Images, PDFs, exported notebooks | Linked from pages |

Name new files `YYYY-MM-DD-short-title.md`. Notebooks (`.ipynb`) and `.qmd` files can go in the same folders.

## Posting

- **From a phone or browser:** sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. The editor is configured by `.pages.yml`. New entries start as drafts; switch Draft off to publish.
- **From a computer:** add or edit a file in the right folder and push. The site rebuilds in a minute or two.

## Preview locally (optional)

Install Quarto, then run `quarto preview` in this folder.

## License

Code and configuration: MIT (`LICENSE`). Writing, images, and the resume: all rights reserved (`LICENSE-CONTENT.md`); ask before reusing.
