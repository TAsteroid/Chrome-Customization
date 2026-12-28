# Chrome Rainbow Catgirl Customization

**English** | [简体中文](README.zh-CN.md)

A minimalist **Gemini Rainbow Catgirl** customization pack for Google Chrome, Steam, and Antigravity, featuring:

- **Minimalist Dark Chrome Theme** (eye-friendly midnight navy palette + seamless bottom-right catgirl wallpaper)
- **Companion New Tab Extension** (upgrades the default `Google` wordmark into a **Gemini 6-Element Kittens Playground** artistic logo, complete with Google search and customizable shortcuts)
- **Mobile Chrome New Tab Wallpapers** (vertical `9:20` & `9:16` editions in both **6-Kittens Family** and **Minimalist Solo** styles, calibrated to `#0F1525`)
- **Steam Library Custom Artwork Set (4-Piece)** (vertical cover, ultrawide hero background, transparent logo, wide capsule) plus a fullscreen launch guide
- **Two App Icon Sets** (Chibi Catgirl & Fluffy Kitten, each in `512×512` transparent PNG and multi-resolution Windows `.ico`)
- **Antigravity UI Theme Plugin (`Rainbow Catgirl Daylight`)** (paired Light milk-white watercolor & Dark Monokai charcoal `#272822` themes with bespoke Home/Chat wallpapers and animated chibi cat-parade SVG overlays)

