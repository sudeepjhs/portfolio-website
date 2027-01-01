# Sudeep Agarwal | Portfolio

A high-performance, futuristic portfolio website built with **Next.js 16**, **Chakra UI v3**, and **Framer Motion**. Designed for technical architects and developers who want a premium, "Neon Monolith" aesthetic.

## 🚀 Key Features

-   **Sticky Glass Navbar**: Translucent navigation with backdrop-blur and dynamic scroll transitions.
-   **Focused Hero**: Name, a typed line that alternates between two roles, a one-sentence summary and two clear actions.
-   **Signal Grid**: The hero background is a dot grid with moving signals that reacts to the pointer, clicks and taps. Motion stops when the visitor prefers reduced motion.
-   **Project Case Studies**: Featured projects show the problem, the build, the result and a small flow diagram; the rest are listed in compact rows.
-   **Technical Skills Section**: Skill badges designed with a "Data Badge" style (Category | Skill) using Geist Mono.
-   **Futuristic Contact Form**: Minimalist input fields with high-contrast focused states.
-   **Dark/Light Mode**: Full support for theme switching via Chakra UI v3's `ColorModeProvider`.
-   **SEO Optimized**: Professional metadata and semantic HTML structure.

## 🛠️ Tech Stack

-   **Frontend**: Next.js 16 (App Router)
-   **Styling**: Chakra UI v3 (Snippet-based setup)
-   **Animations**: Framer Motion
-   **Typography**: Geist Sans & Geist Mono (via `next/font`)
-   **Package Manager**: pnpm

## 📦 Getting Started

### Prerequisites

-   Node.js 20.9+
-   pnpm 10+

### Installation

1.  Clone the repository and install dependencies:
    ```bash
    pnpm install
    ```

2.  Run the development server:
    ```bash
    pnpm dev
    ```

3.  Build for production:
    ```bash
    pnpm build
    ```

4.  Serve the production build (runs `server.js`, on `PORT` or 3000):
    ```bash
    pnpm start
    ```

## 🌐 Deploying to cPanel

`server.js` is the startup file for cPanel's **Setup Node.js App**. It always serves the production build.

1.  Run `pnpm build` on your computer. Building on shared hosting can run out of memory.
2.  Upload `.next` (without `.next/cache` and `.next/dev`), `public`, `server.js`, `package.json` and `next.config.ts` to the application root. Do not upload `node_modules`. `.next` is git-ignored, so a git deploy does not include it.
3.  In **Setup Node.js App**, choose Node.js 20.9 or newer and set the startup file to `server.js`.
4.  Click **Run NPM Install**, then **Restart**.

To update the site, rebuild, replace `.next` and any other changed files, then restart. Run NPM Install again if `package.json` changed.

## 🎨 Design System

The project follows a **Neon Monolith** design strategy:
-   **Base**: Deep Navy-Black (`#131318`)
-   **Accent**: Neon Lime (`#a3e635`)
-   **Typography**: Inter (Body) / Geist Mono (Technical Labels)
-   **Depth**: Tonal shifts and ambient glows instead of hard borders or heavy shadows.

---
Built by Sudeep Agarwal.
