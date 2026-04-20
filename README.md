# Marine Traffic Tycoon

A browser-based tycoon game where you manage a fleet of ships across busy maritime trade routes.

The original design is available on [Figma](https://www.figma.com/design/LRMke3erxDogMRYR7SmxYa/Marine-Traffic-Tycoon-Game).

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer
- [pnpm](https://pnpm.io/) — install with `npm install -g pnpm`

## Setup

```bash
pnpm install
```

## Running locally

```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Building for production

```bash
pnpm build
```

The output will be in the `dist/` directory. To preview the production build locally:

```bash
pnpm preview
```

## Deployment

The project is configured to deploy automatically to **GitHub Pages** via GitHub Actions whenever you push to the `main` branch (requires GitHub Pages to be enabled in your repository settings under **Settings → Pages → Source: GitHub Actions**).
