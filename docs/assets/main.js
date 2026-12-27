/* ==========================================================================
   Ahmed Smaili — Master V4 Standalone Project Controller
   Authentic 3D Projected Contours + Ambient Scroll Ribbons + Modal Gallery
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'ahmed-portfolio-theme';
  function byId(id) { return document.getElementById(id); }
  var rtl = document.documentElement.dir === 'rtl';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 1. Theme (shared localStorage key with ahmed-smail.me) */
  function initTheme() {
    var root = document.documentElement;
    var toggle = byId('theme-toggle');
    var metaTheme = byId('meta-theme-color');
    function applyTheme(t) {
      var safe = t === 'dark' ? 'dark' : 'light';
      root.setAttribute('data-theme', safe);
      if (metaTheme) metaTheme.setAttribute('content', safe === 'dark' ? '#151514' : '#FAF8F5');
      if (toggle) toggle.setAttribute('aria-pressed', safe === 'dark' ? 'true' : 'false');
    }
    var initial = 'light';
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') initial = saved;
      else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) initial = 'dark';
    } catch (e) {}
    applyTheme(initial);
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }
  }

  /* 2. Authentic 3D Projected Curved-Ribbon Blueprint Engine (exact portfolio math) */
  function initBlueprint() {
    var hero = byId('hero');
    var bg = byId('hero-blueprint-bg');
    var canvas = byId('contours');
    var ambientWrap = byId('ambient-geometry');
    var ambientCanvas = byId('ambient-canvas');
    if (!hero || !bg || !canvas) return;
    var ctx = canvas.getContext('2d');
    var actx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
    if (!ctx) return;
    var sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, PI = Math.PI;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    var dark = function () { return document.documentElement.dataset.theme === 'dark'; };
    var width = 0, height = 0, dpr = 1, mobile = false, strands = 20, steps = 76;
    var aWidth = 0, aHeight = 0, aDpr = 1, aStrands = 11, aSteps = 56;
    var docMax = 1, heroHeight = 768;
    var time = 0, previous = 0, frame = 0, heroVisible = true;
    var scrollYVal = window.scrollY || 0;
    var pointerX = 0, pointerY = 0, aimX = 0, aimY = 0;
    var spine, spineA, colors, ambientColors;
    var clamp = function (n, lo, hi) { return max(lo, min(hi, n)); };

    function palette() {
      var swatches = dark() ?
        [['#e9926a','#ffbe8e','#db8461','#93beab'], ['#7aaca1','#9ecdbc','#c59375','#9ac7b0']] :
        [['#b55230','#cb7545','#bc5437','#637f70'], ['#3d796b','#568579','#9c7658','#496e66']];
      colors = swatches.map(function (inks) {
        var brush = ctx.createLinearGradient(0, 0, max(1, width), 0);
        [0, 0.21, 0.42, 1].forEach(function (pos, i) { brush.addColorStop(pos, inks[i]); });
        return brush;
      });
      if (actx && aWidth) {
        var aSwatches = dark() ?
          [['#e9926a','#f2b082','#8ec0ad'], ['#7ab3a5','#c88c6d','#99cbb5']] :
          [['#b55230','#ca7447','#4d7f71'], ['#3d796b','#a97754','#568579']];
        ambientColors = aSwatches.map(function (stops) {
          var g = actx.createLinearGradient(0, 0, aWidth, 0);
          g.addColorStop(0, stops[0]); g.addColorStop(0.5, stops[1]); g.addColorStop(1, stops[2]);
          return g;
        });
      }
    }

    function paintAmbient() {
      if (!actx || !aWidth || !aHeight || !ambientColors || !spineA) return;
      actx.setTransform(1, 0, 0, 1, 0, 0);
      actx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
      actx.setTransform(rtl ? -aDpr : aDpr, 0, 0, aDpr, rtl ? ambientCanvas.width : 0, 0);
      var sp = clamp(scrollYVal / docMax, 0, 1);
      var lens = max(620, aWidth * 1.05);
      var halfW = aWidth * 0.5, halfH = aHeight * 0.5;
      for (var layer = 0; layer < 2; layer++) {
        var isLower = layer === 1;
        var t = time * (isLower ? 0.16 : 0.21) + sp * (isLower ? 3.8 : 4.6) + (isLower ? 2.4 : 0);
        var amp = mobile ? min(64, aHeight * 0.095) : min(128, aHeight * 0.14);
        var yBase = isLower ? aHeight * (0.76 - 0.08 * sin(sp * PI * 2 + 0.6)) : aHeight * (0.24 + 0.09 * sin(sp * PI * 2));
        var dir = isLower ? -1 : 1;
        var freq = isLower ? 1.15 : 1.35;
        for (var i = 0; i <= aSteps; i++) {
          var u = i / aSteps * 1.24 - 0.12;
          var ang = u * PI * 2 * freq;
          var twist = u * 4.6 + t * 0.55 + (isLower ? 1.2 : 0.3);
          var s = spineA[i];
          s.x = u * aWidth - halfW;
          s.cy = yBase + dir * (sin(ang + t) * amp * 0.58 + cos(ang * 1.7 - t * 0.45) * amp * 0.18) - halfH;
          s.cz = cos(ang - t * 0.35) * amp * 0.62;
          s.st = sin(twist) * amp;
          s.ct = cos(twist) * amp;
        }
        actx.strokeStyle = ambientColors[layer];
        for (var j = 0; j < aStrands; j++) {
          var v = 2 * j / max(1, aStrands - 1) - 1;
          var bold = j === 0 || j === aStrands - 1 || j % 3 === 0;
          var marker = j === 0 || j === Math.floor(aStrands * 0.55);
          var markIdx = Math.floor(((time * 0.03 + j * 0.17 + layer * 0.52) % 1) * aSteps);
          var mx = -1, my = -1;
          actx.beginPath();
          for (var k = 0; k <= aSteps; k++) {
            var spPt = spineA[k];
            var z = spPt.cz + v * 0.72 * spPt.ct;
            var f = lens / (lens - z);
            var x = halfW + (spPt.x + v * 0.24 * spPt.st) * f;
            var y = halfH + (spPt.cy + v * 0.64 * spPt.st) * f;
            if (k === 0) actx.moveTo(x, y); else actx.lineTo(x, y);
            if (marker && k === markIdx) { mx = x; my = y; }
          }
          actx.globalAlpha = (isLower ? 0.42 : 0.48) * (bold ? 0.88 : 0.52);
          actx.lineWidth = bold ? 1.1 : 0.76;
          actx.stroke();
          if (marker && mx >= 0 && mx <= aWidth) {
            actx.fillStyle = ambientColors[layer];
            actx.globalAlpha = 0.62;
            actx.beginPath(); actx.arc(mx, my, 2.3, 0, PI * 2); actx.fill();
            actx.globalAlpha = 0.14;
            actx.beginPath(); actx.arc(mx, my, 8.5, 0, PI * 2); actx.fill();
          }
        }
      }
      actx.globalAlpha = 1;
    }

    function surface(layer) {
      var bottom = layer === 1;
      var t = time * (bottom ? 0.18 : 0.23) + (bottom ? 2 : 0);
      var amp = mobile ? min(60, width * 0.125) : min(165, height * 0.165);
      var deep = amp * 0.75;
      for (var i = 0; i <= steps; i++) {
        var u = i / steps * 1.36 - 0.18;
        var a = (mobile ? 0.85 : 1.6) * u * PI * 2;
        var wave = sin(a + 0.43 * sin(t) + (bottom ? -1.4 : -0.84));
        var bend = cos(a * 1.65 + t * 0.56 - 0.9);
        var twist = (mobile ? 5.8 : 10.8) * u + sin(t + 2.7 * u) * 0.46 + (bottom ? 0.75 : 1.55) + pointerX * 0.22;
        var axis = mobile ? (bottom ? height - 48 : 15) : (bottom ? height - amp * 0.6 : amp * 0.33);
        var direction = bottom ? -1 : 1;
        var c = spine[i];
        c.x = width * u - width * 0.5;
        c.y = axis + direction * amp * (wave * 0.49 + bend * 0.1);
        c.z = deep * (0.7 * cos(a - 0.3 * t) + sin(a * 0.48 + t) * 0.28);
        c.w = amp * (0.85 + 0.24 * cos(a * 0.9 + t * 0.32));
        c.vy = sin(twist);
        c.vz = cos(twist);
        c.skew = 0.38 * sin(twist * 0.8 + t * 0.42);
      }
      ctx.strokeStyle = colors[layer];
      var count = bottom ? Math.round(strands * 0.78) : strands;
      var lens = max(540, width * 0.97);
      var yCentre = mobile ? (bottom ? height - 60 : 40) : height / 2;
      for (var j = 0; j <= count; j++) {
        var v = 2 * j / count - 1;
        var curve = (1 - v * v) * 0.37;
        var edge = j === 0 || j === count;
        var bold = edge || j % 5 === 0;
        var marker = j === 0 || j === Math.floor(count * 0.60) || j === count;
        var at = ((time * 0.014 + j * 0.083 + 0.235 + layer * 0.64) % 1) * steps;
        var lastX = 0, lastY = 0, markX = -1, markY = -1;
        ctx.beginPath();
        for (var k = 0; k <= steps; k++) {
          var cc = spine[k];
          var z = cc.z + cc.w * (v * cc.vz - curve * cc.vy);
          var f = lens / (lens - z);
          var x = width / 2 + (cc.x + cc.w * v * cc.skew + z * pointerX * 0.24) * f;
          var y = yCentre + (cc.y - yCentre + cc.w * (v * cc.vy + curve * cc.vz) + z * pointerY * 0.16) * f;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          if (marker && k > 0 && k - 1 <= at && at <= k) {
            markX = lastX + (x - lastX) * (at - k + 1);
            markY = lastY + (y - lastY) * (at - k + 1);
          }
          lastX = x; lastY = y;
        }
        ctx.globalAlpha = (bottom ? 0.78 : 1) * (bold ? 0.54 : 0.34) * (0.8 + v * 0.14);
        ctx.lineWidth = edge ? 1.2 : bold ? 1.0 : 0.78;
        ctx.stroke();
        if (marker && markX >= 0 && markX < width) {
          ctx.fillStyle = colors[layer];
          ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(markX, markY, 2, 0, PI * 2); ctx.fill();
          ctx.globalAlpha = 0.14;
          ctx.beginPath(); ctx.arc(markX, markY, 5.4, 0, PI * 2); ctx.fill();
        }
      }
    }

    function paintHero() {
      if (!width || !height) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(rtl ? -dpr : dpr, 0, 0, dpr, rtl ? canvas.width : 0, 0);
      surface(1); surface(0);
      ctx.globalAlpha = 1;
    }

    function paint() {
      var nearTop = scrollYVal < heroHeight * 0.25;
      if (heroVisible) paintHero();
      if (!nearTop || !heroVisible) {
        paintAmbient();
      } else if (actx && ambientCanvas.width) {
        actx.setTransform(1, 0, 0, 1, 0, 0);
        actx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
      }
    }

    function size() {
      var w = bg.clientWidth, h = bg.clientHeight;
      if (w && h) {
        mobile = w <= 1120;
        heroHeight = h;
        var density = min(window.devicePixelRatio || 1, 1.25);
        if (width !== w || height !== h || dpr !== density) {
          width = w; height = h; dpr = density;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
          strands = mobile ? 12 : 20;
          steps = mobile ? 44 : 76;
          spine = Array.from({ length: steps + 1 }, function () { return {}; });
        }
      }
      if (ambientWrap && ambientCanvas && actx) {
        var aw = ambientWrap.clientWidth || window.innerWidth;
        var ah = ambientWrap.clientHeight || window.innerHeight;
        docMax = max(1, document.documentElement.scrollHeight - ah);
        if (aw && ah && (aWidth !== aw || aHeight !== ah)) {
          aWidth = aw; aHeight = ah; aDpr = 1;
          ambientCanvas.width = Math.round(aw);
          ambientCanvas.height = Math.round(ah);
          aStrands = mobile ? 7 : 11;
          aSteps = mobile ? 36 : 56;
          spineA = Array.from({ length: aSteps + 1 }, function () { return {}; });
        }
      }
      palette();
      paint();
    }

    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (!previous) previous = now;
      var elapsed = now - previous;
      if (mobile && elapsed < 24) return;
      previous = now;
      time += min(0.05, elapsed / 1000);
      if (heroVisible) {
        pointerX += (aimX - pointerX) * 0.085;
        pointerY += (aimY - pointerY) * 0.085;
      }
      paint();
    }

    function sync() {
      var modal = byId('shot-modal');
      var modalOpen = modal && modal.classList.contains('is-open');
      var pause = reducedMotion.matches || document.hidden || modalOpen;
      bg.classList.toggle('paused', pause);
      if (ambientWrap) ambientWrap.classList.toggle('paused', pause);
      if (reducedMotion.matches) { pointerX = pointerY = aimX = aimY = 0; }
      if (pause) {
        cancelAnimationFrame(frame); frame = previous = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
      if (!document.hidden) paint();
    }

    window.addEventListener('scroll', function () { scrollYVal = window.scrollY || 0; }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(bg);
    window.addEventListener('resize', size, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { heroVisible = entries[0].isIntersecting; }).observe(bg);
    }
    new MutationObserver(function () { palette(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    var modalEl = byId('shot-modal');
    if (modalEl) new MutationObserver(sync).observe(modalEl, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', sync);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', sync);
    else if (reducedMotion.addListener) reducedMotion.addListener(sync);
    hero.addEventListener('pointermove', function (e) {
      if (!fine.matches || !frame || e.pointerType === 'touch') return;
      aimX = clamp(e.clientX / max(1, width) * 2 - 1, -1, 1) * (rtl ? -1 : 1);
      aimY = clamp(e.clientY / max(1, window.innerHeight) * 2 - 1, -1, 1);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { aimX = aimY = 0; });
    size();
    sync();
  }

  /* 3. Languages dropdown + Mobile Drawer + Mobile Section Index */
  function initMenus() {
    var langBox = document.querySelector('.languages');
    if (langBox) {
      document.addEventListener('click', function (e) { if (!langBox.contains(e.target)) langBox.open = false; });
      document.addEventListener('keydown', function (e) {
        if (langBox.open && e.key === 'Escape') { langBox.open = false; var s = langBox.querySelector('summary'); if (s) s.focus(); }
      });
    }
    var toggle = byId('nav-toggle');
    var menu = byId('nav-menu');
    if (toggle && menu) {
      function closeMenu() { menu.classList.remove('is-open'); toggle.classList.remove('is-active'); toggle.setAttribute('aria-expanded', 'false'); }
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('is-open');
        toggle.classList.toggle('is-active', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
      document.addEventListener('click', function (e) { if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
    }
    var mIdx = byId('mobile-section-index');
    var mBtn = byId('mobile-index-toggle');
    var mPanel = byId('mobile-index-panel');
    if (mIdx && mBtn && mPanel) {
      function closeIdx() { mIdx.classList.remove('is-open'); mPanel.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); }
      mBtn.addEventListener('click', function () {
        var open = mPanel.hidden;
        mPanel.hidden = !open;
        mIdx.classList.toggle('is-open', open);
        mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mPanel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeIdx); });
      document.addEventListener('click', function (e) { if (!mPanel.hidden && !mIdx.contains(e.target)) closeIdx(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mPanel.hidden) { closeIdx(); mBtn.focus(); } });
    }
  }

  /* 4. Reading Progress, Sticky Rail & Scroll Spy */
  function initScrollTelemetry() {
    var progress = byId('reading-progress');
    var header = byId('site-header');
    var railFill = byId('rail-progress-fill');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-link, .mobile-index-link'));
    var mobileNum = byId('mobile-index-num');
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[data-section-index]'));
    var ticking = false;

    function docTop(el) { return el ? el.getBoundingClientRect().top + (window.scrollY || 0) : 0; }
    function update() {
      ticking = false;
      var sy = window.scrollY || 0;
      var maxS = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (maxS > 0 ? Math.min(1, Math.max(0, sy / maxS)) : 0).toFixed(4) + ')';
      if (header) header.classList.toggle('is-scrolled', sy > 18);
      var mIdxWrap = byId('mobile-section-index');
      if (mIdxWrap) mIdxWrap.classList.toggle('is-shown', sy > 220);
      if (!sections.length) return;
      var active = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (docTop(sections[i]) <= sy + 180) active = sections[i];
      }
      var id = active.id;
      var idx = active.getAttribute('data-section-index') || '01';
      if (mobileNum) mobileNum.textContent = idx;
      navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + id); });
      railLinks.forEach(function (a) {
        var m = a.getAttribute('data-rail-target') === id;
        a.classList.toggle('is-active', m);
        if (m) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
      if (railFill && sections.length > 1) {
        var startY = Math.max(0, docTop(sections[0]) - 160);
        var last = sections[sections.length - 1];
        var endY = Math.max(startY + 1, docTop(last) + last.offsetHeight - window.innerHeight);
        railFill.style.transform = 'scaleY(' + Math.min(1, Math.max(0, (sy - startY) / (endY - startY))).toFixed(4) + ')';
      }
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req, { passive: true });
    update();
  }

  /* 5. Staggered Scroll Reveals */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal-item'));
    if (!items.length) return;
    document.documentElement.classList.add('js-motion-ready');
    var show = function (el) { el.classList.add('is-visible'); };
    if (!('IntersectionObserver' in window) || reducedMotion.matches) { items.forEach(show); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.04 });
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) show(el); else io.observe(el);
    });
    window.setTimeout(function () { items.forEach(show); }, 1300);
  }

  /* 6. Cursor-tracked card glow (fine pointer only) */
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.v4-card, .metric-card, .about-callout-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
        card.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
      }, { passive: true });
    });
  }

  /* 7. Lightbox Screenshot Modal (with Prev/Next keyboard navigation) */
  function initModal() {
    var modal = byId('shot-modal');
    var dataEl = byId('gallery-data');
    if (!modal || !dataEl) return;
    var shots = [];
    try { shots = JSON.parse(dataEl.textContent || '[]'); } catch (e) { return; }
    var img = byId('shot-modal-img');
    var title = byId('shot-modal-title');
    var kicker = byId('shot-modal-kicker');
    var cap = byId('shot-modal-cap');
    var count = byId('shot-count');
    var prevBtn = byId('shot-prev');
    var nextBtn = byId('shot-next');
    var closeBtn = byId('shot-close');
    var stepWrap = byId('shot-step');
    var idx = 0;
    var lastFocus = null;

    function render() {
      var s = shots[idx];
      if (!s) return;
      img.src = s.src;
      img.alt = s.title;
      title.textContent = s.title;
      kicker.textContent = s.file || '';
      cap.textContent = s.desc || '';
      if (count) count.textContent = (idx + 1) + ' / ' + shots.length;
      if (stepWrap) stepWrap.hidden = shots.length <= 1;
    }
    function open(i) {
      lastFocus = document.activeElement;
      idx = Math.max(0, Math.min(shots.length - 1, i));
      render();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll('[data-shot-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        open(parseInt(btn.getAttribute('data-shot-index') || '0', 10));
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { idx = (idx - 1 + shots.length) % shots.length; render(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { idx = (idx + 1) % shots.length; render(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && shots.length > 1) { idx = (idx + (rtl ? 1 : -1) + shots.length) % shots.length; render(); }
      else if (e.key === 'ArrowRight' && shots.length > 1) { idx = (idx + (rtl ? -1 : 1) + shots.length) % shots.length; render(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMenus();
    initScrollTelemetry();
    initReveal();
    initSpotlight();
    initModal();
    initBlueprint();
  });
})();
