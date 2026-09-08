# Peekr Hub

A small multi-page company site for people who ship several things: a home page,
a detail page per product, and a "work with us" page. Two languages, no framework,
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

**2. Open `editor.html` in your browser.** Fill in your brand, your products and
your contacts. You get a live preview as you type. Click **Download config.js**
and put the file next to `index.html`.

For the product detail pages and the services page, edit `config.js` directly.
`config.example.js` is a commented reference for every field.

**3. Open `index.html`.** That's your site.

Without a `config.js` it falls back to the example, so you always see something,
with a banner reminding you to make it yours.

## The pages

| File | What it is |
| --- | --- |
| `index.html` | home: hero, numbers, product grid, approach, services teaser, contact |
| `product.html?p=<slug>` | one detail page per product, from a single template |
| `services.html` | offers, process, FAQ — the page that sells your time |

The header, footer, language switch and background are built once in `app.js`,
so a new page is a thin file plus a `Hub.boot()` call.

## What each block reads

Everything comes from `config.js`, and optional blocks disappear when you leave
them out:

| Block | Config key | Optional |
| --- | --- | --- |
| Hero: pill, two-line headline, lede, buttons | `hero` | yes |
| Numbers strip | `stats` | yes |
| Product cards, with category chip and hover tint | `apps` | no |
| Product detail page | `apps[].page` | yes |
| Approach: three cards | `values` | yes |
| Services page and its teaser | `services` | yes |
| Contact cards | `contacts` | no |
| Footer columns | built from `apps` + `contacts` | no |

Drop `services` and both the page and the teaser vanish, and the nav loses its
link. Drop a product's `page` and its detail page still works, just shorter.

## Languages

Type the codes you want into the editor's **Languages** field, for example
`en, fr, es`. A tab appears for each one and the switch builds itself.

The site picks a language from `navigator.language`, falls back to `defaultLang`
when it doesn't recognise it, and remembers whatever the visitor clicks — across
pages.

Any translatable field takes either a plain string, used everywhere, or an object
keyed by language code.

## Swapping the images

Drop your own files next to `index.html`, keeping the names:

| File | Used for |
| --- | --- |
| `logo.png` | the logo on the page (square works best) |
| `favicon.png` | browser tab |
| `apple-touch-icon.png` | iOS home screen |
| `og-image.png` | the preview when your link is shared (1200×630) |

## Deploying

Any static host works. There is nothing to build.

```bash
npx vercel --prod
```

`vercel.json` turns on clean URLs, rewrites `/p/<slug>` to the product template,
sets long cache headers on images and a few sensible security headers. On another
host, `product.html?p=<slug>` works with no configuration at all.

One catch worth knowing: `config.js` is in `.gitignore` so your details never
reach the repo, which means it is not there if you deploy from a Git integration.
Deploy from the CLI, or commit a config you're happy to make public.
`.vercelignore` already re-includes it with `!config.js` for CLI deploys.

## Analytics

There are none, and nothing is loaded by default.

If you deploy on Vercel and want page views, enable Web Analytics in the project
dashboard and set `analytics: true` in your `config.js`. That injects Vercel's
first-party, cookieless script. Leave it out and the site stays as it is: no
measurement, no third parties, no cookies.

## Link previews

The `<title>` and `og:` tags at the top of each HTML file are hardcoded, because
social crawlers don't run JavaScript. Those few lines per page are the only ones
you edit by hand. They're marked with a comment.

## Files

```
index.html          home
product.html        product detail, driven by ?p=<slug>
services.html       work with us
styles.css          every style, one file
app.js              config loading, language, header and footer
editor.html         visual builder for config.js
config.example.js   commented reference, also the demo fallback
config.js           your content (git-ignored, you create it)
vercel.json         clean URLs, rewrites, headers
```

## Licence

MIT for the code. Take it, change it, no need to credit.

The Peekr name and the logo files shipped here are only there so the demo renders.
They are not covered by the licence, so swap them for your own.
