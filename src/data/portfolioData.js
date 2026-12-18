/**
 * Single source of truth for portfolio content.
 *
 * To update the site, edit only this file:
 * - change `profile` for name, role, bio, location, and email
 * - add/remove/reorder `socials`, `projects`, and `skillGroups`
 *
 * Projects support an optional preview image and demo link:
 * set `image` to a path (e.g. "./projects/my-project.jpg", files live in
 * `public/projects/` — relative paths work at any Vite base) and `demoUrl`
 * to a live URL. Leave them `null`
 * to render a clean text-first project row.
 */

export const profile = {
  name: "Him C.",
  handle: "HimC29",
  role: "Full-stack web developer · Python & Node.js · Embedded systems (ESP32, Arduino) · 3D printing & CAD",
  location: "Malaysia",
  status: "Working from home",
  // Set to an image URL to show the sidebar avatar; when null, no avatar
  // is rendered and the tab favicon falls back to `faviconUrl` below.
  avatarUrl: null,
  avatarAlt: "Him C.",
  // Raster PNG generated from public/favicon.svg; also declared statically
  // in index.html, which is what Google Search reads for the site icon.
  faviconUrl: "./favicon.png",
  email: "hello@himc29.dev",
  bio: [
    "I'm a self-taught, project-driven programmer from Malaysia, daily driving Arch Linux.",
    "Most of my projects start as experiments and slowly turn into something more complete than I originally planned — from ESP32 devices and firmware mods to full-stack web apps.",
  ],
};

export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/HimC29" },
  { id: "email", label: "Email", href: "mailto:hello@himc29.dev" },
  { id: "makerworld", label: "MakerWorld", href: "https://makerworld.com/en/@himc29" },
];

export const projects = [
  {
    id: "hc-soundbox",
    title: "HC SoundBox",
    description:
      "An ESP32 music player with OLED + rotary-encoder control, microSD playback via I2S DAC, Bluetooth A2DP streaming, onboard mini-games, and custom screensavers.",
    tags: ["ESP32", "OLED", "microSD", "Bluetooth A2DP", "C++"],
    language: "C++",
    url: "https://github.com/HimC29/hc-soundbox",
    demoUrl: null,
    image: null,
    imageAlt: "HC SoundBox ESP32 music player",
  },
  {
    id: "apextracker",
    title: "ApexTracker",
    description:
      "A Formula 1 companion app built with React Native and Expo (Android today, iOS in progress) — live results, standings, calendars, and history from the Jolpica F1 API.",
    tags: ["React Native", "Expo", "Jolpica F1 API"],
    language: "JavaScript",
    url: "https://github.com/HimC29/apextracker",
    demoUrl: null,
    image: null,
    imageAlt: "ApexTracker app home screen",
  },
  {
    id: "whosebio",
    title: "WhoseBio",
    description:
      "A daily TikTok bio guessing game: one bio a day, five guesses, and every miss uncovers another hint about the creator.",
    tags: ["Flask", "SQLite", "Python", "JavaScript", "HTML/CSS"],
    language: "Python",
    url: "https://github.com/HimC29/WhoseBio",
    demoUrl: "https://whosebio.himc29.dev/",
    image: null,
    imageAlt: "WhoseBio daily TikTok bio guessing game",
  },
  {
    id: "url-at-himc29",
    title: "url@himc29",
    description:
      "A full-stack URL shortener (Flask + React + SQLite) with random 6-character links, destination preview, 30-day expiry, and rate-limiting + captcha abuse protection.",
    tags: ["Flask", "SQLite", "Python", "React"],
    language: "JavaScript",
    url: "https://github.com/HimC29/url-at-himc29",
    demoUrl: "https://url.himc29.dev/",
    image: null,
    imageAlt: "URL Shortener web app",
  },
  {
    id: "shell-motorsports-controller",
    title: "Shell Motorsports Collection Web Controller",
    description:
      "A no-install Web Bluetooth controller for Shell RC cars that handles the car's encrypted BLE protocol, with a touch-friendly layout, turbo mode, and a live battery readout.",
    tags: ["Web Bluetooth", "BLE", "AES-128", "JavaScript"],
    language: "JavaScript",
    url: "https://github.com/HimC29/Shell-Motorsports-Collection-Web-Controller",
    demoUrl:
      "https://shellrc.himc29.dev/",
    image: null,
    imageAlt: "Shell Motorsports Collection web controller",
  },
  {
    id: "ironos-badapple",
    title: "IronOS Bad Apple",
    description:
      "A Bad Apple!! music-video player modded into IronOS firmware for Pinecil-class soldering irons — custom OLED rendering, cross-compiled for RISC-V.",
    tags: ["Firmware", "RISC-V", "OLED", "Embedded"],
    language: "C",
    url: "https://github.com/HimC29/IronOS-BadApple",
    demoUrl: null,
    image: null,
    imageAlt: "IronOS Bad Apple video player on a soldering iron",
  },
  {
    id: "async-bit-matrix",
    title: "AsyncBitMatrix",
    description:
      "A lightweight, non-blocking C++ Arduino library for scanning keypad matrices — it returns a raw uint16_t bitmask (up to 16 keys, multi-key rollover included) and leaves debouncing and edge detection to the developer.",
    tags: ["C++", "Arduino", "Library", "Bitmask"],
    language: "C++",
    url: "https://github.com/HimC29/AsyncBitMatrix",
    demoUrl: null,
    image: null,
    imageAlt: "AsyncBitMatrix Arduino keypad scanning library",
  },
  {
    id: "arduino-acoustic-levitator",
    title: "Arduino Acoustic Levitator",
    description:
      "An acoustic levitation system that suspends styrofoam beads in mid-air using a 40 kHz standing wave between opposing ultrasonic transducers — driven by an Arduino + DRV8833, with a custom 3D-printed alignment fixture.",
    tags: ["Arduino", "C++", "Ultrasonics", "3D printing"],
    language: "C++",
    url: "https://github.com/HimC29/arduino-acoustic-levitator",
    demoUrl: null,
    image: null,
    imageAlt: "Arduino acoustic levitator suspending a bead in a standing wave",
  },
  {
    id: "camera-to-ascii-color",
    title: "Camera to ASCII Color",
    description:
      "Turns a webcam feed into live green ASCII art in the terminal, with grayscale conversion and frame skipping to keep it smooth.",
    tags: ["Python", "OpenCV", "Terminal"],
    language: "Python",
    url: "https://github.com/HimC29/camera-to-ascii-color",
    demoUrl: null,
    image: null,
    imageAlt: "Webcam feed rendered as ASCII art in a terminal",
  },
];

export const skillGroups = [
  {
    id: "web",
    label: "Web",
    items: ["JavaScript", "React", "React Native & Expo", "Node.js", "Express", "MongoDB", "SQLite", "HTML & CSS", "Flask", "Web Bluetooth"],
  },
  {
    id: "python",
    label: "Python & vision",
    items: ["Python", "OpenCV"],
  },
  {
    id: "embedded",
    label: "Embedded & hardware",
    items: ["ESP32", "Arduino", "C", "C++", "Bluetooth", "PlatformIO", "Electronics", "3D printing", "Onshape CAD"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git", "Linux (Arch)", "Bash"],
  },
];
