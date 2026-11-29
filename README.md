# Woub Studio

Woub Studio is an independent digital studio specializing in professional website design, development and custom web applications.

- **Official domain** — `woubstudio.com`
- **Slogan** — Excellence by Design.
- **Language** — English
- **Version** — v0.3.0 local release
- **Milestone** — W2 complete and approved, including the official branding and final desktop and mobile Digital Creation hero

## Local development

Open `index.html` directly in a browser. The prototype uses plain HTML, CSS and JavaScript and requires no build or package installation.

To preview over HTTP, run this from the project directory with Python 3 installed:

```sh
python -m http.server 5173 --bind 127.0.0.1
```

Open `http://127.0.0.1:5173/`. Press Ctrl+C in the terminal to stop the server.

## Prototype

The single-page site includes responsive navigation, portfolio filters, a services accordion and a local contact placeholder. It uses local font fallbacks and CSS illustrations for the portfolio previews. The `noindex,nofollow` robots metadata is intentional for this local milestone.

## Official branding assets

The sources supplied in this checkout are named `assets/newest-horizontal-logo.png` and `assets/newest-stacked-logo.png`. Both are preserved byte-for-byte.

- `assets/newest-horizontal-logo.webp` — lossless primary lockup, used in the header and footer, 1012 × 167
- `assets/newest-stacked-logo.webp` — lossless secondary lockup, 1041 × 498
- `assets/favicon.png` — 64 × 64 PNG cropped from the WS monogram in the horizontal source

Earlier brand artwork remains in the repository for reference. The page uses the Digital Creation files below.

## Digital Creation hero

- `assets/hero-digital-creation.webm` — original WebM, VP9 Profile 0, 1920 × 1080 (16:9), 30 fps, 15.00 seconds, 3,040,937 bytes, no audio track
- `assets/hero-digital-creation-poster.webp` — original 1920 × 1080 WebP poster, 29,416 bytes
- `assets/hero-digital-creation-compat.mp4` — H.264 High profile compatibility encode, 1280 × 720 (16:9), 30 fps, 15.00 seconds, 1,891,502 bytes, no audio track

### Layout

From 821 px, the hero fills the first viewport below the 100 px header. The centered desktop grid gives the copy and media a 40/60 split at 1920 px, approximately 45/55 at 1280–1440 px and 48/52 at 1024 px. The metadata occupies the final 52 px, and Selected Work begins below the fold at the validated desktop resolutions. The hero can grow on short displays to keep its content reachable.

At 820 px and narrower, the copy stacks above the animation. At 700 px and narrower, the 16:9 media spans the viewport and starts 6 px below the CTA. The metadata row sits 40 px below the frame. The mobile edge fade trims the widest particle sweeps while keeping the WS monogram, monitor and phone fully visible. Both layouts reserve the media space during loading.

### Playback and accessibility

The video plays muted, inline and on a loop when the media is in view, the tab is visible and autoplay is permitted. The circular 44 × 44 px Play/Pause control has accessible labels and a visible keyboard focus outline. Scrolling away or hiding the tab pauses playback. A manual pause persists when the media returns to view.

Reduced motion shows the poster and leaves the video unloaded until the visitor chooses Play. Leaving view or hiding the tab during explicit playback returns to the poster. Enabling reduced motion while the video is active stops it and unloads the source. Blocked autoplay, video errors and disabled JavaScript also leave the supplied poster visible.

### Compatibility and testing

Chrome and Firefox play the original WebM. The Windows WebKit test build played the MP4 fallback after the WebM stalled before its first frame. Playback tries the WebM first and switches to the MP4 if the WebM fails or no frame is ready after five seconds. The poster remains visible during that retry.

The release regression matrix covers 1920 × 1080, 1920 × 900, 1440 × 900, 1366 × 768, 1280 × 720 and 1024 × 768 on desktop, plus mobile widths of 430, 390, 375 and 360 px.

Tab hiding was checked by simulating a Page Visibility change. Native Safari on Apple hardware and physical mobile devices were outside the local test environment.

Review screenshots stay in the ignored `screenshots/` directory.

## Preview backlog

Stockio and Artisantos Stay are in development. Final portfolio screenshots and verified demo links are pending. Mercandil and two business demos can be added when ready.

The contact integration, production metadata and legal pages, and a release accessibility review remain future work. W3 is the next milestone and has yet to start.
