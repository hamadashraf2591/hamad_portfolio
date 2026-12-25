(function () {
  var root = document.documentElement;
  function setIcon() {
    var btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = root.dataset.theme === 'light' ? '🌙' : '☀️';
  }
  function apply(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('hamad-theme', theme); } catch (e) {}
    setIcon();
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: theme } }));
  }
  var saved;
  try { saved = localStorage.getItem('hamad-theme'); } catch (e) {}
  if (!root.dataset.theme || ['light', 'dark'].indexOf(root.dataset.theme) === -1) {
    root.dataset.theme = saved || 'dark';
  }
  setIcon();
  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', function () {
      apply(root.dataset.theme === 'light' ? 'dark' : 'light');
    });
  }
})();
