# Portfolio v3

Static site for amogharadhya.me, built with Astro.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # writes dist/

Laid out like a newspaper. The front page has the pinned stories, then three sections:
Production, Hardware and Installation, and Experiments. Classifieds lists what people can
hire you for, taken from `does` and `also` in each section. Each section has its own page.

## Projects

One Markdown file each in `src/content/work/`. Copy an existing one.

- `vertical`: `production`, `hardware` or `experiments`
- `headline`: the newspaper headline. The title is used if you leave it out.
- `more`: optional extra lines, used when the story has a wide column on the front page
- `order`: position within the vertical, 1 is first
- `pin`: puts it at the top of the homepage, 1 is first. Delete the line to unpin.
- `partOf`: lists it under another project instead of on its own, e.g. `partOf: devcon`
- `madeFor`: links it to a project it was made for, and shows it on that project's page too.
  It stays in its own section.
- `beside`: puts it next to another project at the same size, e.g. `beside: blocktrain`. Only in `packed` sections.
- `press`: articles by other people, linked in the box beside the story
- `posts`: your posts on X about it, quoted under the story. `text`, `day` and `id`, the number at the end of the post's link.
- `date`: optional free text. Leave it out and no date is shown.

## Worked with, and pop-up cities

Edit `src/data/worked-with.json` and `src/data/residencies.json`. Only `id` and `name` are required.

- `did`: what you did for them, one line each. With this or a `project`, a client gets a page of their own
  at `/with/<id>/`, and the logo links there. Without either, the logo links to their website.
- `url`: their website
- `title`: your role, or a short note
- `logo`: a file in `src/assets/logos/`. Without one, the name is shown as text.
- `dark: true`: a dark tile, for logos that only come in white
- `project`: the id of your related project. It links both ways: from the logo to the project,
  and from the project page back to the logo.
- `more`: ids of other related projects, linked both ways too
- `back`: the words before the name on the project page, e.g. "Supplied to"

## Verticals

The text for each one, including what people can book, is in `src/content/verticals/`.
Contact links are in `src/components/Links.astro`.

`layout` sets its columns on the front page: `three`, `two`, `feature` (one wide story with
the rest beside it), `half` (the same, with equal columns) or `packed` (a story, a picture, and two stories stacked between them; a story
with a cover becomes a wide strip along the bottom). `photo` puts a picture in that section on the front page.

The paper colour buttons only appear with `npm run dev`. The colours are at the top of
`src/styles/global.css`, and the paper texture is `src/assets/paper.svg`.


## Publishing

Every push to `main` builds the site and publishes it to amogharadhya.me with GitHub Pages.
