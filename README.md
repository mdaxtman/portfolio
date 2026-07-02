# mikeaxtman — portfolio

A one-page portfolio. Hand-authored HTML, one stylesheet, one small script.
No build step, no framework, no tracking.

Set in [Newsreader](https://fonts.google.com/specimen/Newsreader) and
[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

## Run it

Open `index.html`, or serve the directory:

```sh
python3 -m http.server 8000
```

## Deploy

Hosted on Vercel as a static site — every push to `main` deploys. There is
no build step; `vercel.json` only sets `cleanUrls`.

## Still to fill in

- [ ] `coldread` live URL — `COLDREAD_URL` in `main.js` and the work-list link in `index.html`
- [ ] Vest Backtest live URL
- [ ] Résumé PDF (drop `resume.pdf` in the root, point the hero link at it)
- [ ] LinkedIn profile URL in the colophon
- [ ] Replace or remove the "next on the bench" work entry when the next project lands
