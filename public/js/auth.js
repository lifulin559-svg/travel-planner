// 登录 / 注册
const Auth = (() => {
  function render(mode) {
    const app = document.getElementById('app');
    const isLogin = mode === 'login';
    app.innerHTML = `
      <div class="auth-wrap">
        <div class="card auth-card">
          <div style="text-align:center;margin-bottom:18px">
            <div style="font-size:44px">🌸</div>
            <h2 style="font-size:22px;font-weight:800">${isLogin ? '欢迎回来' : '开启旅行手账'}</h2>
            <p style="color:var(--ink-soft);font-size:13px;margin-top:4px">${isLogin ? '登录后规划你的二次元之旅' : '注册一个账号，收藏与分享行程'}</p>
          </div>
          <div class="auth-tabs">
            <button class="${isLogin ? 'active' : ''}" data-mode="login">登录</button>
            <button class="${!isLogin ? 'active' : ''}" data-mode="register">注册</button>
          </div>
          <form id="authForm">
            ${!isLogin ? `<div class="form-group"><label>昵称</label><input class="form-control" name="nickname" placeholder="给自己起个名字"></div>` : ''}
            <div class="form-group"><label>用户名</label><input class="form-control" name="username" required minlength="2" placeholder="2-20 位用户名"></div>
            <div class="form-group"><label>密码</label><input class="form-control" type="password" name="password" required minlength="4" placeholder="至少 4 位"></div>
            <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;padding:12px" id="authSubmit">${isLogin ? '登录' : '注册并登录'}</button>
          </form>
          <p style="text-align:center;margin-top:16px;font-size:12px;color:var(--ink-soft)">演示账号：sakura / 123456</p>
        </div>
      </div>`;

    app.querySelectorAll('.auth-tabs button').forEach(b => {
      b.onclick = () => render(b.dataset.mode);
    });

    document.getElementById('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = Object.fromEntries(fd.entries());
      const btn = document.getElementById('authSubmit');
      btn.disabled = true; btn.textContent = '处理中…';
      try {
        const data = isLogin ? await API.login(body) : await API.register(body);
        API.setToken(data.token);
        API.setUser(data.user);
        window.refreshUserArea();
        UI.toast(isLogin ? '登录成功，欢迎回来～' : '注册成功，欢迎加入～', 'success');
        location.hash = '#/';
      } catch (err) {
        UI.toast(err.message, 'error');
        btn.disabled = false; btn.textContent = isLogin ? '登录' : '注册并登录';
      }
    });
  }

  function logout() {
    UI.confirmDialog('确定要退出登录吗？', () => {
      API.setToken(null);
      API.setUser(null);
      window.refreshUserArea();
      UI.toast('已退出登录', 'success');
      location.hash = '#/';
    });
  }

  return { render, logout };
})();
