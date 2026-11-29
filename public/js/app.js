// 应用入口：hash 路由 + 初始化
const App = (() => {
  function parseHash() {
    let h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const params = {};
    if (qs) new URLSearchParams(qs).forEach((v, k) => params[k] = v);
    return { path: path || '/', params };
  }

  function renderUserArea() {
    const area = document.getElementById('userArea');
    const user = API.getUser();
    if (user) {
      area.innerHTML = `
        <div class="avatar-chip" id="userChip" title="个人中心">
          ${UI.avatarHTML(user)}
          <span style="font-weight:600;font-size:13px">${UI.escapeHtml(user.nickname || user.username)}</span>
        </div>`;
      document.getElementById('userChip').onclick = () => location.hash = '#/profile';
    } else {
      area.innerHTML = `<a href="#/login" class="btn btn-primary">登录 / 注册</a>`;
    }
  }

  function setActiveNav(path) {
    document.querySelectorAll('.nav-link').forEach(a => {
      const r = a.getAttribute('data-route');
      // 精确匹配，或子路由（/editor/*、/profile/*、/guides/*）也高亮对应导航
      const active = path === r || ((r === '/editor' || r === '/profile' || r === '/guides') && path.startsWith(r + '/'));
      a.classList.toggle('active', active);
    });
  }

  function addHistory(trip) {
    if (!trip || !trip.id) return;
    const key = API.historyKey();
    let list = [];
    try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch {}
    list = list.filter(t => t.id !== trip.id);
    list.unshift({ id: trip.id, title: trip.title, cover: trip.cover, destination: trip.destination, at: Date.now() });
    if (list.length > 20) list = list.slice(0, 20);
    localStorage.setItem(key, JSON.stringify(list));
  }

  async function route() {
    const { path, params } = parseHash();
    setActiveNav(path);
    window.scrollTo({ top: 0 });
    const app = document.getElementById('app');
    const user = API.getUser();

    try {
      if (path === '/' || path === '') {
        await Trips.renderList(params);
      } else if (path === '/login') {
        Auth.render('login');
      } else if (path === '/register') {
        Auth.render('register');
      } else if (path === '/editor') {
        if (!user) { location.hash = '#/login'; return; }
        await Editor.render();
      } else if (path.startsWith('/editor/')) {
        if (!user) { location.hash = '#/login'; return; }
        const id = path.split('/')[2];
        await Editor.render(id);
      } else if (path.startsWith('/trip/')) {
        const id = path.split('/')[2];
        const trip = await Detail.render(id);
        if (trip) addHistory(trip);
      } else if (path.startsWith('/share/')) {
        const token = path.split('/')[2];
        await Detail.renderShare(token);
      } else if (path === '/tools') {
        Tools.render();
      } else if (path === '/guides') {
        await Guides.renderList(params);
      } else if (path.startsWith('/guides/')) {
        await Guides.renderDetail(path.split('/')[2]);
      } else if (path === '/profile') {
        if (!user) { location.hash = '#/login'; return; }
        await Profile.render();
      } else {
        app.innerHTML = `<div class="empty"><span class="empty-emoji">🧭</span><p>页面走丢啦～</p><a href="#/" class="btn btn-primary" style="margin-top:14px">回首页</a></div>`;
      }
    } catch (e) {
      console.error(e);
      app.innerHTML = `<div class="empty"><span class="empty-emoji">😢</span><p>${UI.escapeHtml(e.message || '加载失败')}</p><a href="#/" class="btn btn-ghost" style="margin-top:14px">回首页</a></div>`;
    }
  }

  function init() {
    Theme.init();
    Sakura.init();
    renderUserArea();

    window.addEventListener('hashchange', route);
    window.addEventListener('storage', (e) => {
      if (e.key === 'tp_token') renderUserArea();
    });

    // 全局搜索：在指南页则过滤指南，否则跳首页搜索
    const search = document.getElementById('globalSearch');
    const topbarRight = document.querySelector('.topbar-right');
    function closeMobileSearch() { if (topbarRight) topbarRight.classList.remove('search-open'); }
    if (search) {
      search.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const cur = (location.hash.replace(/^#/, '')).split('?')[0];
          const q = encodeURIComponent(search.value.trim());
          location.hash = cur.startsWith('/guides') ? `#/guides?q=${q}` : `#/?search=${q}`;
          closeMobileSearch();
        }
      });
      search.addEventListener('blur', () => setTimeout(closeMobileSearch, 200));
    }
    // 移动端：把搜索框收进图标，点击展开
    const searchToggle = document.getElementById('searchToggle');
    if (searchToggle && topbarRight) {
      searchToggle.addEventListener('click', () => {
        topbarRight.classList.toggle('search-open');
        if (topbarRight.classList.contains('search-open')) setTimeout(() => search && search.focus(), 60);
      });
    }

    // 回到顶部
    const backTop = document.getElementById('backTop');
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('hidden', window.scrollY < 400);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 关闭模态框（点遮罩）
    document.getElementById('modalMask').addEventListener('click', (e) => {
      if (e.target.id === 'modalMask') UI.closeModal();
    });

    // 暴露刷新用户区的方法
    window.refreshUserArea = renderUserArea;

    route();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { route, renderUserArea };
})();
