document.getElementById('xpList').innerHTML = EXPERIENCE.map(x => `
  <div class="xp ${x.current ? 'cur' : ''} reveal">
    <div class="xp-card">
      <div class="xp-top">
        <div><h3>${x.role}</h3><div class="co">${x.company}</div></div>
        <div class="xp-meta"><span class="xp-type">${x.type}</span><br>${x.years}</div>
      </div>
      <ul>${x.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <div class="xp-stack">${x.stack.map(s => `<span>${s}</span>`).join('')}</div>
    </div>
  </div>`).join('');
document.querySelectorAll('#xpList .reveal').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));