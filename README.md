# Aparfolio

A two-mode static portfolio. No package installation or build step is needed.

## Preview

Run `python -m http.server 4173 --bind 127.0.0.1` from this directory, then open http://127.0.0.1:4173. You can also open index.html directly.

## Update content

- `data.js`: project descriptions, links, skills, experience, and music tracks. Each track has a `published` date (YouTube upload date, Pacific time).
- `collections.js`: project categories, the featured order, the lead music track, the four most viewed tracks, and the archive. View counts were checked on December 24, 2026 and need a manual refresh.
- `index.html`: page structure, the opening scene, and the FrequencyPrint, MAARA, and MyErgBuddy write-ups.
- `app.js`: renderers, project dialogs, filters, menu, and the Tech/Music switch.
- `snow.js`: the opening snowfall and its pause button.
- `instrumentals.js`: the instrumental cuts and their order. The recordings are in `audio/` (20 to 28 seconds each, 128 kbps MP3).
- `player.js`: the instrumentals player in the Music header (back, play, pause, skip, mute). It loads a recording only when someone presses Play, and stops when the visitor switches to Tech.
- `videos.js`: verified YouTube titles and local thumbnail paths, keyed by video ID.
- `style.css`: layout and type. `winter.css`: Tech and Music colors, the opening scene, and the ice layers.
- `images/`: original branding, portrait, and project artwork. `images/winter/`: web-sized copies made from those originals. To add a project logo, put the original in `images/logo/<name>.png` and a 180px-wide copy in `images/winter/logos/<name>.webp`; without the copy, the original is used.
- `fonts/`: Tilt Neon and Literata, subset to Latin, with their Open Font License files.
- `resume-applied-ai.pdf`: the resume linked from the site (`PROFILE.resume` in `data.js`, plus the links in `index.html`). Replace this file to update it.

After changing a CSS or JavaScript file, change the `?v=` date in `index.html` so browsers fetch the new copy.

Tech is the default on every page load. The switch reports its state to assistive technology. No audio or video loads automatically; music links open YouTube.

## Winter Edition (December 24, 2026)

The page starts in a snowy scene built from the winter A logo and settles into a notebook-style page. Tech is daytime; Music is the same mountain after dark, flying the Illumidove flag. Projects sit in layers of ice by completion year, newest at the surface. Each section marker is the site's snowflake with one more arm drawn in.

The spectrogram is computed from ten seconds of the VisualDove demo audio with FrequencyPrint's settings. It is an illustration, not a model result.

## Earlier update notes

The notes below describe previous versions and are kept as history.

Music catalog refreshed from the public Illumidove Videos page on October 22, 2026: 16 uploads, newest first. This is a curated static list; new YouTube uploads must be added to MUSIC_TRACKS in data.js.

Video captions adapted from the creator-written YouTube descriptions on October 22, 2026. Captions retain first-person production stories and are shortened for the portfolio; source descriptions are saved locally in reference/redesign/youtube-descriptions.json.

Tech projects now follow Tech-Projects-Page.pdf: all 20 projects, five category filters with computed counts, rounded outlined cards, and keyboard-accessible detail dialogs. Verified all filters, Enter/Escape dialog behavior, 390px mobile layout, and preservation of all 16 Music entries. Assets use a version query to refresh older browser caches.


## Tech projects layout

The Tech collection follows Tech-Projects-Page.pdf: a large Tilt Neon heading, counted category filters, and three columns of rounded blue-outline cards. Cards open a keyboard-accessible detail dialog. The grid becomes two columns on tablet and one on mobile. All 20 projects remain available; Music mode keeps its 16 tracks, now with thumbnails. Verified all five filter counts, keyboard dialog opening and Escape/focus return, mode switching, and desktop/mobile layout (1440px and 390px).

## December 2026 update

Preserved the static HTML/CSS/JavaScript stack, Tilt Neon display font, full-width desktop project grid, navigation, Tech default, and Music switch.

- Updated Artsonna with the four-person prototype, Base44/prompt-engineering work, August 2026–present dates, and NYU Leslie Startup Bootcamp selection.
- Added The Gravity Playbook (October 2026) with accurate presentation, storytelling, and collaborative analysis attribution. AWS Kiro is labeled as a team tool. The supplied logo is copied unchanged to `images/logo/gravity-playbook-logo.png` and shown without cropping in the project card and detail dialog.
- Kept all 19 previous projects. Refined Music Theory Agent, MAARA, Mood-y, FrequencyPrint, and VirtualCloset against the supplied December brief.
- Updated the introduction to applied AI software engineer / AI generalist, including music, audio, entertainment, and creative technology interests.
- Added five Software & AI demonstration previews below the Tech grid. Six existing project-specific YouTube videos now appear in their project dialogs, including Mystical Ocean in XRLive. Music mode retains all 16 titles and creator-voice captions, with previews added.
- Verified the 21 distinct existing video IDs using YouTube oEmbed on December 7, 2026. The returned titles and thumbnails are used directly. Local thumbnails total approximately 197 KB and load lazily; no player, sound, or video autoplays. Preview images retain their full 4:3 artwork.

