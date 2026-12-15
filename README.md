# Him C. — Portfolio

**Live site: https://himc29.github.io/portfolio/**

Full-stack web developer · Python & Node.js · Embedded systems (ESP32, Arduino) · 3D printing & CAD

Malaysia · Working from home

I'm a self-taught, project-driven programmer from Malaysia, daily driving Arch Linux.

Most of my projects start as experiments and slowly turn into something more complete than I originally planned — from ESP32 devices and firmware mods to full-stack web apps.

## Projects

- **[HC SoundBox](https://github.com/HimC29/hc-soundbox)** — An ESP32 music player with OLED + rotary-encoder control, microSD playback via I2S DAC, Bluetooth A2DP streaming, onboard mini-games, and custom screensavers. (ESP32, OLED, microSD, Bluetooth A2DP, C++)
- **[ApexTracker](https://github.com/HimC29/apextracker)** — A Formula 1 companion app built with React Native and Expo (Android today, iOS in progress) — live results, standings, calendars, and history from the Jolpica F1 API. (React Native, Expo, Jolpica F1 API)
- **[URL Shortener](https://github.com/HimC29/URL-Shortener)** — A full-stack URL shortener (Express + MongoDB) with custom short links, a saved-links manager, and original-URL lookup. (Express, MongoDB, Node.js, JavaScript) · [Live demo](https://url-shortener-86s2.onrender.com/)
- **[Shell Motorsports Collection Web Controller](https://github.com/HimC29/Shell-Motorsports-Collection-Web-Controller)** — A no-install Web Bluetooth controller for Shell RC cars that handles the car's encrypted BLE protocol, with a touch-friendly layout, turbo mode, and a live battery readout. (Web Bluetooth, BLE, AES-128, JavaScript) · [Live demo](https://himc29.github.io/Shell-Motorsports-Collection-Web-Controller/)
- **[IronOS Bad Apple](https://github.com/HimC29/IronOS-BadApple)** — A Bad Apple!! music-video player modded into IronOS firmware for Pinecil-class soldering irons — custom OLED rendering, cross-compiled for RISC-V. (Firmware, RISC-V, OLED, Embedded)
- **[AsyncBitMatrix](https://github.com/HimC29/AsyncBitMatrix)** — A lightweight, non-blocking C++ Arduino library for scanning keypad matrices — it returns a raw uint16_t bitmask (up to 16 keys, multi-key rollover included) and leaves debouncing and edge detection to the developer. (C++, Arduino, Library, Bitmask)
- **[Arduino Acoustic Levitator](https://github.com/HimC29/arduino-acoustic-levitator)** — An acoustic levitation system that suspends styrofoam beads in mid-air using a 40 kHz standing wave between opposing ultrasonic transducers — driven by an Arduino + DRV8833, with a custom 3D-printed alignment fixture. (Arduino, C++, Ultrasonics, 3D printing)
- **[Camera to ASCII Color](https://github.com/HimC29/camera-to-ascii-color)** — Turns a webcam feed into live green ASCII art in the terminal, with grayscale conversion and frame skipping to keep it smooth. (Python, OpenCV, Terminal)

## Skills

- **Web:** JavaScript, React, React Native & Expo, Node.js, Express, MongoDB, HTML & CSS, Flask, Web Bluetooth
- **Python & vision:** Python, OpenCV
- **Embedded & hardware:** ESP32, Arduino, C, C++, Bluetooth, PlatformIO, Electronics, 3D printing, Onshape CAD
- **Tools:** Git, Linux (Arch), Bash

## Contact

- [GitHub](https://github.com/HimC29)
- [Email](mailto:hello@himc29.dev)
- [MakerWorld](https://makerworld.com/en/@himc29)

## About this site

A minimalist, dark-mode personal portfolio built with React (Vite) + Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions on every push to `main`.

### Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

### Editing content

All content lives in one file: **`src/data/portfolioData.js`**

- `profile` — name, role, bio, location, avatar, favicon, email
- `socials` — GitHub, Email, MakerWorld links
- `projects` — add, remove, or reorder projects. Set `image` (e.g. `"./projects/my-project.jpg"`, with the file in `public/projects/` — relative paths work at any Vite base) and/or `demoUrl` to show a preview/demo link; leave them `null` for a text-first row.
- `skillGroups` — grouped skill lists

Components under `src/components/` render dynamically from that data — no layout or styling changes are needed to update text, links, or projects.

### Structure

```text
src/
  data/portfolioData.js
  components/
    Sidebar.jsx      sticky identity/nav column (collapses to a header on mobile)
    About.jsx
    ProjectList.jsx / ProjectCard.jsx
    Skills.jsx
    Contact.jsx
    SocialLinks.jsx
    SectionHeading.jsx
  App.jsx            composition only
.github/workflows/deploy.yml   GitHub Pages deployment on push to main
```
