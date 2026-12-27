(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var saved = null;
  try { saved = localStorage.getItem('as-project-theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);
  function label(t) {
    if (!btn) return;
    var lang = root.getAttribute('lang') || 'en';
    if (lang === 'ar') btn.textContent = t === 'dark' ? 'فاتح' : 'داكن';
    else if (lang === 'fr') btn.textContent = t === 'dark' ? 'Clair' : 'Sombre';
    else btn.textContent = t === 'dark' ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  label(initial);
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('as-project-theme', next); } catch (e) {}
      label(next);
    });
  }
})();
