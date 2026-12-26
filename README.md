# repoff.app

The RepOff website: plain HTML built with [Eleventy](https://www.11ty.dev).

    npm install
    npm start        # http://localhost:8080
    npm run build    # writes _site/

- `src/index.njk` front page, `src/privacy.md`, `src/support.md`
- `src/_data/site.json` address and contact email
- `src/guide.html` is copied from the app (`ios/App/Resources/guide.html`)
- App screenshots: `src/img/*.webp`, from the simulator with `-demoData`

The privacy page must match what the app does: see `ios/docs/app-store.md`.

Publishing: every push to `main` goes live through GitHub Pages
(`.github/workflows/deploy.yml`).
