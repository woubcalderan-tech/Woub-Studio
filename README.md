# Woub Studio

Woub Studio is an independent digital studio specializing in professional website design, development and custom web applications.

- **Official domain** — `woubstudio.com`
- **Slogan** — Crafted for Excellence.
- **Language** — English
- **Version** — v0.3.0 local release
- **Milestone** — W2 complete and approved, including the official branding and final desktop and mobile Digital Creation hero
- **In development** — W3.2 mobile and tablet interactive portfolio, pending visual review

## Local development

Open `index.html` directly in a browser. The prototype uses plain HTML, CSS and JavaScript and requires no build or package installation.

To preview over HTTP, run this from the project directory with Python 3 installed:

```sh
python -m http.server 5173 --bind 127.0.0.1
```

Open `http://127.0.0.1:5173/`. Press Ctrl+C in the terminal to stop the server.

## Prototype

The single-page site includes responsive navigation, an interactive portfolio, a services accordion and a local contact placeholder. It uses local font fallbacks. The `noindex,nofollow` robots metadata is intentional for this local milestone.

## Official branding assets

The final slogan-free horizontal lockup and standalone WS mark come from two PNG masters under `assets/brand/masters/`. Both are preserved byte-for-byte.

| Master | Dimensions | Bytes |
|---|---:|---:|
| `woub-studio-logo-horizontal.png` | 3840 × 1280 | 525,583 |
| `woub-studio-logo-symbol.png` | 704 × 329 | 148,650 |

The website uses derivatives under `assets/brand/web-199bdaea28/`. This directory includes lossless WebP logos, PNG icons and the multi-resolution ICO. Its suffix is a SHA-256 fingerprint of the generated files. When the branding changes, the updated HTML points to a new path, so browsers request the new assets even if they cached the previous ones.

The exports trim only the black canvas, to 3616 × 678 for the horizontal artwork and 672 × 294 for the symbol, before Lanczos3 downsampling. The lossless WebP files use effort 6 and preserve the pixels of the resized reference. The quality-96 trials used effort 6 and smart subsampling. Lossless retained the thin highlights and colored edges more faithfully.

| WebP derivative | Dimensions | Lossless bytes | Q96 trial bytes | Reduction from PNG master |
|---|---:|---:|---:|---:|
| `horizontal-224.webp` | 224 × 42 | 5,482 | 3,428 | 99.0% |
| `horizontal-320.webp` | 320 × 60 | 9,660 | 5,086 | 98.2% |
| `horizontal-640.webp` | 640 × 120 | 25,498 | 11,930 | 95.1% |
| `horizontal-960.webp` | 960 × 180 | 47,086 | 19,572 | 91.0% |
| `symbol-80.webp` | 80 × 35 | 3,536 | 1,784 | 97.6% |
| `symbol-160.webp` | 160 × 70 | 10,194 | 3,962 | 93.1% |
| `symbol-240.webp` | 240 × 105 | 18,424 | 6,766 | 87.6% |

| Browser icon | Dimensions | Bytes |
|---|---:|---:|
| `favicon.ico` | 16, 32 and 48 square | 3,737 |
| `favicon-16.png` | 16 × 16 | 472 |
| `favicon-32.png` | 32 × 32 | 1,138 |
| `favicon-48.png` | 48 × 48 | 2,073 |
| `apple-touch-icon.png` | 180 × 180 | 18,726 |

The icons center the new WS symbol on a #050505 square. The ICO embeds 16, 32 and 48 px PNGs. The 16 px icon retains the silhouette, with less definition in the narrowest metallic highlights.

The header displays the horizontal logo at 306 CSS px above 1024 px, 218 px from 701 to 1024 px, and 204 px from 360 to 700 px. Below 360 px it uses the standalone 78 px symbol. Footer widths are 205, 175 or 158 px. The horizontal WebPs share a 16:3 ratio, and the symbol WebPs share a 16:7 ratio. The header logo loads eagerly.