### Source verification and pending content

Music Theory Agent's public source was reviewed at:
- https://github.com/AparCode/music-theory-assistant/blob/main/backend/main.py
- https://github.com/AparCode/music-theory-assistant/blob/main/docs/index.html

The source contains a FastAPI token endpoint and browser voice interface. No credentials or paid voice session were used to test it, so completed/live operation is not claimed. Supply its confirmed status, dates, personal contribution, and a working demo URL if you want those published.

Gravity Playbook has no supplied repository, presentation, or demo URL; those links remain omitted. No additional logo assets are missing. Dates and individual contribution details for other projects remain as supplied rather than inferred.

No new December YouTube URLs were supplied. The 16-track music catalog remains the existing curated catalog, with its original captions preserved. To add a newer upload, supply its exact YouTube URL, title, desired description (or your channel description), and project association/category. Add the track to `MUSIC_TRACKS`, or add `{type:'youtube', id:'VERIFIED_ID', label:'Verified title'}` to a project's `media`. Add its verified title and local thumbnail path to `VIDEOS` in `videos.js`; store the thumbnail in `images/videos/`. Entries without verified metadata keep their text links but show no invented image.

### Files and delivery

Changed: `data.js`, `app.js`, `style.css`, `index.html`, and this `README.md`. Added: `videos.js`, `images/videos/` (21 thumbnails), and `images/logo/gravity-playbook-logo.png`. The refreshed `Aparfolio-Website.zip` contains the full static site, assets, resume, README, and license. Local reference material is excluded.

At the time of that update, nothing had been pushed or deployed. Open `index.html` directly after extracting the ZIP, or use the local server command above.

### December validation

- `node --check app.js`, `node --check data.js`, and `node --check videos.js` passed. There are no package-based lint, build, or test commands in this static project.
- All 47 referenced local content assets exist. Confirmed 20 unique project IDs, all 16 music captions preserved, and verified metadata for all 21 YouTube IDs.
- The Gravity Playbook asset matches the supplied file byte-for-byte.
- Browser review at 1440px desktop and 390px mobile confirmed three/one-column project layouts without horizontal overflow, all five filter counts (20/9/8/6/7), project dialogs, Enter/Escape and focus restoration, keyboard mode switching, updated mode content, fresh-load Tech default, and working section targets.
- No browser console errors/warnings or broken loaded images were observed. Video links point to the verified IDs; no iframe/video/audio players autoplay. Existing reduced-motion rules are retained.
- External repositories and demos were not comprehensively availability-tested. Music Theory Agent's live voice session remains untested.

## December 12, 2026 consolidation

Targeted corrections against the December 11 v19 evidence audit and the published GitHub repositories. The static stack, Tech/Music modes, Tech default, all 20 projects, the experience entries, and all 19 Music tracks are unchanged in structure.

- Links: MAARA now points to the canonical public archive, https://github.com/AparCode/maara-archive (the old `AparCode/maara` link is not publicly reachable). Music Theory Agent links to its public repository. Mood-y and Undertale Echo Flower Recreation link to their teammate-owned public repositories.
- Attribution: Music Theory Agent is described as an individual one-hour AssemblyAI hackathon prototype that required building with Claude. MAARA names the original three-person team. ResoPulse (team of two, with Thomas Vilar), A Certain Convex Hull (team of two, with Evan Prizel), Fibonacci (team of five), OrderUp (team of four) and VisualDove (individual) state team size or individual work on the card.
- Evidence limits: Kitware separates the COCO fine-tuning exploration from the small-object YOLOX/RT-DETR experiments. Griffiss states 20 images for each of 20 homonyms. The Music-mode XRLive entry no longer attributes MediaPipe integration.
- Featured projects: FrequencyPrint, MAARA, Mood-y, MyErgBuddy, Music Theory Agent and ResoPulse (six cards fill two rows; mirrors the GitHub profile pins plus computer vision).
- Accessibility: project cards use their visible text as the accessible name; archive links start with their visible text; profile links are a labelled navigation landmark; inactive mode-switch labels meet 4.5:1 contrast; standalone text links have at least 24px targets. Experience is grouped under Industry, Research and Leadership headings.
- Portfolio Archive: a note says the earlier versions are design history with out-of-date descriptions.

### Resume

`resume-applied-ai.pdf` now holds the corrected Applied AI master resume (December 12, one page), replacing the December 2 draft at the same path so existing links keep working. The unlinked September `resume.pdf` was removed.

### Validation (local, before deployment)

`node --check` passed for all scripts and `media-manifest.json` parses. Headless Chrome at 1440px, 820px and 390px in both modes: no console errors or failed requests, no horizontal overflow, no broken images or missing anchors, filter counts 20/9/8/6/7, all 20 project dialogs open with Enter and close with Escape with focus returned, and axe-core (WCAG 2.1 A/AA plus best practices) reported no violations.
