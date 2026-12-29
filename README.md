# Twinkle Studio

<img src="images/mr-twinkle.svg" alt="Mr. Twinkle, the white koala mascot of Twinkle Studio" height="160" align="right">

Twinkle Studio is an **illustration and animation** app for Android and Linux. Raster and vector drawing,
frame-by-frame and skeleton animation, comics, and pixel art live in one place, and everything runs on your device.

**[Website](https://mothstein.github.io/twinkle-studio/)** · **[Download](https://mothstein.github.io/twinkle-studio/#download)**

> **This is a beta for testing, free to use.** There is no stable version yet, because the code still needs a careful review by
> experienced programmers. [Read why](https://mothstein.github.io/twinkle-studio/#not-yet). Expect bugs, and back up your projects
> (*Settings › Back up all projects*). New versions install over 0.9.2 and later, but **not over 0.5.0**, which was signed with a
> different key. Uninstalling a version deletes its projects.

![Twinkle Studio 0.15.2 on a desktop, with the tool drawer open](docs/assets/img/desktop-drawer.webp)

| Tools | Layers | Animation |
|---|---|---|
| ![The tool drawer on a phone](docs/assets/img/phone-drawer.webp) | ![The layer panel on a phone](docs/assets/img/phone-layers.webp) | ![An animation on a phone](docs/assets/img/phone-animation.webp) |

## Features

**Two workspaces:** Raster and Vector, each for illustration, animation, or comics

**152 templates:** photography, posable stickman actions, block-style characters, waving flags, storms at sea, swimming octopuses, paper and notebooks,
pixel art, typography, brochures, logos, vector scenery, cards, social media, and comics

![Some of the built-in templates](images/templates.jpg)

**Drawing**
- 85 raster brushes, including 38 for artists: graphite, charcoal, oils, thick impasto, watercolour, gouache, pastel, and sumi ink
- 32 vector brushes, including calligraphy nibs, plus a Brush Studio for making your own raster brushes
- Stroke stabilizer, stylus pressure, and palm rejection
- Vector editing: Bézier nodes and handles, separate fill and stroke, boolean operations
- Design tools: Bézier pen, align and distribute, guides and snapping, path operations, and paragraph text
- Layers with groups, clipping masks, layer masks, and 18 blend modes
- Selections, retouching, liquify, more than 100 effects, a Node Editor, colour correction and colour grading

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

**Also:** an element library (`.twlm`), a QR code maker, a colour theory wheel, and a Gallery home screen widget on Android

![The 38 artist brushes](images/brushes.jpg)

## Install

On **Android** you need version 8.0 or newer on a **64-bit ARM (arm64-v8a)** device. For **Linux**, see below.

1. Download the `.apk` file from the [releases page](https://github.com/mothstein/twinkle-studio/releases).
2. Open it on your device. If Android asks, allow your browser or file manager to install apps.
3. Open Twinkle Studio and start a new canvas.

To check your download, compare its SHA-256 hash with `SHA256SUMS.txt` in the same release.

**Linux (64-bit PC):** on Ubuntu 22.04, Debian 12, or newer, download the `.deb` file and run
`sudo apt install ./twinkle-studio_0.15.2_amd64.deb`. On other systems with glibc 2.35 or newer, unpack the `.tar.gz` file and run
`bin/twinkle-studio`. There is no Windows or macOS version yet.

## Good to know

- The app speaks **English, Indonesian, Simplified and Traditional Chinese, Japanese, Spanish, and Brazilian Portuguese**. It
  follows your system language and uses English for any other. The five newest translations have not been checked by native speakers
  yet, so corrections are welcome.
- Projects from older versions open in the newest one. Projects that use newer features need the version that added them. Projects made in the old *Modern* mode are kept unchanged and can be exported, but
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
