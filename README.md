# Persona 5 Royal — Spicetify Theme

**English** · [Bahasa Indonesia](README.id.md)

An original **Spicetify** fan theme inspired by *Persona 5 Royal*: crimson, ink black, ivory, and a touch of warm gold, with cut-paper shapes, a Phantom Calendar, and a playback marker that moves between songs.

> This theme is an original implementation written from scratch. It was inspired in spirit by [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) (a Persona 4 Golden theme), but **no code or assets from that repository were copied**. That repository has no license file, so everything here was rewritten and all wallpapers were drawn from scratch. See [Credits & license](#credits--license).

![Persona 5 Royal theme preview](preview.png)

*These are mock renders with fictional playlists and albums and original landscape covers, not screenshots of Spotify. The theme does not replace your album art.*

## What's new in v1.4.0

- **Comic-panel playlist and album headers:** oversized titles, torn crimson fields and an original illustration of a hand offering a calling card. Albums put the original cover in a larger frame without cropping, recoloring or replacing it. The illustration hides when the pane is too narrow.
- **Royal-inspired accents and a cleaner library:** gold marks the calendar, update log, and library controls. The library title and actions share a steady layout on an ink header; the search bar and player frame stay ivory. The wallpapers keep their broad diagonal shapes.
- **Cleaner typography:** short headings use whole-word paper strips with one crimson accent. Track rows use black on crimson for the active state and flip to ivory on hover.
- **Baton Pass and Showtime:** the playback marker moves between tracks, and two linked artists share the Now Playing panel. No song banner, duplicate byline, or click sparks.

## Features

- **Phantom Calendar in the top bar** — date, weekday, time of day (LATE NIGHT through EVENING), and moon phase. Click the calendar to cycle wallpapers. Labels shrink automatically in narrow windows; below 860 px the calendar is hidden so the top bar does not overflow.
- **Three original SVG wallpapers** that work offline:
  - **Shibuya Scramble** (`p5-bg-shibuya.svg`) — a red-and-ink skyline cut by ivory crosswalk stripes.
  - **Velvet Blue** (`p5-bg-velvet.svg`) — deep blue, black, and crimson.
  - **Calling Card** (`p5-bg-heist.svg`) — a collage of paper, red, and black.
- **Profile menu → Persona 5 Royal** — pick a wallpaper, toggle **Background off**, **Baton Pass**, **Angular frame**, **Album colors**, and **Comfort mode**, and open **What's new**. Every choice is saved.
- **Cut-paper titles** — short shelf headings (up to four words and 28 characters) use angled whole-word strips. Words enter with a 42 ms stagger. Long headings stay plain, the original accessible title stays intact, and Comfort mode or reduced motion restores unstyled, fully visible titles.
- **From library to playlist** - an ivory notch marks the selected item. When a new playlist opens, a short white line settles beneath its title in 240 ms. The cover cuts into a broad red field. Long titles and non-Latin scripts keep their original text and use an upright, wrapping layout. Speed lines frame the action bar, and paper captions sit beneath covers on supported Home shelves.
- **Baton Pass** - when Spotify confirms a different track URI, a paper slash sweeps along the player's top edge for 440 ms, even if the track list isn't visible. The ivory marker also moves to the playing row when it can be located. Selecting a row, pausing, or pressing Play without a track change does not trigger it. Controls and rows stay put; Comfort mode and reduced motion suppress the animation.
- **Showtime** - in the expanded Now Playing panel, two distinct artist links get equally wide, opposing paper strips. The native links and keyboard focus stay intact. Other credits, ambiguous links and names that do not fit keep the regular layout.
- **Player and calendar** - the dock keeps one title and byline, a framed cover and square controls. Its ivory edge projects over a crimson layer, so the depth is visible even when nothing is moving. A card glint appears on hover. The calendar ticks only when the date or time period changes.
- **Secret heist cut-in** — type `p5` anywhere outside a text field (and without Ctrl/Alt/Meta) to slam a slanted **TIME TO STEAL / TAKE YOUR HEART** band across the screen. Typing inside search boxes, inputs, textareas, selects, or editable fields never triggers it, and it stays off in Comfort mode and under reduced motion.
- **Album colors (optional)** — the accent color follows the current album art via `Spicetify.colorExtractor` (with a GraphQL fallback). Colors that are too dark or too gray are lightened or ignored so icons stay readable; lightened accents also feed small accent text through a brighter hover tone, and if extraction fails the accent returns to crimson.
- **Style Guide palette and contrast** — the base crimson is `#E52823` from the 2016 *Persona 5* Style Guide, synced across `color.ini`, `theme.js`, `user.css`, the wallpapers, and the star cursor. Small accent text on dark surfaces uses the brighter `#FF2B3A` (at least 4.5:1), text on crimson blocks uses black, red text on paper uses deep crimson `#A81A18` (6.49:1), and the active track title and playing icon use black on crimson.
- **P5 details across the UI** — album cards with clipped corners and crimson stripes, squared filter chips, track rows that turn paper-ivory on hover, sidebar rows with an ivory hover strip and star cursor, context menus that open instantly without an entrance animation, notifications, angular play buttons, progress bars, entity headers, and the Now Playing panel. **Player controls** are tuned for real Spotify markup: the play/pause tile stays a square crimson block (no white inner circle), previous/next stay paper, shuffle/repeat stay readable when off and turn hot red with a small tick when on, extra controls share one readable tone, and secondary buttons use square hover tiles with a press-down feel instead of Spotify's circular icon backgrounds. **Filter chips** are square for the same reason: Spotify paints each chip's fill on an inner rounded pill and tucks secondary chips (such as **Following** under **Podcasts**) under their parent with a negative margin plus a gradient mask. The inner pill is cleared, the tuck/gradient overlap is removed, and the selected state is read from ARIA or selected classes, so parent and sub-chips sit side by side as independent square tiles with no merged slab or half-tinted gradient.
- **Full moon** - during the midnight hour on a full moon, the calendar turns gold instead of covering the screen.
- **Reduced motion** - live changes to `prefers-reduced-motion` turn off decorative animations, including the guide line, Baton Pass, glint, calendar tick and cut-in. Static markers stay visible.
- **English and Indonesian copy** — the calendar tooltip/ARIA label and release notes follow Spotify's UI language (`en` or `id`); the menu labels themselves stay in English.
- **Fallback palette in `theme.js`** — colors stay correct even if the Spicetify color scheme fails to load; the fallback is kept in sync with `color.ini` and the tokens in `user.css`.

## Design research

See the [visual research](docs/research/persona5-ui-research.id.md) and [Royal interaction study](docs/research/royal-interaksi.id.md) (Indonesian). Baton Pass and Showtime are original interpretations, not game assets. Gold `#FFC761` is a theme accent.

## Screenshots

| Velvet Blue | Calling Card |
| --- | --- |
| ![Velvet Blue wallpaper](docs/screenshots/velvet-blue.png) | ![Calling Card wallpaper](docs/screenshots/calling-card.png) |

| Secret cut-in | What's new dialog |
| --- | --- |
| ![Secret cut-in](docs/screenshots/secret-cut-in.png) | ![What's new dialog](docs/screenshots/whats-new.png) |

| Comfort mode |
| --- |
| ![Comfort mode with upright titles and brighter secondary text](docs/screenshots/comfort-mode.png) |

[Home mock](docs/screenshots/home.png) | [Album mock](docs/screenshots/album.png) | [880 x 700 window](docs/screenshots/compact.png) | [720 x 450 window](docs/screenshots/tiny.png)

## Requirements

- **Spotify desktop** from [spotify.com](https://www.spotify.com/download/) — the Microsoft Store version cannot be patched. The theme was developed by matching selectors against Spotify `1.3.14.3042` on Windows.
- **Spicetify** 2.x (on the dev machine: `2.46.7`). Installation instructions are at [spicetify.app](https://spicetify.app).
- An internet connection to load Google Fonts (Anton, Barlow Condensed, Space Grotesk). Offline, the theme falls back to system fonts (Impact, Arial Narrow, Segoe UI).
- The theme is **local-install only** and is not published on Spicetify Marketplace.

## Installation

Close Spotify before running the installer so the `apply` step goes smoothly. The installer backs up your Spicetify config first and prints the command to switch back to your previous theme.

### Windows (PowerShell)

Run from the `spicetify-persona5` folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Or, to only copy the files and update the config without touching Spotify:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -NoApply
```

What `install.ps1` does:

1. Locates `spicetify` (on `PATH` or at `%LOCALAPPDATA%\spicetify\spicetify.exe`).
2. Backs up your config to `config-xpui.persona5-backup-<timestamp>.ini` in the Spicetify config folder.
3. Copies the `Persona5` folder to `<config folder>\Themes\Persona5`.
4. Sets `current_theme = Persona5`, `color_scheme = phantom`, `inject_css = 1`, `replace_colors = 1`, `overwrite_assets = 1`, and `inject_theme_js = 1`.
5. Runs `spicetify apply`, falling back to `spicetify backup apply` if that fails.

> `overwrite_assets = 1` is required. Spicetify copies the contents of `Persona5/assets/` into the `xpui` folder so `url("p5-bg-shibuya.svg")` in `user.css` can find them.

### Linux / macOS

```bash
chmod +x install.sh
./install.sh
```

Without applying:

```bash
./install.sh --no-apply
```

The script uses `spicetify -c` to find your config folder, since it can vary between distributions. On macOS, make sure Spotify and Spicetify are installed first.

### Manual installation

1. Find your config folder with `spicetify -c`, then copy the theme folder into the `Themes` subfolder next to that config file:
   - Windows: `%APPDATA%\spicetify\Themes\Persona5`
   - Linux: usually `~/.config/spicetify/Themes/Persona5`
   - macOS: use the folder shown by `spicetify -c` (usually under `~/.config/spicetify/`)
2. Update the config:

   ```bash
   spicetify config current_theme Persona5 color_scheme phantom
   spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
   spicetify backup apply
   ```

   On later updates just run `spicetify apply`.

3. Open Spotify. On first launch (or after the theme version changes), the **What's new** dialog appears once.

## Usage

- **Click the Phantom Calendar** in the top right to cycle wallpapers: Shibuya → Velvet → Calling Card. If the background is currently off, clicking the calendar turns it back on with the last wallpaper.
- **Type `p5`** anywhere outside a text field to trigger the secret **TIME TO STEAL / TAKE YOUR HEART** cut-in. Inputs, search boxes, textareas, selects, and editable fields are ignored so normal typing is never interrupted.
- **Profile menu (avatar) → Persona 5 Royal**:
  - `Shibuya Scramble`, `Velvet Blue`, `Calling Card` — choose a wallpaper.
  - `Background off` — hide the wallpaper; panels return to plain dark.
  - `Baton Pass` - toggle the playback handoff animation. The saved `persona5:transition` setting carries over.
  - `Angular frame` — toggle slanted edges, clipped cards, and the slanted calendar.
  - `Album colors` — the accent follows the current album art.
  - `Comfort mode` - quieter playlist and album headers without the calling-card illustration, upright headings, brighter secondary text, regular artist credits and no decorative motion.
  - `What's new` — reopen the release notes.

### Storage keys

Your choices are stored in Spotify's `localStorage`:

| Key | Value |
| --- | --- |
| `persona5:wallpaper` | `shibuya`, `velvet`, or `heist` |
| `persona5:bg` | `on` or `off` |
| `persona5:transition` | `on` or `off` |
| `persona5:angular` | `on` or `off` |
| `persona5:album-colors` | `on` or `off` |
| `persona5:comfort` | `on` or `off` |
| `persona5:seen-version` | theme version whose release notes have been dismissed |

## Customization

All color, font, and opacity tokens live at the top of `Persona5/user.css`:

```css
:root {
  --p5-red: #e52823;        /* 2016 Style Guide crimson: fills, borders, icons */
  --p5-red-hot: #ff2b3a;    /* small accent text and hovers on dark surfaces */
  --p5-red-deep: #a81a18;   /* red text on paper surfaces */
  --p5-accent-text: var(--spice-button-active, #ff2b3a);
  --p5-on-accent: #000000;  /* small text on crimson blocks */
  --p5-paper: #f5efe2;
  --p5-ink: #0b0a0c;
  --p5-panel-alpha: 0.82;   /* opacity of panels over the wallpaper */
  --p5-bg-dim: 0.5;         /* dark layer over the wallpaper */
  --p5-font-display: "Anton", Impact, "Arial Black", sans-serif;
}
```

- **Color scheme** is defined in `Persona5/color.ini` under `[phantom]`. Values like `button`, `button-active`, `notification`, etc. also drive CSS accents. Keep the base crimson `E52823` in sync across `color.ini`, `PALETTE`/`hexToRgb` in `theme.js`, and the tokens at the top of `user.css`; `theme.js` overrides `--spice-*` with the fallback palette on load. For contrast, use `--p5-accent-text` (`#FF2B3A`, or the lightened `button-active` when Album colors is on) only on dark surfaces, `--p5-red-deep` for red text on paper, and `--p5-on-accent` for small text on crimson blocks.
- **Royal gold** (`--p5-royal-gold`, `#FFC761`) is a fixed accent for labels and details. It is an original design choice, not a sampled game color, and does not change with Album colors.
- **Motion and typography** - `--p5-snap` controls hover timing and `--p5-arrival` sets the playlist entrance. `--p5-font-display`, `--p5-font-condensed`, and `--p5-font-body` control headings, labels and body text.
- **Adding a wallpaper**: put a new SVG in `Persona5/assets/`, add `body.p5-wall-newname { --p5-bg-image: url("p5-bg-newname.svg"); }` to `user.css`, then register `{ key: "newname", label: "New Name" }` in the `WALLPAPERS` array in `theme.js`. The icon and `p5-wall-newname` class follow automatically.
- **Player size** - see `.Root__now-playing-bar` and `.main-nowPlayingBar-container` in `user.css`.

## Troubleshooting

- **Wallpaper does not appear (plain black background).** Make sure `overwrite_assets` is `1` (`spicetify config overwrite_assets 1`), then run `spicetify apply`. Also confirm that `p5-bg-shibuya.svg`, `p5-bg-velvet.svg`, and `p5-bg-heist.svg` exist in Spotify's `xpui` folder.
- **Fonts look like Impact/Arial.** Google Fonts did not load (offline or blocked). The theme still works with fallback fonts; nothing is broken.
- **Nothing changes after `spicetify apply`.** Quit Spotify completely, make sure you are using the spotify.com build, then run `spicetify backup apply`. After a Spotify update, run `spicetify backup apply` again.
- **`spicetify apply` fails on Windows.** Make sure Spotify is not running, then retry `spicetify backup apply` from a regular PowerShell window (not Administrator).
- **`apply` fails on Linux due to permissions.** Grant write access to the Spotify install folder, for example `sudo chmod a+wr /opt/spotify && sudo chmod a+wr -R /opt/spotify/Apps`.
- **The Persona 5 Royal menu does not show up in the profile menu.** Confirm `theme.js` is loaded (`inject_theme_js = 1`), then restart Spotify.
- **Ransom-note titles do not show up on some headings.** Only short, plain-text headings (up to four words and 28 characters) are enhanced; long titles, version numbers, and headings with nested links or buttons stay plain. Comfort mode and reduced motion also restore plain titles.
- **Reset theme settings to defaults.** Toggle the options off in the profile menu, or clear the `persona5:*` keys via Spotify DevTools (`Ctrl+Shift+I`, Application tab → Local Storage).

## Uninstalling or switching back

The installer backs up your old config and prints a command like this at the end:

```bash
spicetify config current_theme marketplace color_scheme Deep; spicetify apply
```

Replace `marketplace` and `Deep` with your own theme and scheme. To remove the theme files, delete the `Themes/Persona5` folder in your Spicetify config folder. If a `config-xpui.persona5-backup-*.ini` file was created, you can use it to restore the previous config.

## File structure

```text
spicetify-persona5/
├── Persona5/                 # theme folder copied into Spicetify
│   ├── color.ini             # [phantom] color scheme
│   ├── user.css              # all styling
│   ├── theme.js              # calendar, menu, playlist, Baton Pass, Showtime, album colors, Comfort mode
│   └── assets/
│       ├── p5-bg-shibuya.svg
│       ├── p5-bg-velvet.svg
│       ├── p5-bg-heist.svg
│       └── p5-deal.svg        # original calling-card illustration
├── docs/
│   ├── screenshots/          # preview renders
│   ├── preview/covers/       # additional artwork for mock renders only
│   └── research/persona5-ui-research.id.md  # design research report (Indonesian)
├── install.ps1               # Windows installer
├── install.sh                # Linux / macOS installer
├── preview.png               # main preview image
├── LICENSE
├── README.id.md              # Indonesian README
└── README.md
```

## Verification notes

Verified during development:

- `node --check Persona5/theme.js`, XML validation of the wallpapers, calling-card illustration and preview covers, and static installer syntax checks.
- Headless Chromium with mock Spicetify: 93 regression checks and 69 focused checks passed. Coverage includes square sub-chips and ARIA, library focus at 300/210/64 px, compact search and dock focus, live reduced motion, EN/ID release notes, decoration clear of wrapped titles, delayed playback, rapid skips, and one-, two- and three-artist credits.
- Album mock: 39 additional checks passed for pane sizing, full-length titles, native cover and artist controls, Comfort mode, and route isolation.
- Both installers (`install.ps1` and `install.sh`) were tested with a mock `spicetify` and a temporary config folder (`-NoApply` / `--no-apply`), including config backup.
- Visual previews were rendered from a mock Spotify layout at 1440×900, 880×700, and 720×450, plus Comfort-mode renders, not the real Spotify app.

**Not yet verified:** how it looks inside the running Spotify app with a real Spotify account, including exact Spotify markup behavior after future updates. If something looks off in your version, the selectors in `user.css` can be adjusted; report your Spotify and Spicetify versions so it is easy to track down.

## Credits & license

- **Inspiration**: [mfayaadh/spicetify-persona](https://github.com/mfayaadh/spicetify-persona) by `mfayaadh` — a Persona 4 Golden theme that demonstrated the calendar, dialogue-style player bar, album cards, and profile menu ideas. That project ships no license file, so this project copies none of its code, CSS, or assets; the structure, text, artwork, and implementation were written and drawn from scratch.
- **Persona 5 / Persona 5 Royal** are works of ATLUS / SEGA. This theme is a fan work not affiliated with ATLUS, SEGA, or Spotify, and it contains no official characters, logos, or artwork from the games.
- **Fonts**: Anton, Barlow Condensed, and Space Grotesk from Google Fonts, each under the SIL Open Font License.
- **Theme code and SVG assets**: © 2026 spicetify-persona5 contributors, released under the [MIT License](LICENSE).
