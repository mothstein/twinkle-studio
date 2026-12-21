# Twinkle Studio

<img src="images/mr-twinkle.svg" alt="Mr. Twinkle, the white koala mascot of Twinkle Studio" height="160" align="right">

Twinkle Studio is an **illustration and animation** app for Android. Raster and vector drawing, frame-by-frame and
tweened animation, comics, and pixel art live in one place, and everything runs on your device.

**[Download the latest beta](https://github.com/mothstein/twinkle-studio/releases)**

> **This is an early beta.** It has had limited testing on real devices, so expect bugs, and back up projects you care
> about (*Pengaturan › Cadangkan semua proyek*).

![A tweened animation on the layer timeline](images/timeline.png)

| Tool wheel | Rotoscoping | Pixel art |
|---|---|---|
| ![The tool wheel, opened from the centre button](images/tool-wheel.png) | ![A video reference with a draft outline](images/rotoscoping.png) | ![Pixel art frames with onion skin](images/pixel-art.png) |

## Features

**Drawing**
- 47 raster brushes and 20 vector brushes, plus a Brush Studio for making your own
- Stroke stabilizer, stylus pressure, and palm rejection
- Vector editing: Bézier nodes and handles, separate fill and stroke, boolean operations
- Layers with groups, clipping masks, layer masks, and 18 blend modes
- Selections, retouching, liquify, 29 filters, colour correction and colour grading

**Animation**
- **Traditional mode:** frame by frame on a filmstrip, with onion skin. Hold and drag to move or duplicate several frames
- **Modern mode:** a layer timeline with keyframes, motion and shape tweens, easing, and looping
- **Rotoscoping:** pick part of a video and get a locked reference layer, matching sound, and an editable draft outline
- **Sound:** import audio or record from the microphone, then trim and place it against the frames

**Text, comics, and pixel art**
- Text with outline, shadow, gradient, warp, and text on a path; convert it to vector shapes at any time
- Multi-page comics with panel templates, speech balloons, and screentones
- Pixel art with palettes, a pixel-perfect brush, and crisp enlarged export

**Export:** PNG, JPEG, layered PSD, SVG, MP4, GIF, PNG sequence, sprite sheet, PDF, and CBZ

## Install

You need **Android 8.0 or newer** on a **64-bit ARM (arm64-v8a)** device.

1. Download the `.apk` file from the [releases page](https://github.com/mothstein/twinkle-studio/releases).
2. Open it on your device. If Android asks, allow your browser or file manager to install apps.
3. Open Twinkle Studio and start a new canvas.

To check your download, compare its SHA-256 hash with `SHA256SUMS.txt` in the same release.

## Good to know

- The app's interface is currently **in Indonesian only**.
- Uninstalling the app also deletes the projects stored inside it, so make a backup first.
- Images, audio, and video are chosen through the system file picker; the app does not ask for access to your gallery.
- The internet is used only to search for and download fonts from Google Fonts. The microphone is used only for recording sound.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/mothstein/twinkle-studio/issues). For a bug, please include
your device model, your Android version, and the steps that led to it. If the app closed by itself, the file
`Android/data/com.twinkletoon.animate/files/crash.txt` helps a lot.

## About this repository

This repository holds the app's description and its releases. The source code is not published here.
The licences of the fonts bundled with the app are in [`font-licenses`](font-licenses).
