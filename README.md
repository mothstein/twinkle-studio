# Twinkle Studio

<img src="images/mr-twinkle.svg" alt="Mr. Twinkle, the white koala mascot of Twinkle Studio" height="160" align="right">

Twinkle Studio is an **illustration and animation** app for Android. Raster and vector drawing,
frame-by-frame and skeleton animation, comics, and pixel art live in one place, and everything runs on your device.

**[Download the latest build](https://github.com/mothstein/twinkle-studio/releases)**

> **This is a beta, and the newest build (0.9.9) is a debug build** that has only been tested on desktop, so expect bugs.
> It installs as an update over 0.9.2 and later. It **cannot be installed over 0.5.0**, because that version was signed with a
> different key. Uninstalling a version deletes its projects, so back them up first (*Settings › Back up all projects*).

| Tool wheel | Rotoscoping | Pixel art |
|---|---|---|
| ![The tool wheel, opened from the centre button](images/tool-wheel.png) | ![A video reference with a draft outline](images/rotoscoping.png) | ![Pixel art frames with onion skin](images/pixel-art.png) |

| Study generated with the built-in brushes | New canvas | Tilemaps |
|---|---|---|
| ![A swirling night sky painted with thick oil brushes](images/painting.jpg) | ![The new canvas form with Raster and Vector workspaces and templates](images/new-canvas.png) | ![A pixel art tilemap and its tileset](images/tilemap.png) |

## Features

**Two workspaces:** Raster and Vector, each for illustration, animation, or comics

**116 templates:** posable stickman actions, block-style characters, waving flags, storms at sea, swimming octopuses, paper and notebooks,
pixel art, typography, brochures, logos, vector scenery, cards, social media, and comics

![Some of the built-in templates](images/templates.jpg)

**Drawing**
- 85 raster brushes, including 38 for artists: graphite, charcoal, oils, thick impasto, watercolour, gouache, pastel, and sumi ink
- 32 vector brushes, including calligraphy nibs, plus a Brush Studio for making your own raster brushes
- Stroke stabilizer, stylus pressure, and palm rejection
- Vector editing: Bézier nodes and handles, separate fill and stroke, boolean operations
- Design tools: Bézier pen, align and distribute, guides and snapping, path operations, and paragraph text
- Layers with groups, clipping masks, layer masks, and 18 blend modes
- Selections, retouching, liquify, 40 filters, colour correction and colour grading

**Animation**
- Frame by frame on a filmstrip, with onion skin. Hold and drag to move or duplicate several frames
- **Bones and ragdoll:** pose a character per frame, pull it by its joints, or drop it with gravity, mass, and collisions
- **Motion effects:** make one drawing wave like cloth, swirl, sway, or burn in a seamless loop
- **Skin import:** turn your own 64×64 PNG skin into a posable side-view character
- **Rotoscoping:** pick part of a video and get a locked reference layer, matching sound, and an editable draft outline
- **Sound:** import audio or record from the microphone, then trim and place it against the frames

**Text, comics, and pixel art**
- Text with outline, shadow, gradient, warp, and text on a path; convert it to vector shapes at any time
- Multi-page comics with panel templates, speech balloons, and screentones
- Pixel art with palettes, tilemaps and tile brushes, animation tags, a pixel-perfect brush, and `.aseprite` import and export
- Texture atlases (PNG and JSON) and a spritesheet player that can turn a sheet back into a project

**Export:** PNG (also transparent), JPEG, WebP, TIFF, SVG, layered PSD, OpenRaster, Aseprite, MP4, GIF, APNG, PNG sequence,
sprite sheet, CBZ, and PDF with bleed and crop marks. CMYK is an approximation without an ICC profile, so ask for a proof print

**Also:** a Gallery home screen widget and seasonal themes (Halloween, Winter, New Year, Valentine, Lunar New Year)

![The 38 artist brushes](images/brushes.jpg)

## Install

You need **Android 8.0 or newer** on a **64-bit ARM (arm64-v8a)** device.

1. Download the `.apk` file from the [releases page](https://github.com/mothstein/twinkle-studio/releases).
2. Open it on your device. If Android asks, allow your browser or file manager to install apps.
3. Open Twinkle Studio and start a new canvas.

To check your download, compare its SHA-256 hash with `SHA256SUMS.txt` in the same release.

## Good to know

- The app speaks **English, Indonesian, Simplified and Traditional Chinese, Japanese, Spanish, and Brazilian Portuguese**. It
  follows your system language and uses English for any other. The five newest translations have not been checked by native speakers
  yet, so corrections are welcome.
- Projects from older versions open in 0.9.9. Projects made in the old *Modern* mode are kept unchanged and can be exported, but
  not edited.
- Uninstalling the app also deletes the projects stored inside it, so make a backup first.
- Images, audio, and video are chosen through the system file picker; the app does not ask for access to your gallery.
- The internet is used only for Google Fonts, for optional rotoscoping models you choose to download, and for optional cloud backup to
  your own account, which is switched off in this build. The microphone is used only for recording sound.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/mothstein/twinkle-studio/issues). For a bug, please include
your device model, your Android version, and the steps that led to it. If the app closed by itself, it offers to share
a report the next time you open it. You can read it first.

## Terms, privacy, and legal

[Terms of Use](TERMS.md) · [Privacy Policy](PRIVACY.md) · [Legal Notices](LEGAL.md) · [Changelog](CHANGELOG.md)

In Indonesian: [Ketentuan](KETENTUAN.md) · [Privasi](PRIVASI.md) · [Hukum](HUKUM.md)

## About this repository

This repository holds the app's description and its releases. The source code is not published here.
The licences of the fonts bundled with the app are in [`font-licenses`](font-licenses).
