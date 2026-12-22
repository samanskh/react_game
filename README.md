# Game Hub

A React and TypeScript game catalog with genre and platform filters, critic scores, and light and dark themes. It opens with a small demo catalog and can use live [RAWG data](https://rawg.io/apidocs) during local development.

## Run locally

Requires Node.js 22.12+ (22.x) or 24.x.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The demo catalog uses fictional titles with sample scores and platform assignments. Choose a genre and a platform to combine the filters. Select **All genres** or **All platforms** to clear that filter.

### Connect RAWG locally

Get your own [RAWG API key](https://rawg.io/apidocs), create `.env.local` at the repository root using [`.env.example`](.env.example), and restart the dev server.

```dotenv
RAWG_API_KEY=your_key_here
```

The Vite dev server adds the key when forwarding the catalog requests to RAWG. It keeps the key on the server and returns only the results. Live catalog data and images are credited to RAWG in the app.

## Build and preview

```sh
npm run build
npm run preview
```

The production build in `dist/` is a static demo that runs without credentials. A public deployment with live RAWG data would need a server-side integration.
