# repoff.app

The RepOff website: plain HTML built with [Eleventy](https://www.11ty.dev).

    npm install
    npm start        # http://localhost:8080
    npm run build    # writes _site/

- `src/index.njk` front page; `src/pricing.njk`; `src/support.md`,
  `src/contact.md`, `src/privacy.md`
- `src/_data/site.json` address, contact email, prices, and the App Store and
  Google Play links, and the waitlist's offer and Kit address (see below).
- `src/js/clock.js` the clock in the header that does push-ups
- `src/js/film.js` play, pause and sound for the film
- `src/js/waitlist.js` sends the waitlist form without leaving the page
- `src/img/share.png` the picture shown when someone shares the link. It's
  drawn by hand from the header, in the heading font: redo it if the header or
  the fonts change.
- `src/fonts/` Barlow Condensed (800 italic, headings) and Barlow (400 and 700,
  text), Latin only, from the `@fontsource` packages. Licence beside them.
- App screenshots: `src/img/*.webp`, from the simulator with `-demoData`

The privacy page must match what the app does (see `ios/docs/app-store.md`) and
what the waitlist collects.

## The waitlist

The form is `src/_includes/join.njk`, after the film. Kit (kit.com) keeps the
addresses and sends the emails: the form posts `email_address` and
`fields[device]` (`iPhone` or `Android`) to `waitlistForm` in `site.json`, and
none of Kit's script or CSS is loaded. Testing it for real adds a real
subscriber.

- `waitlistDiscount` is the offer ("20%"). Empty it to drop the offer line.
- Filling in one store link puts that store's button in the hero and leaves the
  waitlist for the other phone. With both filled in, the waitlist is gone:
  update the privacy page then.

## At launch

The footer, the pricing page's "isn't out yet" line and the waitlist follow the
store links in `site.json`. These are plain text, so change them by hand:

- `index.njk`: the description ("Coming to iPhone and Android") and "Will it
  work on my phone?" ("Android comes later")
- `privacy.md`: the Android permissions card ("RepOff isn't out yet")

Also when the apps are live: replace the hero's waitlist button with two large
buttons side by side, App Store and Google Play, using the official badges with
their logos, each linking to its store page. They replace the "Get it for
iPhone" and "Get it for Android" buttons that `get.njk` shows once a link is
filled in. Not before then: Apple licenses its badge only for apps available for
download on the App Store and forbids the standalone Apple logo, and Google
forbids its Play icon in marketing outside its own artwork.
([Apple](https://developer.apple.com/app-store/marketing/guidelines/),
[Google](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/))

## The film

`src/video/film.mp4` is the promo film without its end card (the page already
says all that), beside "What 6:30 looks like". `src/js/film.js` plays it muted
while it's on screen. The people in it are AI, so the line under it saying so has
to stay.

The master is `../video/repoff-promo-v7.mp4`. To make the web copy again, after
a change to the film (60 fps, or the confetti stutters):

    ffmpeg -t 13.5 -i ../video/repoff-promo-v7.mp4 -filter_complex "
      [0:v]scale=720:1280:flags=lanczos:in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,
        setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709,split[a][b];
      [b]trim=end_frame=1,tpad=stop_mode=clone:stop_duration=0.6[first];
      [a][first]xfade=duration=0.5:offset=13[v];
      [0:a]afade=in:d=0.05,afade=out:st=13.1:d=0.4[s]" \
      -map "[v]" -map "[s]" -t 13.5 -pix_fmt yuv420p -c:v libx264 -preset veryslow -refs 4 -crf 21 \
      -c:a aac -b:a 96k -movflags +faststart -y src/video/film.mp4
    ffmpeg -ss 1.5 -i src/video/film.mp4 -frames:v 1 /tmp/poster.png
    cwebp -q 72 /tmp/poster.png -o src/video/film.webp

## Publishing

Every push to `main` goes live in about a minute through GitHub Pages
(`.github/workflows/deploy.yml`), so look at it locally first.

The domain is at Namecheap: four A records (185.199.108-111.153) and `www` as a
CNAME to `mehedikhan72.github.io`. GitHub renews the HTTPS certificate; `.app`
addresses don't open without one.
