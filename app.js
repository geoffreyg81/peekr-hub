/* ============================================================
   Peekr Hub — shared runtime.

   Loads the config, builds the header and footer that every page
   has in common, wires the language switch, then hands control to
   the page: Hub.boot(render) calls render(ctx) once on load and
   again on every language change.
   ============================================================ */

const Hub = (() => {
  const $ = (id) => document.getElementById(id);

  const load = (src) =>
    new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.append(s);
    });

  const slugify = (s) =>
    String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  function chrome(site) {
    // Header and footer are identical everywhere, so they are built
    // here rather than repeated in each page's markup.
    const bar = document.createElement('header');
    bar.className = 'bar';
    bar.id = 'bar';
    bar.innerHTML =
      '<div class="shell bar-in">' +
      '<a class="wordmark" href="index.html"><img id="barLogo" alt=""><span id="barBrand"></span></a>' +
      '<nav class="links" id="navLinks"></nav><div class="lang" id="lang"></div></div>';
    document.body.prepend(bar);

    const foot = document.createElement('footer');
    foot.className = 'foot';
    foot.innerHTML =
      '<div class="shell"><div class="foot-grid">' +
      '<div><div class="foot-brand"><img id="footLogo" alt=""><span id="footBrand"></span></div>' +
      '<p id="footNote"></p></div>' +
      '<div><h4 id="footProdH"></h4><ul id="footProds"></ul></div>' +
      '<div><h4 id="footCtH"></h4><ul id="footCts"></ul></div>' +
      '</div><div class="foot-btm"><span id="footCopy"></span><span id="footTail"></span></div></div>';
    document.body.append(foot);

    const aura = document.createElement('div');
    aura.className = 'aura';
    aura.setAttribute('aria-hidden', 'true');
    aura.innerHTML =
      '<div class="blob a"></div><div class="blob b"></div><div class="blob c"></div><div class="grain"></div>';
    document.body.prepend(aura);

    const logo = site.logo ?? 'logo.png';
    for (const el of [$('barLogo'), $('footLogo')]) el.src = logo;
    $('barBrand').textContent = site.brand ?? '';
    $('footBrand').textContent = site.brand ?? '';
  }

  function motion() {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!still && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            // stagger siblings so a grid arrives in sequence, not all at once
            const peers = [...e.target.parentElement.children].filter((n) =>
              n.classList.contains('rise')
            );
            e.target.style.transitionDelay = Math.min(peers.indexOf(e.target), 6) * 70 + 'ms';
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      for (const el of document.querySelectorAll('.rise')) io.observe(el);
    } else {
      for (const el of document.querySelectorAll('.rise')) el.classList.add('in');
    }

    const bar = $('bar');
    const onScroll = () => bar.classList.toggle('stuck', window.scrollY > 12);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  async function boot(render, opts = {}) {
    let demo = false;

    try {
      await load('config.js');
    } catch {}

    if (!window.SITE) {
      try {
        await load('config.example.js');
        demo = true;
      } catch {}
    }

    if (!window.SITE) {
      document.body.innerHTML =
        '<div class="config-error"><b>No configuration found.</b><br>' +
        'Copy <code>config.example.js</code> to <code>config.js</code>, ' +
        'then fill in your own links.</div>';
      return;
    }

    const site = window.SITE;

    // Off unless your own config.js opts in. Vercel Web Analytics is
    // first-party and cookieless, but it is still a measurement script,
    // so the template ships without it.
    if (site.analytics) {
      const s = document.createElement('script');
      s.defer = true;
      s.src = '/_vercel/insights/script.js';
      document.head.append(s);
    }

    // Give every product a slug so pages can be linked by name.
    const apps = (site.apps ?? []).map((a) => ({ ...a, slug: a.slug ?? slugify(a.name) }));
    const contacts = site.contacts ?? [];
    const langs = site.langs ?? ['en'];
    const storeKey = site.storageKey ?? 'site-lang';

    // A translatable value is either a plain string or { fr: …, en: … }
    const t = (v, lang) => (typeof v === 'string' ? v : v?.[lang] ?? v?.[langs[0]] ?? '');

    chrome(site);

    if (demo) {
      const b = document.createElement('div');
      b.className = 'demo-banner';
      b.innerHTML =
        'Demo content. Create <code>config.js</code> to make this yours: ' +
        '<a href="editor.html">open the editor</a>.';
      $('bar').after(b);
    }

    for (const code of langs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = code.toUpperCase();
      b.dataset.lang = code;
      b.addEventListener('click', () => {
        try {
          localStorage.setItem(storeKey, code);
        } catch {} // private browsing
        apply(code);
      });
      $('lang').append(b);
    }

    for (const app of apps) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = 'product.html?p=' + encodeURIComponent(app.slug);
      a.textContent = app.name ?? '';
      li.append(a);
      $('footProds').append(li);
    }
    for (const c of contacts) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = c.href;
      a.textContent = c.value ?? '';
      li.append(a);
      $('footCts').append(li);
    }

    const ctx = { site, apps, contacts, langs, lang: langs[0], t: null };

    function apply(lang) {
      const ui = site.ui?.[lang] ?? {};
      ctx.lang = lang;
      ctx.ui = ui;
      ctx.t = (v) => t(v, lang);

      document.documentElement.lang = lang;

      $('navLinks').replaceChildren();
      for (const [href, label, key] of [
        ['index.html#products', ui.appsLabel, 'products'],
        ['services.html', ui.servicesNav ?? ui.servicesLabel, 'services'],
        ['index.html#contact', ui.contactLabel, 'contact'],
      ]) {
        if (!label) continue;
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        if (opts.page === key) a.className = 'here';
        $('navLinks').append(a);
      }

      $('footNote').textContent = t(site.footNote, lang) || ui.tagline || '';
      $('footProdH').textContent = ui.appsLabel ?? '';
      $('footCtH').textContent = ui.contactLabel ?? '';
      $('footCopy').textContent =
        '© ' + new Date().getFullYear() + ' ' + (site.brand ?? '') +
        (ui.rights ? '. ' + ui.rights : '');
      $('footTail').textContent = t(site.footTail, lang);

      for (const b of $('lang').children) {
        b.setAttribute('aria-pressed', b.dataset.lang === lang);
      }

      render(ctx);

      // After render: a page like product.html only knows what it is
      // showing once it has run, so its title depends on that.
      const title = opts.title ? opts.title(ctx) : ui.title;
      if (title) document.title = title;
    }

    const saved = (() => {
      try {
        return localStorage.getItem(storeKey);
      } catch {
        return null;
      }
    })();

    const fromBrowser = (navigator.languages ?? [navigator.language ?? ''])
      .map((l) => l.toLowerCase().split('-')[0])
      .find((l) => langs.includes(l));

    apply(langs.includes(saved) ? saved : fromBrowser ?? site.defaultLang ?? langs.at(-1));
    motion();
  }

  return { boot, slugify, $ };
})();
