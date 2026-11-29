// API 封装
const API = (() => {
  const BASE = '';
  const getToken = () => localStorage.getItem('tp_token');
  const setToken = (t) => t ? localStorage.setItem('tp_token', t) : localStorage.removeItem('tp_token');
  const getUser = () => { try { return JSON.parse(localStorage.getItem('tp_user') || 'null'); } catch { return null; } };
  const setUser = (u) => u ? localStorage.setItem('tp_user', JSON.stringify(u)) : localStorage.removeItem('tp_user');
  // 浏览历史按账号隔离，避免同一浏览器换号后仍看到上一账号的浏览记录
  const historyKey = () => { const u = getUser(); return 'tp_history_' + (u && u.id != null ? u.id : 'guest'); };

  async function request(method, url, body) {
    const headers = { 'Content-Type': 'application/json' };
    const token = getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const opts = { method, headers };
    if (body !== undefined) opts.body = JSON.stringify(body);
    let res;
    try {
      res = await fetch(BASE + url, opts);
    } catch (e) {
      throw new Error('网络连接失败，请检查服务是否启动');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || ('请求失败 (' + res.status + ')'));
    }
    return data;
  }

  return {
    getToken, setToken, getUser, setUser, historyKey,
    // 认证
    login: (body) => request('POST', '/api/auth/login', body),
    register: (body) => request('POST', '/api/auth/register', body),
    // 行程
    listTrips: (params = {}) => {
      const q = new URLSearchParams(params).toString();
      return request('GET', '/api/trips' + (q ? '?' + q : ''));
    },
    myTrips: () => request('GET', '/api/trips/mine'),
    myFavorites: () => request('GET', '/api/trips/favorites'),
    getTrip: (id) => request('GET', '/api/trips/' + id),
    createTrip: (body) => request('POST', '/api/trips', body),
    updateTrip: (id, body) => request('PUT', '/api/trips/' + id, body),
    deleteTrip: (id) => request('DELETE', '/api/trips/' + id),
    likeTrip: (id, state) => request('POST', '/api/trips/' + id + '/like', state === undefined ? {} : { state }),
    favoriteTrip: (id, state) => request('POST', '/api/trips/' + id + '/favorite', state === undefined ? {} : { state }),
    copyTrip: (id) => request('POST', '/api/trips/' + id + '/copy'),
    shareTrip: (id) => request('POST', '/api/trips/' + id + '/share'),
    revokeShare: (id) => request('DELETE', '/api/trips/' + id + '/share'),
    // 分享
    getShare: (token) => request('GET', '/api/share/' + token),
    // 评论
    listComments: (id) => request('GET', '/api/trips/' + id + '/comments'),
    addComment: (id, content) => request('POST', '/api/trips/' + id + '/comments', { content }),
    deleteComment: (id) => request('DELETE', '/api/comments/' + id),
    // 地理编码与天气
    geocode: (query) => request('GET', '/api/geocode?q=' + encodeURIComponent(query)),
    weather: (params) => {
      const q = new URLSearchParams(params).toString();
      return request('GET', '/api/weather?' + q);
    },
    // 汇率
    fx: () => request('GET', '/api/fx'),
  };
})();
