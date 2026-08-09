/* Copy this file to config.js and put your own values in.
   config.js is git-ignored, so nothing personal ends up in the repo. */

window.SITE = {
  brand: 'Your Brand',
  logo: 'logo.png',

  // Set to true only if you deploy on Vercel and enable Web Analytics
  // in the dashboard. Off by default: no script, nothing measured.
  analytics: false,

  // Where the visitor's language choice is remembered.
  storageKey: 'site-lang',

  // The switch is built from this list. Add "es", "de"… and fill in
  // the matching ui block plus every desc and label below.
  langs: ['fr', 'en'],

  // Used when the browser language isn't one you offer.
  defaultLang: 'en',

  ui: {
    fr: {
      title: 'Votre marque · Tous nos produits',
      tagline: 'Une phrase qui dit ce que vous faites et pour qui.',
      appsLabel: 'Nos applications',
      contactLabel: 'Nous contacter',
      rights: 'Tous droits réservés.',
    },
    en: {
      title: 'Your Brand · All our products',
      tagline: 'One sentence saying what you build and who for.',
      appsLabel: 'Our apps',
      contactLabel: 'Get in touch',
      rights: 'All rights reserved.',
    },
  },

  // Displayed in this order.
  apps: [
    {
      icon: '🚀',
      name: 'First product',
      url: 'https://example.com',
      desc: {
        fr: 'Ce que fait ce produit, en une ligne.',
        en: 'What this product does, in one line.',
      },
    },
    {
      icon: '🧰',
      name: 'Second product',
      url: 'https://example.org',
      desc: {
        fr: 'Ce que fait ce produit, en une ligne.',
        en: 'What this product does, in one line.',
      },
    },
  ],

  // label takes a plain string when it reads the same in every language.
  contacts: [
    {
      label: { fr: 'Général', en: 'General' },
      value: 'hello@example.com',
      href: 'mailto:hello@example.com',
    },
    {
      label: 'LinkedIn',
      value: 'Your Name',
      href: 'https://www.linkedin.com/in/your-handle/',
    },
  ],
};