The official slogan appears in the page title, accessible branding, hero metadata and footer. This local preview uses no web manifest, application icons, social-sharing image or structured-data logo.

## Digital Experience hero

- `assets/media/hero/hero-digital-experience.webm` — approved WebM, VP9 Profile 0, 1440 × 1080 (4:3), 60 fps, 18.00 seconds, 2,451,933 bytes, no audio track
- `assets/media/hero/hero-digital-experience-poster.webp` — approved static 1440 × 1080 WebP, 85,758 bytes

The GIF master, alternative animated WebP and creative references stay under `design/hero/`. The previous Digital Creation runtime assets are archived in `design/hero/archive/digital-creation/`.

### Layout

From 821 px, the hero fills the first viewport below the 100 px header. The centered desktop grid gives the copy and media a 40/60 split at 1920 px, approximately 45/55 at 1280–1440 px and 48/52 at 1024 px. The metadata occupies the final 52 px, and Selected Work begins below the fold at the validated desktop resolutions. The hero can grow on short displays to keep its content reachable.

At 820 px and narrower, the copy stacks above the animation. At 700 px and narrower the media starts 6 px below the CTA, with the metadata row 16 px below the media. A reserved 4:3 frame contains the complete image on all layouts. A narrow CSS edge fade softens reflections across the frame boundary. On short desktop screens the media width is capped to preserve room for the hero metadata.

### Playback and accessibility

The decorative video plays muted, inline and on a loop at its supplied speed when the media is in view, the tab is visible and autoplay is permitted. It presents no onscreen controls and stays out of the tab order. Scrolling away or hiding the tab pauses playback.

The static poster loads once as a separate layer and stays visible until video playback begins. Reduced motion keeps the video unloaded. Enabling reduced motion during playback resets the player to the poster. Blocked autoplay, decoder stalls, video errors and disabled JavaScript also leave the static poster visible.

### Compatibility and testing

The WebM is the sole motion source. Chrome and Firefox played it at its supplied speed. The Windows WebKit test build requested the WebM but did not deliver a decoded frame, so the static poster remained visible. The player ends an unsuccessful startup after five seconds.

Tab hiding was checked by simulating a Page Visibility change. Native Safari on Apple hardware and physical mobile devices were outside the local test environment.

Review screenshots stay in the ignored `screenshots/` directory.

## Interactive Selected Work

Real-world Projects and Website Concepts use the same project data and browser preview components. From 1024 px, the approved W3.1 two-column layout remains in place. Below 1024 px, the preview and details stack in natural page flow, and the three project tabs remain in one row. The legacy portfolio remains available as a static fallback when JavaScript is unavailable.

Each showroom maintains its own project and device selection. The approved desktop layout starts in Desktop mode and returns to it when switching projects. At 600–1023 px the default is Tablet, and below 600 px it is Mobile. Both layouts keep the chosen device when switching projects. Narrow hosts scale logical preview widths of 1120, 768 and 375 CSS pixels for Desktop, Tablet and Mobile respectively. Project tabs support arrow keys, Home and End. Device controls use pressed states, and transitions are disabled when reduced motion is enabled.

Expand Preview and the primary project action open a local modal in the selected device mode. The modal locks background scrolling, closes through its Close control or Escape, and returns focus to the originating control. The case-study action opens a local scope summary.

The previews use local project imagery and sample layouts. Mercandil and Stockio use sample data and are listed as in development in the responsive layout. GreenEdge remains a planned fictional concept. Live website integration and full case studies are pending, and minor corrections to the approved desktop design are deferred. Browser validation uses Chrome, Firefox and Windows WebKit at emulated widths. Native Safari, physical touch devices and screen readers were outside this test environment.

## Preview backlog

Final portfolio screenshots, verified demo links and additional business demos remain pending.

The contact integration, production metadata and legal pages, and a release accessibility review remain future work.

## W4.1 Desktop Interactive Services Explorer

