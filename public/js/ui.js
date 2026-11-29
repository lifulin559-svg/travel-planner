// UI 工具函数
const UI = (() => {
  function toast(msg, type = '') {
    const wrap = document.getElementById('toastWrap');
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2200);
    setTimeout(() => el.remove(), 2600);
  }

  function modal(html) {
    const mask = document.getElementById('modalMask');
    document.getElementById('modalBox').innerHTML = html;
    mask.classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modalMask').classList.add('hidden');
  }

  function confirmDialog(msg, onOk) {
    modal(`
      <h3>🌸 确认操作</h3>
      <p style="margin-bottom:18px;color:var(--ink-soft)">${escapeHtml(msg)}</p>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button class="btn btn-ghost" id="cfCancel">取消</button>
        <button class="btn btn-primary" id="cfOk">确定</button>
      </div>`);
    document.getElementById('cfCancel').onclick = closeModal;
    document.getElementById('cfOk').onclick = () => { closeModal(); onOk(); };
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }

  // 属性值转义：用于把数据放进 HTML 属性（escapeHtml 不会转义引号，属性场景必须用本函数）
  function escapeAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 仅允许 http/https 链接，阻止 javascript:、data: 等协议造成的 XSS
  function safeUrl(url) {
    if (!url) return '';
    const u = String(url).trim();
    return /^https?:\/\//i.test(u) ? u : '';
  }

  function formatDate(d) {
    if (!d) return '';
    const s = String(d).slice(0, 10);
    return s;
  }
  function formatDateCN(d) {
    if (!d) return '';
    const s = String(d).slice(0, 10);
    const [y, m, day] = s.split('-');
    return `${y}年${parseInt(m)}月${parseInt(day)}日`;
  }
  function formatMoney(n) {
    return '¥' + (Number(n) || 0).toLocaleString('zh-CN', { maximumFractionDigits: 0 });
  }
  function daysBetween(a, b) {
    if (!a || !b) return 0;
    const d1 = new Date(String(a).slice(0, 10));
    const d2 = new Date(String(b).slice(0, 10));
    return Math.round((d2 - d1) / 86400000) + 1;
  }
  function countdownTo(d) {
    if (!d) return null;
    const target = new Date(String(d).slice(0, 10) + 'T00:00:00');
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diff = Math.ceil((target - now) / 86400000);
    return diff;
  }

  const TYPE_LABELS = { scenic: '景点', food: '美食', transport: '交通', hotel: '住宿', shopping: '购物', other: '其他' };
  function typeLabel(t) { return TYPE_LABELS[t] || t; }

  function avatarHTML(user, size = '') {
    const name = (user && (user.avatar || user.nickname || user.username)) || '?';
    const isEmoji = /\p{Extended_Pictographic}/u.test(name);
    return `<div class="avatar ${size}">${isEmoji ? escapeHtml(name) : escapeHtml(name).slice(0, 1)}</div>`;
  }

  function tripCardHTML(t) {
    const coverUrl = safeUrl(t.cover);
    const cover = coverUrl
      ? `<img src="${escapeAttr(coverUrl)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';">`
      : '';
    const fallback = `<div class="no-img" style="${coverUrl ? 'display:none' : ''}">🗾</div>`;
    return `
      <div class="card trip-card" data-id="${t.id}">
        <div class="trip-cover">${cover}${fallback}</div>
        <div class="trip-body">
          <div class="trip-title">${escapeHtml(t.title)}</div>
          <div class="trip-desc">${escapeHtml(t.description || '')}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${t.destination ? `<span class="tag blue">📍 ${escapeHtml(t.destination)}</span>` : ''}
            ${t.start_date ? `<span class="tag">${formatDate(t.start_date)}${t.end_date ? ' ~ ' + formatDate(t.end_date) : ''}</span>` : ''}
          </div>
          <div class="trip-meta">
            <span>${avatarHTML({ avatar: t.author_avatar, nickname: t.author_name }, '')} <span style="margin-left:4px">${escapeHtml(t.author_name || '')}</span></span>
            <div class="trip-stats">
              <span>❤ ${t.like_count || 0}</span>
              <span>⭐ ${t.favorite_count || 0}</span>
              <span>💬 ${t.comment_count || 0}</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  return { toast, modal, closeModal, confirmDialog, escapeHtml, escapeAttr, safeUrl, formatDate, formatDateCN, formatMoney, daysBetween, countdownTo, typeLabel, avatarHTML, tripCardHTML };
})();
