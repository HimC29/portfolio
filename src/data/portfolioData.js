/**
 * Single source of truth for portfolio content.
 *
 * To update the site, edit only this file:
 * - change `profile` for name, role, bio, location, and email
 * - add/remove/reorder `socials`, `projects`, and `skillGroups`
 *
 * Projects support an optional preview image and demo link:
 * set `image` to a path (e.g. "/projects/hc-soundbox.jpg", files live in
 * `public/projects/`) and `demoUrl` to a live URL. Leave them `null`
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
  faviconUrl: "./favicon.svg",
  email: "himc.29z@gmail.com",
  bio: [
    "I'm a self-taught, project-driven programmer from Malaysia daily driving Arch, focused on Python, web development (full-stack with databases), Arduino, and more.",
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
  { id: "email", label: "Email", href: "mailto:himc.29z@gmail.com" },
  { id: "makerworld", label: "MakerWorld", href: "https://makerworld.com/en/@himc29" },
];

export const projects = [
  {
    id: "hc-soundbox",
    title: "HC SoundBox",
    description:
      "A standalone ESP32-based music player with an OLED screen, SD card storage, physical buttons, custom screensavers, and dedicated audio hardware. It started as a simple idea to play music and gradually turned into a fully usable standalone device.",
    tags: ["ESP32", "OLED", "microSD", "C++"],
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
      "A cross-platform Formula 1 companion app built with React Native and Expo for tracking race results, championship standings, and season schedules — powered by live Formula 1 API data.",
    tags: ["React Native", "Expo", "Jolpica F1 API", "Mobile"],
    language: "JavaScript",
    url: "https://github.com/HimC29/apextracker",
    demoUrl: null,
    image: null,
    imageAlt: "ApexTracker Formula 1 companion app",
  },
  {
    id: "url-shortener",
    title: "URL Shortener",
    description:
      "A simple full-stack URL shortener with custom link generation and database storage.",
    tags: ["JavaScript", "HTML", "CSS", "Databases"],
    language: "JavaScript",
    url: "https://github.com/HimC29/URL-Shortener",
    demoUrl: null,
    image: null,
    imageAlt: "URL Shortener web app",
  },
  {
    id: "shell-motorsports-controller",
    title: "Shell Motorsports Collection Web Controller",
    description:
      "A web controller for RC cars that communicates over Bluetooth and replaces the official app with a faster, custom interface — reverse-engineered from how the original app works.",
    tags: ["Bluetooth", "Web Bluetooth", "JavaScript", "RC"],
    language: "JavaScript",
    url: "https://github.com/HimC29/Shell-Motorsports-Collection-Web-Controller",
    demoUrl: null,
    image: null,
    imageAlt: "Shell Motorsports Collection web controller",
  },
  {
    id: "ironos-badapple",
    title: "IronOS Bad Apple",
    description:
      "A modified version of IronOS that adds a Bad Apple!! video player to supported soldering irons, with custom OLED rendering and cross-compilation for RISC-V.",
    tags: ["Firmware", "RISC-V", "OLED", "Embedded"],
    language: "C",
    url: "https://github.com/HimC29/IronOS-BadApple",
    demoUrl: null,
    image: null,
    imageAlt: "IronOS Bad Apple video player on a soldering iron",
  },
  {
    id: "camera-to-ascii-color",
    title: "Camera to ASCII Color",
    description:
      "A Python project that turns your webcam feed into live ASCII art directly in your terminal, using OpenCV to read the camera.",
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
    items: ["JavaScript", "React", "React Native & Expo", "Node.js", "Express", "MongoDB", "HTML & CSS", "Flask"],
  },
  {
    id: "python",
    label: "Python & data",
    items: ["Python", "OpenCV", "NumPy", "Pandas"],
  },
  {
    id: "embedded",
    label: "Embedded & hardware",
    items: ["ESP32", "Arduino", "C++", "Bluetooth", "Electronics", "3D printing", "Onshape CAD"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git", "Linux (Arch)", "Bash"],
  },
];
