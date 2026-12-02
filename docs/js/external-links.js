function initExternalLinks() {
  document.querySelectorAll('a[href^="http"]').forEach(function(el) {
    if (!el.hostname || el.hostname === location.hostname) return;
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

if (typeof document$ !== 'undefined') {
  document$.subscribe(initExternalLinks);
} else {
  initExternalLinks();
}
