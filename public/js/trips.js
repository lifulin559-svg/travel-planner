// 行程列表 / 搜索 / 分页
const Trips = (() => {
  let currentParams = {};

  async function renderList(params = {}) {
    const app = document.getElementById('app');
    const search = params.search || '';
    app.innerHTML = `
      <div class="hero">
        <h1>🌸 旅途札记</h1>
        <p>收集每一次心动的旅程 · 发现、规划、分享你的二次元之旅</p>
        <div class="hero-search">
          <input class="form-control" id="listSearch" placeholder="搜索行程、目的地、关键词…" value="${UI.escapeHtml(search)}">
          <button class="btn btn-primary" id="listSearchBtn">🔍 搜索</button>
        </div>
        <div class="hero-tags">
          <button class="tag pink" data-tag="樱花">🌸 樱花</button>
          <button class="tag blue" data-tag="东京">🗼 东京</button>
          <button class="tag lavender" data-tag="动漫">🎌 动漫巡礼</button>
          <button class="tag mint" data-tag="冬日">❄️ 冬日</button>
        </div>
      </div>
      <div class="container" style="padding:10px 16px 60px">
        <div class="section-head" style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:16px">
          <div>
            <h2 style="font-size:20px;font-weight:800">${search ? '搜索结果' : '✨ 热门行程'}</h2>
            <p class="section-sub" id="listStat" style="color:var(--ink-soft);font-size:13px;margin-top:2px">加载中…</p>
          </div>
        </div>
        <div class="trip-grid" id="tripGrid"></div>
        <div id="listPager" style="display:flex;gap:8px;justify-content:center;margin-top:28px"></div>
      </div>`;

    document.getElementById('listSearchBtn').onclick = doSearch;
    document.getElementById('listSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
    document.querySelectorAll('.hero-tags .tag').forEach(t => {
      t.onclick = () => { location.hash = '#/?search=' + encodeURIComponent(t.dataset.tag); };
    });
    if (search) document.getElementById('globalSearch').value = search;

    currentParams = { ...params, page: params.page || 1, pageSize: 12 };
    await load();
  }

  function doSearch() {
    const v = document.getElementById('listSearch').value.trim();
    location.hash = '#/?search=' + encodeURIComponent(v);
  }

  async function load() {
    const grid = document.getElementById('tripGrid');
    grid.innerHTML = '<div class="skeleton-card" style="grid-column:1/-1;padding:40px;text-align:center;color:var(--ink-soft)">加载行程中… 🌸</div>';
    try {
      const data = await API.listTrips(currentParams);
      const list = data.list || [];
      document.getElementById('listStat').textContent = searchText() + ` · 共 ${data.total || 0} 条`;
      if (!list.length) {
        grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><span class="empty-emoji">🍃</span><p>还没有相关行程，去创建第一个吧～</p><a href="#/editor" class="btn btn-primary" style="margin-top:14px">✏️ 规划行程</a></div>`;
        document.getElementById('listPager').innerHTML = '';
        return;
      }
      grid.innerHTML = list.map(UI.tripCardHTML).join('');
      grid.querySelectorAll('.trip-card').forEach(c => {
        c.onclick = () => { location.hash = '#/trip/' + c.dataset.id; };
      });
      renderPager(data.total || 0);
    } catch (e) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><span class="empty-emoji">😢</span><p>${UI.escapeHtml(e.message)}</p></div>`;
    }
  }

  function searchText() {
    return currentParams.search ? `「${currentParams.search}」` : '全部行程';
  }

  function renderPager(total) {
    const pageSize = currentParams.pageSize;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const cur = currentParams.page;
    if (pages <= 1) { document.getElementById('listPager').innerHTML = ''; return; }
    let html = '';
    const go = (p) => { currentParams.page = p; load(); window.scrollTo({ top: 300, behavior: 'smooth' }); };
    html += `<button class="btn btn-ghost" ${cur <= 1 ? 'disabled' : ''} id="pgPrev">‹ 上一页</button>`;
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - cur) <= 1) {
        html += `<button class="btn ${i === cur ? 'btn-primary' : 'btn-ghost'}" data-p="${i}">${i}</button>`;
      } else if (Math.abs(i - cur) === 2) {
        html += `<span style="padding:0 4px;color:var(--ink-soft)">…</span>`;
      }
    }
    html += `<button class="btn btn-ghost" ${cur >= pages ? 'disabled' : ''} id="pgNext">下一页 ›</button>`;
    const el = document.getElementById('listPager');
    el.innerHTML = html;
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => go(+b.dataset.p));
    document.getElementById('pgPrev').onclick = () => cur > 1 && go(cur - 1);
    document.getElementById('pgNext').onclick = () => cur < pages && go(cur + 1);
  }

  return { renderList };
})();
