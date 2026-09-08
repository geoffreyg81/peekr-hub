/* Copy this file to config.js and put your own values in.
   config.js is git-ignored, so nothing personal ends up in the repo.

   Any text field takes either a plain string, used for every language,
   or an object keyed by language code: { en: '…', fr: '…' }.
   Whole sections (hero, stats, values) can be dropped: they just
   disappear from the page. */

window.SITE = {
  brand: 'Your Brand',
  logo: 'logo.png',

  // Set to true only if you deploy on Vercel and enable Web Analytics
  // in the dashboard. Off by default: no script, nothing measured.
  analytics: false,

  // Where the visitor's language choice is remembered.
  storageKey: 'site-lang',

  // The switch is built from this list. Add "es", "de"… and fill in
  // the matching ui block plus every desc, tag and label below.
  langs: ['fr', 'en'],

  // Used when the browser language isn't one you offer.
  defaultLang: 'en',

  hero: {
    eyebrow: { fr: 'Studio indépendant', en: 'Independent studio' },
    // The accent half is printed on a second line, in the brand gradient.
    title: { fr: 'On conçoit des outils', en: 'We build tools' },
    titleAccent: { fr: 'faits pour durer.', en: 'made to last.' },
    lede: {
      fr: 'Deux ou trois phrases sur ce que vous faites et pour qui.',
      en: 'A sentence or two about what you build and who for.',
    },
    // The first one gets the filled style, the rest are outlined.
    ctas: [
      { label: { fr: 'Voir nos produits', en: 'See our products' }, href: '#products' },
      { label: { fr: 'Nous écrire', en: 'Get in touch' }, href: '#contact' },
    ],
  },

  // Drop this array to hide the strip entirely.
  stats: [
    { value: '5', label: { fr: 'produits en ligne', en: 'products live' } },
    { value: '2', label: { fr: 'langues', en: 'languages' } },
    { value: '1', label: { fr: 'développeur', en: 'developer' } },
  ],

  ui: {
    fr: {
      title: 'Votre marque · Tous nos produits',
      tagline: 'Une phrase qui dit ce que vous faites et pour qui.',
      appsLabel: 'Produits',
      appsTitle: 'Ce que nous construisons',
      appsLede: 'Une ligne pour présenter la liste.',
      valuesLabel: 'Méthode',
      valuesTitle: 'Nos règles',
      contactLabel: 'Contact',
      contactTitle: 'Parlons de votre projet',
      contactLede: 'Une question, un partenariat : on répond vite.',
      visit: 'Découvrir',
      rights: 'Tous droits réservés.',
    },
    en: {
      title: 'Your Brand · All our products',
      tagline: 'One sentence saying what you build and who for.',
      appsLabel: 'Products',
      appsTitle: 'What we build',
      appsLede: 'One line introducing the list.',
      valuesLabel: 'Approach',
      valuesTitle: 'How we work',
      contactLabel: 'Contact',
      contactTitle: "Let's talk about your project",
      contactLede: 'A question, a partnership: we answer fast.',
      visit: 'Explore',
      rights: 'All rights reserved.',
    },
  },

  // Drop this array to hide the whole section.
  values: [
    {
      icon: '🔒',
      title: { fr: 'Vos données restent chez vous', en: 'Your data stays with you' },
      text: {
        fr: 'Ce qui rend votre approche différente, en une ou deux phrases.',
        en: 'What makes your approach different, in a sentence or two.',
      },
    },
    {
      icon: '⚡',
      title: { fr: 'Rapide par défaut', en: 'Fast by default' },
      text: {
        fr: 'Ce qui rend votre approche différente, en une ou deux phrases.',
        en: 'What makes your approach different, in a sentence or two.',
      },
    },
    {
      icon: '🌍',
      title: { fr: 'Pensé pour tous', en: 'Built for everyone' },
      text: {
        fr: 'Ce qui rend votre approche différente, en une ou deux phrases.',
        en: 'What makes your approach different, in a sentence or two.',
      },
    },
  ],

  // Displayed in this order. "tag" is the small chip on the card,
  // "tint" the colour washed in on hover. Both are optional.
  apps: [
    {
      icon: '🚀',
      name: 'First product',
      url: 'https://example.com',
      tag: { fr: 'Catégorie', en: 'Category' },
      tint: 'rgba(201,138,94,.24)',
      desc: {
        fr: 'Ce que fait ce produit, en une ligne.',
        en: 'What this product does, in one line.',
      },
    },
    {
      icon: '🧰',
      name: 'Second product',
      url: 'https://example.org',
      tag: { fr: 'Catégorie', en: 'Category' },
      tint: 'rgba(140,164,120,.22)',
      desc: {
        fr: 'Ce que fait ce produit, en une ligne.',
        en: 'What this product does, in one line.',
      },
    },
  ],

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

  footNote: {
    fr: 'Une phrase courte sur votre studio, affichée dans le pied de page.',
    en: 'A short line about your studio, shown in the footer.',
  },
  footTail: { fr: 'Conçu en France', en: 'Built in France' },
};