The desktop explorer starts at 1024 CSS px and fills approximately one viewport. It grows when the available height is too short for the content. Below 1024 px, a 2×2 selection grid controls a stacked showcase with the same service content and original animations. The native accordion remains the no-JavaScript fallback.

1. Website Design & Development, including hospitality and booking experiences.
2. Custom Web Applications.
3. Website Redesign & Optimization.
4. Hosting & Website Maintenance.

The Services records in `index.html` are the shared source for the accordion and explorer. Each record contains its service ID, number, title, description, features, artwork path and actions. `services.js` builds the tabs and panels, manages selection and focus, and keeps Website Design selected by default. `services.css` controls the layout and styling. The panels share a grid area to keep their dimensions stable when switching. On desktop, Arrow Up and Arrow Down select adjacent services. On mobile, the arrow keys follow the 2×2 grid. Home and End select the first and last in either layout. Reduced motion disables the selection animation.

The primary links lead to the existing Contact section and store the service ID on `#contact` as `data-service` for a future inquiry form. Website Design links to Website Concepts, Custom Web Applications links to Real-world Projects, and the remaining services link to Selected Work. The static accordion links fall back to Selected Work if the portfolio headings are unavailable. The contact form remains a local placeholder.

### W4.1.1 Signature service motion

The desktop explorer now uses the supplied V1 Digital Flow clips. Every clip is an 18-second silent WebM with VP9 Profile 0, 640 × 480 resolution, and 30 fps. The WebP posters are 640 × 480.

| Service | Video | Video bytes | Poster bytes |
|---|---|---:|---:|
| Website Design & Development | `website-design.webm` | 5,358,693 | 27,182 |
| Custom Web Applications | `web-applications.webm` | 5,438,292 | 30,144 |
| Website Redesign & Optimization | `website-optimization.webm` | 5,135,247 | 30,350 |
| Hosting & Website Maintenance | `hosting-maintenance.webm` | 4,902,371 | 21,832 |

The service records in `index.html` reference the video and poster under `assets/services/`. The four SVGs remain as emergency fallbacks if a poster fails. The 4:3 media fits inside the approved illustration area without cropping. A poster covers startup and fades out when playback begins.

Only the selected animation gets a video element and media request. Switching services releases the previous video. Playback pauses when the desktop panel or the mobile artwork leaves the viewport, or when the tab becomes hidden. The Services heading has one motion control for the section. Pausing replaces the active video with its poster and keeps motion disabled across service selections for the current page session. Reduced motion shows posters and leaves video unloaded until the visitor chooses Play service motion.

The mobile showcase uses two reusable video slots and holds one decoded frame during a handoff. Only the selected slot plays. The previous slot stays paused so a visitor can return to its buffered opening. The player reveals the incoming video after its opening frame is ready. A selection or visibility change cancels the pending playback attempt. The progress watchdog allows one recovery reload before showing the poster and offering Retry. Inactive videos are never preloaded, and the original media URLs remain cacheable.

The original WebM clips remain the first choice. Windows WebKit reported VP9 support but did not render frames, while H.264 did. The mobile player can try the corresponding `-compat.mp4` file after a startup failure and remembers that format once it renders a frame. The compatibility files retain all 540 frames at 640 × 480 and 30 fps, with no audio. Neither format is preloaded for inactive services. Desktop continues using the originals. Physical Safari playback remains unverified.

## W4.5.1 Behind the Studio

The About section follows `design-references/w4-about-desktop-approved.png`. It uses the supplied founder portrait, the site's sans-serif heading and approved metallic CTA, and restrained static corner accents. The founder caption displays “Founder & Web Developer.” Add an approved public name in the figure caption when one is available.

From 1024 CSS px, About uses approximate 40/60 portrait-to-copy columns and fills at least one viewport. The section can grow when its content needs more room. Below 1024 px, the introduction and both paragraphs lead into the portrait and its caption, followed by the principles and CTA. The principles use two columns above 560 px and one below.

