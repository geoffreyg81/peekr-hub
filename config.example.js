/* ====================================================================
   Copie ce fichier vers config.js, puis remplace les valeurs.
   config.js est ignore par git : tes donnees restent chez toi.

   Copy this file to config.js, then replace the values.
   config.js is git-ignored, so your data never leaves your machine.
   ==================================================================== */

window.SITE = {
  brand: "Your Brand",
  logo: "logo.png",

  // Cle de stockage du choix de langue du visiteur.
  storageKey: "site-lang",

  // Langues proposees. Le selecteur se construit tout seul a partir
  // de cette liste : ajoute "es", "de"... et remplis ui + desc + label.
  langs: ["fr", "en"],

  // Langue utilisee quand celle du navigateur n'est pas dans la liste.
  defaultLang: "en",

  ui: {
    fr: {
      title:        "Votre marque · Tous nos produits",
      tagline:      "Une phrase qui dit ce que vous faites et pour qui.",
      appsLabel:    "Nos applications",
      contactLabel: "Nous contacter",
      rights:       "Tous droits réservés.",
    },
    en: {
      title:        "Your Brand · All our products",
      tagline:      "One sentence saying what you build and who for.",
      appsLabel:    "Our apps",
      contactLabel: "Get in touch",
      rights:       "All rights reserved.",
    },
  },

  // Un objet par lien. L'ordre affiche est l'ordre de ce tableau.
  apps: [
    {
      icon: "🚀",
      name: "First product",
      url:  "https://example.com",
      desc: {
        fr: "Ce que fait ce produit, en une ligne.",
        en: "What this product does, in one line.",
      },
    },
    {
      icon: "🧰",
      name: "Second product",
      url:  "https://example.org",
      desc: {
        fr: "Ce que fait ce produit, en une ligne.",
        en: "What this product does, in one line.",
      },
    },
  ],

  // "label" accepte une chaine simple si elle est identique dans
  // toutes les langues (ex. "LinkedIn").
  contacts: [
    {
      label: { fr: "Général", en: "General" },
      value: "hello@example.com",
      href:  "mailto:hello@example.com",
    },
    {
      label: "LinkedIn",
      value: "Your Name",
      href:  "https://www.linkedin.com/in/your-handle/",
    },
  ],
};
