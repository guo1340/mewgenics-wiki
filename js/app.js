/* ============================================================
   Mewgenics Wiki — App
   Hash router, page renderers, search, filters, ad slots.
   No external dependencies.
   ============================================================ */

(function () {
  const D = window.WikiData;
  const Layout = window.MewgenicsLayout;
  if (!Layout) throw new Error('Mewgenics layout partials failed to load.');
  const siteHeader = document.getElementById('siteHeader');
  const siteFooter = document.getElementById('siteFooter');
  if (siteHeader) siteHeader.innerHTML = Layout.renderHeader();
  if (siteFooter) siteFooter.innerHTML = Layout.renderFooter();
  const main = document.getElementById('main');
  const leftNav = document.getElementById('leftNav');
  const rightNav = document.getElementById('rightNav');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuToggle = document.getElementById('menuToggle');

  function showContentBuffer() {
    if (document.documentElement?.hasAttribute?.('data-gwh-static')) return;
    if (!document.body || !main || parseRoute() === '/') return;
    document.body.classList.add('site-loading');
    main.setAttribute('aria-busy', 'true');
  }

  function releaseContentBuffer() {
    if (!document.body || !main) return;
    const done = () => {
      document.body.classList.remove('site-loading');
      main.removeAttribute('aria-busy');
    };
    const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 0));
    raf(() => raf(done));
  }

  /* -------------------- helpers -------------------- */
  const $ = (s, p = document) => p.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const tag = (text, cls) => `<span class="tag ${esc(cls || '')}">${esc(text)}</span>`;
  const link = (href, text, attrs = '') => `<a href="${esc(pageHref(href))}" ${attrs}>${esc(text)}</a>`;
  const titleCase = (s) => String(s || '').replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const IMG = {
    hero: '/assets/images/game/screenshots/library-hero.jpg',
    screenshots: [
      '/assets/images/game/screenshots/gameplay-116.jpg',
      '/assets/images/game/screenshots/gameplay-118.jpg',
      '/assets/images/game/screenshots/gameplay-130.jpg'
    ],
    classes: {
      fighter: '/assets/images/game/classes/fighter.png',
      tank: '/assets/images/game/classes/tank.png',
      mage: '/assets/images/game/classes/mage.png',
      hunter: '/assets/images/game/classes/hunter.png',
      druid: '/assets/images/game/classes/druid.png',
      thief: '/assets/images/game/classes/thief.png'
    },
    abilities: {
      fireball: '/assets/images/game/abilities/bbq.svg',
      singe: '/assets/images/game/abilities/bbq.svg',
      'heal-lick': '/assets/images/game/abilities/blessed.svg',
      soak: '/assets/images/game/abilities/air-burst.svg',
      'stone-skin': '/assets/images/game/abilities/bark-skin.svg',
      thump: '/assets/images/game/abilities/bark-skin.svg',
      'shadow-step': '/assets/images/game/abilities/blink.svg',
      'curse-claw': '/assets/images/game/abilities/blink.svg',
      'lucky-strike': '/assets/images/game/abilities/blessed.svg',
      bless: '/assets/images/game/abilities/blessed.svg',
      'root-bind': '/assets/images/game/abilities/bark-skin.svg',
      foresee: '/assets/images/game/abilities/blink.svg',
      'death-mark': '/assets/images/game/abilities/blink.svg',
      'tail-whip': '/assets/images/game/abilities/air-burst.svg'
    },
    items: {
      'spiked-collar': '/assets/images/game/items/snakeskin-hat.svg',
      'lucky-bell': '/assets/images/game/items/snack.svg',
      'tuna-treat': '/assets/images/game/items/snack.svg',
      'cursed-idol': '/assets/images/game/items/alien-blaster.svg',
      'mossy-cloak': '/assets/images/game/items/snakeskin-hat.svg',
      'silver-whisker': '/assets/images/game/items/rifle.svg',
      'gravekeeper-mask': '/assets/images/game/items/snakeskin-hat.svg',
      'feather-bow': '/assets/images/game/items/rifle.svg',
      'iron-collar': '/assets/images/game/items/snakeskin-hat.svg',
      'salmon-supreme': '/assets/images/game/items/snack.svg',
    },
    enemies: {
    },
    biomes: {
      alley: '/assets/images/game/biomes/alley.png',
      sewer: '/assets/images/game/biomes/alley.png',
      caves: '/assets/images/game/biomes/caves.png',
      junkyard: '/assets/images/game/biomes/junkyard.png',
      desert: '/assets/images/game/screenshots/gameplay-130.jpg',
    },
    locations: {
    }
  };

  function attachGameImages() {
    const classCycle = Object.values(IMG.classes);
    (D.cats || []).forEach((c, i) => { c.image = c.image || classCycle[i % classCycle.length]; });
    (D.classes || []).forEach((c) => { c.image = c.image || IMG.classes[c.id]; });
    (D.abilities || []).forEach((a, i) => { a.image = a.image || IMG.abilities[a.id] || IMG.screenshots[i % IMG.screenshots.length]; });
    (D.items || []).forEach((i) => { i.image = i.image || IMG.items[i.id] || '/assets/images/game/items/snack.svg'; });
    (D.enemies || []).forEach((e) => { if (!e.example) e.image = e.image || IMG.enemies[e.id] || '/assets/images/game/enemies/amoeba.png'; });
    (D.locations || []).forEach((l) => { l.image = l.image || IMG.locations[l.id] || IMG.screenshots[0]; });
    (D.biomes || []).forEach((b) => { b.image = b.image || IMG.biomes[b.id] || IMG.screenshots[0]; });
  }

  attachGameImages();

  const media = (image, alt, cls = 'card-media') => image ? `<img class="${cls}" src="${esc(image)}" alt="${esc(alt || '')}" loading="lazy">` : '';

  /* -------------------- icons & sprites --------------------
     Inline SVG icons. Cats use the cat sprite, tinted by type.
     Each entity supports an optional `image` field that wins
     over the SVG fallback — drop a PNG into /img/cats/<id>.png
     and add `image: 'img/cats/<id>.png'` in data.js.
  ------------------------------------------------------------ */
  const SVG = {
    cat: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="50" cy="78" rx="22" ry="14" fill="currentColor"/>
      <circle cx="50" cy="50" r="22" fill="currentColor"/>
      <path d="M32 38 L35 22 L42 34 Z" fill="currentColor"/>
      <path d="M68 38 L65 22 L58 34 Z" fill="currentColor"/>
      <path d="M34 35 L37 26 L40 34 Z" fill="rgba(0,0,0,0.3)"/>
      <path d="M66 35 L63 26 L60 34 Z" fill="rgba(0,0,0,0.3)"/>
      <path d="M72 80 Q92 70 85 50" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>
      <ellipse cx="41" cy="49" rx="3" ry="4" fill="#1a1a1a"/>
      <ellipse cx="59" cy="49" rx="3" ry="4" fill="#1a1a1a"/>
      <circle cx="42" cy="47" r="0.8" fill="#fff"/>
      <circle cx="60" cy="47" r="0.8" fill="#fff"/>
      <path d="M48 57 L52 57 L50 60 Z" fill="#1a1a1a"/>
      <path d="M50 60 Q47 63 44 62" stroke="#1a1a1a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <path d="M50 60 Q53 63 56 62" stroke="#1a1a1a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    </svg>`,
    orb: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="55" r="28" fill="currentColor" opacity="0.35"/><circle cx="50" cy="50" r="22" fill="currentColor"/><circle cx="43" cy="42" r="5" fill="rgba(255,255,255,0.7)"/></svg>`,
    pouch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M28 45 L30 85 Q30 90 35 90 L65 90 Q70 90 70 85 L72 45 Z" fill="currentColor"/><path d="M25 45 L75 45 L72 38 L28 38 Z" fill="currentColor" opacity="0.7"/><path d="M40 38 Q45 28 50 32 Q55 28 60 38" stroke="currentColor" stroke-width="2.5" fill="none"/><circle cx="50" cy="65" r="5" fill="rgba(255,255,255,0.6)"/></svg>`,
    skull: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M28 45 Q28 25 50 25 Q72 25 72 45 L72 60 Q72 65 68 67 L68 75 L60 75 L60 70 L55 70 L55 75 L45 75 L45 70 L40 70 L40 75 L32 75 L32 67 Q28 65 28 60 Z" fill="currentColor"/><ellipse cx="40" cy="50" rx="5" ry="6" fill="#1a1a1a"/><ellipse cx="60" cy="50" rx="5" ry="6" fill="#1a1a1a"/><path d="M46 60 L54 60 L50 65 Z" fill="#1a1a1a"/></svg>`,
    landmark: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M30 50 Q30 30 50 25 Q70 30 70 50 Q70 60 50 60 Q30 60 30 50 Z" fill="currentColor"/><rect x="46" y="55" width="8" height="20" fill="currentColor" opacity="0.7"/><ellipse cx="50" cy="80" rx="22" ry="5" fill="currentColor" opacity="0.3"/></svg>`,
    paw: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="50" cy="65" rx="18" ry="14" fill="currentColor"/><ellipse cx="30" cy="35" rx="7" ry="9" fill="currentColor"/><ellipse cx="42" cy="22" rx="6" ry="8" fill="currentColor"/><ellipse cx="58" cy="22" rx="6" ry="8" fill="currentColor"/><ellipse cx="70" cy="35" rx="7" ry="9" fill="currentColor"/></svg>`,
    dna: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M30 15 Q70 35 30 55 Q70 75 30 95" stroke="currentColor" stroke-width="3" fill="none"/><path d="M70 15 Q30 35 70 55 Q30 75 70 95" stroke="currentColor" stroke-width="3" fill="none"/><line x1="35" y1="25" x2="65" y2="25" stroke="currentColor" stroke-width="2"/><line x1="35" y1="45" x2="65" y2="45" stroke="currentColor" stroke-width="2"/><line x1="35" y1="65" x2="65" y2="65" stroke="currentColor" stroke-width="2"/><line x1="35" y1="85" x2="65" y2="85" stroke="currentColor" stroke-width="2"/></svg>`,
    heart: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 80 Q15 55 25 35 Q35 20 50 35 Q65 20 75 35 Q85 55 50 80 Z" fill="currentColor"/></svg>`,
    swords: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><line x1="20" y1="20" x2="75" y2="75" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><line x1="80" y1="20" x2="25" y2="75" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="20" r="6" fill="currentColor"/><circle cx="80" cy="20" r="6" fill="currentColor"/></svg>`,
    sparkle: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 15 L55 45 L85 50 L55 55 L50 85 L45 55 L15 50 L45 45 Z" fill="currentColor"/></svg>`,
    book: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="20" y="20" width="60" height="65" rx="3" fill="currentColor"/><rect x="22" y="22" width="56" height="61" fill="rgba(255,255,255,0.12)"/><line x1="50" y1="25" x2="50" y2="80" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="30" y1="35" x2="45" y2="35" stroke="rgba(0,0,0,0.5)" stroke-width="1.2"/><line x1="30" y1="45" x2="45" y2="45" stroke="rgba(0,0,0,0.5)" stroke-width="1.2"/><line x1="55" y1="35" x2="70" y2="35" stroke="rgba(0,0,0,0.5)" stroke-width="1.2"/><line x1="55" y1="45" x2="70" y2="45" stroke="rgba(0,0,0,0.5)" stroke-width="1.2"/></svg>`
  };

  // Big sprite (used in detail page infobox)
  function spriteLarge(kind, type, image, name) {
    const cls = `sprite ${esc(type || '')} sprite-lg`;
    if (image) return `<div class="${cls}"><img src="${esc(image)}" alt="${esc(name || '')}"></div>`;
    const map = { cat: SVG.cat, ability: SVG.orb, item: SVG.pouch, enemy: SVG.skull, location: SVG.landmark };
    return `<div class="${cls}">${map[kind] || SVG.orb}</div>`;
  }

  // Tiny sprite (used in tables, chips)
  function spriteMini(c) {
    if (c.image) return `<span class="sprite-mini ${esc(c.type)}"><img src="${esc(c.image)}" alt=""></span>`;
    return `<span class="sprite-mini ${esc(c.type)}">${SVG.cat}</span>`;
  }

  /* Ad slots */
  function adSlot(format) {
    // Keep the home feature break and the separate end-of-article slot.
    if (format === 'banner' && parseRoute() !== '/') return '';
    if (['/', '/cats', '/abilities', '/enemies'].includes(parseRoute())) return '';
    if (parseRoute() === '/mutations' || (parseRoute().startsWith('/mutations/') && parseRoute() !== '/mutations/rat-tail')) return '';
    if (parseRoute() === '/abilities/bless' || (parseRoute().startsWith('/abilities/') && !lookupAbility(parseRoute().slice(11))?.sources?.length)) return '';
    if (D.correctionRoutes.has(parseRoute())) return '';
    if (['/items/ember-charm', '/items/phoenix-feather', '/biomes/crypts', '/locations/ember-wastes', '/enemies/sand-wyrm', '/locations/garden', '/enemies/tree-husk', '/enemies/moss-pup', '/items/iron-collar', '/items/mossy-cloak', '/locations/old-forest', '/about', '/privacy-policy', '/contact', '/404.html', '/guides/genetics-guide', '/cats/sir-whiskers', '/items/cursed-idol', '/items/gravekeeper-mask'].includes(parseRoute())) return '';
    const f = format || 'rectangle';
    const isBanner = f === 'banner';

    return `
      <div class="ad-slot ad-${esc(f)}" role="complementary" aria-label="Advertisements">
        <span class="ad-label">Advertisements</span>
        <ins class="adsbygoogle"
          style="display:block;${isBanner ? 'width:100%;height:90px;' : ''}"
          data-ad-client="ca-pub-1319817671788428"
          data-ad-slot="6141169453"
          ${isBanner ? '' : 'data-ad-format="auto"'}
          data-full-width-responsive="true"></ins>
      </div>
    `;
  }

  function lookupCat(id)     { return byId(D.cats, id); }
  function lookupAbility(id) { return byId(D.abilities, id); }
  function lookupItem(id)    { return byId(D.items, id); }
  function lookupEnemy(id)   { return byId(D.enemies, id); }
  function lookupLocation(id){ return byId(D.locations, id); }
  function lookupStatus(id)  { return byId(D.statuses, id); }
  function lookupClass(id)   { return byId(D.classes || [], id); }
  function lookupMutation(id){ return byId(D.mutations || [], id); }
  function lookupBiome(id)   { return byId(D.biomes || [], id); }

  /* -------------------- left nav -------------------- */
  function renderLeftNav(activeRoute) {
    leftNav.innerHTML = Layout.renderLeftNav(activeRoute);
  }

  /* -------------------- right nav -------------------- */
  function renderRightNav(route) {
    rightNav.innerHTML = Layout.renderRightNav(route, adSlot('rectangle'));
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function parseRoute() {
    const pathRoute = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    return pathRoute === '/index.html' ? '/' : pathRoute;
  }

  function go(path) {
    const cleanPath = path.replace(/\/$/, '') || '/';
    if (cleanPath === parseRoute()) return;
    history.pushState({}, '', cleanPath);
    leftNav.classList.remove('open');
    navigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Wait for the existing asynchronous loader. Never start it on protected pages.
  function loadAds() {
    if (['/', '/cats', '/abilities', '/enemies'].includes(parseRoute())) return;
    const slots = Array.from(document.querySelectorAll('.ad-slot > ins.adsbygoogle:not([data-adsbygoogle-status]):not([data-ad-requested])'));
    if (!slots.length) return;
    const script = document.querySelector('script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    if (!script) return;

    function start() {
      if (!window.adsbygoogle) return;
      // A push uses the first unfilled unit in DOM order. Park units in
      // collapsed sidebars until their original containers have room.
      const pending = new Map();
      for (const slot of slots) {
        if (!slot.isConnected || slot.hasAttribute('data-adsbygoogle-status') || slot.hasAttribute('data-ad-requested')) continue;
        pending.set(slot.parentElement, slot);
        slot.remove();
      }
      const observer = window.ResizeObserver && new ResizeObserver(requestVisible);
      // The loading overlay uses visibility, so its removal need not resize a slot.
      const reveal = new MutationObserver(() => {
        if (!document.body.classList.contains('site-loading')) {
          reveal.disconnect();
          requestVisible();
        }
      });
      if (document.body.classList.contains('site-loading')) {
        reveal.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
      function requestVisible() {
        for (const [box, slot] of pending) {
          if (!box.isConnected) {
            pending.delete(box);
            if (observer) observer.unobserve(box);
            continue;
          }
          if (!box.clientWidth || getComputedStyle(box).visibility === 'hidden') continue;
          box.appendChild(slot);
          if (!slot.offsetWidth) {
            slot.remove();
            continue;
          }
          pending.delete(box);
          if (observer) observer.unobserve(box);
          slot.setAttribute('data-ad-requested', 'true');
          try { window.adsbygoogle.push({}); }
          catch (error) { console.warn('Ad request failed', error); }
        }
        if (!pending.size) window.removeEventListener('resize', requestVisible);
      }
      requestVisible();
      if (observer) pending.forEach((slot, box) => observer.observe(box));
      else if (pending.size) window.addEventListener('resize', requestVisible);
    }
    if (window.adsbygoogle) start();
    else script.addEventListener('load', start, { once: true });
  }

  function navigate() {
    showContentBuffer();
    const route = parseRoute();
    renderLeftNav(route);
    renderRightNav(route);

    if (route === '/' || route === '') renderHome();
    else if (route === '/getting-started') renderStaticPage('getting-started');
    else if (route === '/genetics') renderStaticPage('genetics');
    else if (route === '/breeding') renderStaticPage('breeding');
    else if (route === '/combat') renderStaticPage('combat');
    else if (route === '/classes') renderClassesList();
    else if (route === '/guides') renderGuidesList();
    else if (route === '/mutations') renderMutationsList();
    else if (route === '/biomes') renderBiomesList();
    else if (route === '/cats') renderCatsList();
    else if (route === '/abilities') renderAbilitiesList();
    else if (route === '/items') renderItemsList();
    else if (route === '/enemies') renderEnemiesList();
    else if (route === '/locations') renderLocationsList();
    else if (route === '/status') renderStatusList();
    else if (route === '/genes') renderGenesList();
    else if (route === '/strategies') renderStrategiesList();
    else if (route === '/patches') renderPatches();
    else if (route === '/about') renderInfoPage('about');
    else if (route === '/privacy-policy') renderInfoPage('privacy-policy');
    else if (route === '/contact') renderInfoPage('contact');
    else if (route.startsWith('/guides/')) renderGuideDetail(route.slice(8));
    else if (route.startsWith('/cats/')) renderCatDetail(route.slice(6));
    else if (route.startsWith('/abilities/')) renderAbilityDetail(route.slice(11));
    else if (route.startsWith('/items/')) renderItemDetail(route.slice(7));
    else if (route.startsWith('/enemies/')) renderEnemyDetail(route.slice(9));
    else if (route.startsWith('/locations/')) renderLocationDetail(route.slice(11));
    else if (route.startsWith('/classes/')) renderClassDetail(route.slice(9));
    else if (route.startsWith('/mutations/')) renderMutationDetail(route.slice(11));
    else if (route.startsWith('/biomes/')) renderBiomeDetail(route.slice(8));
    else if (route.startsWith('/strategies/')) renderStrategyDetail(route.slice(12));
    else render404(route);

    loadAds();
    releaseContentBuffer();
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="hero turn-intro">
        <div class="hero-copy">
          <p class="eyebrow">Unofficial player guides</p>
          <h1>Mewgenics Wiki</h1>
          <p>Try a one-turn battle puzzle, plan your first adventure or compare kittens at home.</p>
          <div class="meta">
            <span><a href="https://gamewikihub.com/news/#mewgenics" data-gwh-news="mewgenics"><strong>Mewgenics news &amp; updates &rarr;</strong></a></span>
            <span><a href="https://gamewikihub.com/news/feed.xml" type="application/rss+xml">All games RSS</a></span>
          </div>
        </div>
      </div>

      <section class="decision" aria-labelledby="burn-title">
        <p class="turn-label">One basic attack · Desktop 1.1</p>
        <h2 id="burn-title">Which enemy can you stop before it acts?</h2>
        <p>Pick the enemy that will have <strong>2 HP left after the hit</strong> if both pose the same threat. Your Mage has regular Burning Paws and can land one basic hit on either enemy. These are two possible outcomes for the same turn.</p>
        <table>
          <caption>After the hit, before the enemy’s turn</caption>
          <thead><tr><th scope="col">Target</th><th scope="col">HP left</th><th scope="col">Burn</th><th scope="col">HP at turn start</th></tr></thead>
          <tbody>
            <tr><th scope="row">A</th><td>2</td><td>2</td><td><strong>0 HP</strong></td></tr>
            <tr><th scope="row">B</th><td>3</td><td>2</td><td><strong>1 HP</strong></td></tr>
          </tbody>
        </table>
        <p>Read HP <em>after</em> the direct damage. At the start of A’s turn, two stacks deal 2 damage before A can act. On B, the same damage leaves 1 HP and the stack count drops to one. B can still take a turn. If B must go down, budget another hit.</p>
        <details>
          <summary>Would Burning Paws+ change the choice?</summary>
          <p>Yes. It applies 5 Burn instead of 2. Either target now has less HP left than the first tick will deal. If both are equally dangerous, check the turn order and take out the one due to act first.</p>
        </details>
        <p class="turn-note">Assume no prior Burn, resistance, healing, cleansing or other effects between the hit and the tick. Check your tooltip on other versions. See <a href="https://mewgenics.wiki.gg/wiki/Burning_Paws">Burning Paws ranks</a> and <a href="https://mewgenics.wiki.gg/wiki/Burn_(Status)">Burn timing</a>.</p>
      </section>

      <h2 class="section-kicker">What are you planning?</h2>
      <div class="cards featured-guides">
        <a class="card" href="/guides/beginner-guide/"><div class="icon">${SVG.book}</div><h3>Beginner guide</h3><p>Start with the tutorial pair, check mana costs and count Food before you end the day.</p></a>
        <a class="card" href="/status/"><div class="icon">${SVG.sparkle}</div><h3>Status effect timing</h3><p>With only 3 HP left, does a cat get to act? Compare Burn, Poison and Bleed.</p></a>
        <a class="card" href="/guides/genetics-guide/"><div class="icon">${SVG.dna}</div><h3>Genetics and breeding log</h3><p>Record each kitten’s starting stat and count matches with either parent for each pair.</p></a>
      </div>

      <div class="page">
        <h2>Decide your next move</h2>
        <p>Use your cat’s own stats in these desktop 1.1 examples. If you play on a beta branch, compare the tooltips first.</p>
        <div class="cards">
          <a class="card" href="/cats/sir-whiskers/"><h3>Can I cast Fire Blast?</h3><p>Check the mana cap before waiting a turn for more mana.</p></a>
          <a class="card" href="/cats/tornado/"><h3>Who acts first?</h3><p>Compare Speed with the initiative order before choosing a target.</p></a>
          <a class="card" href="/items/tide-charm/"><h3>Will Water Feeder save me?</h3><p>Check when Burn deals damage and when the wearer heals.</p></a>
          <a class="card" href="/cats/mittens/"><h3>How much HP comes back?</h3><p>Compare end-of-turn healing with recovery after a win.</p></a>
        </div>
        <p><a href="/cats/">Browse cat battle examples →</a></p>
      </div>

      <div class="page">
        <h2>Where are you stuck?</h2>
        <p><strong>Choosing a team.</strong> Which cat needs the extra HP? <a href="/classes/">Compare two ways to assign the Tank and Druid collars</a>. Looking for Extra Paw? <a href="/mutations/">Check the tail group in the mutation list</a>.</p>
        <p><strong>Unlocking the Desert.</strong> You need to finish both the Caves and the Boneyard. If you’ve cleared just one, <a href="/biomes/">trace the other route from the Alley</a>.</p>
        <p><strong>Picking a move.</strong> Can you cross a crowded row? <a href="/enemies/">Test the four lanes for Trample</a>. For a tougher version of the puzzle above, give target B one stack of Marked and <a href="/strategies/">decide whether to attack before it acts</a>.</p>
        <p><strong>Playing the Butch Jobs beta?</strong> <a href="/patches/">Find your 1.2 build in the patch archive</a> before applying a desktop 1.1 example.</p>
      </div>

      ${adSlot('in-article')}

      <div class="page">
        <h2>Check a specific mechanic</h2>
        <div class="chip-list">
          <a class="chip" href="/items/catnip/">Catnip and mana</a>
          <a class="chip" href="/cats/sprinkles/">Water Bottle refills</a>
          <a class="chip" href="/enemies/fire-imp/">Boomer explosions</a>
          <a class="chip" href="/strategies/burn-stack/">Gust and Burn</a>
          <a class="chip" href="/locations/backyard/">Butch on The Path</a>
        </div>
        <p>Each example links to its sources. <a href="/contact/">Report a correction</a> with the page and game version.</p>
      </div>
    `;
  }

  function renderStaticPage(slug) {
    const p = D.pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>${esc(p.title)}</h1>
        <div class="breadcrumb">Home / ${esc(p.title)}</div>
        ${p.body}
        ${({
          'getting-started': '<h2>Plan your first adventure</h2><p><a href="/guides/beginner-guide/">Compare the tutorial cats</a> and <a href="/biomes/alley/">prepare for the Alley</a>.</p>',
          combat: '<h2>Try a turn</h2><p><a href="/classes/fighter/">Budget mana for a Fighter</a> or <a href="/classes/druid/">check which targets a Druid can reach</a>.</p>',
          breeding: '<h2>Track a pairing</h2><p><a href="/guides/genetics-guide/">Record the parents and kittens</a>, then <a href="/guides/mutations-guide/">compare inherited parts</a>.</p>',
          genetics: '<h2>Compare siblings</h2><p>Use the <a href="/guides/genetics-guide/">breeding log</a> for starting stats and the <a href="/mutations/">mutation list</a> for individual effects.</p>'
        })[slug] || ''}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     GUIDES
     ============================================================ */
  function renderGuidesList() {
    const choices = [
      ['beginner-guide', 'First trip', 'Choose your tutorial pair, check mana costs and budget Food before ending the day.'],
      ['team-building', 'Party roles', 'Decide who can hold the front and who needs a clear shot. Then check the basic attacks on your collars.'],
      ['genetics-guide', 'Breeding log', 'Enter a starting stat for each parent and kitten to count matches for that pair.'],
      ['mutations-guide', 'Inherited parts', 'Compare Ram Horns and Deer Horns for a cat with a melee basic attack.']
    ];
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page guide-page">
        <h1>Mewgenics Strategy Guides</h1>
        <div class="breadcrumb"><a href="/">Home</a> / Guides</div>
        <p class="lede">Heading out? Start with the tutorial or plan your party. Back at the house? Count tonight’s Food before deciding which kittens to compare.</p>
        <div class="guide-grid">
          ${choices.map(([id, label, tip]) => {
            const guide = D.guides.find(g => g.id === id);
            return `
              <a class="card guide-card" href="/guides/${esc(id)}/">
                <span class="guide-priority">${esc(label)}</span>
                <h2>${esc(guide.title)}</h2>
                <p>${esc(tip)}</p>
                <span class="guide-date">Updated ${esc(guide.updated)}</span>
              </a>`;
          }).join('')}
        </div>
        <h2>Can you feed the house tonight?</h2>
        <p>Suppose you have seven indoor cats that each eat one Food, five Food in storage and room for ten more. You’re two short. If Tracy has a pack in stock at P Mart, five coins buy ten Food. After the purchase and one night’s meals, you have 5 + 10 − 7 = <strong>8 Food left</strong>.</p>
        <p>With the same seven cats and no other changes, that covers one more night and leaves one Food. If your roster changes, count again. Check for special diets before using one Food per cat.</p>
        <h2>Which kitten fits the team?</h2>
        <p>If you want extra knockback from Ram Horns, check for a melee basic attack first. A ranged basic won’t trigger that bonus. Compare <a href="/classes/">collar attacks</a> before using the <a href="/genes/">gene index</a> to check starting stats and inherited parts separately.</p>
        <p>Desktop 1.1 references · <a href="https://mewgenics.wiki.gg/wiki/Food">Food and shop prices</a> · <a href="https://mewgenics.wiki.gg/wiki/Mutations">Horn effects</a> · <a href="https://mewgenics.wiki.gg/wiki/Breeding">Inheritance</a> · <a href="https://mewgenics.wiki.gg/wiki/Version_History">Version history</a></p>
      </article>
      ${adSlot('in-article')}
    `;
  }

  function renderGuideDetail(id) {
    const guide = (D.guides || []).find(g => g.id === id);
    if (!guide) return render404(id);
    const related = (guide.related || []).map(r => `
      <a class="chip" href="${esc(pageHref(r.href))}">${esc(r.title)}</a>
    `).join('');
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page guide-page">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a> / ${esc(guide.title)}</div>
        <p class="eyebrow">${esc(guide.category || 'Guide')}</p>
        <h1>${esc(guide.title)}</h1>
        <p class="lede">${esc(guide.summary)}</p>
        <div class="guide-meta">
          <span>${esc(guide.priority || 'Strategy')}</span>
          <span>Updated ${esc(guide.updated || '2026-06-02')}</span>
        </div>
        <div class="guide-body">${guide.body}</div>
        <h2>More Guide Links</h2>
        <div class="chip-list">${related}</div>
      </article>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     CATS
     ============================================================ */
  function renderCatsList() {
    const examples = D.cats.filter(c => c.example);
    const legacy = D.cats.filter(c => !c.example);

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/">Home</a> / Cats</div>
        <h1>Mewgenics cats</h1>
        <p>Comparing kittens? Record each cat’s starting values. In a fight? <a href="/cats/#catExamples">Jump to the battle examples</a> and match a spell or item. Kittens receive <a href="https://mewgenics.wiki.gg/wiki/Cats/Name_List">random names at birth</a>, so a name alone tells you little about a build.</p>
        <section class="decision" aria-labelledby="kitten-title">
          <p class="turn-label">At home · Desktop 1.1</p>
          <h2 id="kitten-title">Which kitten matches the stronger parent?</h2>
          <p>Imagine Ash started with <strong>4 Strength</strong> and Pip with <strong>7</strong>. Ash now shows 8 after gaining Strength. Use 4 and 7 in your breeding log. Using 8 would reverse which parent started higher.</p>
          <table>
            <caption>Three sample records for Ash and Pip</caption>
            <thead><tr><th scope="col">Kitten</th><th scope="col">Starting Strength</th><th scope="col">Match</th></tr></thead>
            <tbody>
              <tr><th scope="row">Fig</th><td>7</td><td>Pip · higher</td></tr>
              <tr><th scope="row">Bean</th><td>4</td><td>Ash · lower</td></tr>
              <tr><th scope="row">Dot</th><td>7</td><td>Pip · higher</td></tr>
            </tbody>
          </table>
          <p>Fig and Dot tie for the higher starting Strength. Check another stat you care about to break the tie. Record two higher matches and one lower match for this pair. Three observations cannot tell you what the next kitten will get.</p>
          <details>
            <summary>What if both parents started at 7?</summary>
            <p>A kitten with 7 matches both. Count it once in the shared-value group. There is no higher parent in that comparison. Keep the new pair’s results separate from Ash and Pip’s.</p>
          </details>
          <p class="turn-note">Read the <a href="https://mewgenics.wiki.gg/wiki/Stats">starting stat rules</a> and <a href="https://mewgenics.wiki.gg/wiki/Breeding">breeding mechanics</a> or <a href="/guides/genetics-guide/">record your own pair in the breeding log</a>.</p>
        </section>
        <div id="catFilter" hidden>
          <div class="toolbar">
            <label for="catQuery">Find a name or topic</label>
            <input id="catQuery" type="search" class="filter-search" placeholder="Mana, healing, Water…">
            <button type="button" id="clearCats">Clear</button>
            <span class="result-count" id="catCount" role="status"></span>
          </div>
        </div>
        <section id="catExamples">
          <h2>Battle examples</h2>
          <div class="cards">
            ${examples.map(c => `
              <a class="card" href="/cats/${esc(c.id)}/">
                <h3>${esc(c.name)} · ${esc(c.example.topic)}</h3>
                <p>${esc(c.example.summary)}</p>
              </a>`).join('')}
          </div>
        </section>
        <section id="oldProfiles"${legacy.length ? '' : ' hidden'}>
          <h2>Awaiting review</h2>
          <p class="callout warn">Treat any profile listed here as unverified. Check the stats and abilities on your own cat before planning a run.</p>
          <div class="chip-list">
            ${legacy.map(c => `<a class="chip" href="/cats/${esc(c.id)}/">${esc(c.name)}</a>`).join('')}
          </div>
        </section>
        <p><a href="/status/">Compare status timing</a> or <a href="/contact/">report a correction</a> with the game version you play.</p>
      </div>
      ${adSlot('in-article')}`;

    if (window.__GW_PRERENDER__) return;
    const input = $('#catQuery');
    const groups = [$('#catExamples'), $('#oldProfiles')];
    function filterCats() {
      const term = input.value.trim().toLowerCase();
      let total = 0;
      for (const group of groups) {
        let count = 0;
        for (const link of group.querySelectorAll('a')) {
          const match = link.textContent.toLowerCase().includes(term);
          link.style.display = match ? '' : 'none';
          if (match) count++;
        }
        group.hidden = count === 0;
        total += count;
      }
      $('#catCount').textContent = total ? total + (total === 1 ? ' result' : ' results') : 'No matches. Try a different name or topic.';
    }
    input.oninput = filterCats;
    $('#clearCats').onclick = () => {
      input.value = '';
      filterCats();
      input.focus();
    };
    $('#catFilter').hidden = false;
    filterCats();
  }

  function rarityRank(r) {
    return ({ common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5 })[r] || 0;
  }

  /* -------------------- metadata helpers -------------------- */
  function metaSection(label, content, isArray = false) {
    if (!content || (isArray && !content.length)) return '';
    const rendered = isArray ? content.map(item => esc(item)).join(', ') : esc(content);
    return `<div><h3>${label}</h3><p>${rendered}</p></div>`;
  }

  function synergySection(label, ids) {
    if (!ids || !ids.length) return '';
    const cats = ids.map(id => lookupCat(id)).filter(Boolean);
    if (!cats.length) return '';
    return `<div><h3>${label}</h3><div class="chip-list">${cats.map(c => `<a class="chip" href="/cats/${esc(c.id)}/">${spriteMini(c)} ${esc(c.name)}</a>`).join('')}</div></div>`;
  }

  function counterSection(label, items) {
    if (!items || !items.length) return '';
    return `<div><h3>${label}</h3><div class="chip-list">${items.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div></div>`;
  }

  function renderBattleExample(example, title, category, section) {
    const review = esc(example.reviewed);
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page guide-page">
        <div class="breadcrumb"><a href="/${section}/">${category}</a> / ${esc(example.kind || 'Battle example')}</div>
        <h1>${esc(title)}</h1>
        <p class="lede">${esc(example.lead)}</p>
        <div class="guide-body">
          ${example.sections.map(([heading, body]) => `<h2>${esc(heading)}</h2><p>${esc(body)}</p>`).join('')}
        </div>
        <p class="callout tip"><a href="${esc(example.next[1])}">${esc(example.next[0])} →</a></p>
        <h2>Sources and corrections</h2>
        <p>Reviewed <time datetime="${review}">${review}</time>. The examples use hypothetical values. Mechanics and game data come from the community-maintained Mewgenics Wiki.</p>
        <ul>${example.sources.map(ref => `<li><a href="${esc(ref.url)}">${esc(ref.label)}</a></li>`).join('')}</ul>
        <p><a href="/contact/">Report a correction</a> with the game version and tooltip you see.</p>
      </article>
      ${adSlot('in-article')}`;
  }

  function renderCatDetail(id) {
    const c = lookupCat(id);
    if (!c) return render404(id);
    if (c.example) return renderBattleExample(c.example, c.name + ' · ' + c.example.topic, 'Cats', 'cats');
    const maxStat = 100;
    const statBar = (label, val) => `
      <div class="stat-bar">
        <div class="label">${esc(label)}</div>
        <div class="bar"><div style="width:${Math.min(100, (val / maxStat) * 100)}%"></div></div>
        <div class="val">${val}</div>
      </div>`;

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/cats/">Cats</a> / ${esc(c.name)}</div>
        <div class="detail-grid">
          <div>
            <h1>${esc(c.name)} ${tag(c.rarity, c.rarity)}</h1>
            <p class="lore">${esc(c.lore)}</p>
            <h3>Stats</h3>
            <div class="stats">
              ${statBar('Attack',  c.stats.attack)}
              ${statBar('Defense', c.stats.defense)}
              ${statBar('Magic',   c.stats.magic)}
              ${statBar('Speed',   c.stats.speed)}
              ${statBar('Luck',    c.stats.luck)}
            </div>
            <h3>Abilities</h3>
            <div class="chip-list">
              ${!(c.abilities || []).length ? '<a href="/abilities/">Check the ability index</a>' : c.abilities.map(aid => {
                const a = lookupAbility(aid);
                return a ? `<a class="chip" href="/abilities/${esc(a.id)}/">${esc(a.name)} <small>(unverified link)</small></a>` : '';
              }).join('')}
            </div>
            <h3>Traits</h3>
            <div class="chip-list">${(c.traits || []).map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
            <h3>Genes</h3>
            <p>${(c.genes || []).map(g => `<code>${esc(g)}</code>`).join(' · ')}</p>
            <p style="color:var(--muted);font-size:13px;">See <a href="/genetics/">Genetics</a> for how to read these.</p>
            <h3>Suggested role</h3>
            <p>${esc(c.role)}</p>
            ${metaSection('Meta Relevance', c.meta)}
            ${metaSection('Community Notes', c.community)}
            ${metaSection('Patch History', c.patchHistory)}
            ${metaSection('Common Mistakes', c.commonMistakes)}
            ${synergySection('Best Synergies', c.synergies)}
            ${counterSection('Worst Matchups', c.counters)}
          </div>
          <div class="infobox">
            ${spriteLarge('cat', c.type, c.image, c.name)}
            <h4>${esc(c.name)}</h4>
            <dl>
              <dt>Type</dt><dd>${tag(c.type, c.type)}</dd>
              <dt>Rarity</dt><dd>${tag(c.rarity, c.rarity)}</dd>
              <dt>Sex</dt><dd>${esc(c.sex)}</dd>
              <dt>HP</dt><dd>${c.hp}</dd>
              <dt>Speed</dt><dd>${c.speed}</dd>
              <dt>Genes</dt><dd>${(c.genes || []).map(g => `<code>${esc(g)}</code>`).join(' ')}</dd>
              <dt>Traits</dt><dd>${(c.traits || []).map(t => tag(t)).join(' ')}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     ABILITIES
     ============================================================ */
  function renderAbilitiesList() {
    const stateKey = 'abilities-filters';
    const state = loadState(stateKey, { type: 'reviewed', search: '', sort: 'name', dir: 'asc' });
    const types = ['all', 'reviewed', 'unverified'];
    const reviewed = a => Boolean(a.lastUpdated && a.sources?.length);
    state.sort = 'name';
    if (!types.includes(state.type)) state.type = 'reviewed';

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Abilities</h1>
        <div class="breadcrumb">Home / Abilities</div>
        <p>To move a group, aim <a href="/abilities/gust/">Gust</a> beside the units you want to push. For an area hit, count the initial damage and the later Burn from <a href="/abilities/fireball/">Fire Blast</a> separately. If you need to cross an obstacle yourself, check whether your Thief has <a href="/abilities/shadow-step/">Shadowstep</a>.</p>
        <section class="decision" aria-labelledby="whipTest">
          <p class="turn-label">Fighter · 6 mana</p>
          <h2 id="whipTest">Who gets hit by Tail Whip?</h2>
          <p>Your Fighter (F) faces right. Each letter A through D marks one enemy. Dots mark empty tiles. Pick your targets for the base attack, then try the upgrade with everyone in the same place.</p>
          <table>
            <caption>Two rows of the same battlefield</caption>
            <tbody>
              <tr><td>·</td><td>·</td><td>·</td><td><strong>D</strong></td><td>·</td><td>·</td></tr>
              <tr><td><strong>A</strong></td><td>·</td><th scope="row">F</th><td><strong>B</strong></td><td>·</td><td><strong>C</strong></td></tr>
            </tbody>
          </table>
          <details>
            <summary>Check your targets and damage</summary>
            <p><strong>Base hits A and B.</strong> Count two tiles behind F to A and one ahead to B. At 5 base physical damage apiece, that adds up to 10 across both targets before modifiers.</p>
            <p><strong>The upgrade adds C.</strong> C is three tiles ahead, within the upgraded reach of four. Three hits add up to 15 base damage. D stands just above B and misses the line either way.</p>
          </details>
          <p class="turn-note">If D is the priority, look for a position on D’s row before spending mana. Check the <a href="/abilities/tail-whip/">Tail Whip guide</a> or the <a href="https://mewgenics.wiki.gg/wiki/Tail_Whip">range diagrams</a>.</p>
        </section>
        <h2>Ability lookup</h2>
        <p>This selection includes enemy actions such as <a href="/abilities/bless/">Bless</a>. Unverified names point to correction records. Leave those out of your build until you can match the name and effect in game.</p>

        <div id="abilityControls" hidden>
        <div class="toolbar" id="abilTb">
          <div class="filter-group">
            <span class="filter-label">Status</span>
            ${types.map(t => `<button data-f="type" data-v="${esc(t)}">${esc(titleCase(t))}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" aria-label="Filter abilities by name" placeholder="Filter by name…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="abilCount" aria-live="polite"></span>
        </div>
        </div>

        <div style="overflow-x:auto" tabindex="0" role="region" aria-label="Ability details">
        <table class="data">
          <thead><tr>
            <th class="sortable" data-sort="name">Name</th>
            <th>Base ability details</th>
          </tr></thead>
          <tbody id="abilBody"></tbody>
        </table>
        </div>
        <details id="abilityArchive">
          <summary>Unverified names from earlier versions of this guide</summary>
          <ul>${D.abilities.filter(a => !reviewed(a)).map(a => `<li><a href="/abilities/${esc(a.id)}/">${esc(a.name)}</a></li>`).join('')}</ul>
        </details>
      </div>
      ${adSlot('in-article')}
    `;

    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.abilities.slice();
      if (state.type !== 'all') rows = rows.filter(a => reviewed(a) === (state.type === 'reviewed'));
      if (state.search) {
        const q = state.search.toLowerCase();
        rows = rows.filter(a => [a.name, ...(a.aliases || [])].some(name => name.toLowerCase().includes(q)));
      }
      rows.sort((a, b) => {
        let va = a[state.sort], vb = b[state.sort];
        if (va < vb) return state.dir === 'asc' ? -1 : 1;
        if (va > vb) return state.dir === 'asc' ? 1 : -1;
        return 0;
      });

      $('#abilBody').innerHTML = rows.length === 0
        ? `<tr><td colspan="2"><div class="empty-result">No abilities match.</div></td></tr>`
        : rows.map(a => `
          <tr>
            <td><a href="/abilities/${esc(a.id)}/" class="row-link">${esc(a.name)}</a></td>
            <td>${reviewed(a)
              ? a.base ? esc(a.base) : `${esc(a.class)} &middot; ${esc(titleCase(a.type))} &middot; ${a.cost} mana &middot; Range ${a.range} &middot; ${a.damage} direct damage &middot; ${esc(a.effects.join(', '))}`
              : '<small>Unverified</small>'}</td>
          </tr>
        `).join('');

      $('#abilCount').textContent = `${rows.length} of ${D.abilities.length}`;
      document.querySelectorAll('#abilTb [data-f="type"]').forEach(b => {
        b.classList.toggle('active', b.dataset.v === state.type);
        b.setAttribute('aria-pressed', String(b.dataset.v === state.type));
      });
      $('#abilityArchive').hidden = state.type !== 'reviewed' || Boolean(state.search);
      document.querySelectorAll('th.sortable').forEach(th => {
        th.classList.toggle('sorted', th.dataset.sort === state.sort);
        const arr = th.querySelector('.sort-arrow');
        if (arr) arr.textContent = th.dataset.sort === state.sort ? (state.dir === 'asc' ? '↑' : '↓') : '↕';
      });
    }

    $('#abilityControls').hidden = false;
    document.querySelectorAll('#abilTb [data-f="type"]').forEach(b => b.onclick = () => { state.type = b.dataset.v; applyAndRender(); });
    const si = $('#abilTb input.filter-search');
    si.oninput = () => { state.search = si.value; applyAndRender(); };
    document.querySelectorAll('th.sortable').forEach(th => {
      th.onclick = () => {
        if (state.sort === th.dataset.sort) state.dir = state.dir === 'asc' ? 'desc' : 'asc';
        else { state.sort = th.dataset.sort; state.dir = 'asc'; }
        applyAndRender();
      };
    });
    applyAndRender();
  }

  function renderAbilityDetail(id) {
    const a = lookupAbility(id);
    if (!a) return render404(id);
    if (id === 'gust') {
      main.innerHTML = `
        ${adSlot('banner')}
        <article class="page">
          <div class="breadcrumb"><a href="/abilities/">Abilities</a> / Gust</div>
          <h1>Gust and Gust+</h1>
          <p>${esc(a.description)}</p>
          <div class="callout tip"><strong>${esc(a.class)} · ${esc(titleCase(a.type))} · ${a.cost} mana</strong><br>Choose the tile beside the unit you want to move. A unit standing on the chosen tile is outside the push.</div>
          <h2>Which tile should you pick?</h2>
          <p>Work backward from the direction you want the unit to go. To push an enemy to the right, pick the tile immediately to its left. Check every other unit next to that tile, including your own cats.</p>
          <h3>Example on an open row</h3>
          <p>Suppose you have a cat on B, an empty tile on C and an enemy on D. The tiles run from A through E, left to right. Both A and E are clear.</p>
          <ul>
            <li><strong>Choose C to separate them.</strong> Base Gust pushes the cat from B to A and the enemy from D to E. One cast moves both units away from the center.</li>
            <li><strong>Keep the cat on B?</strong> Avoid C if your plan depends on the cat staying there. Choosing D would leave the enemy on the center tile, so that also misses the intended push. Save the mana if neither outcome helps.</li>
          </ul>
          <h2>What changes with Gust+?</h2>
          <p>Base Gust can target a tile up to ${a.range} tiles away. ${esc(a.upgrade.name)} increases knockback from one to ${a.upgrade.knockback} spaces. The area stays the same. Only units adjacent to the center are affected.</p>
          <p>Check the longer path before casting the upgrade. If your goal is simply to move an enemy one space into reach, a three-space push may send it too far. Both versions deal ${a.damage} direct damage.</p>
          <h2>Sources and corrections</h2>
          <p>Reviewed <time datetime="${esc(a.lastUpdated)}">${esc(a.lastUpdated)}</time> using the ability descriptions and Mage data below.</p>
          <ul>${a.sources.map(s => `<li><a href="${esc(s.url)}">${esc(s.label)}</a> · ${esc(s.site)}</li>`).join('')}</ul>
          <p><a href="/contact/">Report a correction</a> with your game version and the tooltip you see.</p>
        </article>
        ${adSlot('in-article')}`;
      return;
    }
    if (!a.lastUpdated || !a.sources?.length) {
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/abilities/">Abilities</a> / ${esc(a.name)}</div>
          <h1>${esc(a.name)} (unverified)</h1>
          <p>${esc(a.description)}</p>
          <p>Compare your tooltip with the <a href="https://mewgenics.wiki.gg/wiki/Abilities">ability list</a> and the <a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities${id === 'bless' ? '/special_enemy_abilities' : ''}">${id === 'bless' ? 'enemy ability records' : 'published ability data'}</a>. <a href="/contact/">Send a correction</a> with the exact spelling, class and game version.</p>
          <h2>Reviewed guides</h2>
          <p>Check <a href="/abilities/fireball/">Fire Blast damage</a>, <a href="/abilities/tail-whip/">Tail Whip reach</a>, <a href="/abilities/gust/">Gust targeting</a> or <a href="/abilities/shadow-step/">Shadowstep movement</a>.</p>
        </article>`;
      return;
    }
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page">
        <div class="breadcrumb"><a href="/abilities/">Abilities</a> / ${esc(a.name)}</div>
        <h1>${esc(a.heading)}</h1>
        <p>${esc(a.description)}</p>
        <div class="callout tip"><strong>${esc(a.base)}</strong></div>
        ${a.sections.map(([heading, body]) => `<h2>${esc(heading)}</h2><p>${esc(body)}</p>`).join('')}
        <h2>Sources and corrections</h2>
        <p>Reviewed <time datetime="${esc(a.lastUpdated)}">${esc(a.lastUpdated)}</time>. ${id === 'bless' ? 'Enemy records and base effects. The missing-health example is hypothetical.' : 'The worked examples use hypothetical positions and unmodified values.'}</p>
        <ul>${a.sources.map(s => `<li><a href="${esc(s.url)}">${esc(s.label)}</a> &middot; ${esc(s.site)}</li>`).join('')}</ul>
        <p><a href="/contact/">Report a correction</a> with your game version and the tooltip you see.</p>
      </article>
      ${adSlot('in-article')}`;
  }

  /* ============================================================
     ITEMS
     ============================================================ */
  function renderItemsList() {
    const stateKey = 'items-filters-v2';
    const state = loadState(stateKey, { slot: 'all', rarity: 'all', search: '', sort: 'name', dir: 'asc' });

    const items = D.items.map(i => i.example ? i : {
      id: i.id, name: i.name, slot: 'unverified', rarity: 'unverified',
      effects: [i.correction ? 'See correction' : 'Awaiting review']
    });
    const slots = ['all', ...new Set(items.map(i => i.slot))];
    const rarities = ['all', ...new Set(items.map(i => i.rarity))];
    const itemRows = rows => rows.map(i => `
          <tr>
            <td><a href="/items/${esc(i.id)}/" class="row-link">${esc(i.name)}</a></td>
            <td>${tag(i.slot)}</td>
            <td>${tag(i.rarity, i.rarity)}</td>
            <td>${i.effects.map(e => `<span class="chip">${esc(e)}</span>`).join(' ')}</td>
          </tr>`).join('');

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Items</h1>
        <div class="breadcrumb">Home / Items</div>
        <h2>Which cat needs the item?</h2>
        <p>If a cat is short of mana, check <a href="/items/catnip/">Small Catnip Baggy</a>. Its single use gives 7 mana. A cat with 3 mana can reach a cost of 10 if it can hold that much and has no other modifiers.</p>
        <p>For the neck slot, choose between <a href="/items/whisker-of-the-empress/">Radar Dish</a> and <a href="/items/tide-charm/">Water Feeder</a>. The dish marks a random enemy, so plan for a different target if you need one particular enemy marked. The feeder gives the wearer Health Regen and applies Wet at the start of its turn.</p>
        <p class="callout warn">For contact damage, <a href="/items/spiked-collar/">Spiked Collar</a> starts the wearer with two Thorns. This partial list shows four documented items. Unverified names link to corrections. Check the tooltip in your game before relying on it.</p>
        <p>Compare the <a href="https://mewgenics.wiki.gg/wiki/Small_Catnip_Baggy">consumable</a>, <a href="https://mewgenics.wiki.gg/wiki/Radar_Dish">dish</a> and <a href="https://mewgenics.wiki.gg/wiki/Water_Feeder">feeder</a> records or <a href="/contact/">report a correction</a>.</p>
        ${window.__GW_PRERENDER__ ? '' : `
        <div class="toolbar" id="itemsTb">
          <div class="filter-group">
            <span class="filter-label">Slot</span>
            ${slots.map(s => `<button data-f="slot" data-v="${s}">${titleCase(s)}</button>`).join('')}
          </div>
          <div class="filter-group">
            <span class="filter-label">Rarity</span>
            ${rarities.map(t => `<button data-f="rarity" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" aria-label="Filter items by name" class="filter-search" placeholder="Filter by name…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="itemsCount"></span>
        </div>`}
        <div style="overflow-x:auto" tabindex="0" role="region" aria-label="Item list"><table class="data">
          <thead><tr>
            <th class="sortable" data-sort="name">Name</th>
            <th class="sortable" data-sort="slot">Slot</th>
            <th class="sortable" data-sort="rarity">Rarity</th>
            <th>Effects</th>
          </tr></thead>
          <tbody id="itemsBody">${itemRows(items)}</tbody>
        </table></div>
      </div>
      ${adSlot('in-article')}
    `;

    function applyAndRender() {
      saveState(stateKey, state);
      let rows = items.slice();
      if (state.slot !== 'all')   rows = rows.filter(i => i.slot === state.slot);
      if (state.rarity !== 'all') rows = rows.filter(i => i.rarity === state.rarity);
      if (state.search) {
        const q = state.search.toLowerCase();
        rows = rows.filter(i => [i.name, i.alias].some(value => value && value.toLowerCase().includes(q)));
      }
      rows.sort((a, b) => {
        let va, vb;
        if (state.sort === 'rarity') { va = rarityRank(a.rarity); vb = rarityRank(b.rarity); }
        else { va = a[state.sort]; vb = b[state.sort]; }
        if (va < vb) return state.dir === 'asc' ? -1 : 1;
        if (va > vb) return state.dir === 'asc' ? 1 : -1;
        return 0;
      });

      $('#itemsBody').innerHTML = rows.length === 0
        ? `<tr><td colspan="4"><div class="empty-result">No items match.</div></td></tr>`
        : itemRows(rows);

      $('#itemsCount').textContent = `${rows.length} of ${D.items.length}`;
      document.querySelectorAll('#itemsTb [data-f="slot"]').forEach(b => b.classList.toggle('active', b.dataset.v === state.slot));
      document.querySelectorAll('#itemsTb [data-f="rarity"]').forEach(b => b.classList.toggle('active', b.dataset.v === state.rarity));
      document.querySelectorAll('th.sortable').forEach(th => {
        th.classList.toggle('sorted', th.dataset.sort === state.sort);
        const arr = th.querySelector('.sort-arrow');
        if (arr) arr.textContent = th.dataset.sort === state.sort ? (state.dir === 'asc' ? '↑' : '↓') : '↕';
      });
    }

    document.querySelectorAll('#itemsTb [data-f="slot"]').forEach(b => b.onclick = () => { state.slot = b.dataset.v; applyAndRender(); });
    document.querySelectorAll('#itemsTb [data-f="rarity"]').forEach(b => b.onclick = () => { state.rarity = b.dataset.v; applyAndRender(); });
    const si = $('#itemsTb input.filter-search');
    si.oninput = () => { state.search = si.value; applyAndRender(); };
    document.querySelectorAll('th.sortable').forEach(th => {
      th.onclick = () => {
        if (state.sort === th.dataset.sort) state.dir = state.dir === 'asc' ? 'desc' : 'asc';
        else { state.sort = th.dataset.sort; state.dir = 'asc'; }
        applyAndRender();
      };
    });
    applyAndRender();
  }

  function renderItemDetail(id) {
    const i = lookupItem(id);
    if (!i) return render404(id);
    if (i.correction) {
      const c = i.correction;
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/items/">Items</a> / ${esc(i.name)}</div>
          <h1>${esc(i.name)} (unverified)</h1>
          <p>We withdrew the earlier stats and drop location. We could not match this exact name to an entry in the published item records. Do not plan a farming route around it.</p>
          <h2>${esc(c.heading)}</h2>
          <p>${esc(c.body)}</p>
          <p><a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/${esc(c.slug)}">${esc(c.label)}</a>${c.more ? ` · <a href="https://mewgenics.wiki.gg/wiki/${esc(c.more)}">${esc(c.link)}</a>` : ''}${c.second ? ` · <a href="https://mewgenics.wiki.gg/wiki/${esc(c.second)}">${esc(c.secondLabel)}</a>` : ''} · <a href="https://mewgenics.wiki.gg/wiki/Items">Item list</a></p>
          <p>If your game shows this exact name, please <a href="/contact/">report the full tooltip</a> with the game version, language and any active mods.</p>
          <p>Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    if (i.example) return renderBattleExample(i.example, i.name + ' · ' + i.example.topic, 'Items', 'items');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/items/">Items</a> / ${esc(i.name)}</div>
        <div class="detail-grid">
          <div>
            <h1>${esc(i.name)} ${tag(i.rarity, i.rarity)}</h1>
            <p class="lore">${esc(i.description)}</p>
            <h3>Effects</h3>
            <ul>${(i.effects || []).map(e => `<li>${esc(e)}</li>`).join('')}</ul>
            <h3>Where to find</h3>
            <p>${esc(i.drop || 'Unknown')}</p>
          </div>
          <div class="infobox">
            ${spriteLarge('item', i.rarity, i.image, i.name)}
            <h4>${esc(i.name)}</h4>
            <dl>
              <dt>Slot</dt><dd>${tag(i.slot)}</dd>
              <dt>Rarity</dt><dd>${tag(i.rarity, i.rarity)}</dd>
              <dt>Drop</dt><dd>${esc(i.drop || '—')}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     ENEMIES
     ============================================================ */
  function renderEnemiesList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Bestiary</h1>
        <div class="breadcrumb">Home / Enemies</div>
        <p>Check the name, the tiles the enemy occupies and any special traits. A familiar enemy with a different appearance may be a Champion with higher stats or an Elite with extra buffs.</p>
        <section class="decision" aria-labelledby="pathTest">
          <p class="turn-label">Movement · Trample</p>
          <h2 id="pathTest">Which lane is worth checking?</h2>
          <p>You need to cross from left to right. The four A tiles belong to a single large enemy. B is a one-tile unit immune to knockback. C is a one-tile unit without that immunity. Dots mark empty space.</p>
          <table>
            <caption>Pick a row to try with Trample</caption>
            <tbody>
              <tr><th scope="row">1</th><td>·</td><td>A</td><td>A</td><td>·</td></tr>
              <tr><th scope="row">2</th><td>·</td><td>A</td><td>A</td><td>·</td></tr>
              <tr><th scope="row">3</th><td>·</td><td>B</td><td>·</td><td>·</td></tr>
              <tr><th scope="row">4</th><td>·</td><td>C</td><td>·</td><td>·</td></tr>
            </tbody>
          </table>
          <details>
            <summary>Check each crossing</summary>
            <p><strong>Start with row 4.</strong> C passes both checks. Preview the move to confirm you can reach the far side. Trample can damage and displace C, so check where you want that unit to end up.</p>
            <p>B blocks row 3 despite fitting on one tile. A blocks both upper rows. Even clipping one corner of its 2 × 2 footprint would require crossing a large unit. A 3 × 3 enemy has the same restriction.</p>
          </details>
          <p class="turn-note">Compare <a href="https://mewgenics.wiki.gg/wiki/Enemies">enemy sizes and variants</a> with the <a href="https://mewgenics.wiki.gg/wiki/Trample">Trample rules</a>.</p>
        </section>
        <h2>Battle examples</h2>
        <div class="cards">
          ${D.enemies.filter(e => e.example).map(e => `
            <a class="card" href="/enemies/${esc(e.id)}/">
              <h4>${esc(e.name)}</h4>
              <p>${esc(e.example.topic)}</p>
            </a>`).join('')}
        </div>
        <details>
        <summary>Corrections for unverified enemy names</summary>
        <p>We could not confirm these names in the enemy list. Check your game before using an older profile. Each link explains what changed.</p>
        <ul>
          <li><a href="/enemies/tree-husk/">Tree Husk</a> · Check the Husk and Edema cycle</li>
          <li><a href="/enemies/moss-pup/">Moss Pup</a> · Check the unit type and footprint</li>
          <li><a href="/enemies/sand-wyrm/">Sand Wyrm</a> · Compare Death Worm and Bone Worm</li>
        </ul>
        </details>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderEnemyDetail(id) {
    const e = lookupEnemy(id);
    if (!e) return render404(id);
    if (e.correction) {
      const c = e.correction;
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/enemies/">Bestiary</a> / ${esc(e.name)}</div>
          <h1>${esc(e.name)} (unverified)</h1>
          <p>We withdrew this profile’s stats, location, combat advice and drops. We could not match its name to an enemy in the published records. The following checks do not assume an alias.</p>
          <h2>${esc(c.heading)}</h2>
          <p>${esc(c.body)}</p>
          <h2>${esc(c.question)}</h2>
          <p>${esc(c.advice)}</p>
          <h2>Check the records</h2>
          <ul>
            ${c.sources.map(([key,label]) => `<li><a href="https://mewgenics.wiki.gg/wiki/${esc(key)}">${esc(label)}</a></li>`).join('')}
            <li><a href="https://mewgenics.wiki.gg/wiki/Enemies">Enemy list and sizes</a></li>
          </ul>
          <p>If your game shows this name, <a href="/contact/">report the exact tooltip</a> with the chapter, version, language and mod list. Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    if (e.example) return renderBattleExample(e.example, e.name + ' · ' + e.example.topic, 'Enemies', 'enemies');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/enemies/">Enemies</a> / ${esc(e.name)}</div>
        <div class="detail-grid">
          <div>
            <h1>${esc(e.name)} ${tag(e.threat, e.threat === 'boss' ? 'legendary' : '')}</h1>
            <p class="lore">${esc(e.tactics)}</p>
            <h3>Attacks</h3>
            <ul>${(e.attacks || []).map(a => `<li>${esc(a)}</li>`).join('')}</ul>
            <h3>Drops</h3>
            <ul>${(e.drops || []).map(d => `<li>${esc(d)}</li>`).join('')}</ul>
            <h3>Found in</h3>
            <div class="chip-list">
              ${(e.locations || []).map(l => {
                const loc = lookupLocation(l);
                return loc ? `<a class="chip" href="/locations/${esc(loc.id)}/">${esc(loc.name)}</a>` : '';
              }).join('')}
            </div>
            ${metaSection('Meta Notes', e.meta)}
            ${metaSection('Community Notes', e.community)}
            ${metaSection('Common Mistakes', e.commonMistakes)}
          </div>
          <div class="infobox">
            ${spriteLarge('enemy', e.type, e.image, e.name)}
            <h4>${esc(e.name)}</h4>
            <dl>
              <dt>Type</dt><dd>${tag(e.type, e.type)}</dd>
              <dt>HP</dt><dd>${e.hp}</dd>
              <dt>Speed</dt><dd>${e.speed}</dd>
              <dt>Threat</dt><dd>${tag(e.threat)}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     LOCATIONS
     ============================================================ */
  function renderLocationsList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Locations</h1>
        <div class="breadcrumb">Home / Locations</div>
        <p>Start with the prompt on screen. Butch blocking the road is a tutorial choice on The Path. A stone door that looks different on a later visit belongs to the Sealed Crypt event in the Boneyard.</p>
        <h2>Which choice are you facing?</h2>
        <div class="cards">
          ${D.locations.filter(l => l.example).map(l => `
            <a class="card" href="/locations/${esc(l.id)}/">
              <h4>${esc(l.example.subject || l.name)} · ${esc(l.example.topic)}</h4>
              <p>${esc(l.example.summary)}</p>
            </a>
          `).join('')}
        </div>
        <h2>Butch is blocking the road</h2>
        <p>Check the cat with higher Intelligence. That cat faces Butch, even if its partner is stronger. The Intelligence choice gives you a Small Catnip Baggy. The Strength choice leaves the cat with a Broken Paw. Once you beat Pebbles, you cannot return to The Path to try the other option.</p>
        <h2>How far through the door are you?</h2>
        <p>Count successful bashes. The door description on your next visit tells you where you are. A reference to a graverobber means two successes. A heavily damaged door that looks ready to break means four.</p>
        <p>The fifth success unlocks the Meat Golem event and removes Sealed Crypt from the Boneyard. From the graverobber prompt you need three more successes. From the heavily damaged door you need one. A failed attempt does not count.</p>
        <p>Desktop 1.1 references include <a href="https://mewgenics.wiki.gg/wiki/The_Path">The Path</a>, <a href="https://mewgenics.wiki.gg/wiki/Boneyard">Boneyard</a> and the <a href="https://mewgenics.wiki.gg/wiki/Sealed_Crypt_(Event)">Sealed Crypt prompt table</a>.</p>
        <h2>Looking for an area?</h2>
        <p>For enemy and route decisions, <a href="/biomes/">browse the biome guides</a> or go straight to <a href="/biomes/graveyard/">the Graveyard</a>.</p>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderLocationDetail(id) {
    const l = lookupLocation(id);
    if (!l) return render404(id);
    if (id === 'ember-wastes') {
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/locations/">Locations</a> / Ember Wastes</div>
          <h1>Ember Wastes (unverified)</h1>
          <p>We could not verify this chapter name. We withdrew the enemy and drop list, the claim that Speed stacking is essential and the blanket rule about fire damage.</p>
          <h2>Looking for the lava pools?</h2>
          <p>Check the map for <strong>The Core</strong>, the Act 2 chapter unlocked by beating the Bunker. Lava is common there. Read the tile name before deciding where to move.</p>
          <ul>
            <li><strong>Fire</strong> adds 1 Burn on entry and 2 if you start your turn there.</li>
            <li><strong>Lava</strong> costs 2 movement to cross and adds 4 Burn on entry or at the start of your turn there.</li>
          </ul>
          <h2>Will crossing a single tile matter?</h2>
          <p>Suppose a cat with no Burn crosses one hazardous tile and ends on safe ground. With no other effects, choosing Lava over Fire adds three extra stacks on entry. At the start of the next turn, four stacks deal four damage and fall to three. One stack deals one damage and clears. If you plan to stop on the hazard, the tile can add Burn again, so this example no longer applies.</p>
          <h2>Check the records</h2>
          <p><a href="https://mewgenics.wiki.gg/wiki/Chapters">Chapter map</a> · <a href="https://mewgenics.wiki.gg/wiki/The_Core">The Core</a> · <a href="https://mewgenics.wiki.gg/wiki/Tiles">Tile effects</a> · <a href="https://mewgenics.wiki.gg/wiki/Burn">Burn timing</a></p>
          <p>If your map shows Ember Wastes, <a href="/contact/">send the map label</a> with the version, language and mods. Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    if (id === 'garden') {
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/locations/">Locations</a> / Sunlit Garden</div>
          <h1>Sunlit Garden (unverified)</h1>
          <p>We could not confirm Sunlit Garden on the Mewgenics chapter list. We withdrew the enemy list, rewards and claim that surviving here improves a kitten’s chance of inheriting Lucky.</p>
          <h2>Are you looking for Lucky or a high Luck stat?</h2>
          <p>Check the cat’s passive abilities first. <strong>Lucky</strong> is a Collarless passive that adds four Luck. The upgraded version adds seven instead. The upgrade changes the bonus by three points. A high number on the stat screen alone does not tell you whether the cat has that passive.</p>
          <h2>What to check before choosing parents</h2>
          <p>If you want to pass on the ability, check for the exact passive name on the parents. If you only care about the resulting score, compare the kitten’s Luck separately. Keep a note of any active bonuses before comparing two cats. We found no evidence that a trip to this location helps either goal.</p>
          <h2>Check the records</h2>
          <ul>
            <li><a href="https://mewgenics.wiki.gg/wiki/Chapters">Adventure map and chapter names</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Lucky">Lucky and Lucky+ bonuses</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Luck">Luck stat</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Breeding">Passive inheritance</a></li>
          </ul>
          <p>If this name appears on your map, <a href="/contact/">report the location</a> with its chapter, language, version and mods. Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    if (l.correction) {
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/locations/">Locations</a> / Old Forest</div>
          <h1>Old Forest (unverified)</h1>
          <p>We could not match Old Forest to a chapter in the published adventure map. We withdrew the earlier enemy list, drop locations and fire strategy. If you are planning Act 1, choose your route by the chapter you want to reach.</p>
          <h2>Which way from the Alley?</h2>
          <ul>
            <li><strong>For the Caves</strong>, take the Sewers branch. Defeat the final boss of the Alley to unlock the Sewers, then complete the Sewers to unlock the Caves.</li>
            <li><strong>For the Boneyard</strong>, clear the hard path in the Alley to unlock the Junkyard. Beat the Junkyard to unlock the Boneyard.</li>
          </ul>
          <h2>Cleared the Caves but still missing Act 2?</h2>
          <p>Check whether you have completed the Boneyard as well. Act 2 requires both third chapters. If you have only completed the Caves, plan your next trip through the Junkyard. If you have only completed the Boneyard, take the Sewers route.</p>
          <h2>Check your map</h2>
          <p>Compare the <a href="https://mewgenics.wiki.gg/wiki/Chapters">chapter map and Act 2 requirements</a> with the <a href="https://mewgenics.wiki.gg/wiki/Sewers">Sewers</a>, <a href="https://mewgenics.wiki.gg/wiki/Caves">Caves</a>, <a href="https://mewgenics.wiki.gg/wiki/Junkyard">Junkyard</a> and <a href="https://mewgenics.wiki.gg/wiki/Boneyard">Boneyard</a> entries.</p>
          <p>If your map shows Old Forest, <a href="/contact/">send the chapter name</a> with your game version, language and mod list. Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    if (l.example) return renderBattleExample(l.example, (l.example.subject || l.name) + ' · ' + l.example.topic, 'Locations', 'locations');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/locations/">Locations</a> / ${esc(l.name)}</div>
        <h1>${esc(l.name)} ${tag(l.tier)}</h1>
        ${media(l.image, l.name, 'article-media')}
        <p>${esc(l.description)}</p>
        <div class="callout tip"><strong>Tip:</strong> ${esc(l.tips)}</div>
        <h3>Enemies</h3>
        <div class="chip-list">
          ${(l.enemies || []).map(eid => {
            const en = lookupEnemy(eid);
            // Legacy location chips refer to the old profiles, not the separate battle examples.
            const chip = en?.legacyLocationChip || en;
            return en ? `<a class="chip" href="/enemies/${esc(en.id)}/">${esc(chip.name)} ${tag(chip.threat)}</a>` : '';
          }).join('')}
        </div>
        <h3>Notable drops</h3>
        <ul>${(l.drops || []).map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        ${metaSection('Meta Relevance', l.meta)}
        ${metaSection('Community Notes', l.community)}
        ${metaSection('Common Mistakes', l.commonMistakes)}
      </div>
      ${adSlot('in-article')}
    `;
  }


  /* ============================================================
     CLASSES / MUTATIONS / BIOMES
     ============================================================ */
  function renderClassesList() {
    const collars = [
      ['fighter', 'Starting collar', '+2 Strength, +1 Speed, −1 Intelligence', 'Melee Attack needs an adjacent target. Check that you can reach an open tile beside the enemy.'],
      ['tank', 'Starting collar', '+4 Constitution, −1 Dexterity, −1 Intelligence', 'Push Attack dashes one tile before the hit. Look behind your target so the shove will miss your allies.'],
      ['hunter', 'Starting collar', '+3 Dexterity, +2 Luck, −1 Constitution, −2 Speed', 'Lobbed Shot arcs over obstacles and units. Try it when a teammate blocks a direct shot.'],
      ['mage', 'Starting collar', '+2 Intelligence, +2 Charisma, −1 Strength, −1 Constitution', 'Magic Dart counts as both physical and magical. Check Dexterity when comparing cats for this shot.'],
      ['thief', 'Beat the Sewers, then talk to Butch', '+4 Speed, +1 Luck, −1 Strength, −1 Constitution', 'Nail Throw travels in a straight line. With Shank, standing directly behind an adjacent enemy switches it to two melee hits.'],
      ['druid', 'Beat the Crater, then talk to Butch', '+3 Charisma, +1 Luck, −2 Constitution', 'Sing can heal and briefly boost basic attack damage for enemies as well as allies. Check everyone in the area before singing.']
    ];
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page">
        <div class="breadcrumb"><a href="/">Home</a> / Classes</div>
        <h1>Classes</h1>
        <p>Choosing a collar changes a cat’s stats, basic action and ability choices as it levels up. Compare the four starting collars here, plus two later unlocks. You can also start without a collar.</p>
        <p>These examples use desktop 1.1 with no other modifiers. If you play the beta, compare your tooltips with the <a href="https://mewgenics.wiki.gg/wiki/Version_History">version history</a>.</p>
        <h2>Which cat should take Tank?</h2>
        <p>Suppose you have a 3 Constitution cat and a 5 Constitution cat. You want one Tank and one Druid, both with at least 10 max HP. For these positive Constitution values, multiply by 4 to get max HP.</p>
        <ul>
          <li><strong>Tank on the 3.</strong> Tank gets (3 + 4) × 4 = 28 HP. Druid gets (5 − 2) × 4 = 12 HP. Both clear 10.</li>
          <li><strong>Tank on the 5.</strong> Tank gets (5 + 4) × 4 = 36 HP. Druid gets (3 − 2) × 4 = 4 HP.</li>
        </ul>
        <p>Both pairs have 40 max HP in total. Give Tank to the cat with lower Constitution to keep the Druid above your target.</p>
        <h2>Six collar guides</h2>
        <p>Open a guide below, or see the <a href="https://mewgenics.wiki.gg/wiki/Classes">broader class list</a> for other unlocks. For example, beat the Alley and talk to Butch for Cleric.</p>
        <div class="cards">
          ${collars.map(([id, unlock, stats, tip]) => {
            const c = lookupClass(id);
            return `
              <a class="card" href="/classes/${esc(c.id)}/">
                ${media(c.image, '')}
                <h3>${esc(c.name)}</h3>
                <p><strong>${esc(unlock)}</strong></p>
                <p>${esc(stats)}</p>
                <p>${esc(tip)}</p>
              </a>
            `;
          }).join('')}
        </div>
        <h2>Check the numbers</h2>
        <p>Compare the <a href="https://mewgenics.wiki.gg/wiki/Stats">HP formula</a> with the game data for <a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/classes/classes">standard collars</a> and <a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/classes/advanced_classes">advanced collars</a>. For targeting, see <a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/basic_attacks">basic attacks</a> and <a href="https://mewgenics.wiki.gg/wiki/Sing">Sing</a>.</p>
      </article>
      ${adSlot('in-article')}
    `;
  }

  function renderClassDetail(id) {
    const c = lookupClass(id);
    if (!c) return render404(id);
    if (c.guide) {
      main.innerHTML = `
        ${adSlot('banner')}
        <article class="page">
          <div class="breadcrumb"><a href="/classes/">Classes</a> / ${esc(c.name)}</div>
          <h1>${esc(c.guide.title)}</h1>
          <p>${esc(c.guide.lead)}</p>
          <p class="callout tip">These examples use desktop 1.1 with no other modifiers. On a beta build, compare your tooltips first. See the <a href="https://mewgenics.wiki.gg/wiki/Version_History">version history</a>.</p>
          ${c.guide.sections.map(s => `
            <h2>${esc(s.heading)}</h2>
            ${s.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
            <p><small>References · ${s.sources.map(([label, path]) => `<a href="https://mewgenics.wiki.gg/wiki/${esc(path)}">${esc(label)}</a>`).join(' · ')}</small></p>
          `).join('')}
          <p>For more on the order of actions, see the <a href="/cats/tornado/">turn order example</a>.</p>
        </article>
        ${adSlot('in-article')}
      `;
      return;
    }
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/classes/">Classes</a> / ${esc(c.name)}</div>
        <div class="detail-grid">
          <div>
            <h1>${esc(c.name)} ${tag(c.difficulty)}</h1>
            <p><strong>Role:</strong> ${esc(c.role)}</p>
            <p>${esc(c.summary)}</p>
            <h3>Core stats</h3>
            <div class="chip-list">${(c.coreStats || []).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
            <h3>Build notes</h3>
            <ul>${(c.tips || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            <div class="callout tip">Use this page as a planning reference, then confirm exact skill names and numbers against your current patch.</div>
          </div>
          <div class="infobox">
            ${spriteLarge('cat', c.id, c.image, c.name)}
            <h4>${esc(c.name)}</h4>
            <dl>
              <dt>Role</dt><dd>${esc(c.role)}</dd>
              <dt>Difficulty</dt><dd>${tag(c.difficulty)}</dd>
            </dl>
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderMutationsList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Mutations</h1>
        <div class="breadcrumb">Home / Mutations</div>
        <p>Start with the part group and the full mutation name. Extra Paw appears with tails, while Ram Horns and Deer Horns appear with ears. Open a row for an example and the limits of its effect.</p>
        <p>Compare the listings with your own tooltip. The <a href="https://mewgenics.wiki/mutations/">community mutation table</a> groups parts by slot. The Rat Tail guide also explains the equipment bonus.</p>
        <table class="data">
          <thead><tr><th>Mutation</th><th>Part group</th><th>Focus</th><th>Effect</th></tr></thead>
          <tbody>${(D.mutations || []).map(m => `
            <tr>
              <td><a href="/mutations/${esc(m.id)}/" class="row-link">${esc(m.name)}</a></td>
              <td>${esc(m.part)}</td>
              <td>${tag(m.polarity)}</td>
              <td>${esc(m.effect)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderMutationDetail(id) {
    const m = lookupMutation(id);
    if (!m) return render404(id);
    if (m.comparison) {
      main.innerHTML = `
        ${adSlot('banner')}
        <article class="page">
          <div class="breadcrumb"><a href="/mutations/">Mutations</a> / Rat Tail</div>
          <h1>Rat Tail mutation or trinket?</h1>
          <p>${esc(m.effect)}</p>
          <h2>Check where the name appears</h2>
          <ul>
            <li><strong>Tail mutation.</strong> Look for Rat Tail among the cat's mutations. Its record is <code>tail.1500</code>. Count one extra point of Dexterity here.</li>
            <li><strong>Equipped item.</strong> A common trinket called Rat Tail uses the item ID <code>RatTail</code>. Count one extra point of Luck for the cat wearing it.</li>
          </ul>
          <h2>Why the event name can mislead you</h2>
          <p>Both records list the Dead Rat event. If your notes say only “Rat Tail from Dead Rat”, check the mutation and equipment entries before recording the bonus. The event name alone leaves the stat uncertain.</p>
          <h2>Check a stat total</h2>
          <p>Suppose a cat starts with 4 Dexterity and 5 Luck. With just the mutation, expect 5 Dexterity and 5 Luck. With just the trinket, expect 4 Dexterity and 6 Luck. These examples assume every other modifier stays fixed.</p>
          <p>When comparing kittens in the <a href="/guides/genetics-guide/">breeding log</a>, write down equipment separately so a Luck bonus from the trinket stays out of your inheritance estimate.</p>
          <h2>Sources and scope</h2>
          <p>Mewgenics community data checked 2026-12-18. The comparison covers the individual bonuses. It does not predict event odds or inheritance.</p>
          <ul>
            <li><a href="https://mewgenics.wiki.gg/wiki/Mutations">Mutation list and Dead Rat event</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/mutations/tail">Tail record 1500</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Rat_Tail">Rat Tail trinket and event pool</a></li>
            <li><a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/trinkets">Trinket record RatTail</a></li>
          </ul>
          <p><a href="/contact/">Report a correction</a></p>
        </article>
        ${adSlot('in-article')}`;
      return;
    }
    const next = lookupMutation(m.other);
    main.innerHTML = `
      <article class="page">
        <div class="breadcrumb"><a href="/mutations/">Mutations</a> / ${esc(m.part)}</div>
        <h1>${esc(m.name)}</h1>
        <p>${esc(m.effect)}</p>
        ${m.advice.map(entry => `<h2>${esc(entry.heading)}</h2><p>${esc(entry.text)}</p>`).join('')}
        <h2>Reference</h2>
        <p><a href="https://mewgenics.wiki/mutations/">Community mutation table</a> · ${esc(m.refs)}. Checked 21 December 2026. Use your game tooltip if a later patch changes the effect.</p>
        <p>Related guide · <a href="/mutations/${esc(next.id)}/">${esc(next.name)}</a></p>
      </article>`;
  }

  function renderBiomesList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Biomes &amp; Routes</h1>
        <div class="breadcrumb">Home / Biomes</div>
        <h2>Which chapter are you missing?</h2>
        <p>To reach the <strong>Desert</strong> in Act 2, finish both the Caves and the Boneyard. Both are Chapter 3 destinations in Act 1. If you already cleared one, take the other branch on your next trip.</p>
        <p>After the tutorial, start in the <a href="/biomes/alley/">Alley</a>. If the exit you want is locked, check which path you have completed there.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem">
          <section>
            <h3>Still need the Caves?</h3>
            <p>Defeat the final boss in the Alley to unlock the <a href="/biomes/sewer/">Sewers</a>. Complete the Sewers to unlock the <a href="/biomes/caves/">Caves</a>.</p>
          </section>
          <section>
            <h3>Still need the Boneyard?</h3>
            <p>Beat the hard path in the Alley to unlock the <a href="/biomes/junkyard/">Junkyard</a>. Complete the Junkyard to unlock the <a href="/biomes/graveyard/">Boneyard</a>.</p>
          </section>
        </div>
        <h2>After both clears</h2>
        <p>Return home and look for Act 2 when you plan the next adventure. Its first chapter is the <a href="/biomes/desert/">Desert</a>. For example, if you cleared the Caves and just beat the Junkyard, finish the Boneyard before checking for Act 2 again.</p>
        <h2>Looking for the crypt?</h2>
        <p>The <a href="/locations/sunken-crypt/">Sealed Crypt</a> is a Boneyard event. Our <a href="/biomes/crypts/">Crypts correction</a> explains the unverified chapter name.</p>
        <p>These routes cover the opening branches. Older combat tips in the linked guides may still need review.</p>
        <h2>Check the routes</h2>
        <p><a href="https://mewgenics.wiki.gg/wiki/Chapters">Chapter map</a> · <a href="https://mewgenics.wiki.gg/wiki/Sewers">Sewers</a> · <a href="https://mewgenics.wiki.gg/wiki/Caves">Caves</a> · <a href="https://mewgenics.wiki.gg/wiki/Junkyard">Junkyard</a> · <a href="https://mewgenics.wiki.gg/wiki/Boneyard">Boneyard</a> · <a href="https://mewgenics.wiki.gg/wiki/Desert">Desert unlock</a></p>
        <p>Checked 2026-12-18. <a href="/contact/">Report a route change</a> with your game version.</p>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderBiomeDetail(id) {
    const b = lookupBiome(id);
    if (!b) return render404(id);
    if (b.example) return renderBattleExample(b.example, b.name + ' · ' + b.example.topic, 'Biomes', 'biomes');
    if (id === 'graveyard') {
      main.innerHTML = `
        ${adSlot('banner')}
        <article class="page">
          <div class="breadcrumb"><a href="/biomes/">Biomes</a> / Boneyard</div>
          <h1>Boneyard</h1>
          <p>Looking for the graveyard? Beat the Junkyard to unlock the Boneyard in Act 1, Chapter 3. The map data calls the chapter <code>boneyard</code> and its opening cutscene <code>graveyard</code>. We kept the old page address and removed the earlier advice to build around curses.</p>
          <h2>Which tombstone should you hit first?</h2>
          <p>All three versions have 3 HP. Read the tooltip before you commit an attack. The key question is whether leaving the stone intact costs you something before another cat can act.</p>
          <ul>
            <li><strong>Mana Drain.</strong> Each unit loses its mana at the end of its own turn, after natural regeneration. If you need to save mana, break the stone before ending that turn. If you cannot, consider spending the mana now.</li>
            <li><strong>Zombie.</strong> A standing stone summons a Zombie Cat at the end of the round. If the last cat to act can destroy it, that may prevent an extra enemy from joining the fight.</li>
            <li><strong>Ghost.</strong> Breaking the stone can release an enemy or yield coins. If you can barely handle the enemies already present, leave this stone alone.</li>
          </ul>
          <h2>One attack left before the round ends</h2>
          <p>Suppose a Ghost stone and a Zombie stone are both in reach and you can destroy either. Choose Zombie to stop its summon. The Ghost stone gives you a gamble instead. The listed chances for a Spookie and a Scary are 2 in 6 and 1 in 6. Together that gives a 3 in 6 chance, or 50%, of adding an enemy while the Zombie stone stays up.</p>
          <p>For the sealed door between battles, see <a href="/locations/sunken-crypt/">Sealed Crypt choices</a>.</p>
          <h2>Check the records</h2>
          <p><a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/maps/boneyard">Map and cutscene names</a> · <a href="https://mewgenics.wiki.gg/wiki/Boneyard">Chapter access</a> · <a href="https://mewgenics.wiki.gg/wiki/Tombstone_(Object)">Tombstone effects and chances</a> · <a href="https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/inanimate_objects">Object data</a></p>
          <p>Checked 2026-12-18. <a href="/contact/">Report a correction</a> with your version and tooltip.</p>
        </article>
        ${adSlot('in-article')}`;
      return;
    }
    if (id === 'crypts') {
      main.innerHTML = `
        <article class="page">
          <div class="breadcrumb"><a href="/biomes/">Biomes</a> / Crypts</div>
          <h1>Crypts (unverified)</h1>
          <p>The community chapter guide mentions Crypts in its development notes. We could not verify it as a playable chapter. We withdrew the late-game tier, curse warning and mandatory loadout advice.</p>
          <h2>Which route leads to the sealed door?</h2>
          <p>In Act 1, beat the hard path through the Alley to unlock the Junkyard. Beat the Junkyard to unlock the Boneyard. Look there for the <strong>Sealed Crypt</strong> event. A Boneyard visit alone does not count as a successful attempt to break the door.</p>
          <h2>Read the door before counting attempts</h2>
          <p>If the text suggests a graverobber tried to get in, you already have two successful bashes. You need three more. If the door looks heavily damaged and the cat thinks it can break through, you have four successes and need one more. The fifth unlocks the Meat Golem event and removes Sealed Crypt from the Boneyard event pool.</p>
          <p>For the risks of trying again, see <a href="/locations/sunken-crypt/">Sealed Crypt choices</a>.</p>
          <h2>Check the records</h2>
          <p><a href="https://mewgenics.wiki.gg/wiki/Chapters">Chapter list and development notes</a> · <a href="https://mewgenics.wiki.gg/wiki/Junkyard">Junkyard unlock</a> · <a href="https://mewgenics.wiki.gg/wiki/Boneyard">Boneyard events</a> · <a href="https://mewgenics.wiki.gg/wiki/Sealed_Crypt_(Event)">Door progress</a></p>
          <p>If Crypts appears as a chapter, <a href="/contact/">send the map label</a> with your version, language and mods. Correction published 2026-12-18.</p>
        </article>`;
      return;
    }
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/biomes/">Biomes</a> / ${esc(b.name)}</div>
        <h1>${esc(b.name)} ${tag(b.tier)}</h1>
        ${media(b.image, b.name, 'article-media')}
        <p>${esc(b.plan)}</p>
        <h3>Common hazards</h3>
        <ul>${(b.hazards || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     STATUS / GENES / STRATEGIES / PATCHES
     ============================================================ */
  function renderStatusList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page guide-page">
        <div class="breadcrumb"><a href="/">Home</a> / Status effects</div>
        <h1>When do status effects trigger?</h1>
        <p class="lede">Burn and Poison hit when the affected unit starts its turn. Bleed usually waits for the end of the round. Check the next trigger before deciding who needs help.</p>
        <div class="guide-body">
          <h2>Three cats at 3 HP</h2>
          <p>Imagine three cats, each with 2 stacks of a different effect. Assume only the damage and healing described here, with no other modifiers or extra triggers. All three take 2 damage on their first trigger, leaving 1 HP. Here is what changes next.</p>
          <ul>
            <li><a href="/status/#burn">Burn</a> falls to 1. The next turn start costs 1 HP.</li>
            <li><a href="/status/#poison">Poison</a> stays at 2. A 3 HP heal in between restores 2 HP and drops Poison to 1. That cat has 3 HP before its next tick and 2 HP after it, assuming room to heal.</li>
            <li><a href="/status/#bleed">Bleed</a> rises to 3. Help before the next round ends, or sooner if another effect triggers Bleed.</li>
          </ul>
          <p class="callout tip">All three effects bypass Shield and Holy Shield. If you have a Mage, see <a href="/strategies/burn-stack/">when Gust changes the outcome</a>.</p>
          <h2>Look up a status</h2>
          <p>These selected desktop 1.1 examples use ordinary effects unless a variant is named. Each status links to its community reference. Check the tooltip on other versions or beta branches.</p>
          <p class="chip-list">${D.statuses.map(s => `<a class="chip" href="/status/#${esc(s.id)}">${esc(s.name)}</a>`).join('')}</p>
          ${D.statuses.map(s => `
            <section id="${esc(s.id)}" style="scroll-margin-top:13rem">
              <h3><a href="${esc(s.url)}">${esc(s.name)}</a></h3>
              <p><strong>${esc(s.timing)}.</strong> ${esc(s.effect)}</p>
            </section>`).join('')}
        </div>
        <h2>Sources and corrections</h2>
        <p>Reviewed <time datetime="2026-12-17">17 December 2026</time> against the player-maintained Mewgenics Wiki. See <a href="https://mewgenics.wiki.gg/wiki/Status_Effects">stacking rules</a>, <a href="https://mewgenics.wiki.gg/wiki/Elements">element interactions</a> and <a href="https://mewgenics.wiki.gg/wiki/Version_History">version history</a>.</p>
        <p><a href="/contact/">Report a correction</a> with the game version and tooltip.</p>
      </article>
      ${adSlot('in-article')}`;
  }

  function renderGenesList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page">
        <h1>Gene Index</h1>
        <div class="breadcrumb"><a href="/">Home</a> / Genes</div>
        <p>Compare the starting value of each stat with the same stat on both parents. Check visible parts separately. A kitten can inherit a parent’s Speed without getting its ears.</p>
        <h2>What can a kitten inherit?</h2>
        <div class="cards">
          ${D.genes.map(g => `
            <a class="card" href="${esc(g.href)}">
              <h3>${esc(g.name)}</h3>
              <p>${esc(g.effect)}</p>
            </a>`).join('')}
        </div>
        <h2>Why does the kitten have 5 Speed?</h2>
        <p>Suppose one parent started with 4 Speed and the other with 6. At the inheritance step the kitten gets 4 or 6. The midpoint, 5, is neither parent’s value.</p>
        <ol>
          <li><strong>Check the display.</strong> Tink’s base stat upgrade separates starting stats from modifiers. A parent that started at 4 and later gained 1 still contributes 4.</li>
          <li><strong>Check the pair.</strong> If both confirmed starting values are 4 and 6 and the kitten reads 5, record that as a nonmatch. Leave the cause open until you can verify all three readings.</li>
          <li><strong>Check the part separately.</strong> If the kitten also has Ram Horns, note that under ears. The horns add one point of knockback to a melee basic attack. They don’t tell you which parent supplied Speed.</li>
        </ol>
        <p>An earlier version of this index assigned letter pairs to effects such as fire damage. We removed those unsupported entries. Use the <a href="/guides/genetics-guide/">breeding log</a> to compare observed values.</p>
        <p>Desktop 1.1 references · <a href="https://mewgenics.wiki.gg/wiki/Stats">Starting stats</a> · <a href="https://mewgenics.wiki.gg/wiki/Breeding">Inheritance steps</a> · <a href="https://mewgenics.wiki.gg/wiki/Tink">Base stat display</a> · <a href="https://mewgenics.wiki.gg/wiki/Mutations">Ear mutations</a> · <a href="https://mewgenics.wiki.gg/wiki/Version_History">Version history</a></p>
      </article>
      ${adSlot('in-article')}
    `;
  }

  function renderStrategiesList() {
    const questions = {
      'burn-stack': 'Will the next Burn hit finish the enemy? Check its HP before spending mana on Gust.',
      'shadow-flank': 'Need to move again after teleporting? See which action spends the bonus from Shadow+.',
      'rooted-tank': 'Trace the Tank’s dash and check whether it will still be next to the Cleric.',
      'mark-and-execute': 'Find the last physical hit you can land before the enemy loses its mark.'
    };
    main.innerHTML = `
      ${adSlot('banner')}
      <article class="page guide-page">
        <div class="breadcrumb"><a href="/">Home</a> / Strategies</div>
        <h1>Mewgenics battle strategies</h1>
        <p class="lede">Check who acts next. A burning enemy might survive long enough to take a turn, and that turn can cost your next attacker a critical hit.</p>
        <h2>Can you leave this enemy alone?</h2>
        <p>Suppose an enemy has <strong>3 HP, Burn 2 and Marked 1</strong>. One friendly cat can attack before it acts. Your next cat acts after it. Assume normal damage, no other effects and no extra turns.</p>
        <ul>
          <li><strong>Before its turn</strong>, a physical attack gets a 100% critical chance from Marked. If the hit takes even 1 HP off the target, Burn can finish the job.</li>
          <li><strong>At the start of its turn</strong>, Burn deals 2 damage and drops to one stack. If you skipped that attack, the enemy has 1 HP left and can act.</li>
          <li><strong>At the end of its turn</strong>, the enemy loses its last stack of Marked. Your second cat can still attack, but the mark no longer guarantees a critical hit.</li>
        </ul>
        <p>Change just the starting HP to 2 and you can aim elsewhere. Burn alone covers both points before the enemy acts. Recheck the turn order if a speed effect changes it.</p>
        <p>Desktop 1.1 rules · <a href="https://mewgenics.wiki.gg/wiki/Burn_(Status)">Burn damage</a> · <a href="https://mewgenics.wiki.gg/wiki/Marked_(Status)">Marked expiry</a> · <a href="https://mewgenics.wiki.gg/wiki/Battle">Turn order</a> · <a href="https://mewgenics.wiki.gg/wiki/Version_History">Check your build</a></p>
        <h2>Choose your next move</h2>
        <div class="cards">
          ${D.strategies.map(s => `
            <a class="card" href="/strategies/${esc(s.id)}/">
              <h3>${esc(s.title)}</h3>
              <p>${esc(questions[s.id] || s.summary)}</p>
            </a>
          `).join('')}
        </div>
        <p>Still choosing collars? Compare the <a href="/guides/team-building/">Hunter and Mage openings</a> before you set out.</p>
        <p>These examples use standard abilities unless an upgrade is named. If you play a beta, check the in-game descriptions. <a href="/contact/">Report a correction</a> with your game version.</p>
      </article>
      ${adSlot('in-article')}
    `;
  }

  function renderStrategyDetail(id) {
    const s = (D.strategies || []).find(x => x.id === id);
    if (!s) return render404(id);
    if (s.example) return renderBattleExample(s.example, s.title, 'Strategies', 'strategies');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/strategies/">Strategies</a> / ${esc(s.title)}</div>
        <h1>${esc(s.title)}</h1>
        <p style="color:var(--muted);">By ${esc(s.author)} · ${(s.tags || []).map(t => tag(t)).join(' ')}</p>
        <p><strong>${esc(s.summary)}</strong></p>
        <p>${esc(s.body)}</p>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderPatches() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Patch Notes</h1>
        <div class="breadcrumb">Home / Patch Notes</div>
        <p><strong><a href="https://gamewikihub.com/news/#mewgenics">Mewgenics news &amp; updates &rarr;</a></strong></p>
        <p>Match the version on your title screen to a build below. These are selected Steam announcements dated in UTC. Back up a 1.1 save before opening it in the 1.2 beta.</p>
        <p>For worked examples on desktop 1.1, compare <a href="/classes/fighter/">Fighter mana costs</a> and <a href="/classes/druid/">Druid targeting</a> with your current tooltips.</p>
        <p>Choosing between houses? <a href="https://gamewikihub.com/news/mewgenics-kitten-limit-bottle-cap/">Compare the same cat population in two houses</a>.</p>
        ${D.patches.map(p => `
          <div class="patch">
            <div class="patch-meta"><span class="ver">${esc(p.version)}</span><span>${esc(p.date)}</span></div>
            <ul>${p.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
            ${p.source ? `<p><a href="${esc(p.source)}">${p.version === 'Steam release' ? 'Steam store listing' : 'Developer announcement on Steam'} &rarr;</a></p>` : ''}
          </div>
        `).join('')}
      </div>
      ${adSlot('in-article')}
    `;
  }


  function renderInfoPage(slug) {
    const pages = {
      'about': {
        title: 'About GameWikiHub Mewgenics Wiki',
        crumb: 'About',
        body: `
          <p>GameWikiHub is a personal project. This unofficial Mewgenics guide helps you <a href="/items/">look up an item</a>, <a href="/classes/">compare classes</a> or <a href="/guides/genetics-guide/">record a litter</a> in your browser.</p>
          <h2>How to read a correction</h2>
          <p>A page can stay online after we withdraw a claim so that old bookmarks lead to the correction. For example, we removed the stats and drop location from <a href="/items/ember-charm/">Ember Charm</a> because we could not verify that exact name. Check the name at the top of your tooltip before you follow a farming route.</p>
          <h2>Help us check a mismatch</h2>
          <p>Use the <a href="/contact/">contact page</a> to send the page link, the wording you saw in the game and your game version. For an item, include the tooltip language and any active mods. Crop personal details out of screenshots.</p>
          <h2>How the site runs</h2>
          <p>GameWikiHub uses AI to help draft text and check sources. Errors can survive those checks. The site may display advertising to help fund the project. Read our <a href="/privacy-policy/">privacy policy</a> for information about ads and browser storage.</p>
        `
      },
      'privacy-policy': {
        title: 'Privacy Policy',
        crumb: 'Privacy Policy',
        body: `
          <p><strong>Effective date:</strong> December 18, 2026. Contact and analytics details updated December 28, 2026.</p>
          <p>This Privacy Policy explains how GameWikiHub Mewgenics Wiki handles basic information when you visit this website.</p>
          <h3>Information we collect</h3>
          <p>Reading guides requires no account. If you email us, we receive your address and the information you include so we can respond. The contact address forwards messages to a private QQ Mail inbox. Only the site operator currently has access. Messages may remain indefinitely because there is no scheduled deletion by the operator. The provider’s own retention practices also apply. Please leave out sensitive details.</p>
          <p>Basic technical information may be processed automatically by hosting, security, analytics, and advertising providers. This can include IP address, browser type, device type, pages visited, referring pages, approximate location, and timestamps.</p>
          <h3>Cookies and local storage</h3>
          <p>The site may use browser storage such as <code>localStorage</code> to remember interface preferences, such as table filters. Clearing site data can erase your locally saved breeding log. Third-party services such as analytics or advertising providers may use cookies or similar technologies according to their own policies.</p>
          <h3>Analytics</h3>
          <p>GameWikiHub uses Cloudflare’s default services and Google AdSense. We have no separate visitor tracking tool. The search box filters a list of wiki pages in your browser. Opening a result requests that page.</p>
          <h3>Advertising</h3>
          <p>Pages on this network load Google AdSense code. Google and other vendors use advertising cookies where permitted. These let Google and its partners show ads based on previous visits to this site or other websites. They may also process IP addresses and device identifiers to measure ads and detect fraud.</p><p>You can turn off personalized ads in <a href="https://www.google.com/settings/ads">Google Ads Settings</a>. This does not turn off all ads. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses site data</a> and <a href="https://optout.aboutads.info/">choices for participating third parties</a>.</p><p>See the <a href="https://gamewikihub.com/privacy-policy">GameWikiHub privacy policy</a> for network-wide data practices and privacy choices.</p><p>You can block cookies or clear site data in your browser. Clearing data may remove saved preferences and consent choices for that site.</p>
          <h3>Third-party links</h3>
          <p>This wiki may link to external websites, stores, social platforms, developer posts, or community resources. We are not responsible for the privacy practices or content of third-party websites.</p>
          <h3>Children's privacy</h3>
          <p>This site is intended as a general game-information resource. It is not designed to knowingly collect personal information from children.</p>
          <h3>Changes to this policy</h3>
          <p>We may update this Privacy Policy as the site grows, especially when new analytics, advertising, contact, or community features are added.</p>
          <h3>Contact</h3>
          <p>Questions about this policy can be sent through the <a href="/contact/">Contact page</a>.</p>
        `
      },
      'contact': {
        title: 'Contact',
        crumb: 'Contact',
        body: `
          <p>Use this page to report incorrect wiki information, request removals, suggest new pages, or ask questions about GameWikiHub Mewgenics Wiki.</p>
          <h3>Email</h3>
          <p><a href="mailto:contact@gamewikihub.com?subject=Mewgenics%20wiki">contact@gamewikihub.com</a></p>
          <h3>What to include</h3>
          <ul>
            <li>The page URL and your Mewgenics version. Mention any mods that affect the result.</li>
            <li>What information is wrong, missing, or outdated.</li>
            <li>A source, screenshot, patch note, or clear explanation when available.</li>
          </ul>
          <h3>Unofficial site notice</h3>
          <p>This is an unofficial fan wiki. For official support, purchasing issues, bug reports, or account problems, contact the official game developer or platform support channel.</p>
        `
      }
    };
    const p = pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page legal-page">
        <h1>${p.title}</h1>
        <div class="breadcrumb">Home / ${p.crumb}</div>
        ${p.body}
      </div>
    `;
  }

  function render404(slug) {
    main.innerHTML = `
      <div class="page">
        <h1>Not found</h1>
        <p>No wiki entry for <code>${esc(slug)}</code>.</p>
        <p><a href="/">← Back to home</a></p>
      </div>
    `;
  }

  /* ============================================================
     SEARCH (across all entities)
     ============================================================ */
  function buildSearchIndex() {
    if (Array.isArray(D.searchIndex)) {
      const index = D.searchIndex.slice();
      (D.guides || []).forEach(g => {
        if (!index.some(it => it.href === '/guides/' + g.id)) {
          index.push({ title: g.title, sub: 'Guide', href: '/guides/' + g.id });
        }
      });
      return index;
    }
    const index = [];
    (D.cats || []).forEach(c       => index.push({ title: c.name, sub: 'Cat',      href: '/cats/' + c.id }));
    (D.abilities || []).forEach(a  => index.push({ title: a.name, sub: 'Ability',  href: '/abilities/' + a.id }));
    (D.items || []).forEach(i      => index.push({ title: i.name, sub: 'Item',     href: '/items/' + i.id }));
    (D.enemies || []).forEach(e    => index.push({ title: e.name, sub: 'Enemy',    href: '/enemies/' + e.id }));
    (D.locations || []).forEach(l  => index.push({ title: l.name, sub: 'Location', href: '/locations/' + l.id }));
    (D.classes || []).forEach(c => index.push({ title: c.name, sub: 'Class', href: '/classes/' + c.id }));
    (D.mutations || []).forEach(m => index.push({ title: m.name, sub: 'Mutation', href: '/mutations/' + m.id }));
    (D.biomes || []).forEach(b => index.push({ title: b.name, sub: 'Biome', href: '/biomes/' + b.id }));
    (D.statuses || []).forEach(s   => index.push({ title: s.name, sub: 'Status',   href: '/status/#' + s.id }));
    (D.genes || []).forEach(g      => index.push({ title: g.name, sub: 'Breeding', href: '/genes' }));
    (D.strategies || []).forEach(s => index.push({ title: s.title, sub: 'Strategy', href: '/strategies/' + s.id }));
    (D.guides || []).forEach(g => index.push({ title: g.title, sub: 'Guide', href: '/guides/' + g.id }));
    (D.patches || []).forEach(p    => index.push({ title: 'Patch ' + p.version, sub: 'Patch', href: '/patches' }));
    Object.entries(D.pages || {}).forEach(([k, v]) => index.push({ title: v.title, sub: 'Page', href: '/' + k }));
    index.push({ title: 'About GameWikiHub Mewgenics Wiki', sub: 'Site Info', href: '/about' });
    index.push({ title: 'Privacy Policy', sub: 'Site Info', href: '/privacy-policy' });
    index.push({ title: 'Contact', sub: 'Site Info', href: '/contact' });
    return index;
  }

  // Apply the same exclusions to the fallback index and older cached lists.
  const searchIndex = buildSearchIndex().filter(item =>
    !D.correctionRoutes?.has(item.href.replace(/\/$/, '')));

  // Use directory URLs in live search and filter results as well as in static pages.
  function pageHref(href) {
    return href.replace(/^(\/[\w-]+(?:\/[\w-]+)*)(?=[?#]|$)/, '$1/');
  }

  function runSearch(q) {
    if (!q) { searchResults.classList.remove('open'); return; }
    const ql = q.toLowerCase();
    const matches = searchIndex
      .filter(it => it.title.toLowerCase().includes(ql) || it.sub.toLowerCase().includes(ql))
      .slice(0, 12);
    searchResults.innerHTML = matches.length
      ? matches.map(m => `<a href="${esc(pageHref(m.href))}">${esc(m.title)}<span class="cat">${esc(m.sub)}</span></a>`).join('')
      : '<div class="empty">No results.</div>';
    searchResults.classList.add('open');
  }

  searchInput.addEventListener('input', () => runSearch(searchInput.value.trim()));
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) runSearch(searchInput.value.trim()); });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search')) searchResults.classList.remove('open');
  });
  searchResults.addEventListener('click', () => {
    setTimeout(() => {
      searchInput.value = '';
      searchResults.classList.remove('open');
    }, 50);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !e.target.closest?.('#breeding-form')) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      searchResults.classList.remove('open');
      searchInput.blur();
    }
  });

  if (menuToggle) menuToggle.onclick = () => leftNav.classList.toggle('open');
  if (!window.__GW_PRERENDER__ && menuToggle && searchInput) document.body.classList.add('controls-ready');

  function loadState(key, defaults) {
    try {
      const raw = localStorage.getItem('mw:' + key);
      if (!raw) return { ...defaults };
      return { ...defaults, ...JSON.parse(raw) };
    } catch (e) { return { ...defaults }; }
  }
  function saveState(key, state) {
    try { localStorage.setItem('mw:' + key, JSON.stringify(state)); } catch (e) {}
  }

  function hydrateStaticPage() {
    showContentBuffer();
    const route = parseRoute();
    renderLeftNav(route);
    renderRightNav(route);

    if (route === '/cats') renderCatsList();
    else if (route === '/abilities') renderAbilitiesList();
    else if (route === '/items') renderItemsList();

    loadAds();
    releaseContentBuffer();
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const url = new URL(href, location.origin);
    if (url.origin !== location.origin) return;
    if (!window.__GW_PRERENDER__) return;
    e.preventDefault();
    go(url.pathname);
  });

  window.addEventListener('popstate', () => {
    if (!window.__GW_PRERENDER__) return;
    leftNav.classList.remove('open');
    navigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (window.__GW_PRERENDER__) navigate();
  else hydrateStaticPage();
  if (document.documentElement?.hasAttribute?.('data-gwh-static')) document.documentElement.classList.add('gwh-bound');
})();