The four studio principles are Thoughtful Design, Custom Development, Direct Collaboration, and Quality-Focused Delivery. The CTA links to the existing Contact section. About is static HTML and CSS and remains readable and navigable without JavaScript. The only transition is on the CTA and is disabled for reduced motion.

The supplied master is `assets/about/founder-portrait-master.png` and is preserved byte-for-byte. The browser chooses from the following uncropped WebP derivatives through `srcset` and `sizes`. The image declares intrinsic dimensions and uses lazy loading with asynchronous decoding.

| Portrait file | Dimensions | Bytes |
|---|---:|---:|
| `founder-portrait-master.png` | 1122 × 1402 | 2,095,448 |
| `founder-portrait-400.webp` | 400 × 500 | 19,114 |
| `founder-portrait-640.webp` | 640 × 800 | 50,466 |
| `founder-portrait-960.webp` | 960 × 1200 | 98,542 |
| `founder-portrait-1122.webp` | 1122 × 1402 | 127,336 |

The derivatives use WebP quality 88, encoder effort 6, and smart chroma subsampling. The largest file retains the native dimensions and is 93.9% smaller than the PNG master.

## W4.6.1 Contact and project inquiries

The Contact section follows `design-references/w4-contact-desktop-approved.png`. It uses a 40/60 information-to-form layout from 1024 CSS px and aims to fill one viewport. Validation messages and attachments can grow the section. Below 1024 px the introduction, contact information, and form stack. Name and Email stack at 600 px and below. Final mobile visual review is pending.

Name, Email, and Project details are required. Project details allow up to 5,000 characters. The optional attachment picker and drop area accept JPG/JPEG, PNG, WebP, MP4, MOV, WebM, and PDF. `contact.js` configures the accepted formats, five-file maximum, 25 MB per file, and 50 MB combined. MB uses decimal bytes. Validation checks extensions and reported MIME types when provided, empty files, duplicates by filename, size and modification time, and size and count limits. Each file can be removed individually. Image previews use local object URLs, which are revoked after removal or when leaving the page. Videos and PDFs appear as type badges.

Change the canonical `[data-studio-email]` text in Contact’s information column in `index.html` to update both email links. `hello@woubstudio.com` is provisional. Mailbox activation and delivery remain unverified.

Submission is local-only. The preview validates the form and prepares a payload with the current field values, selected browser File objects, and optional Services context. The endpoint is unset and the preview handler sends nothing. It reports the local-only state and preserves user input. The form starts disabled until the handler is installed. No personal information or files are sent or persisted by the implementation.

Production transport, server-side content and size validation, secure file storage, abuse prevention, privacy disclosures, retention policy, and email delivery require a separate approved milestone. Browser-side file checks serve as feedback for this preview.

## Desktop header and future page architecture

The header uses the approved About mockup as its layout reference. The official logo remains on the left, the four primary links are centered across the header, and the outlined project CTA links to Contact. The mobile menu retains its existing presentation with the same four destinations. On the single-page preview, the active link follows scroll position. HOME covers the hero, WORK covers both portfolio showrooms and Services, ABOUT covers Process and About, and CONTACT covers the inquiry section.

The following routes are planned for a future milestone. The current site uses section anchors on one page.

| Planned page | Route | Planned contents |
|---|---|---|
| Home | `/` | Studio overview and main landing page |
| Work | `/work` | Real-world Projects, Website Concepts, and Services |
| About | `/about` | Our Process and Behind the Studio |
| Contact | `/contact` | Contact information, Start a project, and the inquiry form with attachments |

## W7 Footer

The footer follows the approved W7 mockup using the current optimized horizontal logo and the existing portfolio particle artwork. The navigation uses the current page anchors and stacks below 701 CSS px. The active social destination is the verified GitHub account. LinkedIn and email are displayed without links while their destinations remain unconfirmed.
