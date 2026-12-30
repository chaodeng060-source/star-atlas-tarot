// 在加载样式与图片前决定用哪一套。日夜偏好不写入牌局存档。
(() => {
  const root = document.documentElement;
  const key = 'tarot.light';
  let choice, timer;
  try { choice = localStorage.getItem(key); } catch {}

  // 牌背最先下，别让字体和背景抢在前头
  function preload(prefix) {
    for (const name of ['card-back.webp', 'theatre-bg.webp']) {
      const link = document.createElement('link');
      link.rel = 'preload'; link.as = 'image'; link.href = prefix + name;
      link.fetchPriority = name === 'card-back.webp' ? 'high' : 'auto';
      document.head.append(link);
    }
  }

  function update() {
    clearTimeout(timer);
    const now = new Date();
    const hour = now.getHours();
    const manual = choice === 'day' || choice === 'night';
    const day = manual ? choice === 'day' : hour >= 6 && hour < 18;
    const theme = day ? 'day' : 'night';
    if (!manual) {
      const next = new Date(now);
      next.setHours(day ? 18 : hour < 6 ? 6 : 30, 0, 0, 0);
      timer = setTimeout(update, next - now);
    }
    const button = document.getElementById('btnLight');
    if (button) {
      button.title = (day ? '切到夜里' : '切到白天') + (manual ? '，长按恢复自动' : '，当前跟随时间');
      button.setAttribute('aria-label',button.title);
    }
    if (root.dataset.theme === theme) return;
    root.dataset.theme = theme;
    preload(day ? 'img/day-' : 'img/');
    document.querySelector('meta[name=theme-color]').content = day ? '#f4ecdd' : '#0b0504';
    document.dispatchEvent(new Event('tarotlight'));
  }
  function select(mode) {
    choice = mode;
    try { localStorage.setItem(key,mode); } catch {}
    update();
  }
  update();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
  document.addEventListener('DOMContentLoaded', () => {
    update();
    const button = document.getElementById('btnLight');
    let pressed;
    button.onpointerdown = () => { pressed = performance.now(); };
    button.oncontextmenu = e => e.preventDefault();
    button.onclick = e => {
      if (e.detail && performance.now() - pressed >= 600) select('auto');
      else select(root.dataset.theme === 'day' ? 'night' : 'day');
    };
    button.onkeydown = e => { if (e.key === 'Home') select('auto'); };
  });
})();
