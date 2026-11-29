// 行程编辑器：多日动态添加 / 活动拖拽排序 / 预算动态计算
const Editor = (() => {
  let tripId = null;
  let state = null;
  const TYPES = ['scenic', 'food', 'transport', 'hotel', 'shopping', 'other'];
  const TYPE_META = {
    scenic: { label: '景点', emoji: '🏯' }, food: { label: '美食', emoji: '🍜' },
    transport: { label: '交通', emoji: '🚆' }, hotel: { label: '住宿', emoji: '🏨' },
    shopping: { label: '购物', emoji: '🛍️' }, other: { label: '其他', emoji: '✨' },
  };

  function blankDay(date) {
    return { date: date || '', title: '', notes: '', activities: [] };
  }
  function blankActivity() {
    return { title: '', type: 'scenic', time: '', end_time: '', cost: '', location: '', note: '', lat: '', lng: '', sort_order: 0 };
  }

  async function render(id) {
    tripId = id || null;
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container" style="padding:16px 16px 60px;max-width:920px">
        <div class="editor-head">
          <h1 style="font-size:22px;font-weight:800">${tripId ? '✏️ 编辑行程' : '✨ 规划新行程'}</h1>
          <div style="display:flex;gap:10px">
            ${tripId ? '<button class="btn btn-danger" id="btnDelete">🗑 删除</button>' : ''}
            <a href="#/" class="btn btn-ghost">取消</a>
            <button class="btn btn-primary" id="btnSave">💾 保存行程</button>
          </div>
        </div>
        <div class="card" style="padding:20px;margin-bottom:18px">
          <div class="form-grid">
            <div class="form-group span-2"><label>行程标题 *</label><input class="form-control" id="f_title" placeholder="例：京都樱花七日物语"></div>
            <div class="form-group"><label>目的地</label><input class="form-control" id="f_destination" placeholder="例：日本 · 京都"></div>
            <div class="form-group"><label>封面图 URL</label><input class="form-control" id="f_cover" placeholder="https://..."></div>
            <div class="form-group"><label>出发日期</label><input class="form-control" id="f_start" type="date"></div>
            <div class="form-group"><label>结束日期</label><input class="form-control" id="f_end" type="date"></div>
            <div class="form-group span-2"><label>行程简介</label><textarea class="form-control" id="f_description" rows="2" placeholder="简单介绍一下这次旅行～"></textarea></div>
            <div class="form-group"><label>预算（元）</label><input class="form-control" id="f_budget" type="number" min="0" placeholder="预估总预算"></div>
            <div class="form-group"><label>可见性</label>
              <select class="form-control" id="f_public">
                <option value="1">🌐 公开（所有人可见）</option>
                <option value="0">🔒 私密（仅自己可见）</option>
              </select>
            </div>
          </div>
        </div>
        <div id="daysWrap"></div>
        <button class="btn btn-ghost" id="btnAddDay" style="width:100%;justify-content:center;padding:12px;margin-top:8px">➕ 添加一天</button>
        <div class="card" id="statsBar" style="margin-top:18px;padding:18px"></div>
      </div>`;

    document.getElementById('btnAddDay').onclick = () => {
      const last = state.days[state.days.length - 1];
      state.days.push(blankDay(last && last.date ? addDays(last.date, 1) : ''));
      renderDays(); updateStats();
    };
    document.getElementById('btnSave').onclick = save;
    if (tripId) document.getElementById('btnDelete').onclick = remove;
    // 预算输入即时刷新统计（此前单独改预算不会触发重算）
    document.getElementById('f_budget').addEventListener('input', updateStats);

    if (tripId) {
      try {
        const t = await API.getTrip(tripId);
        state = buildStateFromTrip(t);
        fillTopForm(t);
      } catch (e) {
        UI.toast(e.message, 'error');
        location.hash = '#/profile';
        return;
      }
    } else {
      state = { days: [blankDay(todayStr())] };
    }
    renderDays();
    updateStats();
  }

  // 使用浏览器本地日期，避免 UTC 造成的“今天”偏差
  function pad(n) { return String(n).padStart(2, '0'); }
  function todayStr() { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function addDays(s, n) {
    const [y, m, dd] = String(s).slice(0, 10).split('-').map(Number);
    const d = new Date(y, (m || 1) - 1, dd || 1);
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  // 完整保留每日与活动字段，确保读取→编辑→保存不丢数据（标题/备注/经纬度/结束时间/排序）
  function buildStateFromTrip(t) {
    return {
      days: (t.days || []).map(d => ({
        date: (d.date || '').slice(0, 10),
        title: d.title || '',
        notes: d.notes || '',
        activities: (d.activities || []).map(a => ({
          title: a.title, type: a.type || 'scenic', time: a.time || '',
          end_time: a.end_time_text || (a.end_time ? String(a.end_time).slice(0, 5) : '') || '',
          cost: a.cost == null ? '' : a.cost, location: a.location || '', note: a.note || '',
          lat: a.lat != null ? a.lat : '', lng: a.lng != null ? a.lng : '',
          sort_order: a.sort_order != null ? a.sort_order : 0,
        })),
      })),
    };
  }

  function fillTopForm(t) {
    document.getElementById('f_title').value = t.title || '';
    document.getElementById('f_destination').value = t.destination || '';
    document.getElementById('f_cover').value = t.cover || '';
    document.getElementById('f_start').value = (t.start_date || '').slice(0, 10);
    document.getElementById('f_end').value = (t.end_date || '').slice(0, 10);
    document.getElementById('f_description').value = t.description || '';
    document.getElementById('f_budget').value = t.budget == null ? '' : t.budget;
    document.getElementById('f_public').value = t.is_public ? '1' : '0';
  }

  function readTopForm() {
    return {
      title: document.getElementById('f_title').value.trim(),
      destination: document.getElementById('f_destination').value.trim(),
      cover: document.getElementById('f_cover').value.trim(),
      start_date: document.getElementById('f_start').value || null,
      end_date: document.getElementById('f_end').value || null,
      description: document.getElementById('f_description').value.trim(),
      budget: document.getElementById('f_budget').value === '' ? null : Number(document.getElementById('f_budget').value),
      is_public: document.getElementById('f_public').value === '1',
    };
  }

  function renderDays() {
    const wrap = document.getElementById('daysWrap');
    if (!state.days.length) {
      wrap.innerHTML = '';
      return;
    }
    wrap.innerHTML = state.days.map((day, di) => {
      const dayCost = sumCost(day.activities);
      return `
      <div class="card day-block" data-day="${di}">
        <div class="day-head">
          <span class="day-no">第 ${di + 1} 天</span>
          <input class="form-control" type="date" data-day="${di}" data-field="date" value="${day.date}" style="width:auto;padding:6px 10px;font-size:13px">
          <span class="day-cost">当日 ¥${dayCost.toLocaleString('zh-CN')}</span>
          <div style="margin-left:auto;display:flex;gap:6px">
            <button class="icon-btn" data-act="moveDay" data-dir="-1" data-day="${di}" title="上移">↑</button>
            <button class="icon-btn" data-act="moveDay" data-dir="1" data-day="${di}" title="下移">↓</button>
            <button class="icon-btn danger" data-act="delDay" data-day="${di}" title="删除这天">✕</button>
          </div>
        </div>
        <div class="day-sub" style="display:flex;gap:8px;padding:8px 4px 0;flex-wrap:wrap">
          <input class="form-control" placeholder="当日标题（如：抵达京都·初见樱花）" data-day="${di}" data-field="title" value="${UI.escapeHtml(day.title || '')}" style="flex:1;min-width:180px;padding:6px 10px;font-size:13px">
          <input class="form-control" placeholder="当日备注" data-day="${di}" data-field="notes" value="${UI.escapeHtml(day.notes || '')}" style="flex:1;min-width:160px;padding:6px 10px;font-size:13px">
        </div>
        <div class="activity-list" data-day="${di}">
          ${day.activities.length ? '' : '<div class="empty-line">这一天还没有安排，点击下方添加～</div>'}
          ${day.activities.map((a, ai) => activityHTML(a, di, ai)).join('')}
        </div>
        <button class="btn btn-ghost add-act-btn" data-day="${di}">＋ 添加活动</button>
      </div>`;
    }).join('');

    bindDayEvents();
  }

  function activityHTML(a, di, ai) {
    const tp = TYPE_META[a.type] ? a.type : 'other';
    const m = TYPE_META[tp];
    return `
    <div class="activity-item" draggable="true" data-day="${di}" data-act="${ai}">
      <span class="drag-handle" title="拖动排序">⋮⋮</span>
      <span class="act-type-pill type-${tp}">${m.emoji} ${m.label}</span>
      <input class="act-input act-time" type="time" data-day="${di}" data-act="${ai}" data-field="time" value="${a.time}">
      <input class="act-input act-title" placeholder="活动名称" data-day="${di}" data-act="${ai}" data-field="title" value="${UI.escapeHtml(a.title)}">
      <input class="act-input act-loc" placeholder="📍 地点" data-day="${di}" data-act="${ai}" data-field="location" value="${UI.escapeHtml(a.location)}">
      <input class="act-input act-cost" type="number" min="0" placeholder="¥" data-day="${di}" data-act="${ai}" data-field="cost" value="${a.cost}">
      <select class="act-input act-type" data-day="${di}" data-act="${ai}" data-field="type">
        ${TYPES.map(t => `<option value="${t}" ${t === a.type ? 'selected' : ''}>${TYPE_META[t].emoji} ${TYPE_META[t].label}</option>`).join('')}
      </select>
      <button class="icon-btn danger" data-act="delAct" data-day="${di}" data-act="${ai}" title="删除">✕</button>
    </div>`;
  }

  function bindDayEvents() {
    const wrap = document.getElementById('daysWrap');
    wrap.querySelectorAll('.add-act-btn').forEach(b => b.onclick = () => {
      const di = +b.dataset.day;
      state.days[di].activities.push(blankActivity());
      renderDays(); updateStats();
    });
    wrap.querySelectorAll('[data-act="delDay"]').forEach(b => b.onclick = () => {
      const di = +b.dataset.day;
      UI.confirmDialog('确定删除这一天及其所有活动？', () => {
        state.days.splice(di, 1); renderDays(); updateStats();
      });
    });
    wrap.querySelectorAll('[data-act="moveDay"]').forEach(b => b.onclick = () => {
      const di = +b.dataset.day, dir = +b.dataset.dir;
      const ni = di + dir;
      if (ni < 0 || ni >= state.days.length) return;
      [state.days[di], state.days[ni]] = [state.days[ni], state.days[di]];
      renderDays(); updateStats();
    });
    wrap.querySelectorAll('[data-act="delAct"]').forEach(b => b.onclick = () => {
      const di = +b.dataset.day, ai = +b.dataset.act;
      state.days[di].activities.splice(ai, 1);
      renderDays(); updateStats();
    });
    // 输入更新 state（不重渲染，保留焦点）
    wrap.querySelectorAll('input,select').forEach(inp => {
      inp.addEventListener('input', onFieldChange);
      inp.addEventListener('change', onFieldChange);
    });
    // 拖拽
    bindDrag();
  }

  function onFieldChange(e) {
    const d = e.target.dataset;
    if (d.day === undefined) return;
    const di = +d.day;
    if (d.act === undefined) {
      state.days[di][d.field] = e.target.value;
    } else {
      const ai = +d.act;
      let v = e.target.value;
      if (d.field === 'cost') v = v === '' ? '' : Number(v);
      state.days[di].activities[ai][d.field] = v;
    }
    updateStats();
    // 类型 pill / 日期 / 费用变化需局部刷新（费用也要即时更新当日小计）
    if (d.field === 'type' || d.field === 'date' || d.field === 'cost') {
      refreshPillsAndDayCost();
    }
  }

  function refreshPillsAndDayCost() {
    document.querySelectorAll('.day-block').forEach(block => {
      const di = +block.dataset.day;
      const day = state.days[di];
      const costEl = block.querySelector('.day-cost');
      if (costEl) costEl.textContent = `当日 ¥${sumCost(day.activities).toLocaleString('zh-CN')}`;
      block.querySelectorAll('.activity-item').forEach(item => {
        const ai = +item.dataset.act;
        const a = day.activities[ai];
        const pill = item.querySelector('.act-type-pill');
        if (pill && a) {
          const tp = TYPE_META[a.type] ? a.type : 'other';
          const m = TYPE_META[tp];
          pill.className = 'act-type-pill type-' + tp;
          pill.textContent = `${m.emoji} ${m.label}`;
        }
      });
    });
  }

  // 拖拽排序（同天内 / 跨天，支持落到空白天）
  let dragSrc = null;
  function bindDrag() {
    document.querySelectorAll('.activity-item').forEach(item => {
      item.addEventListener('dragstart', (e) => {
        dragSrc = { di: +item.dataset.day, ai: +item.dataset.act };
        item.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      item.addEventListener('dragend', () => {
        item.classList.remove('dragging');
        document.querySelectorAll('.activity-item').forEach(i => i.classList.remove('drag-over'));
        dragSrc = null;
      });
    });
    // 在列表容器上统一处理 dragover/drop，使空白列表（无活动）也能接收拖放
    document.querySelectorAll('.activity-list').forEach(listEl => {
      listEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!dragSrc) return;
        const over = getDragAfterElement(listEl, e.clientY);
        document.querySelectorAll('.activity-item').forEach(i => i.classList.remove('drag-over'));
        if (over) over.classList.add('drag-over');
      });
      listEl.addEventListener('drop', (e) => {
        e.preventDefault();
        if (!dragSrc) return;
        const targetDi = +listEl.dataset.day;
        const afterEl = getDragAfterElement(listEl, e.clientY);
        const moved = state.days[dragSrc.di].activities.splice(dragSrc.ai, 1)[0];
        let insertAt;
        if (!afterEl) {
          insertAt = state.days[targetDi].activities.length;
        } else {
          insertAt = +afterEl.dataset.act;
          if (targetDi === dragSrc.di && dragSrc.ai < insertAt) insertAt -= 1;
        }
        state.days[targetDi].activities.splice(insertAt, 0, moved);
        renderDays(); updateStats();
      });
    });
  }
  function getDragAfterElement(container, y) {
    const els = [...container.querySelectorAll('.activity-item:not(.dragging)')];
    return els.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) return { offset, element: child };
      return closest;
    }, { offset: -Infinity }).element;
  }

  function sumCost(acts) {
    return acts.reduce((s, a) => s + (Number(a.cost) || 0), 0);
  }

  function updateStats() {
    const total = state.days.reduce((s, d) => s + sumCost(d.activities), 0);
    const actCount = state.days.reduce((s, d) => s + d.activities.length, 0);
    const budget = Number(document.getElementById('f_budget').value) || 0;
    const diff = budget - total;
    const bar = document.getElementById('statsBar');
    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-size:13px;color:var(--ink-soft)">活动花费合计（动态计算）</div>
          <div style="font-size:26px;font-weight:800;color:var(--pink)">¥${total.toLocaleString('zh-CN')}</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:13px;color:var(--ink-soft)">共 ${state.days.length} 天 · ${actCount} 个活动</div>
          ${budget > 0 ? `<div style="font-size:14px;margin-top:4px;color:${diff >= 0 ? 'var(--mint-dark)' : '#e06a7a'}">${diff >= 0 ? '✅ 预算剩余' : '⚠️ 超出预算'} ¥${Math.abs(diff).toLocaleString('zh-CN')}</div>` : ''}
        </div>
      </div>`;
  }

  async function save() {
    const top = readTopForm();
    if (!top.title) { UI.toast('请填写行程标题', 'error'); return; }
    // 清理空活动，保留完整字段（含当日标题/备注、活动结束时间/经纬度/排序）
    const days = state.days.map(d => ({
      date: d.date || null,
      title: d.title || '',
      notes: d.notes || '',
      activities: d.activities.filter(a => a.title || a.location || a.cost).map(a => ({
        ...a, cost: a.cost === '' ? null : Number(a.cost),
      })),
    }));
    const payload = { ...top, days };
    const btn = document.getElementById('btnSave');
    btn.disabled = true; btn.textContent = '保存中…';
    try {
      if (tripId) {
        await API.updateTrip(tripId, payload);
        UI.toast('行程已更新 ✨', 'success');
      } else {
        const r = await API.createTrip(payload);
        tripId = r.id;
        UI.toast('行程创建成功 🎉', 'success');
      }
      location.hash = '#/trip/' + tripId;
    } catch (e) {
      UI.toast(e.message, 'error');
      btn.disabled = false; btn.textContent = '💾 保存行程';
    }
  }

  function remove() {
    UI.confirmDialog('确定删除这个行程？此操作不可恢复。', async () => {
      try {
        await API.deleteTrip(tripId);
        UI.toast('行程已删除', 'success');
        location.hash = '#/profile';
      } catch (e) { UI.toast(e.message, 'error'); }
    });
  }

  return { render };
})();
