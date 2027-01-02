'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const BASE_URL = 'https://mewgenics.gamewikihub.com';
const APP = require.resolve('./js/app.js');

function mkEl() {
  return {
    _html: '',
    _text: '',
    value: '',
    dataset: {},
    style: {},
    attributes: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {},
    querySelector() { return mkEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    closest() { return null; },
    focus() {},
    blur() {}
  };
}

const els = {};
['siteHeader', 'main', 'leftNav', 'rightNav', 'siteFooter', 'searchInput', 'searchResults', 'menuToggle'].forEach((id) => {
  els[id] = mkEl();
});

function elById(id) {
  if (!els[id]) els[id] = mkEl();
  return els[id];
}

function querySelector(selector) {
  if (typeof selector === 'string' && selector.startsWith('#')) {
    const id = selector.slice(1).split(/\s|\.|\[/)[0];
    return elById(id);
  }
  return mkEl();
}

let CURRENT = '/';
global.document = {
  getElementById: (id) => elById(id),
  querySelector,
  querySelectorAll: () => [],
  createElement: () => mkEl(),
  addEventListener() {},
  get activeElement() { return mkEl(); }
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.history = { pushState() {} };
global.location = {
  get pathname() { return CURRENT; },
  origin: BASE_URL
};
global.window = { addEventListener() {}, scrollTo() {}, adsbygoogle: null };
global.URL = URL;
global.setTimeout = (fn) => fn();

require('./js/partials/header.js');
require('./js/partials/sidebar.js');
require('./js/partials/footer.js');
require('./js/layout.js');
require('./js/data.js');
global.window.WikiData = window.WikiData;
const D = window.WikiData;

function escText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escAttr(s) {
  return escText(s).replace(/"/g, '&quot;');
}

function stripTags(s) {
  return String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function renderRoute(route) {
  CURRENT = route;
  delete require.cache[APP];
  Object.keys(els).forEach((id) => {
    els[id]._html = '';
    els[id]._text = '';
    els[id].value = '';
  });
  require('./js/app.js');
  return {
    header: els.siteHeader._html,
    main: injectDynamicFragments(els.main._html),
    left: els.leftNav._html,
    right: els.rightNav._html,
    footer: els.siteFooter._html
  };
}

function injectDynamicFragments(html) {
  Object.entries(els).forEach(([id, el]) => {
    if (['siteHeader', 'main', 'leftNav', 'rightNav', 'siteFooter', 'searchInput', 'searchResults', 'menuToggle'].includes(id)) return;
    const content = el._html || escText(el._text || '');
    if (!content) return;
    const pattern = new RegExp(`(<([a-zA-Z0-9-]+)\\b[^>]*\\bid="${id}"[^>]*>)[\\s\\S]*?(<\\/\\2>)`, 'g');
    html = html.replace(pattern, `$1${content}$3`);
  });
  return html;
}

function routeInfo(route) {
  const clean = route.replace(/\/$/, '') || '/';
  const lists = {
    '/': ['Mewgenics Wiki - Burn Timing, Beginner Guide and Breeding Log', 'Will Burning Paws stop an enemy before its turn? Compare two targets, plan your first adventure and record kitten stats in the Mewgenics breeding log.'],
    '/getting-started': ["Getting Started in Mewgenics | Your First Trip Home", "Choose who stays home, decide which equipment to bring and make space for loot before ending the day in Mewgenics."],
    '/genetics': ["Mewgenics Genetics | Which Parent Should You Choose?", "Compare two possible parents by starting stats. See why a shared Strength value can improve the odds of getting both Strength and Dexterity in a kitten."],
    '/breeding': ["Mewgenics Breeding | Why a Room Produces No Kittens", "Check the Idol of Chastity, room crowding and the pool of eligible parents before changing furniture in Mewgenics."],
    '/combat': ['Mewgenics Combat | Turn order and mana timing', 'Compare two Speed values, plan around tied initiative and check if spending mana now leaves enough to cast on your next turn.'],
    '/cats': ['Mewgenics Cats - Kitten Stats and Battle Examples', 'Compare kitten Strength with both parents using a worked breeding log. Find examples for mana, attack timing, healing and status effects in battle.'],
    '/abilities': ['Mewgenics Abilities and Tail Whip Practice', 'Pick targets on a Tail Whip grid, check base and upgraded damage, and compare Gust, Fire Blast, Shadowstep and enemy actions.'],
    '/items': ['Items - Mewgenics Wiki', 'Compare Spiked Collar contact damage, Radar Dish targeting, Water Feeder timing and Catnip mana gains. Filter equipment by name, slot or rarity. Unverified names have no stats here.'],
    '/enemies': ['Mewgenics Enemies and Trample Routes', 'Choose a Trample route around large enemies and knockback immunity. Compare examples for Lil’ Rat, Raven, Boomer, Shade Cat and Dybbuk.'],
    '/locations': ['Mewgenics Locations | The Path and Sealed Crypt', 'Choose how to get past Butch on The Path and work out how many successful bashes remain from the Sealed Crypt door description.'],
    '/classes': ['Mewgenics classes | Compare six collars and basic attacks', 'Compare four starting collars with Thief and Druid. See each stat change, plan a first attack and check how a Tank and Druid swap affects maximum HP.'],
    '/mutations': ['Mutations - Mewgenics Wiki', 'Compare mutation slots, stat changes and conditional effects, including Extra Paw, horn types and rerolls.'],
    '/biomes': ['Biomes - Mewgenics Wiki', 'Find the route through Sewers or Junkyard. Check which Act 1 chapter you still need to complete to unlock the Desert.'],
    '/status': ['Status effects and timing - Mewgenics Wiki', 'Compare Burn, Poison and Bleed at 3 HP. Look up trigger timing, stack changes, movement restrictions and defensive effects.'],
    '/genes': ['Mewgenics gene index | Check kitten stats and parts', 'Compare starting Speed with both parents. Check room Stimulation, inherited parts and what to do when a kitten’s stats differ.'],
    '/strategies': ['Mewgenics Battle Strategies | Burn, Marked and Turn Order', 'Will Burn finish an enemy before it acts? Compare two HP totals, then choose a battle example for Gust, Shadow, Push Attack or Marked.'],
    '/guides': ['Mewgenics Strategy Guides - Mewgenics Wiki', 'Choose a first adventure, plan a team, budget Food for two nights or compare inherited stats and mutations in Mewgenics.'],
    '/patches': ['Mewgenics Patch Notes | Steam release and Butch Jobs beta', 'Check your Mewgenics version before changing branches. Compare kitten limits, Bottle Cap priority, shop odds and save compatibility in the Butch Jobs beta.'],
    '/about': ['About - Mewgenics Wiki', 'About this unofficial GameWikiHub Mewgenics wiki.'],
    '/privacy-policy': ['Privacy Policy - Mewgenics Wiki', 'Privacy policy for GameWikiHub Mewgenics Wiki.'],
    '/contact': ['Contact - Mewgenics Wiki', 'Contact information for corrections, removals, and wiki suggestions.']
  };
  if (lists[clean]) return lists[clean];

  const [section, id] = clean.split('/').filter(Boolean);
  const maps = {
    cats: ['cats', 'name', 'lore'],
    abilities: ['abilities', 'name', 'description'],
    items: ['items', 'name', 'effect'],
    enemies: ['enemies', 'name', 'description'],
    locations: ['locations', 'name', 'description'],
    classes: ['classes', 'name', 'description'],
    mutations: ['mutations', 'name', 'effect'],
    biomes: ['biomes', 'name', 'plan'],
    strategies: ['strategies', 'title', 'summary']
  };
  if (section === 'guides') {
    const guide = (D.guides || []).find((x) => x.id === id);
    if (guide) return [`${guide.title} - Mewgenics Wiki`, guide.summary || guide.title];
  }
  const spec = maps[section];
  if (spec) {
    const item = (D[spec[0]] || []).find((x) => x.id === id);
    if (section === 'classes' && item?.guide) return [item.guide.title + ' - Mewgenics Wiki', item.summary];
    if (['cats', 'enemies', 'items', 'locations', 'biomes'].includes(section) && item?.example) {
      return [`${item.example.subject || item.name} · ${item.example.topic} - Mewgenics Wiki`, item.example.summary];
    }
    if (section === 'enemies' && item?.correction) return [item.name + ' (unverified) - Mewgenics Wiki', item.correction.heading + ' The old stats and drops have been withdrawn.'];
    if (section === 'biomes' && item?.correction) return [item.name + ' (unverified) - Mewgenics Wiki', item.plan];
    if (section === 'locations' && item?.correction) return [item.name + ' (unverified) - Mewgenics Wiki', item.description];
    if (section === 'items' && item?.correction) return [item.name + ' (unverified) - Mewgenics Wiki', item.correction.more ? item.correction.heading + ' The earlier drop claim has been withdrawn.' : item.correction.heading + '. The earlier drop claim has been withdrawn.'];
    if (section === 'mutations' && id === 'rat-tail') return ['Rat Tail Mutation or Trinket? - Mewgenics Wiki', item.effect];
    if (section === 'abilities' && id === 'bless') return ['Bless: Cherubim or Damage Up? - Mewgenics Wiki', item.description];
    if (section === 'abilities' && item && !(item.lastUpdated && item.sources?.length)) {
      return [`${item.name} (unverified) - Mewgenics Wiki`, `The ${item.name} entry is unverified. Check your current in-game tooltip before relying on its effects.`];
    }
    if (item) return [`${item[spec[1]]} - Mewgenics Wiki`, item[spec[2]] || item[spec[1]]];
  }
  return ['Mewgenics Wiki', 'Unofficial Mewgenics wiki.'];
}

function publicUrl(route) {
  return BASE_URL + (route.endsWith('/') || route.endsWith('.html') ? route : route + '/');
}

function headBlock(route) {
  const [title, descriptionRaw] = routeInfo(route);
  const description = String(descriptionRaw || '').slice(0, 160);
  const canonical = publicUrl(route);
  return [
    `<title>${escText(title)}</title>`,
    `<meta name="description" content="${escAttr(description)}" />`,
    ...(D.correctionRoutes.has(route) ? ['<meta name="robots" content="noindex, follow" />'] : []),
    `<link rel="canonical" href="${escAttr(canonical)}" />`,
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    `<meta property="og:site_name" content="Mewgenics Wiki" />`,
    `<meta property="og:title" content="${escAttr(title)}" />`,
    `<meta property="og:description" content="${escAttr(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escAttr(canonical)}" />`,
    `<meta property="og:image" content="${BASE_URL}/assets/images/game/screenshots/library-hero.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(title)}" />`,
    `<meta name="twitter:description" content="${escAttr(description)}" />`
  ].join('\n    ');
}

// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

function buildPage(template, route) {
  const rendered = renderRoute(route);
  // The homepage doubles as the shell. Restore the ordinary script position
  // before applying each route's rules, including on subsequent builds.
  const decision = '<link rel="stylesheet" href="/css/decisions.css" />';
  const loader = `<script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1319817671788428"
      crossorigin="anonymous"
    ></script>`;
  template = template.replace(/\r\n/g, '\n').replace(decision, loader);
  // The homepage is also the shared template. Keep its static content visible throughout hydration.
  template = template.replace(/<body(?: class="site-loading")?>/, route === '/' ? '<body>' : '<body class="site-loading">');
  template = template.replace(/  <style id="home-controls">[\s\S]*?<\/style>\n  /, '');
  if (route === '/') template = template.replace('</head>', `  <style id="home-controls">
      body:not(.controls-ready) #siteHeader :is(.search, .menu-toggle) { display: none; }
    </style>
  </head>`);
  if (['/', '/cats', '/abilities', '/enemies'].includes(route)) template = template.replace(loader, decision);
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    html = html.replace('</body>', '  <script defer src="/js/hub-news.js"></script>\n  </body>');
  }
  if (route === '/guides/genetics-guide') {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/breeding-log.css" />\n  </head>');
    html = html.replace('</body>', '  <script defer src="/js/breeding-log.js"></script>\n  </body>');
  }
  if ((route === '/mutations' || (route.startsWith('/mutations/') && route !== '/mutations/rat-tail')) || D.correctionRoutes.has(route) || ['/items/ember-charm', '/items/phoenix-feather', '/biomes/crypts', '/locations/ember-wastes', '/enemies/sand-wyrm', '/locations/garden', '/enemies/tree-husk', '/enemies/moss-pup', '/items/iron-collar', '/items/mossy-cloak', '/locations/old-forest', '/about', '/privacy-policy', '/contact', '/guides/genetics-guide', '/abilities/bless', '/cats/sir-whiskers', '/items/cursed-idol', '/items/gravekeeper-mask'].includes(route) ||
      (route.startsWith('/abilities/') && !D.abilities.find(a => a.id === route.slice(11))?.sources?.length)) {
    html = html.replace(/<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/, '');
  }
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>\s*/g, '');
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\s*/g, '');
  html = html.replace(/<link\s+rel="alternate"\s+type="application\/rss\+xml"[^>]*\/>\s*/g, '');
  html = html.replace(/<meta\s+property="og:[^"]+"\s+content="[^"]*"\s*\/>\s*/g, '');
  html = html.replace(/<meta\s+name="twitter:[^"]+"\s+content="[^"]*"\s*\/>\s*/g, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/, headBlock(route));
  html = html.replace(/<header class="site"(?: id="siteHeader")?>[\s\S]*?<\/header>/, '<header class="site" id="siteHeader">' + rendered.header + '</header>');
  html = html.replace(/<aside class="left" id="leftNav">[\s\S]*?<\/aside>/, '<aside class="left" id="leftNav">' + rendered.left + '</aside>');
  html = html.replace(/<aside class="right" id="rightNav">[\s\S]*?<\/aside>/, '<aside class="right" id="rightNav">' + rendered.right + '</aside>');
  html = html.replace(/<main id="main">[\s\S]*?<\/main>/, '<main id="main">' + rendered.main + '</main>');
  html = html.replace(/<footer class="site"(?: id="siteFooter")?>[\s\S]*?<\/footer>/, '<footer class="site" id="siteFooter">' + rendered.footer + '</footer>');
  return directPageLinks(html).replace(/[ \t]+$/gm, '');
}

function routes() {
  return ['/', '/getting-started', '/genetics', '/breeding', '/combat', '/cats', '/abilities', '/items', '/enemies', '/locations', '/classes', '/mutations', '/biomes', '/status', '/genes', '/strategies', '/patches', '/about', '/privacy-policy', '/contact']
    .concat(D.cats.map((x) => '/cats/' + x.id))
    .concat(D.abilities.map((x) => '/abilities/' + x.id))
    .concat(D.items.map((x) => '/items/' + x.id))
    .concat(D.enemies.map((x) => '/enemies/' + x.id))
    .concat(D.locations.map((x) => '/locations/' + x.id))
    .concat((D.classes || []).map((x) => '/classes/' + x.id))
    .concat((D.mutations || []).map((x) => '/mutations/' + x.id))
    .concat((D.biomes || []).map((x) => '/biomes/' + x.id))
    .concat((D.strategies || []).map((x) => '/strategies/' + x.id))
    .concat(['/guides'])
    .concat((D.guides || []).map((x) => '/guides/' + x.id));
}

function outPath(route) {
  return route === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, route.replace(/^\//, ''), 'index.html');
}

function writeSitemap(allRoutes) {
  // Keep the previous publication date unless the article itself changed.
  const updated = new Set(['/', '/patches', '/contact', '/abilities', ...D.abilities.map(a => '/abilities/' + a.id),
    '/enemies', '/locations/ember-wastes',
    '/locations', '/locations/backyard', '/locations/garden', '/locations/old-forest', '/items/catnip', '/items/spiked-collar',
    '/enemies/rat', '/enemies/moss-pup', '/cats/box',
    '/status', '/strategies/burn-stack', '/guides/beginner-guide', '/guides/genetics-guide', '/guides', '/cats/sprinkles', '/items/tide-charm', '/items', '/enemies/fire-imp',
    '/cats', '/cats/mossback', '/cats/oracle', '/cats/mittens', '/cats/biscuit', '/strategies', '/strategies/shadow-flank', '/cats/tornado', '/cats/phantom', '/cats/rustback', '/cats/goldie', '/cats/midnight', '/cats/sir-whiskers']);
  const revised = new Set(['/biomes/alley','/biomes/sewer','/biomes/junkyard','/biomes/caves','/biomes/desert', '/items/spiked-collar', '/privacy-policy', '/biomes/graveyard', '/items/ember-charm', '/items/phoenix-feather', '/biomes', '/biomes/crypts', '/locations/ember-wastes', '/enemies/sand-wyrm', '/locations/garden', '/enemies/tree-husk', '/enemies/moss-pup', '/items/iron-collar', '/items/mossy-cloak', '/locations/old-forest', '/locations', '/items/cursed-idol', '/items/gravekeeper-mask', '/items', '/mutations/rat-tail', '/mutations', '/abilities/bless', '/abilities', '/guides/genetics-guide', '/strategies', '/strategies/mark-and-execute', '/strategies/rooted-tank',
    '/items', '/items/whisker-of-the-empress', '/enemies', '/enemies/crypt-king',
    '/locations', '/locations/sunken-crypt', '/cats', '/cats/rustback',
    '/enemies/rat', '/enemies/cursed-crow', '/enemies/ghost-cat']);
  const urls = allRoutes.map((route) => {
    const depth = route.split('/').filter(Boolean).length;
    const loc = publicUrl(route);
    const priority = route === '/' ? '1.0' : depth === 1 ? '0.8' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${route === '/' ? '2027-01-01' : ['/cats', '/abilities', '/enemies'].includes(route) ? '2026-12-31' : ['/classes/hunter', '/classes/mage', '/classes/thief', '/strategies', '/guides/team-building'].includes(route) ? '2026-12-30' : ['/about', '/privacy-policy'].includes(route) ? '2026-12-28' : (['/genes', '/classes', '/classes/tank', '/classes/druid', '/classes/fighter', '/mutations', '/guides', '/guides/mutations-guide', '/locations', '/patches', '/breeding', '/genetics', '/combat', '/getting-started'].includes(route) || (route.startsWith('/mutations/') && route !== '/mutations/rat-tail')) ? '2026-12-21' : revised.has(route) ? '2026-12-18' : updated.has(route) ? '2026-12-17' : '2026-06-03'}</lastmod>\n    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}

function run() {
  const template = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const allRoutes = routes();
  allRoutes.forEach((route) => {
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, buildPage(template, route)), 'utf8');
  });
  for (const route of D.correctionRoutes) {
    if (!allRoutes.includes(route)) throw new Error('Unknown correction route ' + route);
  }
  if (D.searchIndex.some(row => D.correctionRoutes.has(row.href.replace(/\/$/, '')))) {
    throw new Error('Correction notice in search index');
  }
  writeSitemap(allRoutes.filter(route => !D.correctionRoutes.has(route)));
  console.log('Static prerender complete: ' + allRoutes.length + ' HTML files generated.');
}

run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "biomes/alley/index.html": [
      [
        "https://mewgenics.gamewikihub.com/biomes/junkyard/",
        "Compare glass and creep in the Junkyard"
      ],
      [
        "https://mewgenics.gamewikihub.com/biomes/sewer/",
        "Check water movement and harpoon traps in the Sewers"
      ]
    ],
    "biomes/caves/index.html": [
      [
        "https://mewgenics.gamewikihub.com/biomes/desert/",
        "Decide when to buy water in the Desert"
      ]
    ],
    "biomes/junkyard/index.html": [
      [
        "https://mewgenics.gamewikihub.com/biomes/caves/",
        "Plan around web traps in the Caves"
      ]
    ],
    "cats/box/index.html": [
      [
        "https://mewgenics.gamewikihub.com/abilities/bless/",
        "Compare Bless effects"
      ]
    ],
    "classes/fighter/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/extra-paw/",
        "Check the Extra Paw mutation"
      ]
    ],
    "classes/hunter/index.html": [
      [
        "https://mewgenics.gamewikihub.com/cats/oracle/",
        "See when to cast Marked in the Oracle example"
      ]
    ],
    "classes/mage/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/exposed-brain/",
        "Examine the Exposed Brain mutation"
      ],
      [
        "https://mewgenics.gamewikihub.com/mutations/one-eye/",
        "Weigh the cost of a miss with Cyclops"
      ]
    ],
    "classes/tank/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/ram-horns/",
        "Check Ram Horns knockback and Shield"
      ]
    ],
    "combat/index.html": [
      [
        "https://mewgenics.gamewikihub.com/cats/box/",
        "Check which hits get through Holy Shield"
      ]
    ],
    "guides/team-building/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/mouth-reroll/",
        "Plan level-up rerolls with Clown Lips"
      ]
    ],
    "items/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/cursed-item-tail/",
        "Check when Mr. Worm lets you remove cursed equipment"
      ],
      [
        "https://mewgenics.gamewikihub.com/mutations/rat-tail/",
        "Tell the Rat Tail mutation from the trinket"
      ]
    ],
    "mutations/deer-horns/index.html": [
      [
        "https://mewgenics.gamewikihub.com/mutations/thorns/",
        "Compare Thorn Tail and Deer Horns"
      ]
    ],
    "mutations/thorns/index.html": [
      [
        "https://mewgenics.gamewikihub.com/items/spiked-collar/",
        "Check how Spiked Collar contact damage works"
      ]
    ],
    "status/index.html": [
      [
        "https://mewgenics.gamewikihub.com/cats/midnight/",
        "Count Bleed damage across two rounds"
      ]
    ],
    "strategies/burn-stack/index.html": [
      [
        "https://mewgenics.gamewikihub.com/classes/mage/",
        "Budget Mage mana for ranged attacks"
      ]
    ],
    "strategies/mark-and-execute/index.html": [
      [
        "https://mewgenics.gamewikihub.com/cats/goldie/",
        "Judge critical hit reliability with Goldie"
      ],
      [
        "https://mewgenics.gamewikihub.com/classes/hunter/",
        "Check Hunter range and shot choices"
      ]
    ],
    "strategies/rooted-tank/index.html": [
      [
        "https://mewgenics.gamewikihub.com/classes/tank/",
        "Position a Tank for Push Attack"
      ],
      [
        "https://mewgenics.gamewikihub.com/mutations/turtle-tail/",
        "Distinguish Turtle Bod from Turtle Head"
      ]
    ],
    "strategies/shadow-flank/index.html": [
      [
        "https://mewgenics.gamewikihub.com/classes/thief/",
        "Compare Nail Throw and Shank positioning"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;box-sizing:border-box;width:min(66rem,92%);margin:2.25rem auto 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45;background:#f9edcf;color:#241c14"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    const marker = '<footer class="site"';
    if (doc.split(marker).length !== 2) throw new Error('Missing navigation anchor in ' + name);
    fs.writeFileSync(file, doc.replace(marker, () => nav + '\n' + marker));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/guides/genetics-guide": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=mewgenics.guides.genetics-guide,mewgenics.classes.fighter,mewgenics.classes.hunter\">Next kitten in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Log starting stats and compare two class options. The log records your observations without predicting the next litter.</p></nav>",
    "/classes/fighter": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=mewgenics.guides.genetics-guide,mewgenics.classes.fighter,mewgenics.classes.hunter\">Next kitten in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Log starting stats and compare two class options. The log records your observations without predicting the next litter.</p></nav>",
    "/classes/hunter": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=mewgenics.guides.genetics-guide,mewgenics.classes.fighter,mewgenics.classes.hunter\">Next kitten in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Log starting stats and compare two class options. The log records your observations without predicting the next litter.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    body.site-loading main::before { display: none; }
    body.site-loading main > * { visibility: visible; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(header .search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body>')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
