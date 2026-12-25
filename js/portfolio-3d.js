(function () {
  'use strict';
  var isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function initHero3D() {
    var canvas = document.getElementById('hero-3d');
    var hero = document.getElementById('hero');
    if (!canvas || !hero || !window.THREE) return;
    var isMobile = window.innerWidth < 768;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(55, hero.clientWidth / hero.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(hero.clientWidth, hero.clientHeight);
    renderer.setClearColor(0x000000, 0);
    var group = new THREE.Group(); scene.add(group);
    var GOLD = 0xa68c4a, DARK = 0x111111;

    var knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.35, 0.38, 90, 12),
      new THREE.MeshBasicMaterial({ color: GOLD, wireframe: true, transparent: true, opacity: 0.32 })
    );
    knot.position.set(2.4, 0.2, -1); group.add(knot);

    var ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.85, 1),
      new THREE.MeshBasicMaterial({ color: DARK, wireframe: true, transparent: true, opacity: 0.22 })
    );
    ico.position.set(-2.7, -0.4, -0.5); group.add(ico);

    var floaters = [];
    [[-1.8, 1.4, -1.5, 0.32], [1.2, -1.3, -1.2, 0.28], [3.2, 1.2, -2, 0.24], [-3.2, 0.6, -2, 0.26]].forEach(function (cfg, i) {
      var m = new THREE.Mesh(
        new THREE.OctahedronGeometry(cfg[3], 0),
        new THREE.MeshBasicMaterial({ color: i % 2 ? DARK : GOLD, wireframe: true, transparent: true, opacity: 0.5 })
      );
      m.position.set(cfg[0], cfg[1], cfg[2]);
      m.userData.baseY = cfg[1]; m.userData.speed = 0.6 + i * 0.15;
      group.add(m); floaters.push(m);
    });

    var count = isMobile ? 180 : 420;
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 14;
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: DARK, size: 0.045, transparent: true, opacity: 0.35 }));
    group.add(particles);

    var mx = 0, my = 0, tx = 0, ty = 0;
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    hero.addEventListener('mouseleave', function () { tx = 0; ty = 0; });
    window.addEventListener('resize', function () {
      if (!hero.clientWidth) return;
      camera.aspect = hero.clientWidth / hero.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(hero.clientWidth, hero.clientHeight);
    });

    var heroVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(hero);
    }
    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!heroVisible) return;
      var t = clock.getElapsedTime();
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      knot.rotation.x = t * 0.18 + my * 0.4; knot.rotation.y = t * 0.24 + mx * 0.5;
      ico.rotation.x = t * 0.22; ico.rotation.y = t * 0.3 + mx * 0.4;
      floaters.forEach(function (f, idx) {
        f.rotation.x = t * f.userData.speed; f.rotation.y = t * f.userData.speed * 1.3;
        f.position.y = f.userData.baseY + Math.sin(t * 0.9 + idx) * 0.18;
      });
      particles.rotation.y = t * 0.02 + mx * 0.15; particles.rotation.x = my * 0.1;
      var scroll = window.scrollY || window.pageYOffset || 0;
      group.position.y = scroll * 0.002; group.position.x = mx * 0.35;
      camera.position.y = -my * 0.35; camera.lookAt(0, 0, -1);
      renderer.render(scene, camera);
    }
    animate();
  }

  function loadThree() {
    if (window.THREE) { initHero3D(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = initHero3D;
    s.onerror = function () { console.warn('3D load nahi hua — internet check karein.'); };
    document.head.appendChild(s);
  }

  function initProjectTilt() {
    if (!window.gsap || isTouch) return;
    document.querySelectorAll('.proj').forEach(function (card) {
      gsap.set(card, { transformPerspective: 1200 });
      var rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
      var ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 6);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
      });
      card.addEventListener('mouseleave', function () { rx(0); ry(0); });
    });
  }

  function initHeroOrbs() {
    var hero = document.getElementById('hero');
    var orbs = document.querySelectorAll('.hero-orb');
    if (!hero || !orbs.length) return;
    orbs.forEach(function (orb) {
      function go() {
        var target = document.getElementById('skills');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
      orb.addEventListener('click', go);
      orb.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
    if (isTouch || !window.gsap) return;
    var movers = Array.from(orbs).map(function (orb) {
      var depth = parseFloat(orb.dataset.depth || '14') || 14;
      return {
        depth: depth,
        x: gsap.quickTo(orb, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(orb, 'y', { duration: 0.8, ease: 'power3' })
      };
    });
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      movers.forEach(function (m) { m.x(nx * m.depth); m.y(ny * m.depth); });
    });
    hero.addEventListener('mouseleave', function () {
      movers.forEach(function (m) { m.x(0); m.y(0); });
    });
  }

  function start() { loadThree(); initProjectTilt(); initHeroOrbs(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();