gsap.registerPlugin(ScrollTrigger);
const P = PROFILE, $ = id => document.getElementById(id);

/* LENIS */
const lenis = new Lenis({ lerp: .08 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

/* PROFILE RENDER */
document.title = `${P.name} — ${P.role}`;
$('pName').textContent = P.name; $('pName2').textContent = P.name;
$('pIntro').textContent = P.intro; $('pFocus').textContent = P.focus; $('pFocus2').textContent = P.focus;
$('pLoc').textContent = P.locationShort; $('pLoc2').textContent = P.location;
$('pEmail').textContent = P.email; $('pMail').href = $('pMail2').href = `mailto:${P.email}`;
$('pCv').href = $('pCv2').href = P.cv; $('pStatus').textContent = `• ${P.status}`;
$('sGit').href = $('fGit').href = P.socials.github; $('sLin').href = $('fLin').href = P.socials.linkedin;
$('sWa').href = P.socials.whatsapp; $('fIg').href = P.socials.instagram;
$('pEmail').onclick = () => { navigator.clipboard.writeText(P.email); $('pEmail').textContent = 'Copied ✓'; setTimeout(() => $('pEmail').textContent = P.email, 1500); };

$('codeBlock').innerHTML =
`<span class="c">// ${P.name.replace(/\s/g,'')}.ts</span>
<span class="k">export const</span> developer: <span class="p">StudentEngineer</span> = {
  name: <span class="s">"${P.name}"</span>,
  role: <span class="s">"${P.role}"</span>,
  location: <span class="s">"${P.location}"</span>,
  focusAreas: [
${P.focusAreas.map(f => `    <span class="s">"${f}"</span>`).join(',\n')}
  ],
  currentlyBuilding: <span class="s">"${P.currentlyBuilding}"</span>,
  status: <span class="s">"${P.status}"</span>
};`;

$('skillTrack').innerHTML = [...P.skills, ...P.skills].map(s => `<span>${s}</span>`).join('');
$('skillPills').innerHTML = P.skills.slice(0, 10).map(s => `<span>${s.toUpperCase()}</span>`).join('');
$('aboutText').innerHTML = P.about.map(t => `<p>${t}</p>`).join('');
$('servGrid').innerHTML = P.services.map(s => `<div class="serv"><h4><i>${s.ico}</i>${s.t}</h4><p>${s.d}</p></div>`).join('');
$('expList').innerHTML = P.services.map((s, i) => `<div class="exp-item"><span class="num">0${i+1}</span><div class="ico">${s.ico}</div><div><h3>${s.t}</h3><p>${s.d}</p></div><span class="ext">↗</span></div>`).join('');
$('mindList').innerHTML = P.mindset.map(m => `<li><b>${m.t}:</b> ${m.d}</li>`).join('');
$('eduList').innerHTML = P.education.map(e => `<div class="edu-item ${e.current?'cur':''}"><h5>${e.degree}<span>${e.years}</span></h5><p>${e.inst}</p><code>${e.score}</code></div>`).join('');
$('learnList').innerHTML = P.learning.map(l => `<span>${l}</span>`).join('');

/* PROJECTS */
$('projectsList').innerHTML = PROJECTS.map(p => `
  <article class="proj reveal">
    <div class="proj-txt"><small>${p.label} / ${p.num}</small><h3>${p.title}</h3><p>${p.desc}</p>
      <div class="stack">${p.stack.map(s => `<span>${s}</span>`).join('')}</div>
      <a class="gh" href="${p.github}" target="_blank">GITHUB ↗</a></div>
    <div class="proj-img"><img src="${p.img}" alt="${p.hover}" onerror="this.style.display='none'"></div>
    <div class="proj-hover">${p.hover}</div>
    <a class="live" href="${p.live}" target="_blank">LIVE<br>DEMO ↗</a>
  </article>`).join('');

/* CERTIFICATES */
$('certList').innerHTML = CERTIFICATES.map(c => `
  <div class="cert reveal" data-img="${c.img}">
    <div class="cert-img"><img src="${c.img}" alt="" onerror="this.parentElement.innerHTML='<div class=\\'cert-ph\\'>${c.org}</div>'"></div>
    <div class="cert-body"><small>${c.org.toUpperCase()} • ${c.year}</small><h3>${c.title}</h3><p>Click to view certificate</p>
      ${c.link && c.link !== '#' ? `<a href="${c.link}" target="_blank">VERIFY ↗</a>` : ''}</div>
  </div>`).join('');

const lb = $('lightbox');
document.querySelectorAll('.cert').forEach(c => c.onclick = () => { lb.querySelector('img').src = c.dataset.img; lb.classList.add('show'); lenis.stop(); });
lb.onclick = () => { lb.classList.remove('show'); lenis.start(); };

/* COUNTERS */
const counter = (el, to) => gsap.fromTo(el, { innerText: 0 }, { innerText: to, duration: 1.6, snap: { innerText: 1 }, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
counter($('cProj'), PROJECTS.length); counter($('cSkill'), P.skills.length); counter($('cCert'), CERTIFICATES.length);

/* MENU + ANCHORS */
const overlay = $('menu-overlay');
const closeMenu = () => { overlay.classList.remove('open'); lenis.start(); };
$('menuBtn').onclick = () => { overlay.classList.add('open'); lenis.stop(); };
document.querySelector('.menu-close').onclick = closeMenu;
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  const target = id.length > 1 ? document.querySelector(id) : null;
  if (!target) return;
  e.preventDefault(); closeMenu();
  try { lenis.scrollTo(target, { offset: 0, duration: 1.4 }); }
  catch (err) { target.scrollIntoView({ behavior: 'smooth' }); }
}));

/* CURSOR */
const cur = document.querySelector('.cursor');
window.addEventListener('mousemove', e => gsap.to(cur, { x: e.clientX, y: e.clientY, duration: .15 }));
document.querySelectorAll('a,.proj,.exp-item,.cert,.menu,.serv,.copy').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('hover'));
  el.addEventListener('mouseleave', () => cur.classList.remove('hover'));
});

