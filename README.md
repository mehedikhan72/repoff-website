# repoff.app

The RepOff website: plain HTML built with [Eleventy](https://www.11ty.dev).

    npm install
    npm start        # http://localhost:8080
    npm run build    # writes _site/

- `src/index.njk` front page; `src/pricing.njk`; `src/support.md`,
  `src/contact.md`, `src/privacy.md`
- `src/_data/site.json` address, contact email, prices, and the App Store and
  Google Play links. While a link is empty, its button says "Not out yet".
- `src/js/clock.js` the clock in the header that does push-ups
- `src/img/share.png` the picture shown when someone shares the link. It's
  drawn by hand from the header: redo it if the header changes.
- App screenshots: `src/img/*.webp`, from the simulator with `-demoData`

The privacy page must match what the app does: see `ios/docs/app-store.md`.

## To do: real footage

The front page has a place for real people doing push-ups and squats with
RepOff, beside "What 6:30 looks like". Until the clips exist, the steps fill the
space. The clock in the header stays; the drawn person doesn't come back.

1. Film one clip per exercise with the app counting, 5-10 s, portrait, a clean
   loop, no sound. Get written permission from whoever is in it.
2. Save `src/video/pushup.mp4`, `squat.mp4` (600x760, under about 1 MB each)
   and a still of each as `pushup.webp`, `squat.webp`.
3. Set `"footage": true` in `src/_data/site.json`.

## Publishing

Every push to `main` goes live in about a minute through GitHub Pages
(`.github/workflows/deploy.yml`), so look at it locally first.

The domain is at Namecheap: four A records (185.199.108-111.153) and `www` as a
CNAME to `mehedikhan72.github.io`. GitHub renews the HTTPS certificate; `.app`
addresses don't open without one.
