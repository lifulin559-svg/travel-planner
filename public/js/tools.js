// 旅行工具箱：汇率换算 / 行前清单 / 最佳季节
const Tools = (() => {
  let tab = 'fx';
  let fxData = null, fxError = '';
  const fx = { cur: 'USD', amount: 100, dir: 'toCny' }; // dir: toCny 外币→人民币 / fromCny 人民币→外币
  let seasonCity = '北京';

  const CURRENCIES = [
    { code: 'USD', name: '美元', flag: '🇺🇸' }, { code: 'EUR', name: '欧元', flag: '🇪🇺' },
    { code: 'GBP', name: '英镑', flag: '🇬🇧' }, { code: 'JPY', name: '日元', flag: '🇯🇵' },
    { code: 'KRW', name: '韩元', flag: '🇰🇷' }, { code: 'HKD', name: '港币', flag: '🇭🇰' },
    { code: 'THB', name: '泰铢', flag: '🇹🇭' }, { code: 'SGD', name: '新加坡元', flag: '🇸🇬' },
    { code: 'AUD', name: '澳元', flag: '🇦🇺' }, { code: 'CAD', name: '加元', flag: '🇨🇦' },
  ];
  const PRICE_ITEMS = [
    { icon: '🥟', name: '街边早餐', cny: 15 }, { icon: '🚇', name: '地铁一趟', cny: 5 },
    { icon: '🍜', name: '一碗面(午餐)', cny: 35 }, { icon: '☕', name: '连锁咖啡', cny: 30 },
    { icon: '🚕', name: '滴滴约5公里', cny: 30 }, { icon: '🏨', name: '三星酒店/晚', cny: 350 },
  ];

  const CHECKLIST = [
    { group: '🪪 证件签证', items: ['护照（有效期6个月以上）', '签证 / 过境资格已确认', '续程 / 返程机票已订', '酒店预订单 + 当地地址', '旅行保险已购买'] },
    { group: '💳 资金支付', items: ['支付宝 / 微信支付已配置', '境外卡已绑定钱包', '少量现金备用', '了解目的地货币与汇率'] },
    { group: '📶 通讯网络', items: ['eSIM / 流量套餐就绪', '已装好 VPN（如需）', '翻译 App 已下载', '离线地图已保存'] },
    { group: '🔌 电子装备', items: ['插头转换器', '充电宝（<100Wh 可登机）', '手机充电器 / 数据线', '相机 / 备用存储卡'] },
    { group: '💊 健康药品', items: ['个人常用药 + 处方复印件', '肠胃药 / 感冒药 / 创可贴', '防晒霜 / 防蚊液'] },
    { group: '🎒 其他', items: ['适合季节的衣物', '舒适步行鞋', '行程攻略已保存（本网站）'] },
  ];
  const CK_KEY = 'tp_checklist', CK_CUSTOM = 'tp_checklist_custom';

  // 最佳季节数据（基于公开旅行常识）：best=最佳 good=适宜 avoid=避开，其余为一般
  const SEASONS = [
    { city: '北京', icon: '🏛️', country: '中国', best: [4, 5, 9, 10], good: [3, 6, 11], avoid: [7, 8], note: '春秋气候最宜人，夏季炎热拥挤，冬季干冷。' },
    { city: '上海', icon: '🌆', country: '中国', best: [3, 4, 5, 10, 11], good: [6, 9], avoid: [7, 8], note: '春秋最佳，7-8月闷热易积水。' },
    { city: '成都', icon: '🐼', country: '中国', best: [3, 4, 5, 6, 9, 10, 11], good: [], avoid: [7, 8], note: '春秋冬舒适，7-8月多雨闷热。' },
    { city: '西安', icon: '🗿', country: '中国', best: [4, 5, 9, 10], good: [3, 6, 11], avoid: [7, 8, 12, 1], note: '春秋最佳，夏热冬冷。' },
    { city: '桂林', icon: '⛰️', country: '中国', best: [4, 5, 6, 9, 10], good: [3, 11], avoid: [7, 8], note: '4-10月山水最佳，雨季薄雾也是风景。' },
    { city: '重庆', icon: '🌉', country: '中国', best: [3, 4, 10, 11], good: [5, 9], avoid: [7, 8], note: '春秋舒适，7-8月火炉酷热。' },
    { city: '哈尔滨', icon: '❄️', country: '中国', best: [12, 1, 2], good: [7, 8, 9], avoid: [], note: '冬季冰雪节最佳，夏季避暑凉爽。' },
    { city: '三亚', icon: '🏖️', country: '中国', best: [11, 12, 1, 2, 3], good: [4, 10], avoid: [7, 8, 9], note: '冬春避寒胜地，夏秋多台风。' },
    { city: '曼谷', icon: '🛕', country: '泰国', best: [11, 12, 1, 2], good: [3, 7, 8], avoid: [4, 5, 9, 10], note: '11-2月凉季最佳，4-5月酷热，9-10月雨季。' },
    { city: '首尔', icon: '🌸', country: '韩国', best: [4, 5, 9, 10], good: [3, 6, 11], avoid: [7, 8, 12, 1], note: '春樱花秋红叶，夏湿热冬严寒。' },
    { city: '巴黎', icon: '🗼', country: '法国', best: [4, 5, 6, 9, 10], good: [7, 8], avoid: [12, 1, 2], note: '春夏秋皆美，冬季阴冷多雨。' },
    { city: '东京', icon: '🗾', country: '日本', best: [3, 4, 10, 11], good: [5, 9, 12], avoid: [7, 8], note: '春樱秋枫，7-8月梅雨酷暑。' },
  ];

  function monthLevel(c, m) { if (c.best.includes(m)) return 3; if (c.good.includes(m)) return 2; if (c.avoid.includes(m)) return 0; return 1; }

  // ================= 框架 =================
  function render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container" style="max-width:920px;padding:16px 16px 60px">
        <div class="hero" style="padding:24px 10px 8px">
          <h1>🧰 <span class="grad">旅行工具箱</span></h1>
          <p>汇率换算 · 行前清单 · 最佳季节，出行小帮手一站搞定</p>
        </div>
        <div class="auth-tabs" style="max-width:780px;margin:0 auto 22px;flex-wrap:wrap">
          <button data-tab="fx" class="${tab === 'fx' ? 'active' : ''}">💱 汇率换算</button>
          <button data-tab="checklist" class="${tab === 'checklist' ? 'active' : ''}">✅ 行前清单</button>
          <button data-tab="season" class="${tab === 'season' ? 'active' : ''}">📅 最佳季节</button>
          <button data-tab="visa" class="${tab === 'visa' ? 'active' : ''}">🛂 过境免签</button>
          <button data-tab="plug" class="${tab === 'plug' ? 'active' : ''}">🔌 插座电压</button>
        </div>
        <div id="toolBody"></div>
      </div>`;
    app.querySelectorAll('.auth-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    if (tab === 'fx') renderFx();
    else if (tab === 'checklist') renderChecklist();
    else if (tab === 'season') renderSeason();
    else if (tab === 'visa') renderVisa();
    else renderPlug();
  }

  // ================= 汇率换算 =================
  const rate = (code) => fxData.rates[code];          // 1 CNY = rate X
  const toCny = (amt, code) => amt / rate(code);       // 外币 → 人民币
  const fromCny = (amt, code) => amt * rate(code);     // 人民币 → 外币

  async function renderFx() {
    const body = document.getElementById('toolBody');
    if (!fxData) {
      body.innerHTML = '<div class="card" style="padding:40px;text-align:center;color:var(--ink-soft)">汇率加载中… 💱</div>';
      try { fxData = await API.fx(); fxError = ''; } catch (e) { fxError = e.message; }
      if (!fxData) {
        body.innerHTML = `<div class="card" style="padding:30px;text-align:center">汇率加载失败：${UI.escapeHtml(fxError)}<br><button class="btn btn-primary" id="fxRetry" style="margin-top:14px">重试</button></div>`;
        document.getElementById('fxRetry').onclick = () => { fxData = null; renderFx(); };
        return;
      }
    }
    drawFx();
  }

  function drawFx() {
    const body = document.getElementById('toolBody');
    const cur = CURRENCIES.find(c => c.code === fx.cur) || CURRENCIES[0];
    const oneUnit = toCny(1, fx.cur);
    const updated = String(fxData.updatedAt || '').slice(0, 10);
    body.innerHTML = `
      <div class="card" style="padding:22px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 14px;background:var(--blue-soft);border-radius:12px;margin-bottom:18px">
          <span style="font-size:13px;color:var(--ink-soft)">🟢 实时汇率 · 更新于 ${UI.escapeHtml(updated)}</span>
          <span style="font-weight:800">1 ${fx.cur} ≈ ¥${oneUnit.toFixed(2)}</span>
        </div>
        <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <label style="font-size:13px;color:var(--ink-soft)">${fx.dir === 'toCny' ? cur.flag + ' ' + cur.name + '（' + fx.cur + '）' : '🇨🇳 人民币（CNY）'}</label>
            <div style="display:flex;gap:8px;margin-top:6px">
              <select class="form-control" id="fxCur" style="max-width:130px">${CURRENCIES.map(c => `<option value="${c.code}" ${c.code === fx.cur ? 'selected' : ''}>${c.flag} ${c.code}</option>`).join('')}</select>
              <input class="form-control" id="fxAmount" type="number" min="0" step="any" value="${fx.amount}">
            </div>
          </div>
          <button class="icon-btn" id="fxSwap" title="换向" style="width:44px;height:44px;font-size:20px;margin-bottom:2px">⇄</button>
          <div style="flex:1;min-width:200px">
            <label style="font-size:13px;color:var(--ink-soft)">${fx.dir === 'toCny' ? '🇨🇳 人民币（CNY）' : cur.flag + ' ' + cur.name + '（' + fx.cur + '）'}</label>
            <div class="form-control" id="fxResult" style="margin-top:6px;font-weight:800;font-size:20px;color:var(--pink-deep);background:var(--pink-soft)"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px">
          <span style="font-size:13px;color:var(--ink-soft)">快捷</span>
          ${[10, 50, 100, 200, 500].map(v => `<button class="btn btn-ghost" data-amt="${v}" style="padding:5px 14px">${v}</button>`).join('')}
        </div>
        <div style="margin-top:20px;border-top:1px dashed var(--line);padding-top:16px">
          <div style="font-size:13px;color:var(--ink-soft);margin-bottom:10px">中国日常物价对照（约合 ${fx.cur}）</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px" id="fxPrices"></div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);margin-top:14px">💡 汇率每日更新，仅供参考。实际到账以银行 / 支付宝 / 微信支付结算为准，可能有手续费或点差。</p>
      </div>`;
    document.getElementById('fxCur').onchange = (e) => { fx.cur = e.target.value; drawFx(); };
    document.getElementById('fxAmount').oninput = (e) => { fx.amount = parseFloat(e.target.value) || 0; updateFxResult(); };
    document.getElementById('fxSwap').onclick = () => { fx.dir = fx.dir === 'toCny' ? 'fromCny' : 'toCny'; drawFx(); };
    body.querySelectorAll('[data-amt]').forEach(b => b.onclick = () => { fx.amount = +b.dataset.amt; document.getElementById('fxAmount').value = fx.amount; updateFxResult(); });
    updateFxResult();
  }

  function updateFxResult() {
    const amt = fx.amount || 0;
    const res = fx.dir === 'toCny'
      ? '¥ ' + toCny(amt, fx.cur).toLocaleString('zh-CN', { maximumFractionDigits: 2 })
      : fromCny(amt, fx.cur).toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + ' ' + fx.cur;
    const el = document.getElementById('fxResult');
    if (el) el.textContent = res;
    const prices = document.getElementById('fxPrices');
    if (prices) {
      prices.innerHTML = PRICE_ITEMS.map(p => {
        const v = fx.dir === 'toCny' ? fromCny(p.cny, fx.cur) : fromCny(p.cny, fx.cur);
        return `<div style="display:flex;justify-content:space-between;padding:8px 12px;background:var(--milk);border:1px solid var(--line);border-radius:10px;font-size:13px">
          <span>${p.icon} ${p.name}</span><span style="font-weight:700">¥${p.cny} ≈ ${v.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} ${fx.cur}</span></div>`;
      }).join('');
    }
  }

  // ================= 行前清单 =================
  const getCk = () => { try { return JSON.parse(localStorage.getItem(CK_KEY) || '{}'); } catch { return {}; } };
  const setCk = (s) => localStorage.setItem(CK_KEY, JSON.stringify(s));
  const getCustom = () => { try { return JSON.parse(localStorage.getItem(CK_CUSTOM) || '[]'); } catch { return []; } };
  const setCustom = (a) => localStorage.setItem(CK_CUSTOM, JSON.stringify(a));

  function ckItem(text, checked, isCustom) {
    return `<label class="ck-item ${checked ? 'done' : ''}">
      <input type="checkbox" data-text="${UI.escapeAttr(text)}" ${checked ? 'checked' : ''}>
      <span style="flex:1">${UI.escapeHtml(text)}</span>
      ${isCustom ? `<button class="ck-del" data-del="${UI.escapeAttr(text)}" title="删除">✕</button>` : ''}
    </label>`;
  }

  function renderChecklist() {
    const body = document.getElementById('toolBody');
    const state = getCk(), custom = getCustom();
    const groups = CHECKLIST.map(g => `
      <div style="margin-bottom:16px">
        <h4 style="font-weight:800;margin-bottom:8px">${g.group}</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">${g.items.map(t => ckItem(t, !!state[t], false)).join('')}</div>
      </div>`).join('');
    const customGroup = `
      <div style="margin-bottom:16px">
        <h4 style="font-weight:800;margin-bottom:8px">✏️ 我的自定义</h4>
        <div id="ckCustomList" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px">
          ${custom.length ? custom.map(t => ckItem(t, !!state[t], true)).join('') : '<div style="color:var(--ink-soft);font-size:13px">还没有自定义条目，在下方添加～</div>'}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <input class="form-control" id="ckNew" placeholder="添加你的清单项，如：带转换插头 / 给孩子带零食" maxlength="40">
          <button class="btn btn-primary" id="ckAdd">添加</button>
        </div>
      </div>`;
    body.innerHTML = `
      <div class="card" style="padding:22px">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px">
          <div style="flex:1;min-width:200px">
            <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--ink-soft);margin-bottom:6px">
              <span>出发前逐项打勾，万无一失</span><span id="ckProgressText"></span>
            </div>
            <div style="height:10px;background:var(--line);border-radius:999px;overflow:hidden"><div id="ckBar" style="height:100%;background:linear-gradient(90deg,var(--pink),var(--blue));border-radius:999px;transition:width .3s"></div></div>
          </div>
          <button class="btn btn-ghost" id="ckReset">🔄 重置</button>
        </div>
        ${groups}
        ${customGroup}
      </div>`;
    body.querySelectorAll('input[type=checkbox][data-text]').forEach(cb => cb.onchange = () => {
      const s = getCk();
      if (cb.checked) s[cb.dataset.text] = true; else delete s[cb.dataset.text];
      setCk(s);
      cb.closest('.ck-item').classList.toggle('done', cb.checked);
      updateCkProgress();
    });
    body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      setCustom(getCustom().filter(t => t !== b.dataset.del));
      const s = getCk(); delete s[b.dataset.del]; setCk(s);
      renderChecklist();
    });
    document.getElementById('ckAdd').onclick = addCustom;
    document.getElementById('ckNew').addEventListener('keydown', (e) => { if (e.key === 'Enter') addCustom(); });
    document.getElementById('ckReset').onclick = () => UI.confirmDialog('清空所有勾选状态？', () => { setCk({}); renderChecklist(); });
    updateCkProgress();
  }

  function addCustom() {
    const inp = document.getElementById('ckNew');
    const v = inp.value.trim();
    if (!v) return;
    const custom = getCustom();
    if (custom.includes(v)) { UI.toast('该条目已存在', 'error'); return; }
    custom.push(v); setCustom(custom);
    renderChecklist();
    UI.toast('已添加清单项', 'success');
  }

  function updateCkProgress() {
    const state = getCk(), custom = getCustom();
    const all = CHECKLIST.reduce((n, g) => n + g.items.length, 0) + custom.length;
    const done = Object.keys(state).filter(k => state[k]).length;
    const pct = all ? Math.round(done / all * 100) : 0;
    const bar = document.getElementById('ckBar'), txt = document.getElementById('ckProgressText');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = `${done}/${all} · ${pct}%${pct === 100 ? ' 🎉 全部就绪' : ''}`;
  }

  // ================= 最佳季节 =================
  function renderSeason() {
    const body = document.getElementById('toolBody');
    const city = SEASONS.find(c => c.city === seasonCity) || SEASONS[0];
    const LV_TXT = ['❌ 避开', '▫️ 一般', '👍 适宜', '🌸 最佳'];
    body.innerHTML = `
      <div class="card" style="padding:22px">
        <div class="filter-bar" style="margin-top:0">${SEASONS.map(c => `<button class="btn ${c.city === seasonCity ? 'btn-primary' : 'btn-ghost'}" data-city="${c.city}" style="padding:6px 14px">${c.icon} ${c.city}</button>`).join('')}</div>
        <div style="display:flex;align-items:center;gap:10px;margin:8px 0 4px">
          <span style="font-size:32px">${city.icon}</span><h3 style="font-weight:800;font-size:22px">${city.city}</h3><span class="tag blue">${city.country}</span>
        </div>
        <p style="color:var(--ink-soft);font-size:13px;margin-bottom:16px">${city.note}</p>
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px">
          ${Array.from({ length: 12 }, (_, i) => i + 1).map(m => {
            const lv = monthLevel(city, m);
            return `<div class="season-cell lv${lv}"><div style="font-weight:800">${m}月</div><div style="font-size:12px">${LV_TXT[lv]}</div></div>`;
          }).join('')}
        </div>
        <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:16px;font-size:13px">
          <span>🌸 最佳</span><span>👍 适宜</span><span>▫️ 一般</span><span>❌ 避开</span>
        </div>
        <div style="margin-top:14px;padding:12px 14px;background:var(--milk);border:1px solid var(--line);border-radius:12px;font-size:14px">
          ✅ <b>最佳月份</b>：${city.best.map(m => m + '月').join('、')}<br>
          ⚠️ <b>建议避开</b>：${city.avoid.length ? city.avoid.map(m => m + '月').join('、') : '全年皆可，无明显淡季'}
        </div>
      </div>`;
    body.querySelectorAll('[data-city]').forEach(b => b.onclick = () => { seasonCity = b.dataset.city; renderSeason(); });
  }

  // ================= 过境免签 =================
  const visa = { policy: 240 };
  function renderVisa() {
    const body = document.getElementById('toolBody');
    const pad = n => String(n).padStart(2, '0');
    const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const inD = new Date(), outD = new Date(Date.now() + 5 * 86400000);
    const POLICIES = [{ h: 240, label: '240小时过境免签' }, { h: 144, label: '144小时(经港澳组团入海南)' }, { h: 24, label: '24小时直接过境' }];
    body.innerHTML = `
      <div class="card" style="padding:22px">
        <p style="color:var(--ink-soft);font-size:13px;margin-bottom:14px">选择入境与离境时间及适用政策，自动计算停留时长并判断是否在免签限额内。</p>
        <div class="row" style="margin-bottom:6px">
          <div class="form-group"><label>入境时间</label><input class="form-control" id="visaIn" type="datetime-local" value="${fmt(inD)}"></div>
          <div class="form-group"><label>离境时间</label><input class="form-control" id="visaOut" type="datetime-local" value="${fmt(outD)}"></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 16px">
          ${POLICIES.map(p => `<button class="btn ${p.h === visa.policy ? 'btn-primary' : 'btn-ghost'}" data-h="${p.h}">${p.label}</button>`).join('')}
        </div>
        <div id="visaResult"></div>
        <p style="font-size:12px;color:var(--ink-soft);margin-top:16px">💡 过境免签还需同时满足：持前往第三国(地区)的联程机票、从指定口岸进出、停留在允许区域内、国籍在适用名单内（240小时政策适用于54国公民）。本工具仅按停留时长估算，具体以官方最新公告为准。</p>
      </div>`;
    body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { visa.policy = +b.dataset.h; renderVisa(); });
    document.getElementById('visaIn').oninput = updateVisa;
    document.getElementById('visaOut').oninput = updateVisa;
    updateVisa();
  }
  function updateVisa() {
    const inV = document.getElementById('visaIn').value, outV = document.getElementById('visaOut').value;
    const box = document.getElementById('visaResult');
    if (!inV || !outV) { box.innerHTML = ''; return; }
    const hours = (new Date(outV) - new Date(inV)) / 3600000;
    if (isNaN(hours)) { box.innerHTML = ''; return; }
    if (hours < 0) { box.innerHTML = '<div style="padding:14px;border-radius:12px;background:var(--pink-soft);color:var(--pink-deep);font-weight:700">离境时间早于入境时间，请检查。</div>'; return; }
    const ok = hours <= visa.policy;
    box.innerHTML = `<div style="padding:16px 18px;border-radius:12px;${ok ? 'background:rgba(184,219,201,.4);color:#2f8a5c' : 'background:var(--pink-soft);color:var(--pink-deep)'}">
      <div style="font-weight:800;font-size:16px">${ok ? '✅ 符合过境免签条件' : '❌ 超出免签限额，需申请普通签证'}</div>
      <div style="font-size:14px;margin-top:4px">停留约 ${hours.toFixed(1)} 小时，${ok ? `在 ${visa.policy} 小时限额内。` : `已超过 ${visa.policy} 小时限额。`}</div></div>`;
  }

  // ================= 插座电压 =================
  let plugCountry = '中国';
  const PLUG_TYPES = { A: '美式两脚扁插', B: '美式带接地三脚', C: '欧式两脚圆插', E: '法式带接地圆插', F: '德式Schuko', G: '英式三方脚', I: '澳式八字三脚', O: '泰式三脚' };
  const PLUGS = [
    { country: '中国', flag: '🇨🇳', voltage: '220V', freq: '50Hz', plugs: ['A', 'C', 'I'] },
    { country: '中国香港', flag: '🇭🇰', voltage: '220V', freq: '50Hz', plugs: ['G'] },
    { country: '日本', flag: '🇯🇵', voltage: '100V', freq: '50/60Hz', plugs: ['A', 'B'] },
    { country: '韩国', flag: '🇰🇷', voltage: '220V', freq: '60Hz', plugs: ['C', 'F'] },
    { country: '泰国', flag: '🇹🇭', voltage: '220V', freq: '50Hz', plugs: ['A', 'B', 'C', 'O'] },
    { country: '新加坡', flag: '🇸🇬', voltage: '230V', freq: '50Hz', plugs: ['G'] },
    { country: '美国', flag: '🇺🇸', voltage: '120V', freq: '60Hz', plugs: ['A', 'B'] },
    { country: '英国', flag: '🇬🇧', voltage: '230V', freq: '50Hz', plugs: ['G'] },
    { country: '法国', flag: '🇫🇷', voltage: '230V', freq: '50Hz', plugs: ['C', 'E'] },
    { country: '德国', flag: '🇩🇪', voltage: '230V', freq: '50Hz', plugs: ['C', 'F'] },
    { country: '澳大利亚', flag: '🇦🇺', voltage: '230V', freq: '50Hz', plugs: ['I'] },
  ];
  function renderPlug() {
    const body = document.getElementById('toolBody');
    const c = PLUGS.find(p => p.country === plugCountry) || PLUGS[0];
    const stat = (icon, label, val) => `<div style="flex:1;min-width:120px;text-align:center;padding:16px;background:var(--blue-soft);border-radius:14px"><div style="font-size:24px">${icon}</div><div style="font-size:12px;color:var(--ink-soft)">${label}</div><div style="font-weight:800;font-size:20px">${val}</div></div>`;
    // 以中国游客视角给建议
    const CN = ['A', 'C', 'I'];
    const share = c.plugs.some(t => CN.includes(t));
    const voltNum = parseInt(c.voltage);
    const tips = [];
    if (c.country === '中国') tips.push('国内出行无需转换插头，注意目的地插座是两脚还是三脚即可。');
    else {
      tips.push(share ? '部分插座与中国通用，但仍建议备一个多国通用转换插头以防万一。' : '与中国插座不通用，需提前准备对应的转换插头。');
      tips.push(voltNum < 150 ? `当地电压 ${c.voltage} 与中国 220V 不同：手机/笔记本等宽电压(100-240V)设备可直接充电，吹风机、电水壶等大功率电器需变压器。` : '电压与中国接近(220-230V)，绝大多数国内电器可直接使用。');
    }
    body.innerHTML = `
      <div class="card" style="padding:22px">
        <div class="form-group" style="max-width:300px"><label>选择国家 / 地区</label>
          <select class="form-control" id="plugCountry">${PLUGS.map(p => `<option value="${p.country}" ${p.country === plugCountry ? 'selected' : ''}>${p.flag} ${p.country}</option>`).join('')}</select></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin:14px 0 18px">
          ${stat('⚡', '电压', c.voltage)}${stat('〰️', '频率', c.freq)}${stat('🔌', '插头类型', c.plugs.join(' / '))}
        </div>
        <div style="margin-bottom:16px">
          <div style="font-size:13px;color:var(--ink-soft);margin-bottom:8px">插头规格</div>
          ${c.plugs.map(t => `<div style="display:flex;align-items:center;gap:10px;padding:6px 0"><span class="tag lavender" style="min-width:44px;text-align:center">${t} 型</span><span style="font-size:14px">${PLUG_TYPES[t] || ''}</span></div>`).join('')}
        </div>
        <div style="padding:14px 16px;background:var(--milk);border:1px solid var(--line);border-radius:12px">
          <div style="font-weight:800;margin-bottom:6px">🧳 给中国游客的建议</div>
          ${tips.map(t => `<div style="font-size:14px;margin-top:4px">• ${t}</div>`).join('')}
        </div>
        <p style="font-size:12px;color:var(--ink-soft);margin-top:14px">💡 推荐携带一个多国通用转换插头（含 USB 口），并确认电器铭牌支持 100-240V 宽电压，即可全球通用。</p>
      </div>`;
    document.getElementById('plugCountry').onchange = (e) => { plugCountry = e.target.value; renderPlug(); };
  }

  return { render };
})();
