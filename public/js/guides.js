// 城市指南模块：城市攻略百科（亮点/美食/住宿/交通/预算/避坑）
// 数据从 /data/guides.json 懒加载，首屏不再随 JS 下载 21KB 数据
const Guides = (() => {
  let cache = null;
  const filter = { q: '', country: '全部' };

  // 转义：避免 null/undefined 输出 "null"，也不丢弃数字 0
  const esc = (s) => (s == null ? '' : UI.escapeHtml(String(s)));

  async function load() {
    if (!cache) {
      try {
        const res = await fetch('/data/guides.json', { cache: 'no-cache' });
        cache = await res.json();
      } catch (e) {
        console.error('加载指南数据失败', e);
        cache = [];
      }
    }
    return cache;
  }

  // 封面图加载失败时的渐变兜底（城市图标 + 名称），避免空白占位
  function coverFallback(name, icon) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2ea"/><stop offset="1" stop-color="#dceefa"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="400" y="200" font-size="84" text-anchor="middle">${icon}</text><text x="400" y="300" font-size="40" font-weight="700" fill="#31425f" text-anchor="middle" font-family="sans-serif">${name}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // 给容器内所有带兜底标记的图片绑定 error 事件
  function bindImgFallbacks(root) {
    root.querySelectorAll('img[data-fb-name]').forEach((img) => {
      img.addEventListener('error', function once() {
        if (img.dataset.fb !== '1') {
          img.dataset.fb = '1';
          img.src = coverFallback(img.dataset.fbName || '', img.dataset.fbIcon || '');
        }
      });
    });
  }

  function cardHTML(c) {
    return `<a class="card trip-card guide-card" href="#/guides/${c.slug}" aria-label="${esc(c.name)}城市指南">
      <div class="trip-cover">
        <img src="${c.cover}" alt="${esc(c.name)}城市封面" loading="lazy" width="800" height="450"
             data-fb-name="${esc(c.name)}" data-fb-icon="${c.icon}">
      </div>
      <div class="trip-body">
        <div class="guide-head">
          <span class="guide-icon" aria-hidden="true">${c.icon}</span>
          <h3 class="guide-title">${esc(c.name)}</h3>
          <span class="tag blue">${esc(c.country)}</span>
        </div>
        <p class="guide-intro">${esc(c.intro)}</p>
        <div class="guide-tags">
          <span class="tag">🗓️ 建议 ${esc(c.days)}</span>
          <span class="tag lavender">🌸 ${esc(c.season)}</span>
        </div>
      </div>
    </a>`;
  }

  function setMeta(name, content) {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute('name', name); document.head.appendChild(el); }
    el.setAttribute('content', content);
  }
  function setOg(prop, content) {
    let el = document.querySelector(`meta[property="${prop}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute('property', prop); document.head.appendChild(el); }
    el.setAttribute('content', content);
  }

  // ============ 列表页 ============
  async function renderList(params = {}) {
    const list = await load();
    const app = document.getElementById('app');
    document.title = '城市指南 | 旅途札记';
    setMeta('description', '北京、上海、成都、西安、桂林、曼谷、首尔、巴黎的完整城市攻略：必去亮点、必吃美食、住宿区域、交通贴士、预算参考与避坑内行贴士。');

    if (params.q != null && params.q !== '') filter.q = params.q;

    const countries = ['全部', ...Array.from(new Set(list.map((c) => c.country)))];
    const q = filter.q.trim().toLowerCase();
    const matched = list.filter((c) => {
      if (filter.country !== '全部' && c.country !== filter.country) return false;
      if (!q) return true;
      const hay = [c.name, c.country, c.intro, c.season, c.days,
        ...c.highlights.map((h) => h.name + h.desc),
        ...c.foods.map((f) => f.name)].join(' ').toLowerCase();
      return hay.includes(q);
    });

    app.innerHTML = `
      <div class="hero guide-hero">
        <h1>📖 <span class="grad">城市指南</span></h1>
        <p>亮点 · 美食 · 住宿 · 交通 · 预算 · 避坑，每座城市的完整攻略</p>
      </div>

      <div class="guide-filter" role="search" aria-label="筛选城市指南">
        <input type="search" id="guideSearch" class="form-control guide-search" placeholder="搜索城市 / 景点 / 美食…" value="${esc(filter.q)}" aria-label="搜索城市指南">
        <div class="guide-chips" role="tablist" aria-label="按国家筛选">
          ${countries.map((co) => `<button class="chip ${co === filter.country ? 'active' : ''}" data-country="${esc(co)}" role="tab" aria-selected="${co === filter.country}">${esc(co)}</button>`).join('')}
        </div>
      </div>

      <h2 class="guide-section-title">全部城市 <span class="guide-count">共 ${matched.length} 座</span></h2>
      ${matched.length
        ? `<div class="guide-grid">${matched.map(cardHTML).join('')}</div>`
        : `<div class="empty"><span class="empty-emoji">🔍</span><p>没有找到匹配“${esc(filter.q)}”的城市指南</p><button class="btn btn-ghost" id="clearGuideFilter">清空筛选</button></div>`}
    `;

    const search = document.getElementById('guideSearch');
    search.addEventListener('input', (e) => { filter.q = e.target.value; renderList(); });
    app.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { filter.country = b.dataset.country; renderList(); }));
    const clear = document.getElementById('clearGuideFilter');
    if (clear) clear.onclick = () => { filter.q = ''; filter.country = '全部'; renderList(); };

    bindImgFallbacks(app);
  }

  function section(title, inner) {
    // 标题也转义，避免将来引入动态内容时成为注入点
    return `<section class="card info-panel guide-section"><h2>${esc(title)}</h2>${inner}</section>`;
  }

  // ============ 详情页 ============
  async function renderDetail(slug) {
    const list = await load();
    const c = list.find((g) => g.slug === slug);
    const app = document.getElementById('app');

    if (!c) {
      document.title = '未找到城市指南 | 旅途札记';
      app.innerHTML = `<div class="empty"><span class="empty-emoji">📖</span><p>未找到该城市指南</p><a class="btn btn-primary" href="#/guides" style="margin-top:14px">返回指南列表</a></div>`;
      return;
    }

    document.title = `${c.name} · 城市指南 | 旅途札记`;
    setMeta('description', `${c.name}（${c.country}）攻略：${c.intro} 建议游玩${c.days}，最佳季节${c.season}。`);
    setOg('og:title', `${c.name} · 城市指南`);
    setOg('og:description', c.intro);
    setOg('og:image', c.cover);

    const idx = list.findIndex((g) => g.slug === slug);
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    const related = list.filter((g) => g.slug !== slug).slice(0, 3);

    app.innerHTML = `
      <div class="page--read">
        <nav class="guide-breadcrumb" aria-label="面包屑">
          <a href="#/">首页</a><span aria-hidden="true">/</span>
          <a href="#/guides">城市指南</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(c.name)}</span>
        </nav>

        <article class="card guide-hero-card">
          <div class="guide-cover">
            <img src="${c.cover}" alt="${esc(c.name)}城市封面" width="800" height="450"
                 data-fb-name="${esc(c.name)}" data-fb-icon="${c.icon}">
            <div class="guide-cover-mask"></div>
            <div class="guide-cover-text">
              <span class="guide-cover-icon" aria-hidden="true">${c.icon}</span>
              <h1>${esc(c.name)}</h1>
              <span class="tag blue">${esc(c.country)}</span>
            </div>
          </div>
          <div class="guide-hero-body">
            <p class="guide-intro-text">${esc(c.intro)}</p>
            <div class="guide-tags">
              <span class="tag">🗓️ 建议游玩 ${esc(c.days)}</span>
              <span class="tag lavender">🌸 最佳季节 ${esc(c.season)}</span>
              <a class="tag tag-link" href="#/editor">🧳 去规划行程 →</a>
            </div>
          </div>
        </article>

        ${section('✨ 必去亮点', `<div class="guide-hl-grid">${c.highlights.map((h) => `
          <div class="guide-hl-item">
            <div class="guide-hl-head"><b>${esc(h.name)}</b><span class="tag">${esc(h.ticket)}</span></div>
            <div class="guide-hl-desc">${esc(h.desc)}</div>
          </div>`).join('')}</div>`)}

        ${section('🍜 必吃美食', `<div class="guide-food-grid">${c.foods.map((f) => `
          <div class="guide-food-item"><span>${esc(f.name)}</span><span class="guide-food-price">${esc(f.price)}</span></div>`).join('')}</div>`)}

        ${section('🏨 住宿区域推荐', `<div class="guide-stay-grid">${c.stays.map((s) => `
          <div class="guide-stay-item"><b>${esc(s.area)}</b><div class="guide-stay-desc">${esc(s.desc)}</div></div>`).join('')}</div>`)}

        ${section('🚇 交通贴士', `<ul class="guide-list">${c.transport.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}

        ${section('💰 预算参考', `<div class="guide-budget">${esc(c.budget.range)}</div><p class="guide-muted">${esc(c.budget.note)}</p>`)}

        ${section('📌 内行贴士与避坑', `<ul class="guide-list">${c.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}

        <nav class="guide-pager" aria-label="上一座与下一座城市">
          <a class="guide-pager-btn" href="#/guides/${prev.slug}">
            <span class="guide-pager-arrow">← 上一座</span>
            <span class="guide-pager-name">${esc(prev.icon)} ${esc(prev.name)}</span>
          </a>
          <a class="guide-pager-btn guide-pager-next" href="#/guides/${next.slug}">
            <span class="guide-pager-arrow">下一座 →</span>
            <span class="guide-pager-name">${esc(next.icon)} ${esc(next.name)}</span>
          </a>
        </nav>

        <h2 class="guide-section-title">继续探索其他城市</h2>
        <div class="guide-grid guide-grid--related">${related.map(cardHTML).join('')}</div>
      </div>`;

    bindImgFallbacks(app);
    window.scrollTo(0, 0);
  }

  return { renderList, renderDetail };
})();
