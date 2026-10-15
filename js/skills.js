const ICON = { frontend:"▣", programming:">_", ai:"✦", tools:"⚙" };
const LABEL = { frontend:"Frontend", programming:"Programming", ai:"AI", tools:"Tools" };
const grid = document.getElementById('skGrid');
grid.innerHTML = SKILLS.map(s => `
  <div class="sk" data-cat="${s.cat}">
    <div class="sk-top"><div class="sk-ico">${ICON[s.cat]}</div><h4>${s.n}</h4><span class="sk-tag">${LABEL[s.cat]}</span></div>
    <p>${s.d}</p>
    <div class="sk-foot">Hands-on usage</div>
  </div>`).join('');
document.querySelectorAll('.sk-tabs button').forEach(b => b.onclick = () => {
  document.querySelector('.sk-tabs .on').classList.remove('on'); b.classList.add('on');
  const f = b.dataset.f;
  document.querySelectorAll('.sk').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f));
  gsap.from('.sk:not(.hide)', { opacity: 0, y: 20, duration: .4, stagger: .03 });
  ScrollTrigger.refresh();
});
document.getElementById('cSkill').dataset.total = SKILLS.length;