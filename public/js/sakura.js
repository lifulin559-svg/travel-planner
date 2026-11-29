// 樱花雨背景（移植自二次元手账风）
const Sakura = (() => {
  function init() {
    const wrap = document.getElementById('sakuraBg');
    if (!wrap) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const count = window.innerWidth < 720 ? 16 : 32;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'petal';
      const size = 8 + Math.random() * 12;
      p.style.left = Math.random() * 100 + '%';
      p.style.width = size + 'px';
      p.style.height = (size * 1.2) + 'px';
      p.style.animationDuration = (7 + Math.random() * 9) + 's';
      p.style.animationDelay = (-Math.random() * 16) + 's';
      p.style.opacity = (0.6 + Math.random() * 0.35).toFixed(2);
      wrap.appendChild(p);
    }
  }
  return { init };
})();
