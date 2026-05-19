(function () {
  var drawer = document.querySelector('.site-drawer');
  var overlay = document.querySelector('.site-drawer__overlay');
  var toggle = document.getElementById('__drawer');
  if (!toggle || !drawer) return;
  toggle.addEventListener('change', function () {
    drawer.classList.toggle('is-open', toggle.checked);
  });
  overlay && overlay.addEventListener('click', function () {
    toggle.checked = false;
    drawer.classList.remove('is-open');
  });
})();
