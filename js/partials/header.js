(function(root) {
  function renderHeader() {
    return [
      '<a class="logo" href="/">',
        '<span class="logo-mark" aria-hidden="true">M</span>',
        '<span>MEWGENICS<small>WIKI - unofficial</small></span>',
      '</a>',
      '<div class="search">',
        '<input type="text" id="searchInput" placeholder="Search cats, genes, items, abilities..." autocomplete="off" />',
        '<div class="search-results" id="searchResults"></div>',
      '</div>',
      '<nav class="top" aria-label="Primary navigation">',
        '<a href="/cats/">Cats</a>',
        '<a href="/classes/">Classes</a>',
        '<a href="/mutations/">Mutations</a>',
        '<a href="/abilities/">Abilities</a>',
        '<a href="/items/">Items</a>',
        '<a href="/enemies/">Enemies</a>',
        '<a href="/combat/">Combat</a>',
        '<a href="/biomes/">Biomes</a>',
        '<a href="https://gamewikihub.com/" class="network-link" target="_blank" rel="noopener noreferrer">GameWikiHub</a>',
        '<a href="/about/">About</a>',
      '</nav>',
      '<button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">Menu</button>'
    ].join('');
  }

  root.MewgenicsHeader = { renderHeader: renderHeader };
})(typeof window !== 'undefined' ? window : globalThis);
