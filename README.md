# Peekr Hub

One link for all your apps, on your own domain. A single HTML file, no framework,
no build step, no dependencies, no account, no tracking.

[Live example](https://links.peekrapp.com) · [MIT](LICENSE)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/geoffreyg81/peekr-hub)

![Peekr Hub](screenshot.png)

## Quick start

**1. Get the files.** Click the deploy button above, or:

```bash
git clone https://github.com/geoffreyg81/peekr-hub.git
cd peekr-hub
```

**2. Open `editor.html` in your browser.** Fill in your brand, your links and your
contacts. You get a live preview as you type. Click **Download config.js** and put
the file next to `index.html`.

No JSON to hand-write, no commas to get wrong. If you'd rather edit text, copy
`config.example.js` to `config.js` and change the values.

**3. Open `index.html`.** That's your page.

Without a `config.js` the page falls back to the example so you always see
something, with a banner reminding you to make it yours.

## Swapping the images

Drop your own files next to `index.html`, keeping the names:

| File | Used for |
| --- | --- |
| `logo.png` | the logo on the page (square works best) |
| `favicon.png` | browser tab |
| `apple-touch-icon.png` | iOS home screen |
| `og-image.png` | the preview when your link is shared (1200×630) |

## Languages

Type the codes you want into the editor's **Languages** field, for example
`en, fr, es`. A tab appears for each one and the switch on the page builds itself.

The page picks a language from `navigator.language`, falls back to `defaultLang`
when it doesn't recognise it, and remembers whatever the visitor clicks.

## Deploying

Any static host works. There is nothing to build.

```bash
npx vercel --prod
```

One catch worth knowing: `config.js` is in `.gitignore` so your details never
reach the repo, which means it is not there if you deploy from a Git integration.
Deploy from the CLI, or commit a config you're happy to make public.
`.vercelignore` already re-includes it with `!config.js` for CLI deploys.

## Analytics

There are none, and nothing is loaded by default.

If you deploy on Vercel and want page views, enable Web Analytics in the project
dashboard and set `analytics: true` in your `config.js`. That injects Vercel's
first-party, cookieless script. Leave it out and the page stays exactly as it is:
no measurement, no third parties, no cookies.

## Link previews

The `<title>` and `og:` tags at the top of `index.html` are hardcoded, because
social crawlers don't run JavaScript. Those five lines are the only ones you edit
by hand. They're marked with a comment.

## Files

```
index.html          the page: markup, styles, logic
editor.html         visual builder for config.js
config.example.js   template, also the demo fallback
config.js           your details (git-ignored, you create it)
```

## Licence

MIT for the code. Take it, change it, no need to credit.

The Peekr name and the logo files shipped here are only there so the demo renders.
They are not covered by the licence, so swap them for your own.
