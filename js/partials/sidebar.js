(function(root) {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function activeClass(route, target) {
    if (route === target) return ' class="active"';
    if (target !== '/' && route.indexOf(target + '/') === 0) return ' class="active"';
    return '';
  }

  function navLink(route, href, label) {
    return '<li><a href="' + esc(href === '/' ? href : href.replace(/\/?$/, '/')) + '" data-r="' + esc(href) + '"' + activeClass(route, href) + '>' + esc(label) + '</a></li>';
  }

  function renderLeftNav(activeRoute) {
    const route = activeRoute || '/';
    return [
      '<h3>Game Basics</h3>',
      '<ul>',
        navLink(route, '/', 'Overview'),
        navLink(route, '/getting-started', 'Getting Started'),
        navLink(route, '/guides', 'Guides'),
        navLink(route, '/guides/beginner-guide', 'Beginner Guide'),
      '</ul>',
      '<h3>Mechanics</h3>',
      '<ul>',
        navLink(route, '/cats', 'Cats'),
        navLink(route, '/genetics', 'Genetics'),
        navLink(route, '/breeding', 'Breeding'),
        navLink(route, '/combat', 'Combat'),
        navLink(route, '/classes', 'Classes'),
        navLink(route, '/abilities', 'Abilities'),
      '</ul>',
      '<h3>Database</h3>',
      '<ul>',
        navLink(route, '/items', 'Items'),
        navLink(route, '/enemies', 'Enemies'),
        navLink(route, '/locations', 'Locations'),
        navLink(route, '/biomes', 'Biomes'),
        navLink(route, '/status', 'Status Effects'),
        navLink(route, '/mutations', 'Mutations'),
        navLink(route, '/genes', 'Gene Index'),
      '</ul>',
      '<h3>Community</h3>',
      '<ul>',
        navLink(route, '/strategies', 'Strategies'),
        navLink(route, '/patches', 'Patch Notes'),
      '</ul>'
    ].join('');
  }

  function renderRightNav(route, adHtml) {
    if (route === '/about' || route === '/privacy-policy') {
      return '<h3>Site information</h3><ul>' +
        '<li><a href="/contact/">Corrections and privacy questions</a></li>' +
        (route === '/about' ? '<li><a href="/privacy-policy/">Privacy policy</a></li>' : '<li><a href="/about/">About this wiki</a></li>') +
        '</ul><h3>Breeding log</h3><p class="qd">Before clearing site data, open the <a href="/guides/genetics-guide/">breeding log</a> and choose Download JSON to keep a copy. The log has no import option.</p>';
    }
    if (route === '/genes' || route === '/guides') {
      return '<h3>At the house</h3><ul>' +
        '<li><a href="/genetics/">Compare siblings</a></li>' +
        '<li><a href="/breeding/">Plan a room</a></li>' +
        '<li><a href="/guides/genetics-guide/">Breeding log</a></li>' +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' + (adHtml || '');
    }
    if (['/combat', '/patches', '/locations'].includes(route)) {
      return '<h3>Player guides</h3><ul>' +
        '<li><a href="/guides/beginner-guide/">First adventure</a></li>' +
        '<li><a href="/cats/tornado/">Turn order</a></li>' +
        '<li><a href="/items/catnip/">Catnip and mana</a></li>' +
        '<li><a href="/guides/genetics-guide/">Breeding log</a></li>' +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' + (adHtml || '');
    }
    if (route === '/classes' || route === '/guides/team-building') {
      return '<h3>Team planning</h3><ul>' +
        '<li><a href="/cats/">Cat stats and mana</a></li>' +
        '<li><a href="/cats/tornado/">Turn order example</a></li>' +
        '<li><a href="/combat/">Combat guide</a></li>' +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/classes/druid', '/classes/fighter', '/classes/tank', '/classes/hunter', '/classes/mage', '/classes/thief'].includes(route)) {
      return '<h3>Battle planning</h3><ul>' +
        '<li><a href="/classes/">Class directory</a></li>' +
        '<li><a href="/cats/">Cat stats and mana</a></li>' +
        '<li><a href="/status/">Status effects</a></li>' +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/enemies/rat', '/enemies/cursed-crow', '/enemies/ghost-cat'].includes(route)) {
      const links = [
        ['/enemies/rat', 'Lil’ Rat dash'],
        ['/enemies/cursed-crow', 'Raven counterattack'],
        ['/enemies/ghost-cat', 'Shade Cat teleport'],
        ['/status', 'Status timing'],
        ['/cats/tornado', 'Turn order']
      ];
      return '<h3>Battle choices</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => '<li><a href="' + url + '/">' + label + '</a></li>').join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/enemies/crypt-king', '/locations/sunken-crypt', '/cats/rustback'].includes(route)) {
      const links = [
        ['/locations/sunken-crypt', 'Sealed Crypt choices'],
        ['/enemies/crypt-king', 'Dybbuk’s backflip'],
        ['/cats/rustback', 'Burning Paws damage'],
        ['/status', 'Status timing'],
        ['/cats', 'Cat battle examples']
      ];
      return '<h3>Player guides</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => '<li><a href="' + url + '/">' + label + '</a></li>').join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/strategies/mark-and-execute', '/strategies/rooted-tank', '/items/whisker-of-the-empress'].includes(route)) {
      const links = [
        ['/strategies/mark-and-execute', 'Sharing a mark'],
        ['/items/whisker-of-the-empress', 'Radar Dish targeting'],
        ['/strategies/rooted-tank', 'Healing before a push'],
        ['/cats/mossback', 'Thorns and contact'],
        ['/cats/tornado', 'Turn order']
      ];
      return '<h3>Battle choices</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => '<li><a href="' + url + '/">' + label + '</a></li>').join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/', '/cats', '/cats/mittens', '/cats/box', '/cats/goldie', '/cats/biscuit', '/cats/midnight', '/cats/mossback', '/cats/oracle'].includes(route)) {
      const links = [
        ['/cats', 'Cat battle examples'],
        ['/cats/mittens', 'Post-battle healing'],
        ['/items/tide-charm', 'Water Feeder and Burn'],
        ['/status', 'Status effect timing'],
        ['/guides/genetics-guide', 'Breeding log']
      ];
      return '<h3>Player guides</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => '<li><a href="' + url + '/">' + label + '</a></li>').join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with the page and game version.</p>' +
        (adHtml || '');
    }
    if (['/items', '/items/tide-charm', '/items/catnip', '/locations/backyard'].includes(route)) {
      const links = [
        ['/locations/backyard', 'Butch on The Path'],
        ['/items/catnip', 'Catnip mana gains'],
        ['/items/tide-charm', 'Water Feeder timing'],
        ['/cats/sprinkles', 'Water Bottle refills'],
        ['/guides/beginner-guide', 'Your first adventure']
      ];
      return '<h3>Player guides</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => '<li><a href="' + url + '/">' + label + '</a></li>').join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with the page and game version.</p>' +
        (adHtml || '');
    }
    if (['/guides/beginner-guide', '/cats/sprinkles', '/enemies/fire-imp', '/enemies'].includes(route)) {
      const links = [
        ['/guides/beginner-guide', 'First adventure'],
        ['/cats/sprinkles', 'Water Bottle refills'],
        ['/enemies/fire-imp', 'Boomer explosions'],
        ['/status', 'Status timing'],
        ['/cats/tornado', 'Turn order']
      ];
      return '<h3>Battle decisions</h3><ul>' +
        links.filter(([url]) => url !== route).map(([url, label]) => `<li><a href="${url}/">${label}</a></li>`).join('') +
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>' +
        (adHtml || '');
    }
    if (['/cats', '/cats/phantom', '/cats/sir-whiskers', '/cats/tornado', '/strategies/shadow-flank', '/strategies'].includes(route)) {
      return [
        '<h3>Battle examples</h3><ul>',
        '<li><a href="/cats/phantom/">Shadow or Shadowstep?</a></li>',
        '<li><a href="/cats/sir-whiskers/">Fire Blast mana</a></li>',
        '<li><a href="/cats/tornado/">Turn order</a></li>',
        '<li><a href="/strategies/shadow-flank/">Shadow Flank</a></li>',
        '</ul>',
        '<h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with your game version.</p>',
        adHtml || ''
      ].join('');
    }
    if (route === '/abilities' || route === '/abilities/gust') {
      return [
        '<h3>Ability guides</h3><ul>',
        '<li><a href="/abilities/">Ability index</a></li>',
        '<li><a href="/abilities/gust/">Gust and Gust+</a></li>',
        '</ul><h3>Targeting tip</h3>',
        '<p class="qd">Before you cast Gust, check who stands beside the chosen tile. Your own cats can be pushed too.</p>',
        '<h3>Corrections</h3><p class="qd"><a href="/contact/">Report an issue</a> with the page and your game version.</p>',
        adHtml || ''
      ].join('');
    }
    if (route.startsWith('/abilities/')) {
      return [
        '<h3>Ability guides</h3><ul>',
        '<li><a href="/abilities/">Ability index</a></li>',
        '<li><a href="/abilities/fireball/">Fire Blast damage</a></li>',
        '<li><a href="/abilities/gust/">Gust targeting</a></li>',
        '<li><a href="/abilities/shadow-step/">Shadowstep movement</a></li>',
        '<li><a href="/abilities/tail-whip/">Tail Whip reach</a></li>',
        '</ul>',
        adHtml || ''
      ].join('');
    }
    if (route === '/status' || route === '/strategies/burn-stack') {
      return [
        '<h3>Combat timing</h3><ul>',
        '<li><a href="/status/">Status effects</a></li>',
        '<li><a href="/strategies/burn-stack/">Burn Stack</a></li>',
        '<li><a href="/abilities/fireball/">Fire Blast damage</a></li>',
        '<li><a href="/abilities/gust/">Gust targeting</a></li>',
        '</ul><h3>Corrections</h3><p class="qd"><a href="/contact/">Report a mistake</a> with the version you play.</p>',
        adHtml || ''
      ].join('');
    }
    if (['/breeding', '/genetics', '/getting-started'].includes(route)) {
      const links = [
        ['/getting-started', 'First trip home'],
        ['/breeding', 'Room checks'],
        ['/genetics', 'Compare parents'],
        ['/guides/genetics-guide', 'Breeding log'],
        ['/contact', 'Report a mistake']
      ];
      return '<h3>At home</h3><ul>' +
        links.filter(([path]) => path !== route).map(([path, label]) => '<li><a href="' + path + '/">' + label + '</a></li>').join('') +
        '</ul>' + (adHtml || '');
    }
    if (route === '/guides/genetics-guide' || route === '/guides/mutations-guide') {
      return [
        '<h3>Breeding log</h3><ul>',
        '<li><a href="/guides/">Guides</a></li>',
        '<li><a href="/cats/">Cat examples</a></li>',
        '<li><a href="/contact/">Report a mistake</a></li>',
        '</ul><h3>Recording tip</h3><p class="qd">Give each kitten a unique label so you can check the count later.</p>'
      ].join('');
    }
    let extra = '';
    if (route.indexOf('/cats/') === 0) {
      extra = '<h3>This Cat</h3><ul>' +
        '<li><a href="/cats/">Back to Cats</a></li>' +
        '<li><a href="/genetics/">How genes work</a></li>' +
        '<li><a href="/breeding/">Breeding rules</a></li>' +
      '</ul>';
    } else if (route.indexOf('/items') === 0) {
      extra = '<h3>Related</h3><ul>' +
        '<li><a href="/locations/">Where loot drops</a></li>' +
        '<li><a href="/strategies/">Build guides</a></li>' +
      '</ul>';
    }

    return [
      '<h3>Quick Links</h3>',
      '<ul>',
        '<li><a href="/cats/">All cats</a></li>',
        '<li><a href="/classes/">Classes</a></li>',
        '<li><a href="/abilities/">All abilities</a></li>',
        '<li><a href="/mutations/">Mutations</a></li>',
        '<li><a href="/items/">All items</a></li>',
        '<li><a href="/enemies/">Bestiary</a></li>',
        '<li><a href="/strategies/">Strategies</a></li>',
        '<li><a href="/guides/">Guides</a></li>',
      '</ul>',
      extra,
      '<h3>Did you know?</h3>',
      '<p class="qd">Breeding power comes from stat inheritance, skill inheritance, mutations, and disorder control, not just one lucky cat.</p>',
      '<h3>Contribute</h3>',
      '<p class="qd">Found wrong info? Edit <code>js/data/*.js</code> in the GitHub repo and open a PR.</p>',
      adHtml || ''
    ].join('');
  }

  root.MewgenicsSidebar = {
    renderLeftNav: renderLeftNav,
    renderRightNav: renderRightNav
  };
})(typeof window !== 'undefined' ? window : globalThis);
