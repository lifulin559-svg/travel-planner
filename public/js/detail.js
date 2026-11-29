// 行程详情：地图 / 天气 / 倒计时 / 评论点赞 / 收藏复制 / 分享海报 / 导出 PDF
const Detail = (() => {
  let current = null;
  let map = null;

  async function render(id) {
    const app = document.getElementById('app');
    app.innerHTML = '<div style="padding:60px;text-align:center;color:var(--ink-soft)">加载行程中… 🌸</div>';
    const t = await API.getTrip(id);
    current = t;
    renderDetail(t, false);
    setTimeout(() => loadExtras(t), 60);
    return t;
  }

  async function renderShare(token) {
    const app = document.getElementById('app');
    app.innerHTML = '<div style="padding:60px;text-align:center;color:var(--ink-soft)">加载分享行程中… 🌸</div>';
    const t = await API.getShare(token);
    current = t;
    renderDetail(t, true);
    setTimeout(() => loadExtras(t), 60);
  }

  function renderDetail(t, shareMode) {
    const app = document.getElementById('app');
    const user = API.getUser();
    const isOwn = user && t.author_id === user.id;
    const cd = UI.countdownTo(t.start_date);
    const totalCost = (t.days || []).reduce((s, d) => s + (d.activities || []).reduce((a, x) => a + (Number(x.cost) || 0), 0), 0);
    let countdownHTML = '';
    if (cd !== null && cd >= 0) {
      countdownHTML = `<div class="card countdown-box">
        <div style="font-size:13px;color:var(--ink-soft)">距离出发还有</div>
        <div class="countdown-num">${cd}</div>
        <div style="font-size:13px">天 ${cd === 0 ? '· 就是今天！🎉' : '· 准备出发吧～'}</div>
      </div>`;
    } else if (cd !== null && cd < 0) {
      countdownHTML = `<div class="card countdown-box" style="opacity:.75">
        <div>这次旅程已经结束</div>
        <div style="font-size:13px;color:var(--ink-soft);margin-top:4px">已过去 ${-cd} 天，期待下次旅行 🌸</div>
      </div>`;
    }

    app.innerHTML = `
      <div class="container" style="max-width:1100px;padding:16px 16px 60px" id="detailPrint">
        <div class="detail-cover">
          ${UI.safeUrl(t.cover) ? `<img src="${UI.escapeAttr(UI.safeUrl(t.cover))}" onerror="this.style.display='none'">` : '<div class="no-img-big">🗾</div>'}
          <div class="detail-cover-mask">
            <h1>${UI.escapeHtml(t.title)}</h1>
            ${t.description ? `<p>${UI.escapeHtml(t.description)}</p>` : ''}
          </div>
        </div>
        <div class="detail-grid">
          <div class="detail-main">
            <div class="card" style="padding:20px">
              <div class="detail-tags">
                ${t.destination ? `<span class="tag blue">📍 ${UI.escapeHtml(t.destination)}</span>` : ''}
                ${t.start_date ? `<span class="tag">📅 ${UI.formatDateCN(t.start_date)}${t.end_date ? ' ~ ' + UI.formatDateCN(t.end_date) : ''}</span>` : ''}
                ${t.budget ? `<span class="tag pink">💰 预算 ${UI.formatMoney(t.budget)}</span>` : ''}
                <span class="tag mint">🧮 花费合计 ${UI.formatMoney(totalCost)}</span>
              </div>
              <div class="detail-author">
                ${UI.avatarHTML({ avatar: t.author_avatar, nickname: t.author_name })}
                <div>
                  <div style="font-weight:700">${UI.escapeHtml(t.author_name || '')}</div>
                  <div style="font-size:12px;color:var(--ink-soft)">创建于 ${UI.formatDateCN(t.created_at)}</div>
                </div>
                <div class="detail-actions no-print" style="margin-left:auto">
                  <button class="btn btn-ghost" id="actLike">${t.liked ? '❤️' : '🤍'} ${t.like_count || 0}</button>
                  <button class="btn btn-ghost" id="actFav">${t.favorited ? '⭐' : '☆'} ${t.favorite_count || 0}</button>
                  <button class="btn btn-ghost" id="actCopy">📋 复制</button>
                  <button class="btn btn-ghost" id="actShare">🔗 分享</button>
                  ${isOwn ? `<a href="#/editor/${t.id}" class="btn btn-primary">✏️ 编辑</a>` : ''}
                  <button class="btn btn-ghost no-print" id="actPrint">🖨 导出PDF</button>
                </div>
              </div>
            </div>

            <div class="card" style="padding:20px;margin-top:16px">
              <h3 style="font-weight:800;margin-bottom:14px">🗓 行程安排</h3>
              ${renderTimeline(t)}
            </div>

            <div class="card no-print" style="padding:20px;margin-top:16px">
              <h3 style="font-weight:800;margin-bottom:14px">💬 评论 (${t.comment_count || 0})</h3>
              <div id="commentList"></div>
              <div id="commentForm"></div>
            </div>
          </div>

          <aside class="detail-side">
            ${countdownHTML}

            <div class="card weather-box no-print">
              <h4 style="font-weight:800;margin-bottom:10px">🌤 当地天气</h4>
              <div id="weatherBox"><span style="color:var(--ink-soft);font-size:13px">查询中…</span></div>
            </div>

            <div class="card no-print">
              <h4 style="font-weight:800;margin-bottom:10px">🗺 位置地图</h4>
              <div id="map" style="height:220px;border-radius:10px;overflow:hidden"></div>
              <div id="mapTip" style="font-size:12px;color:var(--ink-soft);margin-top:8px"></div>
            </div>
          </aside>
        </div>
      </div>`;

    // 绑定操作
    if (!shareMode) {
      document.getElementById('actLike').onclick = () => doAction('like', t);
      document.getElementById('actFav').onclick = () => doAction('favorite', t);
      document.getElementById('actCopy').onclick = () => doCopy(t);
      document.getElementById('actShare').onclick = () => doShare(t);
    } else {
      ['actLike', 'actFav', 'actCopy', 'actShare'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    }
    document.getElementById('actPrint').onclick = () => window.print();

    loadComments(t.id);
  }

  function renderTimeline(t) {
    const days = t.days || [];
    if (!days.length) return '<div style="color:var(--ink-soft);padding:10px 0">还没有安排具体行程～</div>';
    return `<div class="timeline">${days.map((d, i) => {
      const acts = d.activities || [];
      const dayCost = acts.reduce((s, a) => s + (Number(a.cost) || 0), 0);
      return `
      <div class="timeline-day">
        <div class="timeline-date">
          <span class="day-badge">D${i + 1}</span>
          <span style="font-weight:700">第 ${i + 1} 天</span>
          ${d.date ? `<span style="color:var(--ink-soft);font-size:12px">${UI.formatDateCN(d.date)}</span>` : ''}
          <span style="margin-left:auto;color:var(--pink);font-weight:700">¥${dayCost.toLocaleString('zh-CN')}</span>
        </div>
        ${acts.length ? acts.map(a => {
          const m = { scenic: '🏯', food: '🍜', transport: '🚆', hotel: '🏨', shopping: '🛍️', other: '✨' };
          const tp = Object.prototype.hasOwnProperty.call(m, a.type) ? a.type : 'other';
          return `
          <div class="timeline-item">
            <div class="tl-dot type-${tp}">${m[a.type] || '✨'}</div>
            <div class="tl-body">
              <div class="tl-title">${a.time ? `<span class="tl-time">${a.time}</span>` : ''}${UI.escapeHtml(a.title) || UI.typeLabel(a.type)}</div>
              <div class="tl-sub">
                ${a.location ? `<span>📍 ${UI.escapeHtml(a.location)}</span>` : ''}
                ${a.cost ? `<span style="color:var(--pink);font-weight:700">💰 ${UI.formatMoney(a.cost)}</span>` : ''}
                <span class="act-type-pill type-${tp}" style="padding:1px 8px">${UI.typeLabel(a.type)}</span>
              </div>
              ${a.note ? `<div class="tl-note">📝 ${UI.escapeHtml(a.note)}</div>` : ''}
            </div>
          </div>`;
        }).join('') : '<div style="color:var(--ink-soft);font-size:13px;padding-left:30px">这一天还没有安排活动</div>'}
      </div>`;
    }).join('')}</div>`;
  }

  async function loadExtras(t) {
    const loc = pickLocation(t);
    const query = t.destination || loc;
    let point = null;
    let geoError = '';
    if (query) {
      try { point = await API.geocode(query); } catch (e) { geoError = e.message; }
    }
    initMap(query, point, geoError);
    loadWeatherByLocation(query, point);
  }

  function pickLocation(t) {
    for (const d of (t.days || [])) {
      for (const a of (d.activities || [])) {
        if (a.location) return a.location;
      }
    }
    return t.destination || '';
  }

  // 高德瓦片使用 GCJ-02 坐标，需将地理编码返回的 WGS-84 坐标纠偏；境外坐标保持不变
  function transformLat(x, y) {
    let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    ret += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
    ret += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
    return ret;
  }

  function transformLng(x, y) {
    let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    ret += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
    ret += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
    return ret;
  }

  function wgs84ToGcj02(lat, lng) {
    if (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271) return [lat, lng];
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    let dLat = transformLat(lng - 105.0, lat - 35.0);
    let dLng = transformLng(lng - 105.0, lat - 35.0);
    const radLat = lat / 180.0 * Math.PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
    dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    return [lat + dLat, lng + dLng];
  }

  function initMap(query, point, geoError) {
    const tip = document.getElementById('mapTip');
    const el = document.getElementById('map');
    if (!tip || !el) return;
    if (!query) {
      tip.textContent = '未填写地点，暂无法展示地图';
      el.innerHTML = '<div style="height:100%;display:grid;place-items:center;color:var(--ink-soft)">📍 暂无位置信息</div>';
      return;
    }
    if (!point) {
      tip.textContent = geoError ? '地图加载失败（' + geoError + '）' : '未找到该地点的坐标';
      return;
    }
    try {
      const [lat, lng] = wgs84ToGcj02(Number(point.lat), Number(point.lon));
      if (map) { map.remove(); map = null; }
      map = L.map(el).setView([lat, lng], 12);
      L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        subdomains: '1234', maxZoom: 18, attribution: '© AutoNavi 高德地图',
      }).addTo(map);
      L.marker([lat, lng]).addTo(map).bindPopup(UI.escapeHtml(query)).openPopup();
      tip.textContent = point.display_name || query;
    } catch (e) {
      tip.textContent = '地图加载失败（' + e.message + '）';
    }
  }

  async function loadWeatherByLocation(query, point) {
    const box = document.getElementById('weatherBox');
    if (!box) return;
    if (!query) {
      box.innerHTML = '<span style="color:var(--ink-soft);font-size:13px">未填写地点，暂无天气信息</span>';
      return;
    }
    try {
      const w = point
        ? await API.weather({ lat: point.lat, lng: point.lon })
        : await API.weather({ city: query });
      box.innerHTML = renderWeather(w);
    } catch (e) {
      box.innerHTML = `<span style="color:var(--ink-soft);font-size:13px">天气查询失败：${UI.escapeHtml(e.message)}</span>`;
    }
  }

  function renderWeather(w) {
    if (!w) return '<span style="color:var(--ink-soft);font-size:13px">暂无天气数据</span>';
    const cur = w.current || {};
    const daily = w.daily || {};
    const codeMap = { 0: '☀️ 晴', 1: '🌤 晴间多云', 2: '⛅ 多云', 3: '☁️ 阴', 45: '🌫 雾', 48: '🌫 雾凇', 51: '🌦 毛毛雨', 53: '🌦 小雨', 55: '🌧 中雨', 61: '🌧 小雨', 63: '🌧 中雨', 65: '🌧 大雨', 71: '🌨 小雪', 73: '🌨 中雪', 75: '❄️ 大雪', 80: '🌦 阵雨', 81: '🌧 阵雨', 82: '⛈ 暴雨', 95: '⛈ 雷阵雨' };
    const desc = (c) => codeMap[c] || '🌡 天气';
    const curTemp = (cur.temperature != null && !isNaN(cur.temperature)) ? Math.round(cur.temperature) + '°' : '--';
    let html = `<div class="weather-current"><span style="font-size:32px">${desc(cur.weather_code).split(' ')[0]}</span>
      <div><div style="font-size:22px;font-weight:800">${curTemp}</div><div style="font-size:12px;color:var(--ink-soft)">${desc(cur.weather_code).split(' ')[1] || ''}</div></div></div>`;
    if (daily.time && daily.time.length) {
      html += '<div class="weather-daily">';
      for (let i = 0; i < Math.min(3, daily.time.length); i++) {
        const tmax = daily.temperature_2m_max?.[i], tmin = daily.temperature_2m_min?.[i];
        const fmtT = (v) => (v != null && !isNaN(v)) ? Math.round(v) + '°' : '--';
        html += `<div class="w-day"><span>${UI.formatDate(daily.time[i]).slice(5)}</span><span>${desc(daily.weather_code?.[i] || 0).split(' ')[0]}</span><span style="color:var(--pink)">${fmtT(tmax)} / ${fmtT(tmin)}</span></div>`;
      }
      html += '</div>';
    }
    return html;
  }

  async function doAction(kind, t) {
    if (!API.getUser()) { UI.toast('请先登录', 'error'); location.hash = '#/login'; return; }
    try {
      const r = kind === 'like' ? await API.likeTrip(t.id, !t.liked) : await API.favoriteTrip(t.id, !t.favorited);
      if (kind === 'like') { t.liked = r.liked; t.like_count = r.like_count; document.getElementById('actLike').innerHTML = `${t.liked ? '❤️' : '🤍'} ${t.like_count}`; }
      else { t.favorited = r.favorited; t.favorite_count = r.favorite_count; document.getElementById('actFav').innerHTML = `${t.favorited ? '⭐' : '☆'} ${t.favorite_count}`; }
      UI.toast((kind === 'like' ? (t.liked ? '已点赞' : '已取消点赞') : (t.favorited ? '已收藏' : '已取消收藏')), 'success');
    } catch (e) { UI.toast(e.message, 'error'); }
  }

  async function doCopy(t) {
    if (!API.getUser()) { UI.toast('请先登录', 'error'); location.hash = '#/login'; return; }
    try {
      const r = await API.copyTrip(t.id);
      UI.toast('已复制到你的行程，可去编辑 ✨', 'success');
      location.hash = '#/trip/' + r.id;
    } catch (e) { UI.toast(e.message, 'error'); }
  }

  async function doShare(t) {
    try {
      const r = await API.shareTrip(t.id);
      const url = location.origin + location.pathname + '#/share/' + r.share_token;
      showShareModal(t, url);
    } catch (e) { UI.toast(e.message, 'error'); }
  }

  function showShareModal(t, url) {
    const totalCost = (t.days || []).reduce((s, d) => s + (d.activities || []).reduce((a, x) => a + (Number(x.cost) || 0), 0), 0);
    UI.modal(`
      <h3 style="font-weight:800;margin-bottom:12px">🔗 分享行程</h3>
      <p style="font-size:13px;color:var(--ink-soft);margin-bottom:10px">复制链接发送给好友，或生成海报保存～</p>
      <div style="display:flex;gap:8px;margin-bottom:16px">
        <input class="form-control" id="shareUrl" value="${url}" readonly style="font-size:12px">
        <button class="btn btn-primary" id="copyLink">复制</button>
      </div>
      <div class="poster" id="poster">
        ${UI.safeUrl(t.cover) ? `<img src="${UI.escapeAttr(UI.safeUrl(t.cover))}" class="poster-cover" onerror="this.style.display='none'">` : ''}
        <div class="poster-body">
          <div class="poster-brand">🌸 旅途札记</div>
          <h2>${UI.escapeHtml(t.title)}</h2>
          <p>${UI.escapeHtml(t.description || '')}</p>
          <div class="poster-tags">
            ${t.destination ? `<span>📍 ${UI.escapeHtml(t.destination)}</span>` : ''}
            ${t.start_date ? `<span>📅 ${UI.formatDate(t.start_date)}</span>` : ''}
            <span>💰 ${UI.formatMoney(totalCost)}</span>
          </div>
          <div class="poster-meta">
            <span>❤ ${t.like_count || 0}</span><span>⭐ ${t.favorite_count || 0}</span><span>💬 ${t.comment_count || 0}</span>
          </div>
          <div class="poster-qr"><img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&margin=0&data=${encodeURIComponent(url)}" alt="行程二维码" width="120" height="120" style="border-radius:8px;background:#fff;padding:6px" onerror="this.style.display='none'"><div style="font-size:12px;color:var(--ink-soft);margin-top:6px">扫描二维码查看完整行程 ✨</div></div>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px">
        <button class="btn btn-danger" id="revokeShare">撤销分享</button>
        <button class="btn btn-ghost" id="posterPrint">🖨 打印海报</button>
        <button class="btn btn-ghost" onclick="UI.closeModal()">关闭</button>
      </div>`);
    document.getElementById('revokeShare').onclick = () => {
      UI.confirmDialog('撤销后，之前的分享链接将立即失效，确定撤销？', async () => {
        try { await API.revokeShare(t.id); UI.toast('已撤销分享，旧链接已失效', 'success'); UI.closeModal(); }
        catch (e) { UI.toast(e.message, 'error'); }
      });
    };
    document.getElementById('copyLink').onclick = async () => {
      const inp = document.getElementById('shareUrl');
      inp.select();
      try {
        await navigator.clipboard.writeText(inp.value);
        UI.toast('链接已复制 📋', 'success');
      } catch {
        try { document.execCommand('copy'); UI.toast('链接已复制 📋', 'success'); }
        catch { UI.toast('复制失败，请手动复制', 'error'); }
      }
    };
    document.getElementById('posterPrint').onclick = () => {
      const p = document.getElementById('poster');
      const w = window.open('', '_blank');
      w.document.write(`<html><head><title>${UI.escapeHtml(t.title)}</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f3e9e0;font-family:system-ui}img{max-width:100%}</style></head><body>${p.outerHTML}</body></html>`);
      w.document.close();
      setTimeout(() => w.print(), 400);
    };
  }

  async function loadComments(tripId) {
    const list = document.getElementById('commentList');
    const form = document.getElementById('commentForm');
    const user = API.getUser();
    try {
      const data = await API.listComments(tripId);
      const comments = data.list || data.comments || data || [];
      if (!comments.length) { list.innerHTML = '<div style="color:var(--ink-soft);font-size:13px;padding:10px 0">还没有评论，来抢沙发吧～</div>'; }
      else {
        list.innerHTML = comments.map(c => `
          <div class="comment-item">
            ${UI.avatarHTML({ avatar: c.author_avatar, nickname: c.author_name })}
            <div style="flex:1">
              <div style="font-weight:700;font-size:13px">${UI.escapeHtml(c.author_name || '')} <span style="color:var(--ink-soft);font-weight:400;font-size:11px;margin-left:6px">${UI.formatDateCN(c.created_at)}</span></div>
              <div style="font-size:14px;margin-top:2px">${UI.escapeHtml(c.content)}</div>
            </div>
            ${(user && c.author_id === user.id) ? `<button class="icon-btn danger" data-cid="${c.id}" title="删除">✕</button>` : ''}
          </div>`).join('');
        list.querySelectorAll('[data-cid]').forEach(b => b.onclick = () => delComment(+b.dataset.cid, tripId));
      }
    } catch (e) {
      list.innerHTML = `<div style="color:var(--ink-soft);font-size:13px">评论加载失败</div>`;
    }
    form.innerHTML = user
      ? `<div class="comment-form"><input class="form-control" id="cmtInput" placeholder="说点什么…" maxlength="500"><button class="btn btn-primary" id="cmtSend">发送</button></div>`
      : `<div style="font-size:13px;color:var(--ink-soft)">登录后即可评论 → <a href="#/login" style="color:var(--pink)">去登录</a></div>`;
    if (user) document.getElementById('cmtSend').onclick = () => postComment(tripId);
  }

  async function postComment(tripId) {
    const inp = document.getElementById('cmtInput');
    const content = inp.value.trim();
    if (!content) return;
    try {
      await API.addComment(tripId, content);
      UI.toast('评论成功 🌸', 'success');
      loadComments(tripId);
    } catch (e) { UI.toast(e.message, 'error'); }
  }
  async function delComment(id, tripId) {
    UI.confirmDialog('删除这条评论？', async () => {
      try { await API.deleteComment(id); UI.toast('已删除', 'success'); loadComments(tripId); }
      catch (e) { UI.toast(e.message, 'error'); }
    });
  }

  return { render, renderShare };
})();
