(function () {
  'use strict';
  var KEY = 'hamad-accent';
  var isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PALETTE = [
    { name: 'Gold',   gold: '#c9b27c', gold2: '#e6d2a0' },
    { name: 'Sky',    gold: '#38bdf8', gold2: '#7dd3fc' },
    { name: 'Pink',   gold: '#f472b6', gold2: '#f9a8d4' },
    { name: 'Mint',   gold: '#4ade80', gold2: '#86efac' },
    { name: 'Violet', gold: '#a78bfa', gold2: '#c4b5fd' },
    { name: 'Orange', gold: '#fb923c', gold2: '#fdba74' }
  ];

  function setAccent(index, animate) {
    var p = PALETTE[index] || PALETTE[0];
    document.documentElement.style.setProperty('--gold', p.gold);
    document.documentElement.style.setProperty('--gold2', p.gold2);
    document.documentElement.dataset.accent = String(index);
    try { localStorage.setItem(KEY, String(index)); } catch (e) {}
    document.querySelectorAll('.palette-dot').forEach(function (d) {
      d.classList.toggle('active', parseInt(d.dataset.index, 10) === index);
    });
    if (animate && window.gsap) {
      gsap.fromTo('.intro-h span', { rotationY: -30, scale: 0.94 },
        { rotationY: 0, scale: 1, duration: 0.6, ease: 'back.out(2)', transformPerspective: 700 });
      var chars = document.querySelectorAll('#pName2 .char');
      if (chars.length) {
        gsap.fromTo(chars, { y: 12, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.03, ease: 'power2.out' });
      }
    }
  }

  function cycle() {
    var cur = parseInt(document.documentElement.dataset.accent || '0', 10) || 0;
    setAccent((cur + 1) % PALETTE.length, true);
  }

  function initPaletteAndNames() {
    document.querySelectorAll('.palette-dot').forEach(function (dot) {
      dot.addEventListener('click', function (e) {
        e.stopPropagation();
        setAccent(parseInt(dot.dataset.index, 10), true);
      });
    });
    var intro = document.querySelector('.intro-h');
    if (intro) {
      intro.setAttribute('role', 'button');
      intro.setAttribute('tabindex', '0');
      intro.setAttribute('aria-label', 'Click to change accent colour');
      intro.addEventListener('click', cycle);
      intro.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); }
      });
    }
    var profName = document.getElementById('pName2');
    if (profName) {
      profName.setAttribute('role', 'button');
      profName.setAttribute('tabindex', '0');
      profName.addEventListener('click', cycle);
      profName.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); }
      });
    }
  }

  function splitName() {
    var el = document.getElementById('pName2');
    if (!el) return;
    var attempts = 0;
    var timer = setInterval(function () {
      attempts++;
      var txt = (el.textContent || '').trim();
      if (txt.length > 2 && !el.dataset.split) {
        el.dataset.split = '1';
        el.innerHTML = '';
        txt.split('').forEach(function (ch) {
          var s = document.createElement('span');
          s.className = 'char';
          s.textContent = ch === ' ' ? '\u00A0' : ch;
          el.appendChild(s);
        });
        clearInterval(timer);
      } else if (attempts > 40) { clearInterval(timer); }
    }, 50);
  }

  function initProfile3D() {
    var card = document.getElementById('profile3d');
    if (!card || !window.gsap || isTouch || reduced) return;
    var frame = card.querySelector('.prof-img-frame');
    gsap.set(frame, { transformPerspective: 1000 });
    var badges = Array.from(card.querySelectorAll('.prof-badge, .loc-tag'));
    badges.forEach(function (b) { gsap.set(b, { z: b.classList.contains('loc-tag') ? 42 : 55 }); });
    var rx = gsap.quickTo(frame, 'rotationX', { duration: 0.6, ease: 'power3' });
    var ry = gsap.quickTo(frame, 'rotationY', { duration: 0.6, ease: 'power3' });
    var movers = badges.map(function (b) {
      return {
        x: gsap.quickTo(b, 'x', { duration: 0.7, ease: 'power3' }),
        y: gsap.quickTo(b, 'y', { duration: 0.7, ease: 'power3' })
      };
    });
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      rx(-ny * 10); ry(nx * 12);
      frame.style.setProperty('--mx', ((nx + 1) / 2 * 100) + '%');
      frame.style.setProperty('--my', ((ny + 1) / 2 * 100) + '%');
      frame.style.setProperty('--px', nx * 3);
      frame.style.setProperty('--py', ny * 3);
      movers.forEach(function (m) { m.x(nx * -10); m.y(ny * -10); });
    });
    card.addEventListener('mouseleave', function () {
      rx(0); ry(0);
      movers.forEach(function (m) { m.x(0); m.y(0); });
    });
  }

  function initHeadingTilt() {
    if (!window.gsap || isTouch || reduced) return;
    document.querySelectorAll('.sec-title, .sk-head h2, .exp-left h2, #contact h2, .intro-h').forEach(function (el) {
      gsap.set(el, { transformPerspective: 900 });
      var rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' });
      var ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' });
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 5);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 5);
      });
      el.addEventListener('mouseleave', function () { rx(0); ry(0); });
    });
  }

  function start() {
    var saved = 0;
    try { var s = parseInt(localStorage.getItem(KEY), 10); if (!isNaN(s) && PALETTE[s]) saved = s; } catch (e) {}
    setAccent(saved, false);
    initPaletteAndNames();
    splitName();
    initProfile3D();
    initHeadingTilt();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
