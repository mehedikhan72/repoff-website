# repoff.app

The RepOff website: plain HTML built with [Eleventy](https://www.11ty.dev).

    npm install
    npm start        # http://localhost:8080
    npm run build    # writes _site/

- `src/index.njk` front page, `src/privacy.md`, `src/support.md`
- `src/_data/site.json` address and contact email
- App screenshots: `src/img/*.webp`, from the simulator with `-demoData`

The privacy page must match what the app does: see `ios/docs/app-store.md`.

## To do: real footage

The front page has a place for real people doing push-ups and squats with
RepOff, beside "What 6:30 looks like". Until the clips exist, the steps fill the
space. No drawn character: the user doesn't want the animation on the site.

1. Film one clip per exercise with the app counting, 5-10 s, portrait, a clean
   loop, no sound. Get written permission from whoever is in it.
2. Save `src/video/pushup.mp4`, `squat.mp4` (600x760, under about 1 MB each)
   and a still of each as `pushup.webp`, `squat.webp`.
3. Set `"footage": true` in `src/_data/site.json`.

Publishing: every push to `main` goes live through GitHub Pages
(`.github/workflows/deploy.yml`).
