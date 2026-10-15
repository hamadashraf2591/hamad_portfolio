(function () {
  const heads = ['#about .sec-title','#skills .sk-head h2','#experience .sec-title','#expertise .exp-left h2','#certificates .sec-title','#work .sec-title'];
  heads.forEach(sel => {
    const h = document.querySelector(sel);
    if (!h) return;
    h.classList.add('drip-head');
    if (sel.includes('sec-title')) {
      const w = document.createElement('div'); w.className = 'drip-center';
      h.parentNode.insertBefore(w, h); w.appendChild(h);
    }
    const fs = parseFloat(getComputedStyle(h).fontSize);
    const count = Math.min(10, Math.max(4, Math.round(h.textContent.length * 0.4)));
    for (let i = 0; i < count; i++) {
      const d = document.createElement('span'); d.className = 'd';
      const s = fs * (0.05 + Math.random() * 0.09);
      d.style.cssText = `width:${s}px;height:${s}px;left:${8 + Math.random() * 84}%;bottom:${0.42 * fs}px`;
      h.appendChild(d);
      gsap.to(d, { y: fs * (0.1 + Math.random() * 0.25), duration: 2 + Math.random() * 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: Math.random() });
    }
  });
  ScrollTrigger.refresh();
})();