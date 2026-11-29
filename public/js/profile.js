// 个人中心：我的行程 / 收藏 / 浏览历史(localStorage)
const Profile = (() => {
  let activeTab = 'mine';

  async function render() {
    const user = API.getUser();
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container" style="max-width:1000px;padding:16px 16px 60px">
        <div class="card profile-head">
          ${UI.avatarHTML(user, 'lg')}
          <div>
            <h2 style="font-size:20px;font-weight:800">${UI.escapeHtml(user.nickname || user.username)}</h2>
            <p style="color:var(--ink-soft);font-size:13px">@${UI.escapeHtml(user.username)} · 欢迎回来，今天也要元气满满哦 🌸</p>
          </div>
          <button class="btn btn-ghost" id="logoutBtn" style="margin-left:auto">🚪 退出登录</button>
        </div>
        <div class="profile-tabs">
          <button class="active" data-tab="mine">📝 我的行程</button>
          <button data-tab="fav">⭐ 我的收藏</button>
          <button data-tab="history">🕐 浏览历史</button>
        </div>
        <div id="profileBody"></div>
      </div>`;

    document.getElementById('logoutBtn').onclick = () => Auth.logout();
    app.querySelectorAll('.profile-tabs button').forEach(b => {
      b.onclick = () => {
        app.querySelectorAll('.profile-tabs button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        activeTab = b.dataset.tab;
        loadTab();
      };
    });
    loadTab();
  }

  async function loadTab() {
    const body = document.getElementById('profileBody');
    if (activeTab === 'mine') {
      body.innerHTML = '<div style="padding:30px;text-align:center;color:var(--ink-soft)">加载中…</div>';
      const r = await API.myTrips();
      const list = r.list || r.trips || r || [];
      renderGrid(list, '你还没有创建行程，去规划第一个吧～', true);
    } else if (activeTab === 'fav') {
      body.innerHTML = '<div style="padding:30px;text-align:center;color:var(--ink-soft)">加载中…</div>';
      const r = await API.myFavorites();
      const list = r.list || r.trips || r || [];
      renderGrid(list, '还没有收藏的行程，去发现页逛逛吧～', false);
    } else {
      renderHistory();
    }
  }

  function renderGrid(list, emptyText, canEdit) {
    const body = document.getElementById('profileBody');
    if (!list.length) {
      body.innerHTML = `<div class="empty"><span class="empty-emoji">🍃</span><p>${emptyText}</p><a href="#/editor" class="btn btn-primary" style="margin-top:14px">✏️ 规划行程</a></div>`;
      return;
    }
    body.innerHTML = `<div class="trip-grid">${list.map(UI.tripCardHTML).join('')}</div>`;
    body.querySelectorAll('.trip-card').forEach(c => {
      c.onclick = () => { location.hash = '#/trip/' + c.dataset.id; };
    });
  }

  function renderHistory() {
    const body = document.getElementById('profileBody');
    let list = [];
    try { list = JSON.parse(localStorage.getItem(API.historyKey()) || '[]'); } catch {}
    if (!list.length) {
      body.innerHTML = `<div class="empty"><span class="empty-emoji">🕐</span><p>暂无浏览记录</p><a href="#/" class="btn btn-primary" style="margin-top:14px">去发现行程</a></div>`;
      return;
    }
    body.innerHTML = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:10px">
        <button class="btn btn-ghost" id="clearHistory">🗑 清空历史</button>
      </div>
      <div class="card" style="padding:6px;max-width:680px;margin:0 auto">
        ${list.map(t => `
          <div class="history-item" data-id="${t.id}">
            <div class="history-cover">${UI.safeUrl(t.cover) ? `<img src="${UI.escapeAttr(UI.safeUrl(t.cover))}" onerror="this.style.display='none'">` : '<span>🗾</span>'}</div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${UI.escapeHtml(t.title)}</div>
              <div style="font-size:12px;color:var(--ink-soft)">${t.destination ? '📍 ' + UI.escapeHtml(t.destination) + ' · ' : ''}${t.at ? new Date(t.at).toLocaleString('zh-CN') : ''}</div>
            </div>
            <span style="color:var(--ink-soft)">›</span>
          </div>`).join('')}
      </div>`;
    body.querySelectorAll('.history-item').forEach(i => i.onclick = () => { location.hash = '#/trip/' + i.dataset.id; });
    document.getElementById('clearHistory').onclick = () => {
      UI.confirmDialog('清空全部浏览历史？', () => {
        localStorage.removeItem(API.historyKey());
        renderHistory();
        UI.toast('已清空', 'success');
      });
    };
  }

  return { render };
})();
