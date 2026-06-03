(function(root) {
  function renderFooter() {
    return [
      '<nav class="footer-links" aria-label="Site information">',
        '<a href="/about">About</a>',
        '<a href="/privacy-policy">Privacy Policy</a>',
        '<a href="/contact">Contact</a>',
        '<a href="https://www.mewgenics.info/" target="_blank" rel="noopener noreferrer">Official Site</a>',
        '<a href="https://mewgenics.wiki.gg/" target="_blank" rel="noopener noreferrer">Official Wiki</a>',
        '<a href="https://store.steampowered.com/app/686060/Mewgenics/" target="_blank" rel="noopener noreferrer">Steam</a>',
      '</nav>',
      '<p>Unofficial fan wiki - Mewgenics is (c) its respective developers - GameWikiHub - &copy; 2026. All rights reserved.</p>'
    ].join('');
  }

  root.MewgenicsFooter = { renderFooter: renderFooter };
})(typeof window !== 'undefined' ? window : globalThis);
