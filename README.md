# priya-surprise

A six-scene, responsive React experience made for Priya.

## Run locally

Use Node.js 14 or newer, then from this directory run:

```sh
npm install
npm run dev
```

Create a production bundle with `npm run build`. Vite writes the static site to `dist/`.

## Optional music

Place an original or properly licensed MP3 at `public/audio/romantic-piano.mp3`. Music never starts automatically; the shared player includes play/pause, mute, and volume controls.

## Deploy

- **GitHub Pages:** As a repository admin, first open **Settings → Pages** and select **GitHub Actions** as the deployment source. After that one-time setup, the workflow builds and deploys on pushes to `main`. The site URL is [https://root-atom.github.io/just-for-priya/](https://root-atom.github.io/just-for-priya/).
- **Vercel:** Import this project, set the root directory to `priya-surprise`, use `npm run build` as the build command, and `dist` as the output directory.
- **Netlify:** Create a new site from the repository, set the base directory to `priya-surprise`, the build command to `npm run build`, and the publish directory to `dist`.

No server-side functions or environment variables are required.