/* PRELOADER */
lenis.stop();
const count = document.querySelector('.pl-count'), ring = document.querySelector('.pl-ring'), hello = document.querySelector('.pl-hello');
let n = 0;
const timer = setInterval(() => {
  n += Math.floor(Math.random() * 4) + 1; if (n > 100) n = 100;
  count.textContent = n + '%';
  if (n === 100) { clearInterval(timer); showHello(); }
}, 40);
function showHello() {
  gsap.timeline()
    .to([count, ring], { opacity: 0, y: -30, duration: .5, stagger: .1 })
    .set(hello, { opacity: 1 })
    .to('.pl-hello span', { opacity: 1, y: 0, duration: .4, stagger: .12, ease: 'back.out(2)' })
    .to(hello, { opacity: 0, scale: 1.1, duration: .5, delay: .6 })
    .to('#preloader', { yPercent: -100, duration: 1, ease: 'power4.inOut', onComplete: () => { $('preloader').remove(); lenis.start(); heroIn(); } });
}
function heroIn() {
  gsap.from('nav', { y: -40, opacity: 0, duration: .8 });
  gsap.from('.creative', { scale: .6, opacity: 0, duration: 1, ease: 'power3.out', delay: .2 });
  gsap.from('.developer,.tags', { y: 30, opacity: 0, duration: .8, stagger: .15, delay: .6 });
  gsap.from('.hero-bottom', { opacity: 0, duration: 1, delay: 1 });
}

/* REVEAL */
document.querySelectorAll('.reveal').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));

/* WORK DRIPS */
const ww = $('workWord');
for (let i = 0; i < 14; i++) {
  const d = document.createElement('span'); d.className = 'drip';
  const s = 8 + Math.random() * 26;
  d.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;bottom:${10 + Math.random() * 25}%`;
  ww.appendChild(d);
  gsap.to(d, { y: 60 + Math.random() * 120, duration: 2 + Math.random() * 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: Math.random() });
}
gsap.fromTo(ww, { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#work-intro', start: 'top 80%', end: 'top 10%', scrub: true } });
gsap.to('.creative', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });