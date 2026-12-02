# Der Bundesrat

**How Germany’s 16 federal states shape federal law**

A German-language slide deck on the Bundesrat’s history, how it works, and how its votes are
distributed. The presentation includes an interactive map and runs in the browser.

**[View the presentation →](https://bundesrat.holodsasha170804.workers.dev/)**

By Oleksandr Kholod and Zakhar Zakharchuk · Built with reveal.js and Vite

[![Title slide of the Der Bundesrat presentation](screenshots/bundesrat-cover.png)](https://bundesrat.holodsasha170804.workers.dev/)

## Free to use

The presentation is free to use. The original project code is available under the
[MIT License](LICENSE), and the original slide content is available under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

When sharing or adapting the slide content, credit Oleksandr Kholod and Zakhar Zakharchuk, link to
CC BY 4.0, and indicate any changes.

Third-party photographs, logos, the map, and icons are subject to their own terms. The Adobe Stock
photograph is marked for editorial use only. [Full license and notices](LICENSE)

## Run locally

Requires Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Vite opens the presentation in your browser and refreshes it as you edit the files.

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the static site into `dist/`. |
| `npm run preview` | Preview the production build after building it. |
| `npm run format` | Format project files with Prettier. |
| `npm run format:check` | Check formatting. |

## Navigate the slides

Use the arrow keys or the on-screen arrows to move between slides. Press `Esc` or use the overview
button to see all slides. Press `F` for full screen. On the map, hover over a state, select it, or
focus it with `Tab` to see its vote count.

## Export to PDF

Open the presentation in Chrome or Chromium with `?print-pdf` appended to the URL. In the print
dialog, choose **Save as PDF**, select landscape orientation, set margins to none, and enable
background graphics.

[Open the demo in print mode](https://bundesrat.holodsasha170804.workers.dev/?print-pdf) ·
[reveal.js PDF export guide](https://revealjs.com/pdf-export/)

## Project structure

- [index.html](index.html) contains the slide content and order.
- [src/main.js](src/main.js) configures reveal.js and handles the interactive map.
- [src/styles.css](src/styles.css) and [src/colors.css](src/colors.css) define the layout and colors.
- [public/assets/](public/assets/) contains images and SVGs.
