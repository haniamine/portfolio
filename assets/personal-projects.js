/*
  Personal projects shown when the "Personal projects" switch is on.
  Edit this list to add, remove or reorder projects (they are shown in this order).

  Fields (only title, type and description are required):
    id           unique short name, used for the anchor link
    title        project name
    type         one type or a list: "Web", "Mobile", "Extension", "Desktop", "Game", "Bot", "CLI"...
    year         when you built it, e.g. "2026" or "2021 – 2022"
    category     what kind of product it is, e.g. "Privacy tool", "Video editing", "Gaming · Market data"
    status       "Active", "In progress", "MVP", "Completed", "Paused" or "Archived"
                 (the first three get the accent color, the others are shown muted)
    logo         optional image path (square works best); without one, initials are shown
    description  one or two sentences
    stack        list of technologies, shown as tags
    links        optional list of { label, url }, e.g. live site, store page, source code
    images       optional list of { src, alt }; two or more become a carousel
*/
window.PERSONAL_PROJECTS = [
  {
    id: "neverwas",
    title: "Neverwas",
    type: "Extension",
    year: "2026",
    category: "Privacy tool",
    status: "Completed",
    logo: "assets/projects/neverwas/logo.png",
    description:
      "Chrome extension that keeps the sites and words you choose out of your browsing history and address-bar suggestions, on this computer and on every synced device. No servers, no analytics.",
    stack: ["JavaScript", "Chrome Manifest V3", "Service Worker", "Chrome Sync", "History API"],
    links: [],
    images: [
      { src: "assets/projects/neverwas/screenshot-1.png", alt: "Neverwas popup listing hidden sites and words" },
      { src: "assets/projects/neverwas/screenshot-2.png", alt: "Address-bar suggestions before and after Neverwas" },
      { src: "assets/projects/neverwas/screenshot-3.png", alt: "Deleting visits on all synced devices" },
      { src: "assets/projects/neverwas/screenshot-4.png", alt: "Welcome screen explaining how data is used" }
    ]
  },
  {
    id: "clipnook",
    title: "ClipNook",
    type: "Desktop",
    year: "2026",
    category: "Video editing",
    status: "In progress",
    logo: "assets/projects/clipnook/logo.svg",
    description:
      "Free, local-first desktop studio for managing media and producing short clips: a fast media library, a frame-exact timeline editor, batch export and 2D character animation. Everything runs on your machine.",
    stack: ["Electron", "React 19", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "FFmpeg", "Playwright"],
    links: []
  },
  {
    id: "albion-companion",
    title: "Albion Companion",
    type: ["Desktop", "Web"],
    year: "2026",
    category: "Gaming · Market data",
    status: "MVP",
    logo: "assets/projects/albion-companion/logo.png",
    description:
      "Market intelligence platform for Albion Online players. A desktop client collects market data into a local queue and syncs it to an API; a web dashboard shows prices for the public or for private groups.",
    stack: [".NET 8", "Avalonia", "SQLite", "NestJS", "Prisma", "PostgreSQL", "Next.js", "Tailwind CSS"],
    links: []
  },
  {
    id: "albion-portaler",
    title: "Albion Portaler",
    type: ["Desktop", "Web"],
    year: "2026",
    category: "Gaming · Live map",
    status: "Active",
    logo: "assets/projects/albion-portaler/logo.png",
    description:
      "Shared live map of Albion Online's Avalonian Roads. A desktop client detects the portals you walk through and posts them to a web app that draws every known connection as an interactive graph.",
    stack: ["Next.js", "Cytoscape", "Prisma", "PostgreSQL", ".NET 8", "Avalonia", "SharpPcap", "xUnit"],
    links: [{ label: "Source code", url: "https://github.com/haniamine/albion-portaler" }]
  },
  {
    id: "albion-islander",
    title: "Albion Islander",
    type: "Desktop",
    year: "2026",
    category: "Gaming · Automation",
    status: "Active",
    logo: "assets/projects/albion-islander/logo.svg",
    description:
      "Turns Albion Online's laborer routine into a single keypress: it collects the output, upgrades the tier when offered, recognizes which laborer is open, finds the matching journal in your inventory and hands it over. Computer vision on screen captures, no game hooks.",
    stack: ["C#", ".NET 10", "Avalonia", "OpenCV", "Windows OCR", "Win32 API"],
    links: [{ label: "Source code", url: "https://github.com/haniamine/albion-islander" }]
  },
  {
    id: "campus-delivery",
    title: "CampusDelivery",
    type: "Mobile",
    year: "2021",
    category: "Student services",
    status: "Archived",
    logo: "assets/projects/campus-delivery/logo.png",
    description:
      "Android app that connects students living on the same campus so they can run quick errands for each other.",
    stack: ["Android", "Java"],
    links: [{ label: "Source code", url: "https://github.com/haniamine/CampusDelvery" }]
  }
];
