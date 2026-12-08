// Professional / personal projects switch, and rendering of the personal list.
(function () {
  var KEY = 'show-personal';
  var root = document.documentElement;
  var STATUS_TONE = { 'active': 'live', 'in progress': 'live', 'mvp': 'live', 'beta': 'live', 'live': 'live', 'completed': 'done', 'released': 'done' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svg(path) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', path); s.appendChild(p);
    return s;
  }
  function initials(title) {
    return title.split(/[\s-]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }

  function carousel(images, title) {
    var wrap = el('div', 'carousel');
    var track = el('div', 'carousel-track');
    track.tabIndex = 0;
    track.setAttribute('aria-label', title + ' screenshots');
    images.forEach(function (img, i) {
      var a = el('a', 'slide');
      a.href = img.src; a.target = '_blank'; a.rel = 'noopener';
      var im = el('img');
      im.src = img.src; im.alt = img.alt || (title + ' screenshot ' + (i + 1)); im.loading = 'lazy';
      a.appendChild(im); track.appendChild(a);
    });
    wrap.appendChild(track);
    if (images.length < 2) return wrap;

    var prev = el('button', 'car-btn prev'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous image'); prev.appendChild(svg('M15 6l-6 6 6 6'));
    var next = el('button', 'car-btn next'); next.type = 'button'; next.setAttribute('aria-label', 'Next image'); next.appendChild(svg('M9 6l6 6-6 6'));
    var dots = el('div', 'car-dots');
    images.forEach(function (_, i) {
      var d = el('button'); d.type = 'button'; d.setAttribute('aria-label', 'Image ' + (i + 1));
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
    });
    wrap.appendChild(prev); wrap.appendChild(next); wrap.appendChild(dots);

    function index() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) {
      var n = images.length;
      i = (i + n) % n;
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }
    function sync() {
      var i = index();
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('on', k === i); });
    }
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
    });
    sync();
    return wrap;
  }

  function card(p, i) {
    var images = p.images || [];
    var art = el('article', 'pp' + (images.length ? ' has-media' : ''));
    if (p.id) art.id = 'pp-' + p.id;

    var body = el('div', 'pp-body');

    var head = el('div', 'pp-head');
    var logo = el('div', 'pp-logo');
    if (p.logo) {
      var li = el('img'); li.src = p.logo; li.alt = ''; li.loading = 'lazy'; logo.appendChild(li);
    } else {
      logo.classList.add('pp-logo-text'); logo.textContent = initials(p.title);
    }
    head.appendChild(logo);

    var titles = el('div', 'pp-titles');
    if (p.category) titles.appendChild(el('span', 'pp-category', p.category));
    titles.appendChild(el('h3', null, p.title));
    var meta = el('div', 'pp-meta');
    [].concat(p.type || []).forEach(function (t) { meta.appendChild(el('span', 'pp-type', t)); });
    if (p.status) {
      var tone = STATUS_TONE[p.status.toLowerCase()] || 'muted';
      var st = el('span', 'pp-status tone-' + tone);
      st.appendChild(el('i'));
      st.appendChild(document.createTextNode(p.status));
      meta.appendChild(st);
    }
    if (p.year) meta.appendChild(el('span', 'pp-year mono', p.year));
    titles.appendChild(meta);
    head.appendChild(titles);
    head.appendChild(el('span', 'pp-num mono', String(i + 1).padStart(2, '0')));
    body.appendChild(head);

    body.appendChild(el('p', 'pp-desc', p.description));

    if (p.stack && p.stack.length) {
      var tags = el('ul', 'tags');
      p.stack.forEach(function (s) { tags.appendChild(el('li', null, s)); });
      body.appendChild(tags);
    }

    var links = (p.links || []).filter(function (l) { return l && l.url; });
    var foot = el('div', 'pp-links');
    if (links.length) {
      links.forEach(function (l) {
        var a = el('a', 'pp-link'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
        a.appendChild(document.createTextNode(l.label || 'Open'));
        a.appendChild(svg('M7 17 17 7M8 7h9v9'));
        foot.appendChild(a);
      });
    } else {
      foot.appendChild(el('span', 'pp-private', 'Private repository'));
    }
    body.appendChild(foot);

    art.appendChild(body);
    if (images.length) art.appendChild(carousel(images, p.title));
    return art;
  }

  function render() {
    var list = document.getElementById('personal-list');
    if (!list || list.dataset.ready) return;
    var data = window.PERSONAL_PROJECTS || [];
    if (!data.length) list.appendChild(el('p', 'pp-empty', 'Personal projects are coming soon.'));
    data.forEach(function (p, i) { list.appendChild(card(p, i)); });
    list.dataset.ready = '1';
  }

  function apply(on) {
    root.classList.toggle('show-personal', on);
    var t = document.getElementById('personal-toggle');
    if (t) t.checked = on;
    if (on) render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var t = document.getElementById('personal-toggle');
    if (!t) return;
    apply(root.classList.contains('show-personal'));
    t.addEventListener('change', function () {
      try { localStorage.setItem(KEY, t.checked ? '1' : '0'); } catch (e) {}
      apply(t.checked);
    });
  });
})();
