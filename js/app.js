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
    if (!document.body || !main) return;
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
      'ember-charm': '/assets/images/game/items/air-horn.svg',
      'gravekeeper-mask': '/assets/images/game/items/snakeskin-hat.svg',
      'feather-bow': '/assets/images/game/items/rifle.svg',
      'iron-collar': '/assets/images/game/items/snakeskin-hat.svg',
      'salmon-supreme': '/assets/images/game/items/snack.svg',
      'phoenix-feather': '/assets/images/game/items/air-horn.svg',
      'whisker-of-the-empress': '/assets/images/game/items/alien-blaster.svg'
    },
    enemies: {
      rat: '/assets/images/game/enemies/boomer.png',
      'cursed-crow': '/assets/images/game/enemies/angelic-cat.png',
      'tree-husk': '/assets/images/game/enemies/amoeba.png',
      'ghost-cat': '/assets/images/game/enemies/angelic-cat.png',
      'sand-wyrm': '/assets/images/game/enemies/amoeba.png',
      'moss-pup': '/assets/images/game/enemies/amoeba.png',
      'crypt-king': '/assets/images/game/enemies/angelic-cat.png'
    },
    biomes: {
      alley: '/assets/images/game/biomes/alley.png',
      sewer: '/assets/images/game/biomes/alley.png',
      graveyard: '/assets/images/game/screenshots/gameplay-118.jpg',
      caves: '/assets/images/game/biomes/caves.png',
      junkyard: '/assets/images/game/biomes/junkyard.png',
      desert: '/assets/images/game/screenshots/gameplay-130.jpg',
      crypts: '/assets/images/game/screenshots/gameplay-118.jpg'
    },
    locations: {
      'old-forest': '/assets/images/game/biomes/alley.png',
      'sunken-crypt': '/assets/images/game/screenshots/gameplay-118.jpg',
      'ember-wastes': '/assets/images/game/screenshots/gameplay-130.jpg',
      garden: '/assets/images/game/biomes/alley.png'
    }
  };

  function attachGameImages() {
    const classCycle = Object.values(IMG.classes);
    (D.cats || []).forEach((c, i) => { c.image = c.image || classCycle[i % classCycle.length]; });
    (D.classes || []).forEach((c) => { c.image = c.image || IMG.classes[c.id]; });
    (D.abilities || []).forEach((a, i) => { a.image = a.image || IMG.abilities[a.id] || IMG.screenshots[i % IMG.screenshots.length]; });
    (D.items || []).forEach((i) => { i.image = i.image || IMG.items[i.id] || '/assets/images/game/items/snack.svg'; });
    (D.enemies || []).forEach((e) => { e.image = e.image || IMG.enemies[e.id] || '/assets/images/game/enemies/amoeba.png'; });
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

  // Medium sprite (used in featured card on home)
  function spriteMedium(c) {
    if (c.image) return `<div class="sprite ${esc(c.type)} sprite-md"><img src="${esc(c.image)}" alt="${esc(c.name)}"></div>`;
    return `<div class="sprite ${esc(c.type)} sprite-md">${SVG.cat}</div>`;
  }

  // Tiny sprite (used in tables, chips)
  function spriteMini(c) {
    if (c.image) return `<span class="sprite-mini ${esc(c.type)}"><img src="${esc(c.image)}" alt=""></span>`;
    return `<span class="sprite-mini ${esc(c.type)}">${SVG.cat}</span>`;
  }

  /* Ad slots */
  function adSlot(format) {
    if (parseRoute().startsWith('/abilities/') && !lookupAbility(parseRoute().slice(11))?.sources?.length) return '';
    if (['/about', '/privacy-policy', '/contact', '/404.html', '/guides/genetics-guide'].includes(parseRoute())) return '';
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

  function loadAds() {
    if (!window.adsbygoogle) return;

    document.querySelectorAll('.adsbygoogle:not([data-adsbygoogle-status])')
      .forEach(() => {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
          console.warn('AdSense push failed:', e);
        }
      });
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

    setTimeout(loadAds, 100);
    releaseContentBuffer();
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Unofficial cat-breeding battle files</p>
          <h1>Mewgenics Wiki</h1>
          <p>Your community guide to turn-based scraps, bloodline planning, mutations, disorders, loot, and every bad decision a cat can inherit.</p>
          <div class="meta">
            <span><strong>Genre:</strong> Tactics / Roguelite</span>
            <span><strong>Players:</strong> 1</span>
            <span><a href="https://gamewikihub.com/news/#mewgenics" data-gwh-news="mewgenics"><strong>Mewgenics news &amp; updates &rarr;</strong></a></span>
          </div>
        </div>
        <img src="${IMG.hero}" alt="Official Mewgenics game art" loading="eager" />
      </div>

      <h3 class="section-kicker">Featured Guides</h3>
      <div class="cards featured-guides">
        <a class="card" href="/guides/beginner-guide/"><div class="icon">${SVG.book}</div><h4>Beginner Guide</h4><p>What to do in the first hours, which mistakes matter, and when to protect a bloodline instead of forcing a run.</p></a>
        <a class="card" href="/guides/genetics-guide/"><div class="icon">${SVG.dna}</div><h4>Genetics Guide</h4><p>Record kitten stats and compare each value with both parents.</p></a>
        <a class="card" href="/guides/mutations-guide/"><div class="icon">${SVG.sparkle}</div><h4>Mutation Guide</h4><p>Which mutations are worth building around, which ones need caution, and how to avoid polluting a line.</p></a>
        <a class="card" href="/guides/team-building/"><div class="icon">${SVG.swords}</div><h4>Team Building Guide</h4><p>Balanced teams, carries, support cats, tanks, and when to specialize.</p></a>
      </div>

      <div class="page">
        <h2>New Player Resources</h2>
        <div class="cards">
          <a class="card" href="/guides/beginner-guide/"><h4>Start here first</h4><p>A practical first-hours plan for avoiding the most expensive beginner mistakes.</p></a>
          <a class="card" href="/combat/"><h4>Combat basics</h4><p>Learn target priority, movement, status control, and why action economy wins fights.</p></a>
          <a class="card" href="/breeding/"><h4>Breeding basics</h4><p>Understand why strong parents and clean goals matter more than random pairing.</p></a>
          <a class="card" href="/classes/"><h4>Pick simple classes</h4><p>Fighter, Tank, Hunter, and Mage-style roles are easier first than fragile combo teams.</p></a>
        </div>
      </div>

      <div class="page">
        <h2>Popular Pages</h2>
        <div class="chip-list">
          <a class="chip" href="/guides/beginner-guide/">Beginner Priorities</a>
          <a class="chip" href="/guides/team-building/">Best Early Team Structure</a>
          <a class="chip" href="/guides/mutations-guide/">Most Useful Mutations</a>
          <a class="chip" href="/guides/genetics-guide/">Breeding Log</a>
          <a class="chip" href="/strategies/">Community Strategies</a>
        </div>
      </div>

      <div class="page">
        <h2>Community Favorites</h2>
        <div class="cards">
          <a class="card" href="/strategies/burn-stack/"><h4>Burn Stack</h4><p>Check whether Gust adds enough Burn to finish a target before it acts.</p></a>
          <a class="card" href="/strategies/rooted-tank/"><h4>Rooted Tank</h4><p>A slower but forgiving team shape for players who prefer control and survival.</p></a>
          <a class="card" href="/strategies/mark-and-execute/"><h4>Mark and Execute</h4><p>A burst plan built around timing, Luck scaling, and deleting priority threats.</p></a>
        </div>
      </div>

      <h3 class="section-kicker">Jump in</h3>
      <div class="cards">
        <a class="card" href="/getting-started/"><div class="icon">${SVG.paw}</div><h4>Getting Started</h4><p>Your first run, in plain English.</p></a>
        <a class="card" href="/cats/"><div class="icon">${SVG.cat}</div><h4>Cat examples</h4><p>Compare spells, movement options and turn order.</p></a>
        <a class="card" href="/genetics/"><div class="icon">${SVG.dna}</div><h4>Genetics</h4><p>How genes pass, mutate, and stack.</p></a>
        <a class="card" href="/breeding/"><div class="icon">${SVG.heart}</div><h4>Breeding</h4><p>Pairings, litters, and inheritance.</p></a>
        <a class="card" href="/combat/"><div class="icon">${SVG.swords}</div><h4>Combat</h4><p>Positioning, status and matchups.</p></a>
        <a class="card" href="/classes/"><div class="icon">${SVG.paw}</div><h4>Classes</h4><p>${(D.classes || []).length} class roles and build notes.</p></a>
        <a class="card" href="/mutations/"><div class="icon">${SVG.dna}</div><h4>Mutations</h4><p>${(D.mutations || []).length} body-part effects and breeding notes.</p></a>
        <a class="card" href="/abilities/"><div class="icon">${SVG.sparkle}</div><h4>Abilities</h4><p>Selected ability guides and review status.</p></a>
        <a class="card" href="/items/"><div class="icon">${SVG.pouch}</div><h4>Items</h4><p>${D.items.length} pieces of gear &amp; treats.</p></a>
        <a class="card" href="/enemies/"><div class="icon">${SVG.skull}</div><h4>Bestiary</h4><p>${D.enemies.length} enemies &amp; their tactics.</p></a>
        <a class="card" href="/biomes/"><div class="icon">${SVG.landmark}</div><h4>Biomes</h4><p>${(D.biomes || []).length} route plans and hazard notes.</p></a>
        <a class="card" href="/strategies/"><div class="icon">${SVG.book}</div><h4>Strategies</h4><p>Builds &amp; comp ideas.</p></a>
      </div>

      <div class="page">
        <h2>Run Planner</h2>
        <div class="breadcrumb">Fast routes through the parts of the game players check most.</div>
        <div class="cards">
          <a class="card" href="/breeding/"><h4>Bloodline checklist</h4><p>Track dominant genes, recessive traits, mutation risk, disorders, and which parents should be retired before a bad litter snowballs.</p></a>
          <a class="card" href="/combat/"><h4>Battle fundamentals</h4><p>Plan movement lanes and target priority before a fight.</p></a>
          <a class="card" href="/biomes/"><h4>Biome scouting</h4><p>Compare route hazards, loot pressure, enemy types, and which team shapes handle each biome cleanly.</p></a>
          <a class="card" href="/genes/"><h4>Gene reference</h4><p>Use the gene table when deciding whether a promising kitten is a keeper, a breeder, or a short-lived tactical experiment.</p></a>
        </div>
        <h3>Recommended first reads</h3>
        <div class="chip-list">
          <a class="chip" href="/getting-started/">Getting Started</a>
          <a class="chip" href="/cats/sir-whiskers/">Can your Mage afford Fire Blast?</a>
          <a class="chip" href="/status/">Status timing</a>
          <a class="chip" href="/items/spiked-collar/">Spiked Collar</a>
          <a class="chip" href="/strategies/burn-stack/">Burn Stack</a>
        </div>
      </div>

      <div class="page">
        <h2>Featured</h2>
        <div class="breadcrumb">Hand-picked starting points.</div>
        <h3>Featured cat</h3>
        ${renderCatCardInline(lookupCat('midnight'))}
        <h3>From the patch archive</h3>
        <div class="patch">
          <div class="patch-meta"><span class="ver">${esc(D.patches[0].version)}</span><span>${esc(D.patches[0].date)}</span></div>
          <ul>${D.patches[0].changes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
        <p><a href="${esc(D.patches[0].source)}">Developer announcement</a></p>
        <p><a href="/patches/">Browse the patch archive →</a></p>
      </div>

      ${adSlot('in-article')}

      <div class="page">
        <h2>Database Snapshot</h2>
        <div class="breadcrumb">Current local content generated into static route folders.</div>
        <table class="data">
          <thead><tr><th>Section</th><th class="num">Entries</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><td><a href="/cats/">Cats</a></td><td class="num">${D.cats.length}</td><td>Battle examples and older profiles awaiting review.</td></tr>
            <tr><td><a href="/abilities/">Abilities</a></td><td class="num">${D.abilities.length}</td><td>Selected entries, including <a href="/abilities/gust/">Gust and Gust+ targeting</a>.</td></tr>
            <tr><td><a href="/items/">Items</a></td><td class="num">${D.items.length}</td><td>Gear slots, rarity, build notes, and where items matter.</td></tr>
            <tr><td><a href="/enemies/">Bestiary</a></td><td class="num">${D.enemies.length}</td><td>Threat ratings, locations, weaknesses, and encounter planning.</td></tr>
            <tr><td><a href="/mutations/">Mutations</a></td><td class="num">${(D.mutations || []).length}</td><td>Body-part effects, breeding notes, and tactical tradeoffs.</td></tr>
            <tr><td><a href="/biomes/">Biomes</a></td><td class="num">${(D.biomes || []).length}</td><td>Route hazards, tier planning, and team composition advice.</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCatCardInline(c) {
    if (!c) return '';
    return `
      <a class="card" href="/cats/${esc(c.id)}/" style="display:flex;gap:14px;align-items:center;">
        ${spriteMedium(c)}
        <div style="flex:1;min-width:0;">
          <h4>${esc(c.name)} ${tag(c.rarity, c.rarity)}</h4>
          <p>${esc(c.lore)}</p>
        </div>
      </a>
    `;
  }

  /* ============================================================
     STATIC PAGES
     ============================================================ */
  function renderStaticPage(slug) {
    const p = D.pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>${esc(p.title)}</h1>
        <div class="breadcrumb">Home / ${esc(p.title)}</div>
        ${p.body}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     GUIDES
     ============================================================ */
  function renderGuidesList() {
    const guides = D.guides || [];
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page guide-page">
        <h1>Mewgenics Strategy Guides</h1>
        <div class="breadcrumb">Home / Guides</div>
        <p class="lede">These are the high-value strategy pages: beginner planning, genetics, mutations, team building, and decision-making topics that help players decide what to actually do.</p>
        <div class="guide-grid">
          ${guides.map(g => `
            <a class="card guide-card" href="/guides/${esc(g.id)}/">
              <span class="guide-priority">${esc(g.priority || g.category || 'Guide')}</span>
              <h4>${esc(g.title)}</h4>
              <p>${esc(g.summary)}</p>
              <span class="guide-date">Updated ${esc(g.updated || '')}</span>
            </a>
          `).join('')}
        </div>
      </div>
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
    const stateKey = 'cats-filters';
    const state = loadState(stateKey, { type: 'all', rarity: 'all', search: '', sort: 'name', dir: 'asc' });

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Cats</h1>
        <div class="breadcrumb">Home / Cats</div>
        <p>Check your cat’s actual stats and abilities before planning a turn. Cats can receive <a href="https://mewgenics.wiki.gg/wiki/Cats/Name_List">random names</a>. Use these names as examples.</p>
        <div class="cards">
          ${examples.map(c => `
            <a class="card" href="/cats/${esc(c.id)}/">
              <h4>${esc(c.name)} · ${esc(c.example.topic)}</h4>
              <p>${esc(c.example.summary)}</p>
            </a>`).join('')}
        </div>
        <h2>Older profiles awaiting review</h2>
        <p class="callout warn">The names, labels, stats and traits in this older table are unverified. Use the values in your own save for decisions.</p>

        <div class="toolbar" id="catsToolbar">
          <div class="filter-group">
            <span class="filter-label">Type</span>
            ${['all','fire','water','earth','dark','light','air'].map(t => `<button data-f="type" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <div class="filter-group">
            <span class="filter-label">Rarity</span>
            ${['all','common','uncommon','rare','epic','legendary'].map(t => `<button data-f="rarity" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" placeholder="Filter by name…" value="${esc(state.search)}" data-f="search">
          <span class="result-count" id="resultCount"></span>
        </div>

        <div style="overflow-x:auto" tabindex="0" role="region" aria-label="Unverified cat profiles">
        <table class="data">
          <thead>
            <tr>
              <th class="sortable" data-sort="name">Name <span class="sort-arrow">↕</span></th>
              <th class="sortable" data-sort="type">Type</th>
              <th class="sortable" data-sort="rarity">Rarity</th>
              <th class="sortable num" data-sort="hp">HP</th>
              <th class="sortable num" data-sort="speed">Speed</th>
              <th class="sortable num" data-sort="attack">ATK</th>
              <th class="sortable num" data-sort="magic">MAG</th>
              <th>Traits</th>
            </tr>
          </thead>
          <tbody id="catsBody"></tbody>
        </table>
        </div>
      </div>
      ${adSlot('in-article')}
    `;

    function applyAndRender() {
      saveState(stateKey, state);
      let rows = legacy.slice();
      if (state.type !== 'all')   rows = rows.filter(c => c.type === state.type);
      if (state.rarity !== 'all') rows = rows.filter(c => c.rarity === state.rarity);
      if (state.search) {
        const q = state.search.toLowerCase();
        rows = rows.filter(c =>
          c.name.toLowerCase().includes(q) ||
          (c.traits || []).some(t => t.toLowerCase().includes(q))
        );
      }
      rows.sort((a, b) => {
        let va, vb;
        switch (state.sort) {
          case 'name':   va = a.name; vb = b.name; break;
          case 'type':   va = a.type; vb = b.type; break;
          case 'rarity': va = rarityRank(a.rarity); vb = rarityRank(b.rarity); break;
          case 'hp':     va = a.hp; vb = b.hp; break;
          case 'speed':  va = a.speed; vb = b.speed; break;
          case 'attack': va = a.stats.attack; vb = b.stats.attack; break;
          case 'magic':  va = a.stats.magic; vb = b.stats.magic; break;
        }
        if (va < vb) return state.dir === 'asc' ? -1 : 1;
        if (va > vb) return state.dir === 'asc' ? 1 : -1;
        return 0;
      });

      $('#catsBody').innerHTML = rows.length === 0
        ? `<tr><td colspan="8"><div class="empty-result">No cats match those filters.</div></td></tr>`
        : rows.map(c => `
          <tr>
            <td><a href="/cats/${esc(c.id)}/" class="row-link">${spriteMini(c)} ${esc(c.name)}</a></td>
            <td>${tag(c.type, c.type)}</td>
            <td>${tag(c.rarity, c.rarity)}</td>
            <td class="num">${c.hp}</td>
            <td class="num">${c.speed}</td>
            <td class="num">${c.stats.attack}</td>
            <td class="num">${c.stats.magic}</td>
            <td>${(c.traits || []).map(t => tag(t)).join(' ')}</td>
          </tr>
        `).join('');

      $('#resultCount').textContent = `${rows.length} of ${legacy.length} older profiles`;
      document.querySelectorAll('#catsToolbar [data-f="type"]').forEach(b => b.classList.toggle('active', b.dataset.v === state.type));
      document.querySelectorAll('#catsToolbar [data-f="rarity"]').forEach(b => b.classList.toggle('active', b.dataset.v === state.rarity));
      document.querySelectorAll('th.sortable').forEach(th => {
        th.classList.toggle('sorted', th.dataset.sort === state.sort);
        const arr = th.querySelector('.sort-arrow');
        if (arr) arr.textContent = th.dataset.sort === state.sort ? (state.dir === 'asc' ? '↑' : '↓') : '↕';
      });
    }

    document.querySelectorAll('#catsToolbar [data-f="type"]').forEach(b => {
      b.onclick = () => { state.type = b.dataset.v; applyAndRender(); };
    });
    document.querySelectorAll('#catsToolbar [data-f="rarity"]').forEach(b => {
      b.onclick = () => { state.rarity = b.dataset.v; applyAndRender(); };
    });
    const si = $('#catsToolbar input.filter-search');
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
    const state = loadState(stateKey, { type: 'all', search: '', sort: 'name', dir: 'asc' });
    const types = ['all', 'reviewed', 'unverified'];
    const reviewed = a => Boolean(a.lastUpdated && a.sources?.length);
    state.sort = 'name';
    if (!types.includes(state.type)) state.type = 'all';

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Abilities</h1>
        <div class="breadcrumb">Home / Abilities</div>
        <p>Compare <a href="/abilities/gust/">Gust pushes</a> and <a href="/abilities/tail-whip/">Tail Whip lines</a>, count <a href="/abilities/fireball/">Fire Blast damage</a> or plan a <a href="/abilities/shadow-step/">Shadowstep escape</a>. This partial list keeps unverified names separate from reviewed guides.</p>

        <div class="toolbar" id="abilTb">
          <div class="filter-group">
            <span class="filter-label">Status</span>
            ${types.map(t => `<button data-f="type" data-v="${esc(t)}">${esc(titleCase(t))}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" aria-label="Filter abilities by name" placeholder="Filter by name…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="abilCount"></span>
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
      document.querySelectorAll('#abilTb [data-f="type"]').forEach(b => b.classList.toggle('active', b.dataset.v === state.type));
      document.querySelectorAll('th.sortable').forEach(th => {
        th.classList.toggle('sorted', th.dataset.sort === state.sort);
        const arr = th.querySelector('.sort-arrow');
        if (arr) arr.textContent = th.dataset.sort === state.sort ? (state.dir === 'asc' ? '↑' : '↓') : '↕';
      });
    }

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
        <p>Reviewed <time datetime="${esc(a.lastUpdated)}">${esc(a.lastUpdated)}</time>. The worked examples use hypothetical positions and unmodified values.</p>
        <ul>${a.sources.map(s => `<li><a href="${esc(s.url)}">${esc(s.label)}</a> &middot; ${esc(s.site)}</li>`).join('')}</ul>
        <p><a href="/contact/">Report a correction</a> with your game version and the tooltip you see.</p>
      </article>
      ${adSlot('in-article')}`;
  }

  /* ============================================================
     ITEMS
     ============================================================ */
  function renderItemsList() {
    const stateKey = 'items-filters';
    const state = loadState(stateKey, { slot: 'all', rarity: 'all', search: '', sort: 'name', dir: 'asc' });

    const slots = ['all', ...new Set(D.items.map(i => i.slot))];

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Items</h1>
        <div class="breadcrumb">Home / Items</div>
        <p>Open <a href="/items/catnip/">Small Catnip Baggy</a> to compare mana gains or <a href="/items/tide-charm/">Water Feeder</a> to check Burn timing.</p>
        <p class="callout warn">Only those two guides have been checked. The other item names, effects and rarities in this list are unverified.</p>

        <div class="toolbar" id="itemsTb">
          <div class="filter-group">
            <span class="filter-label">Slot</span>
            ${slots.map(s => `<button data-f="slot" data-v="${s}">${titleCase(s)}</button>`).join('')}
          </div>
          <div class="filter-group">
            <span class="filter-label">Rarity</span>
            ${['all','common','uncommon','rare','epic','legendary'].map(t => `<button data-f="rarity" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" placeholder="Filter by name…" data-f="search" value="${esc(state.search)}">
          <span class="result-count" id="itemsCount"></span>
        </div>

        <div style="overflow-x:auto" tabindex="0" role="region" aria-label="Item list"><table class="data">
          <thead><tr>
            <th class="sortable" data-sort="name">Name</th>
            <th class="sortable" data-sort="slot">Slot</th>
            <th class="sortable" data-sort="rarity">Rarity</th>
            <th>Effects</th>
          </tr></thead>
          <tbody id="itemsBody"></tbody>
        </table></div>
      </div>
      ${adSlot('in-article')}
    `;

    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.items.slice();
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
        : rows.map(i => `
          <tr>
            <td><a href="/items/${esc(i.id)}/" class="row-link">${esc(i.name)}</a></td>
            <td>${tag(i.slot)}</td>
            <td>${tag(i.rarity, i.rarity)}</td>
            <td>${(i.effects || []).map(e => `<span class="chip">${esc(e)}</span>`).join(' ')}</td>
          </tr>
        `).join('');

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
        <h2>Battle examples</h2>
        <div class="cards">
          ${D.enemies.filter(e => e.example).map(e => `
            <a class="card" href="/enemies/${esc(e.id)}/">
              <h4>${esc(e.name)} · ${esc(e.example.topic)}</h4>
              <p>${esc(e.example.summary)}</p>
            </a>`).join('')}
        </div>
        <h2>Older profiles awaiting review</h2>
        <p class="callout warn">The enemy names, stats and locations in this table are unverified. Check your in-game tooltip before planning a fight.</p>
        <div style="overflow-x:auto" tabindex="0" role="region" aria-label="Unverified enemy profiles">
        <table class="data">
          <thead><tr>
            <th>Enemy</th><th>Type</th><th class="num">HP</th><th class="num">Speed</th><th>Threat</th><th>Found in</th>
          </tr></thead>
          <tbody>
            ${D.enemies.filter(e => !e.example).map(e => `
              <tr>
                <td><a href="/enemies/${esc(e.id)}/" class="row-link">${esc(e.name)}</a></td>
                <td>${tag(e.type, e.type)}</td>
                <td class="num">${e.hp}</td>
                <td class="num">${e.speed}</td>
                <td>${tag(e.threat, e.threat === 'boss' ? 'legendary' : (e.threat === 'high' ? 'epic' : (e.threat === 'medium' ? 'uncommon' : 'common')))}</td>
                <td>${(e.locations || []).map(l => {
                  const loc = lookupLocation(l);
                  return loc ? `<a href="/locations/${esc(loc.id)}/">${esc(loc.name)}</a>` : esc(l);
                }).join(', ')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderEnemyDetail(id) {
    const e = lookupEnemy(id);
    if (!e) return render404(id);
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
        <h2>Tutorial</h2>
        <div class="cards">
          ${D.locations.filter(l => l.example).map(l => `
            <a class="card" href="/locations/${esc(l.id)}/">
              <h4>${esc(l.name)} · ${esc(l.example.topic)}</h4>
              <p>${esc(l.example.summary)}</p>
            </a>
          `).join('')}
        </div>
        <h2>Older descriptions awaiting review</h2>
        <p class="callout warn">The location names, routes and difficulty labels below are unverified. Check the map in your game.</p>
        <div class="cards">
          ${D.locations.filter(l => !l.example).map(l => `
            <a class="card" href="/locations/${esc(l.id)}/">
              ${media(l.image, l.name)}
              <h4>${esc(l.name)} ${tag(l.tier, l.tier === 'high' ? 'epic' : (l.tier === 'mid' ? 'rare' : (l.tier === 'low' ? 'uncommon' : 'common')))}</h4>
              <p>${esc(l.description.slice(0, 100))}…</p>
            </a>
          `).join('')}
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderLocationDetail(id) {
    const l = lookupLocation(id);
    if (!l) return render404(id);
    if (l.example) return renderBattleExample(l.example, l.name + ' · ' + l.example.topic, 'Locations', 'locations');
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
            return en ? `<a class="chip" href="/enemies/${esc(en.id)}/">${esc(en.name)} ${tag(en.threat)}</a>` : '';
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
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Classes</h1>
        <div class="breadcrumb">Home / Classes</div>
        <p>Class role guide for building teams and long-term bloodlines. Mewgenics has many class/skill combinations; these pages focus on practical planning.</p>
        <div class="cards">
          ${(D.classes || []).map(c => `
            <a class="card" href="/classes/${esc(c.id)}/">
              ${media(c.image, c.name)}
              <h4>${esc(c.name)} ${tag(c.difficulty)}</h4>
              <p><strong>${esc(c.role)}</strong></p>
              <p>${esc(c.summary)}</p>
            </a>
          `).join('')}
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderClassDetail(id) {
    const c = lookupClass(id);
    if (!c) return render404(id);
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
        <p>Mutations are inheritable body changes that can alter stats, skills, utility, or combat behavior. Many are tradeoffs; the best ones improve a class plan without damaging its key stat.</p>
        <table class="data">
          <thead><tr><th>Mutation</th><th>Body part</th><th>Type</th><th>Effect</th></tr></thead>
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
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/mutations/">Mutations</a> / ${esc(m.name)}</div>
        <h1>${esc(m.name)} ${tag(m.polarity)}</h1>
        <p><strong>Body part:</strong> ${esc(m.part)}</p>
        <p><strong>Effect:</strong> ${esc(m.effect)}</p>
        <div class="callout tip"><strong>Breeding note:</strong> ${esc(m.notes)}</div>
        <p>Mutation value depends on class role. A speed penalty may be acceptable on a Tank but disastrous on a Thief or Hunter.</p>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderBiomesList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Biomes &amp; Routes</h1>
        <div class="breadcrumb">Home / Biomes</div>
        <p>Route planning matters because each biome pressures different parts of your team and bloodline.</p>
        <div class="cards">
          ${(D.biomes || []).map(b => `
            <a class="card" href="/biomes/${esc(b.id)}/">
              ${media(b.image, b.name)}
              <h4>${esc(b.name)} ${tag(b.tier)}</h4>
              <p>${esc(b.plan)}</p>
            </a>`).join('')}
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderBiomeDetail(id) {
    const b = lookupBiome(id);
    if (!b) return render404(id);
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
      <div class="page">
        <h1>Gene Index</h1>
        <div class="breadcrumb">Home / Genes</div>
        <p>Every gene tracked by the breeding system. See <a href="/genetics/">Genetics</a> for inheritance rules and <a href="/breeding/">Breeding</a> for how to combine them.</p>
        <table class="data">
          <thead><tr>
            <th>Gene</th><th>Dominant</th><th>Recessive</th><th>Effect</th>
          </tr></thead>
          <tbody>
            ${D.genes.map(g => `
              <tr>
                <td><strong>${esc(g.name)}</strong></td>
                <td>${esc(g.dominant)}</td>
                <td>${esc(g.recessive)}</td>
                <td>${esc(g.effect)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderStrategiesList() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Strategies &amp; Builds</h1>
        <div class="breadcrumb">Home / Strategies</div>
        <p>Start with <a href="/strategies/burn-stack/">Burn Stack</a> or <a href="/strategies/shadow-flank/">Shadow Flank</a> for a worked example. Other team suggestions still need verification. <a href="/contact/">Report a correction</a> with your game version.</p>
        <div class="cards">
          ${D.strategies.map(s => `
            <a class="card" href="/strategies/${esc(s.id)}/">
              <h4>${esc(s.title)}</h4>
              <p>${esc(s.summary)}</p>
              <div style="margin-top:8px;">${(s.tags || []).map(t => tag(t)).join(' ')}</div>
            </a>
          `).join('')}
        </div>
      </div>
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
        <p>Check your branch before following a guide. These selected notes cover the launch and specific beta releases. A beta change may not apply to your main save.</p>
        ${D.patches.map(p => `
          <div class="patch">
            <div class="patch-meta"><span class="ver">${esc(p.version)}</span><span>${esc(p.date)}</span></div>
            <ul>${p.changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
            ${p.source ? `<p><a href="${esc(p.source)}">Developer announcement on Steam &rarr;</a></p>` : ''}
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
          <p><strong>GameWikiHub Mewgenics Wiki</strong> is an unofficial fan-made guide for players who want quick access to Mewgenics mechanics, cat data, genes, abilities, items, enemies, locations, patch notes, and strategies.</p>
          <p>This site is built and maintained as a static community resource. It is not affiliated with, endorsed by, or sponsored by the creators, publishers, or rights holders of Mewgenics.</p>
          <h3>Purpose</h3>
          <p>The goal of this wiki is to organize gameplay information in a clean, fast, and searchable format so players can learn mechanics, compare entries, and plan builds more easily.</p>
          <h3>Content accuracy</h3>
          <p>Game information can change across updates. Patch changes, balance updates, and community discoveries may make older pages incomplete. Use the Contact page to report corrections or suggest improvements.</p>
          <h3>Advertising</h3>
          <p>This site may display advertising to help cover hosting, domain, maintenance, and content-production costs. Ads should be placed in a way that does not block core wiki content.</p>
        `
      },
      'privacy-policy': {
        title: 'Privacy Policy',
        crumb: 'Privacy Policy',
        body: `
          <p><strong>Effective date:</strong> May 8, 2026</p>
          <p>This Privacy Policy explains how GameWikiHub Mewgenics Wiki handles basic information when you visit this website.</p>
          <h3>Information we collect</h3>
          <p>This site is a static wiki and does not require user accounts. We do not intentionally collect names, passwords, payment information, or private account details from visitors.</p>
          <p>Basic technical information may be processed automatically by hosting, security, analytics, and advertising providers. This can include IP address, browser type, device type, pages visited, referring pages, approximate location, and timestamps.</p>
          <h3>Cookies and local storage</h3>
          <p>The site may use browser storage such as <code>localStorage</code> to remember interface preferences, such as table filters. Third-party services such as analytics or advertising providers may use cookies or similar technologies according to their own policies.</p>
          <h3>Analytics</h3>
          <p>We may use analytics tools to understand site traffic, popular pages, search behavior, and technical issues. Analytics data is used to improve the site and prioritize wiki content.</p>
          <h3>Advertising</h3>
          <p>This site may use Google AdSense or other advertising providers. Advertising partners may use cookies or similar technologies to serve ads, measure ad performance, prevent fraud, and personalize or limit advertising depending on user settings and applicable law.</p>
          <p>You can learn more about how Google uses information from sites and apps that use its services by visiting Google's privacy and advertising documentation.</p>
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
    (D.genes || []).forEach(g      => index.push({ title: g.name, sub: 'Gene',     href: '/genes' }));
    (D.strategies || []).forEach(s => index.push({ title: s.title, sub: 'Strategy', href: '/strategies/' + s.id }));
    (D.guides || []).forEach(g => index.push({ title: g.title, sub: 'Guide', href: '/guides/' + g.id }));
    (D.patches || []).forEach(p    => index.push({ title: 'Patch ' + p.version, sub: 'Patch', href: '/patches' }));
    Object.entries(D.pages || {}).forEach(([k, v]) => index.push({ title: v.title, sub: 'Page', href: '/' + k }));
    index.push({ title: 'About GameWikiHub Mewgenics Wiki', sub: 'Site Info', href: '/about' });
    index.push({ title: 'Privacy Policy', sub: 'Site Info', href: '/privacy-policy' });
    index.push({ title: 'Contact', sub: 'Site Info', href: '/contact' });
    return index;
  }

  const searchIndex = buildSearchIndex();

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

    setTimeout(loadAds, 100);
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
})();
