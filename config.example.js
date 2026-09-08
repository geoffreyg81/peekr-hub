/* Copy this file to config.js and put your own values in.
   config.js is git-ignored, so nothing personal ends up in the repo.

   Any text field takes either a plain string, used for every language,
   or an object keyed by language code: { en: '…', fr: '…' }.
   Whole sections are optional: drop hero, stats, values, services or a
   product's "page" and the matching block disappears from the site. */

window.SITE = {
  brand: 'Your Brand',
  logo: 'logo.png',

  // Set to true only if you deploy on Vercel and enable Web Analytics
  // in the dashboard. Off by default: no script, nothing measured.
  analytics: false,

  // Where the visitor's language choice is remembered.
  storageKey: 'site-lang',

  // The switch is built from this list. Add "es", "de"… and fill in
  // the matching ui block plus every translated field below.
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
      { label: { fr: 'Réaliser un projet', en: 'Start a project' }, href: 'services.html' },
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
      homeLabel: 'Accueil',
      appsLabel: 'Produits',
      appsTitle: 'Ce que nous construisons',
      appsLede: 'Une ligne pour présenter la liste.',
      valuesLabel: 'Méthode',
      valuesTitle: 'Nos règles',
      servicesLabel: 'Votre projet',
      servicesNav: 'Votre projet',
      contactLabel: 'Contact',
      contactTitle: 'Parlons de votre projet',
      contactLede: 'Une question, un partenariat : on répond vite.',
      visit: 'Découvrir',
      openLabel: 'Ouvrir',
      allProductsLabel: 'Tous les produits',
      featuresLabel: 'En détail',
      featuresTitle: 'Ce qui fait la différence',
      moreProductsTitle: 'Nos autres produits',
      rights: 'Tous droits réservés.',
    },
    en: {
      title: 'Your Brand · All our products',
      tagline: 'One sentence saying what you build and who for.',
      homeLabel: 'Home',
      appsLabel: 'Products',
      appsTitle: 'What we build',
      appsLede: 'One line introducing the list.',
      valuesLabel: 'Approach',
      valuesTitle: 'How we work',
      servicesLabel: 'Your project',
      servicesNav: 'Your project',
      contactLabel: 'Contact',
      contactTitle: "Let's talk about your project",
      contactLede: 'A question, a partnership: we answer fast.',
      visit: 'Explore',
      openLabel: 'Open',
      allProductsLabel: 'All products',
      featuresLabel: 'In detail',
      featuresTitle: 'What sets it apart',
      moreProductsTitle: 'Our other products',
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

  /* Products. "desc" is the card line. "slug" sets the URL of the
     detail page (product.html?p=slug); leave it out and it is derived
     from the name. "page" fills that detail page: drop it and the card
     still works, the page just stays short. */
  apps: [
    {
      slug: 'first-product',
      icon: '🚀',
      name: 'First product',
      url: 'https://example.com',
      tag: { fr: 'Catégorie', en: 'Category' },
      tint: 'rgba(201,138,94,.24)',
      desc: {
        fr: 'Ce que fait ce produit, en une ligne.',
        en: 'What this product does, in one line.',
      },
      page: {
        lede: {
          fr: 'Deux ou trois phrases sur le produit, plus détaillées que la ligne de la carte.',
          en: 'Two or three sentences about the product, fuller than the card line.',
        },
        // Small key/value strip under the title. Optional.
        facts: [
          { k: { fr: 'Plateforme', en: 'Platform' }, v: { fr: 'Web', en: 'Web' } },
          { k: { fr: 'Prix', en: 'Price' }, v: { fr: 'Gratuit', en: 'Free' } },
        ],
        features: [
          {
            icon: '✨',
            title: { fr: 'Un argument', en: 'One selling point' },
            text: {
              fr: 'Ce qu’il apporte concrètement, en une ou deux phrases.',
              en: 'What it actually gives you, in a sentence or two.',
            },
          },
          {
            icon: '🔧',
            title: { fr: 'Un deuxième', en: 'A second one' },
            text: {
              fr: 'Ce qu’il apporte concrètement, en une ou deux phrases.',
              en: 'What it actually gives you, in a sentence or two.',
            },
          },
        ],
      },
    },
    {
      slug: 'second-product',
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

  /* The "your project" page. Drop this whole key and services.html
     redirects home, and the teaser disappears from the home page. */
  services: {
    pageTitle: { fr: 'Votre projet · Votre marque', en: 'Your project · Your Brand' },

    teaser: {
      title: { fr: 'Vous avez un projet ? Construisons-le.', en: "Got a project? Let's build it." },
      lede: {
        fr: 'Une phrase pour donner envie de cliquer.',
        en: 'One line to make the click worth it.',
      },
      cta: { fr: 'Voir comment on travaille', en: 'See how we work' },
    },

    hero: {
      eyebrow: { fr: 'Prestations', en: 'Services' },
      title: { fr: 'Votre projet,', en: 'Your project,' },
      titleAccent: { fr: 'construit et livré.', en: 'built and shipped.' },
      lede: {
        fr: 'Ce que vous proposez, et pourquoi vous.',
        en: 'What you offer, and why you.',
      },
      ctas: [
        { label: { fr: 'Décrire mon projet', en: 'Describe my project' }, href: 'mailto:hello@example.com' },
        { label: { fr: 'Voir nos produits', en: 'See our products' }, href: 'index.html#products' },
      ],
    },

    offersKicker: { fr: 'Prestations', en: 'What we do' },
    offersTitle: { fr: 'Trois façons de travailler ensemble', en: 'Three ways to work together' },
    offersLede: { fr: 'Une ligne pour introduire.', en: 'One line to introduce them.' },
    priceLabel: { fr: 'Tarif', en: 'Price' },

    // "highlight: true" gives one card the accented border.
    offers: [
      {
        icon: '🧭',
        title: { fr: 'Cadrage', en: 'Scoping' },
        text: { fr: 'À qui ça s’adresse.', en: 'Who it is for.' },
        bullets: [
          { fr: 'Ce qui est inclus', en: 'What is included' },
          { fr: 'Ce qui est inclus', en: 'What is included' },
        ],
        price: { fr: 'Sur devis', en: 'On request' },
      },
      {
        icon: '🛠️',
        highlight: true,
        title: { fr: 'Réalisation', en: 'Build' },
        text: { fr: 'À qui ça s’adresse.', en: 'Who it is for.' },
        bullets: [
          { fr: 'Ce qui est inclus', en: 'What is included' },
          { fr: 'Ce qui est inclus', en: 'What is included' },
        ],
        price: { fr: 'Sur devis', en: 'On request' },
      },
      {
        icon: '🔁',
        title: { fr: 'Suivi', en: 'Support' },
        text: { fr: 'À qui ça s’adresse.', en: 'Who it is for.' },
        bullets: [{ fr: 'Ce qui est inclus', en: 'What is included' }],
        price: { fr: 'Sur devis', en: 'On request' },
      },
    ],

    stepsKicker: { fr: 'Déroulé', en: 'How it runs' },
    stepsTitle: { fr: 'Quatre étapes', en: 'Four steps' },
    steps: [
      { title: { fr: 'On en parle', en: 'We talk' }, text: { fr: 'Ce qui se passe.', en: 'What happens.' } },
      { title: { fr: 'Devis', en: 'Quote' }, text: { fr: 'Ce qui se passe.', en: 'What happens.' } },
      { title: { fr: 'Construction', en: 'Build' }, text: { fr: 'Ce qui se passe.', en: 'What happens.' } },
      { title: { fr: 'Mise en ligne', en: 'Launch' }, text: { fr: 'Ce qui se passe.', en: 'What happens.' } },
    ],

    faqKicker: { fr: 'Questions', en: 'Questions' },
    faqTitle: { fr: 'Ce qu’on nous demande', en: 'What we get asked' },
    faq: [
      {
        q: { fr: 'Une question fréquente ?', en: 'A frequent question?' },
        a: { fr: 'Une réponse honnête et courte.', en: 'An honest, short answer.' },
      },
    ],

    band: {
      title: { fr: 'Racontez-nous votre projet', en: 'Tell us about your project' },
      lede: { fr: 'Une phrase de relance.', en: 'One closing line.' },
      ctas: [{ label: 'hello@example.com', href: 'mailto:hello@example.com' }],
    },
  },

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
