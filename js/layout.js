(function(root) {
  if (!root.MewgenicsHeader || !root.MewgenicsSidebar || !root.MewgenicsFooter) {
    throw new Error('Mewgenics layout partials failed to load.');
  }

  root.MewgenicsLayout = {
    renderHeader: root.MewgenicsHeader.renderHeader,
    renderLeftNav: root.MewgenicsSidebar.renderLeftNav,
    renderRightNav: root.MewgenicsSidebar.renderRightNav,
    renderFooter: root.MewgenicsFooter.renderFooter
  };
})(typeof window !== 'undefined' ? window : globalThis);
