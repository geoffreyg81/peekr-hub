# Peekr Hub

A link-in-bio page you actually own. One static HTML file, no framework, no build
step, no dependencies, no tracking, no account. Put it on your own domain and it
is yours.

Live example: [links.peekrapp.com](https://links.peekrapp.com)

## Why

Hosted link-in-bio tools rent you a page. Their domain, their branding, their
analytics, and the useful parts behind a monthly fee. This is the opposite: about
20 KB of HTML and CSS that you host wherever you like.

## Features

- **Single file.** `index.html` holds the markup, the styles and the logic.
- **Automatic language detection.** Reads the visitor's browser language and picks
  a matching translation. A manual switch is always visible, and the choice is
  remembered.
- **Any number of languages.** Add a code to `langs` and fill in the strings.
- **Your data stays yours.** Every personal value lives in `config.js`, which is
  git-ignored. Nothing to strip before you publish a fork.
- **No dependencies.** Nothing to install, nothing to update, nothing to break.
- **Accessible.** Keyboard navigation, visible focus rings, `aria-pressed` on the
  language switch, and it honours `prefers-reduced-motion`.

## Getting started

```bash
git clone https://github.com/YOUR-USERNAME/peekr-hub.git
cd peekr-hub
cp config.example.js config.js
```

Open `config.js` and fill in your brand, links and contacts. Then open
`index.html` in a browser. That is the whole workflow.

## Configuration

Everything lives in one object:

```js
window.SITE = {
  brand: "Your Brand",
  logo:  "logo.png",
  langs: ["fr", "en"],   // the switch is built from this list
  defaultLang: "en",     // fallback when the browser language is not offered

  ui: {
    en: { title: "…", tagline: "…", appsLabel: "…", contactLabel: "…", rights: "…" },
  },

  apps: [
    { icon: "🚀", name: "Product", url: "https://example.com",
      desc: { en: "One line about it." } },
  ],

  contacts: [
    { label: { en: "General" }, value: "hello@example.com",
      href: "mailto:hello@example.com" },
  ],
};
```

Any translatable field accepts either a plain string, used for every language, or
an object keyed by language code.

### Adding a language

Add the code to `langs`, add a matching block under `ui`, and add the key to each
`desc` and `label`. The switch updates itself.

### Replacing the images

Drop your own `logo.png`, `favicon.png`, `apple-touch-icon.png` and
`og-image.png` next to `index.html`. A square logo works best.

### Social sharing

The `<title>` and `og:` tags near the top of `index.html` are deliberately static:
social crawlers do not run JavaScript. Edit those few lines by hand with your own
domain.

## Deploying

Any static host works, since there is nothing to build. With Vercel:

```bash
npx vercel --prod
```

`config.js` is git-ignored but must still be uploaded, so `.vercelignore`
re-includes it explicitly with `!config.js`. If you deploy from a Git integration
rather than the CLI, your ignored `config.js` will not be in the repository and
the page will show a configuration error. Either commit a public-safe config or
deploy from the CLI.

## Licence

MIT. Do what you like with it.
