// Theme: follows the browser/OS setting by default. A manual toggle overrides it
// for the current browsing session only, so a new visit always starts from the
// browser's preference.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var KEY = 'theme-override';

  function effective() {
    var o = root.dataset.theme;
    return o ? o : (media.matches ? 'dark' : 'light');
  }
  function paint() {
    var dark = effective() === 'dark';
    root.classList.toggle('is-dark', dark);
    var btn = document.querySelector('.theme-toggle');
    if (btn) btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  try { var saved = sessionStorage.getItem(KEY); if (saved) root.dataset.theme = saved; } catch (e) {}
  // Projects view (professional / personal), remembered in the browser
  try { if (localStorage.getItem('show-personal') === '1') root.classList.add('show-personal'); } catch (e) {}
  paint();
  media.addEventListener('change', paint);

  document.addEventListener('DOMContentLoaded', function () {
    paint();
    var btn = document.querySelector('.theme-toggle');
    if (btn) btn.addEventListener('click', function () {
      var next = effective() === 'dark' ? 'light' : 'dark';
      var system = media.matches ? 'dark' : 'light';
      if (next === system) { delete root.dataset.theme; try { sessionStorage.removeItem(KEY); } catch (e) {} }
      else { root.dataset.theme = next; try { sessionStorage.setItem(KEY, next); } catch (e) {} }
      paint();
    });

    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  });
})();