> [!TIP]
> Want ready-to-use downloads? Grab the pre-packaged **Chrome Pack**, **Steam Pack**, and **Antigravity Theme Pack** directly from the [Latest Release](https://github.com/TAsteroid/Chrome-Customization/releases/latest).

---

## Directory Structure

```text
.
├── chrome-theme-rainbow-catgirl/   # Minimalist dark Chrome Theme (Manifest V3: frame, tabs, toolbar, omnibox)
│   ├── manifest.json
│   └── images/
│       └── theme_ntp_background.png
├── chrome-newtab-rainbow-catgirl/  # Companion New Tab Extension (Manifest V3: Gemini 6-kittens Google logo)
│   ├── manifest.json
│   ├── newtab.html
│   ├── newtab.css
│   ├── newtab.js
│   └── images/
│       ├── google_kittens_logo.png
│       ├── theme_ntp_background.png
│       └── icon128.png
├── mobile-theme/                   # Mobile Chrome vertical New Tab wallpapers (#0F1525 calibrated)
│   ├── chrome_mobile_ntp_kittens_9x20.png
│   ├── chrome_mobile_ntp_kittens_9x16.png
│   ├── chrome_mobile_ntp_solo_9x20.png
│   └── chrome_mobile_ntp_solo_9x16.png
├── icons/                          # Curled-up Rainbow Catgirl app icons
│   ├── chibi/                      # Chibi catgirl edition
│   │   ├── chrome_chibi_icon.png
│   │   └── chrome_chibi_icon.ico
│   └── cat/                        # Fluffy kitten edition
│       ├── chrome_cat_icon.png
│       └── chrome_cat_icon.ico
├── steam-theme/                    # 4-piece Steam custom artwork for non-Steam Chrome entry
│   ├── 1_cover_600x900.png
│   ├── 2_hero_3840x1240.png
│   ├── 3_logo.png
│   └── 4_wide_cover_920x430.png
├── antigravity-theme-rainbow-catgirl-daylight/  # Antigravity UI theme plugin (Light + Dark paired)
│   ├── plugin.json
│   ├── themes/
│   │   ├── rainbow-catgirl-daylight.json
│   │   └── rainbow-catgirl-daylight-dark.json
│   └── assets/
│       ├── logo.jpg
│       ├── home-wallpaper.png
│       ├── home-wallpaper-dark.png
│       ├── chat-wallpaper.png
│       ├── chat-wallpaper-dark.png
│       ├── cat-parade-overlay.svg
│       └── cat-parade-overlay-dark.svg
├── previews/                       # Mockups & icon previews
└── scripts/
    └── package-release.sh          # Builds separate Chrome, Steam & Antigravity release zips
```

---

## 1. Minimalist Dark Chrome Theme & 6-Element Kittens New Tab

![Chrome New Tab preview with Gemini 6-element kittens Google playground logo](previews/chrome_newtab_kittens_mockup.png)

### Highlights
- **Clean, Pattern-Free Chrome UI**: Low-fatigue midnight navy tones paired with soft lavender toolbar icons for comfortable long browsing sessions.
- **Seamless Bottom-Right Wallpaper**: The top and left edges of the wallpaper are feathered to match `#0F1525` (`right bottom` anchor), preventing hard seams on any aspect ratio or ultrawide display without blocking the center search bar or shortcuts.
- **Gemini 6-Element Kittens Google Playground Logo**: The companion New Tab extension turns the plain white `Google` logo into a miniature playground where six fluffy kittens representing the Gemini element models play across all six letters of `G o o g l e` (click the logo to toggle the element legend strip):

| Letter | Gemini Model Kitten | Playground Interaction |
| :--- | :--- | :--- |
| **`G`** | **Gemini Argon (`Ar`)** | Sleepy lavender-white kitten curled up fast asleep inside the curve of `G` (`Zzz`) |
| **`o`** | **Gemini Carbon (`C`)** | Charcoal-black kitten peeking playfully through the first `o` ring and winking |
| **`o`** | **Gemini Hydrogen (`H`)** | Icy-blue & snow-white kitten bouncing cheerfully atop the second `o` surrounded by bubbles |
| **`g`** | **Gemini Neon (`Ne`)** | Glowing cyber neon-purple kitten swinging from the lower loop of `g` with neon light trails |
| **`l`** | **Gemini Krypton (`Kr`)** | Cool silver-mint kitten with round spectacles sliding down `l` beside a glowing emerald crystal |
| **`e`** | **Gemini Oxygen (`O` / `O₂`)** | Rosy-pink & white kitten perched on `e`, batting playfully at a glowing blue `O₂` bubble |

<details>
<summary>View theme-only preview (minimalist plain white Google logo without the New Tab extension)</summary>

![Chrome Rainbow Catgirl theme-only preview](previews/chrome_theme_mockup.png)

</details>

### Core Color Palette

| Element | Hex | Purpose |
| :--- | :--- | :--- |
| Window Frame & New Tab Background | `#0F1525` | Seamlessly blends into the wallpaper edges |
| Toolbar & Active Tab | `#192036` | Subtle visual hierarchy without harsh borders |
| Omnibox (Address Bar) Background | `#12182A` | Recessed contrast with crisp starlight-white text |
| Toolbar Icons | `#BAB4F2` | Muted lavender accent echoing the character's palette |

### Installation (No Packing Required)
1. Download and extract the Chrome Pack from [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest) (or clone this repository) to a permanent folder.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select `chrome-theme-rainbow-catgirl` (applies the dark frame, tabs, and toolbar theme).
5. Click **Load unpacked** again and select `chrome-newtab-rainbow-catgirl` (enables the **Gemini 6-Element Kittens Google Logo** New Tab page with Google search and customizable shortcuts).
6. To revert, disable/remove the New Tab extension in `chrome://extensions/` and click **Reset to default** in `chrome://settings/appearance`.

> [!NOTE]
> Chrome's native `theme` API does not allow replacing the built-in New Tab `Google` logo, so this pack pairs a lightweight Manifest V3 New Tab extension with the Chrome theme for a complete look. If you use a separate `--user-data-dir` profile for Steam, load both folders inside the Chrome window launched from Steam as well.

---

## 2. Mobile Chrome New Tab Wallpapers

![Mobile Chrome New Tab wallpaper dual-edition preview](previews/chrome_mobile_ntp_mockup.png)

Designed specifically for smartphone Chrome New Tab Pages, both styles strictly align their top starry sky to `#0F1525` (`rgb(15, 21, 37)`) and preserve ~60% clean upper negative space so mobile Chrome's `Google` logo, search bar, and shortcuts stay completely unobstructed:

| Edition | File | Dimensions | Aspect Ratio | Recommended For |
| :--- | :--- | :--- | :--- | :--- |
| **6-Kittens Family (Recommended)** | [`mobile-theme/chrome_mobile_ntp_kittens_9x20.png`](mobile-theme/chrome_mobile_ntp_kittens_9x20.png) | `1080×2400` | `9:20` | Modern tall smartphones (Android 20:9 / iPhone 19.5:9) |
| **6-Kittens Family** | [`mobile-theme/chrome_mobile_ntp_kittens_9x16.png`](mobile-theme/chrome_mobile_ntp_kittens_9x16.png) | `1080×1920` | `9:16` | Classic 16:9 vertical screens or compact crop |
| **Minimalist Solo** | [`mobile-theme/chrome_mobile_ntp_solo_9x20.png`](mobile-theme/chrome_mobile_ntp_solo_9x20.png) | `1080×2400` | `9:20` | Modern tall smartphones matching the desktop solo vibe |
| **Minimalist Solo** | [`mobile-theme/chrome_mobile_ntp_solo_9x16.png`](mobile-theme/chrome_mobile_ntp_solo_9x16.png) | `1080×1920` | `9:16` | Classic 16:9 vertical screens |

### How to Apply on Mobile Chrome
1. Save your preferred wallpaper from `mobile-theme/` (also bundled inside the Chrome Pack in [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest)) to your phone's photo gallery.
2. Open a New Tab in mobile Chrome → tap **Customize Chrome** (or **Change background**) → **Upload from device** and pick the wallpaper.
3. For the cleanest look, enable **Dark theme** in Chrome settings and optionally turn off bottom Discover feed cards.

> [!NOTE]
> Official mobile Chrome (Android / iOS) does not support Chrome extensions (`chrome_url_overrides.newtab`), so the built-in `Google` wordmark cannot be replaced directly. The **6-Kittens Family** edition brings all six Gemini element kittens (`Ar / C / H / Ne / Kr / O₂`) right into the bottom of the wallpaper alongside Rainbow Catgirl so they work cleanly on every phone without alignment issues.

---

## 3. Steam Library 4-Piece Custom Artwork & Fullscreen Launch Guide

### Detail Page Hero + Logo Composition

![Steam detail page hero and logo mockup](previews/steam_hero_logo_mockup.png)

> [!TIP]
> After setting both the **Custom Background** and **Custom Logo** on the Steam detail page, right-click the top banner → **Set Logo Position** and align the logo to center-left or bottom-left for the layout shown above.

### Artwork Files

| Steam Asset | File | Dimensions | Notes |
| :--- | :--- | :--- | :--- |
| **Cover (Grid Capsule)** | [`steam-theme/1_cover_600x900.png`](steam-theme/1_cover_600x900.png) | `600×900` | 2:3 vertical full-body art + iridescent title |
| **Hero Background** | [`steam-theme/2_hero_3840x1240.png`](steam-theme/2_hero_3840x1240.png) | `3840×1240` | Character on the right + starry aurora negative space on the left |
| **Logo** | [`steam-theme/3_logo.png`](steam-theme/3_logo.png) | `1280×491` | Transparent PNG |
| **Wide Cover** | [`steam-theme/4_wide_cover_920x430.png`](steam-theme/4_wide_cover_920x430.png) | `920×430` | Landscape portrait crop + bold left title |

<details>
<summary>Expand to preview individual covers</summary>

| Vertical Cover (`600×900`) | Wide Cover (`920×430`) |
| :---: | :---: |
| <img src="steam-theme/1_cover_600x900.png" width="240" alt="Steam Vertical Cover" /> | <img src="steam-theme/4_wide_cover_920x430.png" width="460" alt="Steam Wide Cover" /> |

</details>

### Launch Chrome Fullscreen from Steam
In your Steam Library, right-click **Google Chrome → Properties → General → Launch Options** and add one of the following flags:

- **True fullscreen (same as `F11`)**:
  ```text
  --start-fullscreen
  ```
- **Borderless Kiosk mode (close with `Alt + F4`)**:
  ```text
  --kiosk
  ```
- **Maximized window only**:
  ```text
  --start-maximized
  ```

> [!IMPORTANT]
> **Why launch flags or Steam Overlay may not take effect**: Chrome uses a single main browser process by default. If Chrome is already running in the background, launching it from Steam merges into the existing process and ignores your CLI flags. Choose either fix:
> 1. In Chrome **Settings → System**, disable **Continue running background apps when Google Chrome is closed**, and ensure Chrome is fully closed before launching via Steam.
> 2. Specify a dedicated profile directory in Launch Options (completely isolated from daily browsing, launches cleanly anytime):
>    ```text
>    --start-fullscreen --user-data-dir="C:\ChromeSteamProfile"
>    ```

---

## 4. App Icons (Curled-Up Rainbow Catgirl)

Both icon sets include a `512×512` transparent PNG (for Steam and general shortcuts) and a multi-resolution Windows `.ico` (`256 / 128 / 64 / 48 / 32 / 16`).

### Chibi Catgirl Edition

![Chibi catgirl icon preview on light and dark backgrounds](previews/chrome_chibi_icon_preview.png)

- PNG (`512×512`): [`icons/chibi/chrome_chibi_icon.png`](icons/chibi/chrome_chibi_icon.png)
- Windows Icon (`.ico`): [`icons/chibi/chrome_chibi_icon.ico`](icons/chibi/chrome_chibi_icon.ico)

### Fluffy Kitten Edition

![Fluffy kitten icon preview on light and dark backgrounds](previews/chrome_cat_icon_preview.png)

- PNG (`512×512`): [`icons/cat/chrome_cat_icon.png`](icons/cat/chrome_cat_icon.png)
- Windows Icon (`.ico`): [`icons/cat/chrome_cat_icon.ico`](icons/cat/chrome_cat_icon.ico)

### How to Apply Icons
- **Steam Library Shortcut**: Right-click Google Chrome → **Properties → Shortcut** → click the top-left icon → choose either `.png` file.
- **Windows Desktop / Start Menu / Taskbar**: Right-click the shortcut → **Properties → Shortcut → Change Icon** → select the `.ico` file (keep the `.ico` in a permanent folder so it doesn't break later; if the taskbar icon doesn't refresh immediately, restart Windows Explorer or unpin and re-pin the shortcut).

---

## 5. Antigravity UI Theme Plugin (`Rainbow Catgirl Daylight`)

A paired **Light + Dark** UI theme plugin for **Google Antigravity** (`v1.2.1`), combining custom UI & syntax palettes, bespoke **8K (`7680×4320`)** lossless PNG Home & Chat wallpapers, and animated CSS chibi cat-parade column overlays:

| Mode | Home Wallpaper (`8K`) | Chat Wallpaper (`8K`) |
| :---: | :---: | :---: |
| **Light** (`#FDFCFF` milk-white watercolor) | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/home-wallpaper.png" width="360" alt="Antigravity Light Home Wallpaper" /> | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/chat-wallpaper.png" width="360" alt="Antigravity Light Chat Wallpaper" /> |
| **Dark** (`#272822` Monokai charcoal) | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/home-wallpaper-dark.png" width="360" alt="Antigravity Dark Home Wallpaper" /> | <img src="antigravity-theme-rainbow-catgirl-daylight/assets/chat-wallpaper-dark.png" width="360" alt="Antigravity Dark Chat Wallpaper" /> |

### Core Palette

| Token | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `background` | `#FDFCFF` | `#272822` |
| `foreground` | `#2A2550` | `#F8F8F2` |
| `primary` | `#6554C0` | `#BAB4F2` |
| `sidebar` | `#EFEAF9` | `#1E1F1C` |
| `card` | `#F5F1FC` | `#2F3029` |
| `link` | `#624EC2` | `#BAAEF8` |

### Installation
1. Download and extract `Antigravity-Rainbow-Catgirl-Theme-*.zip` from [Releases](https://github.com/TAsteroid/Chrome-Customization/releases/latest) (or copy [`antigravity-theme-rainbow-catgirl-daylight/`](antigravity-theme-rainbow-catgirl-daylight/plugin.json) as `rainbow-catgirl-daylight/`).
2. Place the `rainbow-catgirl-daylight/` plugin folder under your global Antigravity plugins directory:
   - **Windows**: `%USERPROFILE%\.gemini\config\plugins\rainbow-catgirl-daylight\`
   - **macOS / Linux**: `~/.gemini/config/plugins/rainbow-catgirl-daylight/`
3. Open Antigravity, enable **Rainbow Catgirl Daylight** in the Plugins manager, and select **Rainbow Catgirl Daylight** under **Settings → Appearance → Preset** (Light and Dark modes share the same preset label and switch automatically with your appearance mode).

---

## Disclaimer

This repository is an unofficial fan-made desktop, Steam, and Antigravity customization pack and is not affiliated with Google (Chrome / Antigravity) or Valve / Steam.
