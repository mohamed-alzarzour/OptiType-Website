<div align="center">
  <a href="https://optitype.moha5o.me">
    <img src="public/favicon.png" alt="OptiType Logo" width="76" height="76" />
  </a>

  <h1>OptiType Website</h1>

  <p>
    <strong>Official bilingual (EN/TR) web portal, technical documentation hub, and release download center for OptiType v8.0.</strong>
  </p>

  <p>
    <a href="https://optitype.moha5o.me">
      <img src="https://img.shields.io/badge/Live_Site-optitype.moha5o.me-18A0F8?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
    </a>
    <a href="https://github.com/mohamed-alzarzour/OptiType">
      <img src="https://img.shields.io/badge/Desktop_App-OptiType_v8.0-41CF6E?style=for-the-badge&logo=github&logoColor=05070E" alt="Desktop App Repository" />
    </a>
    <a href="https://www.moha5o.me">
      <img src="https://img.shields.io/badge/Portfolio-moha5o.me-18181B?style=for-the-badge&logo=aboutdotme&logoColor=white" alt="Portfolio" />
    </a>
  </p>

  <br />

  <a href="https://optitype.moha5o.me">
    <img src="public/og-image.png" alt="OptiType Website Banner" width="100%" />
  </a>
</div>

<br />

## About the Project

