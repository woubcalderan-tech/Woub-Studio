# Woub Studio

Woub Studio is an independent digital studio specializing in professional website design, development and custom web applications.

- **Official domain** — `woubstudio.com`
- **Slogan** — Excellence by Design.
- **Language** — English
- **Milestone** — v0.2 local frontend prototype, W2.1 project initialization and brand asset update

## Local development

Open `index.html` directly in a browser. The prototype uses plain HTML, CSS and JavaScript and requires no build or package installation.

To preview over HTTP, run this from the project directory with Python 3 installed:

```sh
python -m http.server 5173 --bind 127.0.0.1
```

Open `http://127.0.0.1:5173/`. Press Ctrl+C in the terminal to stop the server.

## Prototype

The single-page site includes responsive navigation, portfolio filters, a services accordion and a local contact placeholder. It uses local font fallbacks and CSS illustrations for the portfolio previews. The `noindex,nofollow` robots metadata is intentional for this local milestone.

The supplied horizontal and stacked logo PNGs are preserved in `assets/` alongside their cropped WebP versions. The header and footer use the horizontal WebP, and the favicon uses the WS symbol from the same source.

Stockio and Artisantos Stay are in development. Final portfolio screenshots and verified demo links are pending. Mercandil and two business demos can be added when ready.

The contact integration, production metadata and legal pages, and a release accessibility review remain future work. W2.1 ends with local visual review before W3.
