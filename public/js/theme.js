// 深色模式
const Theme = (() => {
  const KEY = 'tp_theme';
  function apply(theme) {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
  function init() {
    let saved = localStorage.getItem(KEY);
    if (!saved) {
      saved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    apply(saved);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', toggle);
  }
  function toggle() {
    const cur = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY, next);
    apply(next);
  }
  return { init, toggle };
})();
