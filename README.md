<div align="center">

<img src="public/logo.svg" alt="Portalix Logo" width="80" height="80" />

# Portalix

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg?logo=express)](https://expressjs.com/)
[![EJS](https://img.shields.io/badge/Templates-EJS-orange.svg)](https://ejs.co/)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io)

**A high-performance, minimalist directory for curated streaming services, anime, manga, live sports, and media applications.**

[Overview](#-overview) • [Key Features](#-key-features) • [Categories](#-curated-categories) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Disclaimer](#-disclaimer)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/dark.png">
  <source media="(prefers-color-scheme: light)" srcset="public/images/light.png">
  <img src="public/images/dark.png" alt="Portalix Dashboard Preview" width="100%" />
</picture>

</div>

---

## ⚡ Overview

**Portalix** is a high-efficiency web directory designed to index and organize streaming platforms, anime portals, manga readers, live sports channels, and media utilities across the web. Built with Node.js, TypeScript, Express, and EJS, Portalix focuses on speed, accessibility, and privacy—delivering instant search, category filtering, and local bookmarking with zero bloat.

---

## 🌟 Key Features

- **⚡ Instant Live Search**: Real-time filtering across site names, domains, categories, and tags (`/` shortcut).
- **⭐ Private Browser Bookmarks**: Star your favorite sites locally in your browser with offline storage.
- **🔗 1-Click Quick Actions**: Copy clean URLs directly to clipboard and launch external destinations in secure tabs.
- **🎨 Adaptive Dark & Light Modes**: Seamless theme toggle with automatic device preference detection.
- **📱 Responsive Mobile Drawer**: Optimized touch layout with pinch-to-zoom protection across phones and tablets.
- **🔒 Privacy-First**: No invasive tracking scripts, no redirect walls, no third-party ad networks.

---

## 📂 Curated Categories

| Category             |      Icon      | Count | Description                                                                  |
| :------------------- | :------------: | :---: | :--------------------------------------------------------------------------- |
| **Movies & Shows**   |     `film`     |  12   | Free & ad-supported legal streaming platforms, public domain cinema & shows  |
| **Anime**            |      `tv`      |   9   | Official licensed anime streaming services, simulcasts & community trackers  |
| **Manga**            |  `book-open`   |   7   | Official digital manga publishers, webtoons, manhwa & reading platforms      |
| **Live TV & Sports** |    `trophy`    |   9   | Official live sports broadcasters, event streams, football, cricket & TV     |
| **Paid Platforms**   | `credit-card`  |  12   | Official premium OTT platforms, subscription streaming & video on demand     |
| **Apps & Tools**     | `layout-grid`  |   8   | Open-source media players, home theater software, streamers & utilities      |
| **K Drama**          | `clapperboard` |   5   | Official Korean, Chinese & Asian drama streaming platforms and series        |
| **Download**         |   `download`   |   6   | Open-source repositories, public domain archives & verified digital archives |
| **Games**            |  `gamepad-2`   |   7   | Official PC gaming platforms, indie marketplaces, DRM-free & browser games   |

---

## 🛠️ Project Structure

```text
portalix/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI workflow (formatting & build check)
├── .vscode/
│   ├── extensions.json     # Recommended workspace extensions
│   └── settings.json       # Workspace formatting & editor rules
├── public/                 # Static assets (favicons, stylesheets, client scripts)
│   ├── css/
│   ├── js/
│   └── images/
├── src/
│   ├── data/
│   │   └── sites.json      # Directory listing database
│   ├── app.ts              # Express application configuration & routing
│   └── index.ts            # Server entry point
├── views/
│   ├── index.ejs           # Home directory layout
│   ├── about.ejs           # Platform guide & about page
│   └── partials/
│       ├── header.ejs      # Top navigation & search bar
│       ├── sidebar.ejs     # Navigation sidebar drawer
│       ├── card.ejs        # Reusable site card component
│       └── footer.ejs      # Multi-column footer partial
├── .prettierrc.json        # Prettier formatting rules
├── .prettierignore         # Prettier ignore patterns
├── package.json            # Dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or later
- **pnpm**: `v9.0.0` or later (or npm / yarn)

### Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/ichshakib/portalix.git
   cd portalix
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Start development server (with hot reload):**

   ```bash
   pnpm run dev
   ```

4. **Format & check code style:**

   ```bash
   pnpm run format
   pnpm run format:check
   ```

5. **Build for production:**

   ```bash
   pnpm run build
   ```

6. **Start production server:**

   ```bash
   pnpm start
   ```

The application will be accessible at `http://localhost:3000`.

---

## 📄 Disclaimer

Portalix operates strictly as a curated directory of verified, legitimate, and valuable web resources. We index official platforms, public domain digital libraries, licensed streaming services, and open-source applications. All product and company names are trademarks™ or registered® trademarks of their respective holders.

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).
