(function () {
  const cur = document.querySelector('.cursor');
  const curX = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' });
  const curY = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  window.addEventListener('mousemove', e => { curX(e.clientX); curY(e.clientY); });

  /* ---- MAGNETIC ---- */
  document.querySelectorAll('.btn-gold,.btn-ghost,.btn,.live,.badge,.intro-social a,.sk-tabs button,.menu,.menu-close,.gh').forEach(el => {
    el.classList.add('mag');
    const mx = gsap.quickTo(el, 'x', { duration: .4, ease: 'power3' });
    const my = gsap.quickTo(el, 'y', { duration: .4, ease: 'power3' });
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * .35);
      my((e.clientY - r.top - r.height / 2) * .35);
    });
    el.addEventListener('mouseleave', () => { mx(0); my(0); });
  });

  /* ---- 3D TILT ---- */
  document.querySelectorAll('.sk,.serv,.cert,.prof-card,.xp-card,.code-card,.chips div,.stats > div').forEach(el => {
    el.classList.add('tilt');
    const rx = gsap.quickTo(el, 'rotationX', { duration: .5, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .5, ease: 'power3' });
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - .5) * 14);
      rx(-((e.clientY - r.top) / r.height - .5) * 14);
    });
    el.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });

  /* ---- PROJECT: cursor label + image parallax ---- */
  document.querySelectorAll('.proj').forEach(p => {
    const img = p.querySelector('.proj-img img');
    const ix = img && gsap.quickTo(img, 'x', { duration: .6, ease: 'power3' });
    const iy = img && gsap.quickTo(img, 'y', { duration: .6, ease: 'power3' });
    p.addEventListener('mouseenter', () => { cur.classList.add('label'); cur.textContent = 'VIEW'; });
    p.addEventListener('mouseleave', () => { cur.classList.remove('label'); cur.textContent = ''; if (img) { ix(0); iy(0); } });
    p.addEventListener('mousemove', e => {
      if (!img) return;
      const r = p.getBoundingClientRect();
      ix(((e.clientX - r.left) / r.width - .5) * -30);
      iy(((e.clientY - r.top) / r.height - .5) * -30);
    });
  });
  document.querySelectorAll('.cert').forEach(c => {
    c.addEventListener('mouseenter', () => { cur.classList.add('label'); cur.textContent = 'OPEN'; });
    c.addEventListener('mouseleave', () => { cur.classList.remove('label'); cur.textContent = ''; });
  });

  /* ---- NAV letter slide-up ---- */
  document.querySelectorAll('nav ul li a').forEach(a => {
    const t = a.textContent.trim();
    a.innerHTML = `<span class="w"><span class="l">${t}</span><span class="l c">${t}</span></span>`;
  });

  /* ---- DEVELOPER letters hoverable ---- */
  const dev = document.querySelector('.developer');
  if (dev) dev.innerHTML = dev.textContent.split('').map(ch => `<span>${ch}</span>`).join('');

  /* ---- Hero parallax dot + badge follow mouse ---- */
  const dot = document.querySelector('.dot-float'), hero = document.getElementById('hero');
  if (dot && hero) {
    const dx = gsap.quickTo(dot, 'x', { duration: 1, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 1, ease: 'power3' });
    hero.addEventListener('mousemove', e => {
      dx((e.clientX / innerWidth - .5) * 120);
      dy((e.clientY / innerHeight - .5) * 120);
    });
  }

  /* ---- Skill cards stagger in on scroll ---- */
  gsap.from('.sk', { opacity: 0, y: 40, scale: .95, duration: .6, stagger: .04, ease: 'power3.out',
    scrollTrigger: { trigger: '#skGrid', start: 'top 85%' } });
  gsap.from('.cert', { opacity: 0, y: 40, duration: .6, stagger: .06, ease: 'power3.out',
    scrollTrigger: { trigger: '#certList', start: 'top 85%' } });

  /* ---- Code card typing cursor blink ---- */
  const code = document.getElementById('codeBlock');
  if (code) { const b = document.createElement('span'); b.textContent = '▌'; b.style.cssText = 'color:var(--gold);animation:blink 1s steps(1) infinite'; code.appendChild(b);
    const st = document.createElement('style'); st.textContent = '@keyframes blink{50%{opacity:0}}'; document.head.appendChild(st); }

  ScrollTrigger.refresh();
})();