**OptiType Website** (`optitype.moha5o.me`) is the official public showcase, documentation hub, and multi-platform release download portal for **[OptiType v8.0](https://github.com/mohamed-alzarzour/OptiType)** — an ML-powered hands-free eye-tracking typing system and translucent desktop overlay built for Linux and Windows.

Designed with the same obsidian, electric-blue, and bio-green visual identity as the desktop application, the site pairs an interactive cursor-tracking eye hero and ambient neural canvas with full English & Turkish localization, zero-flash dark/light theming, honest ML benchmarks, and direct downloads for every official release package.

---

## Download OptiType v8.0

Looking to install the **OptiType** desktop application? It is **100% offline and free to use** — download the prebuilt installer or portable package for your system from **[optitype.moha5o.me/en/download](https://optitype.moha5o.me/en/download)** or **[GitHub Releases](https://github.com/mohamed-alzarzour/OptiType/releases/tag/v8.0.0)**:

| Platform | Package | Quick Install |
| :--- | :--- | :--- |
| **Debian / Ubuntu (`.deb`)** | [`optitype_8.0.0_amd64.deb`](https://github.com/mohamed-alzarzour/OptiType/releases/download/v8.0.0/optitype_8.0.0_amd64.deb) | `sudo apt install ./optitype_8.0.0_amd64.deb && optitype` |
| **Linux Universal (`.AppImage`)** | [`OptiType-8.0.0-x86_64.AppImage`](https://github.com/mohamed-alzarzour/OptiType/releases/download/v8.0.0/OptiType-8.0.0-x86_64.AppImage) | `chmod +x OptiType-8.0.0-x86_64.AppImage && ./OptiType-8.0.0-x86_64.AppImage` |
| **Linux Portable (`.tar.gz`)** | [`OptiType_8.0.0_linux_x86_64.tar.gz`](https://github.com/mohamed-alzarzour/OptiType/releases/download/v8.0.0/OptiType_8.0.0_linux_x86_64.tar.gz) | `tar -xzf OptiType_8.0.0_linux_x86_64.tar.gz && ./OptiType/OptiType` |
| **Windows 10/11 Installer (`.exe`)** | [`OptiType_Setup_8.0.0.exe`](https://github.com/mohamed-alzarzour/OptiType/releases/download/v8.0.0/OptiType_Setup_8.0.0.exe) | Run the 2-click modern dark Setup Wizard (no Python needed) |
| **Windows 10/11 Portable (`.zip`)** | [`OptiType_8.0.0_windows_x64.zip`](https://github.com/mohamed-alzarzour/OptiType/releases/download/v8.0.0/OptiType_8.0.0_windows_x64.zip) | Extract ZIP anywhere and launch `OptiType\OptiType.exe` |

---

## Featured Application Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <img src="public/images/screenshots/main_menu.png" alt="Spatial Home Dashboard" />
      <br />
      <sub><strong>Spatial Home Dashboard</strong> — 6-zone edge-locked gaze launcher showcased across the site</sub>
    </td>
    <td width="50%" align="center">
      <img src="public/images/screenshots/typing_interface.png" alt="6-Zone Typing Workspace" />
      <br />
      <sub><strong>6-Zone Typing Workspace</strong> — Rising liquid dwell indicators, word prediction chips &amp; eye telemetry</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="public/images/screenshots/insights.png" alt="Training Insights" />
      <br />
      <sub><strong>Training Insights &amp; Analytics</strong> — 5-classifier benchmarks &amp; cross-session evaluation visuals</sub>
    </td>
    <td width="50%" align="center">
      <img src="public/images/screenshots/confusion_matrix.png" alt="Confusion Matrix" />
      <br />
      <sub><strong>Per-Zone Confusion Matrix</strong> — High-contrast diagnostic matrix for all 6 gaze zones</sub>
    </td>
  </tr>
</table>

---

## Key Capabilities

- **Full Bilingual Localization (EN / TR)** — Route-preserving static internationalization across `/en/*` and `/tr/*` covering Home, About, Download, and Documentation pages.
- **Interactive Visual Hero & Neural Canvas** — Cursor-tracking iris centerpiece, animated neural network background, live bilingual eye-typed phrase demo, and 3D glass tilt cards.
- **Zero-FOUC Dark & Light Theme Engine** — Inline pre-paint theme script synced with `localStorage` so dark and light modes switch cleanly without flashing.
- **Direct Multi-Platform Release Portal** — Dedicated download cards for Debian/Ubuntu (`.deb`, `.AppImage`, `.tar.gz`) and Windows 10/11 (`.exe` installer & portable `.zip`) linked directly to GitHub Releases.
- **Comprehensive v8.0 Documentation** — Covers 6-zone typing, 5-second eyes-closed pause/resume, Desktop Overlay OS injection, 11-feature gaze + 3D head-pose engineering, and honest ML benchmarks.
- **Social Share & SEO Metadata** — Custom `1280×640` Open Graph & Twitter Card (`summary_large_image`) previews configured on both the root URL (`optitype.moha5o.me`) and all localized routes.

---

## Languages, Frameworks & Technical Tools

### Core Framework & Languages
<p>
  <img src="https://img.shields.io/badge/Astro_6-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro 6" />
  <img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</p>

### Styling, Interactivity & Analytics
<p>
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Custom_i18n_(EN_%2F_TR)-18A0F8?style=for-the-badge&logo=googletranslate&logoColor=white" alt="i18n EN TR" />
  <img src="https://img.shields.io/badge/HTML5_Canvas-41CF6E?style=for-the-badge&logo=html5&logoColor=05070E" alt="HTML5 Canvas" />
  <img src="https://img.shields.io/badge/Vercel_Analytics_%26_Speed_Insights-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Analytics" />
</p>

### Infrastructure & Delivery
<p>
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Cloudflare_DNS-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare" />
  <img src="https://img.shields.io/badge/GitHub_Releases-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Releases" />
</p>

---

## Creator

<div align="left">
  <a href="https://www.moha5o.me">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/MP_LOGO_Light.svg" />
      <source media="(prefers-color-scheme: light)" srcset="public/brand/MP_LOGO_Dark.svg" />
      <img src="public/brand/MP_LOGO_Dark.svg" alt="Eng. Mohamed Alzarzour" width="56" />
    </picture>
  </a>
  <br />
  <strong>Eng. Mohamed Alzarzour</strong> — Computer Engineer, Full-Stack &amp; AI Systems Architect
  <br />
  <a href="https://www.moha5o.me">Website</a> ·
  <a href="https://optitype.moha5o.me">Live Site</a> ·
  <a href="https://github.com/mohamed-alzarzour/OptiType">OptiType App Repo</a> ·
  <a href="https://github.com/mohamed-alzarzour">GitHub</a> ·
  <a href="https://www.linkedin.com/in/mohamed-alzarzour/">LinkedIn</a> ·
  <a href="https://www.instagram.com/moha5o/">Instagram</a>
</div>

---

## License & Usage

**All Rights Reserved.** This repository is published for portfolio and showcase purposes only. While the **OptiType** desktop application is free to download and use, copying, modifying, redistributing, or using this website's source code, project screenshots, logos, or brand assets — in whole or in part, commercially or non-commercially — is **strictly not permitted** without prior written permission from the author. See [LICENSE](LICENSE) for full terms.
