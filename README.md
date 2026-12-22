# Twinkle Studio

<img src="images/mr-twinkle.svg" alt="Mr. Twinkle, the white koala mascot of Twinkle Studio" height="160" align="right">

Twinkle Studio is an **illustration and animation** app for Android. Raster and vector drawing, frame-by-frame and
tweened animation, comics, and pixel art live in one place, and everything runs on your device.

**[Download the latest build](https://github.com/mothstein/twinkle-studio/releases)**

> **This is an early beta, and the newest build (0.9.2) is a debug build.** It has not been tested on real devices yet,
> so expect bugs. It is signed with a different key than 0.5.0, so it **cannot be installed over 0.5.0**, and uninstalling
> the old version deletes its projects. Back them up first (*Pengaturan › Cadangkan semua proyek*).

![A tweened animation on the layer timeline](images/timeline.png)

| Tool wheel | Rotoscoping | Pixel art |
|---|---|---|
| ![The tool wheel, opened from the centre button](images/tool-wheel.png) | ![A video reference with a draft outline](images/rotoscoping.png) | ![Pixel art frames with onion skin](images/pixel-art.png) |

| Study generated with the built-in brushes | New canvas | Tilemaps |
|---|---|---|
| ![A swirling night sky painted with thick oil brushes](images/painting.jpg) | ![The new canvas form with Raster and Vector workspaces and templates](images/new-canvas.png) | ![A pixel art tilemap and its tileset](images/tilemap.png) |

## Features

**Two workspaces:** Raster and Vector, each for illustration, animation, or comics

**61 templates:** paper and notebooks, pixel art, typography, brochures, logos, vector scenery, cards, social media, and comics

![Some of the built-in templates](images/templates.jpg)

**Drawing**
- 85 raster brushes, including 38 for artists: graphite, charcoal, oils, thick impasto, watercolour, gouache, pastel, and sumi ink
- 32 vector brushes, including calligraphy nibs, plus a Brush Studio for making your own raster brushes
- Stroke stabilizer, stylus pressure, and palm rejection
- Vector editing: Bézier nodes and handles, separate fill and stroke, boolean operations
- Design tools: Bézier pen, align and distribute, guides and snapping, path operations, and paragraph text
- Layers with groups, clipping masks, layer masks, and 18 blend modes
- Selections, retouching, liquify, 29 filters, colour correction and colour grading

**Animation**
- **Traditional mode:** frame by frame on a filmstrip, with onion skin. Hold and drag to move or duplicate several frames
- **Modern mode:** a layer timeline with keyframes, motion and shape tweens, easing, looping, and motion presets
- **Rotoscoping:** pick part of a video and get a locked reference layer, matching sound, and an editable draft outline
- **Sound:** import audio or record from the microphone, then trim and place it against the frames

**Text, comics, and pixel art**
- Text with outline, shadow, gradient, warp, and text on a path; convert it to vector shapes at any time
- Multi-page comics with panel templates, speech balloons, and screentones
- Pixel art with palettes, tilemaps and tile brushes, animation tags, a pixel-perfect brush, and `.aseprite` import and export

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

- The interface is available in **Indonesian and English**.
- Projects saved by 0.9.2 cannot be opened in older versions.
- Uninstalling the app also deletes the projects stored inside it, so make a backup first.
- Images, audio, and video are chosen through the system file picker; the app does not ask for access to your gallery.
- The internet is used only to search for and download fonts from Google Fonts. Cloud backup is switched off in this build. The microphone is used only for recording sound.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/mothstein/twinkle-studio/issues). For a bug, please include
your device model, your Android version, and the steps that led to it. If the app closed by itself, the file
`Android/data/com.twinkletoon.animate/files/crash.txt` helps a lot.

## About this repository

This repository holds the app's description and its releases. The source code is not published here.
The licences of the fonts bundled with the app are in [`font-licenses`](font-licenses).
