// 把塔罗嵌进自己的前端（iframe）时，抽完的牌直接发回你的页面，由你的页面发进聊天。
// 地址后面写 ?ai=小星,小月 就会列出这几个名字。单独打开时没有外层页面，按钮就是一键复制。
(() => {
  if (window.__tarotRelay || window.parent === window) return;

  let home = '';
  try { home = location.ancestorOrigins?.[0] || new URL(document.referrer).origin; } catch {}
  if (!/^https?:/.test(home)) return;

  const names = (new URLSearchParams(location.search).get('ai') || '')
    .split(/[,，]/).map(s => s.trim()).filter(Boolean).slice(0, 8);
  let sheet;

  function open(title, buttons, text) {
    sheet?.remove();
    const make = (tag, props) => Object.assign(document.createElement(tag), props);
    const button = (label, run, className = 'crimson-btn') => {
      const b = make('button', { type: 'button', textContent: label, className });
      b.addEventListener('click', run);
      return b;
    };
    sheet = make('dialog', { id: 'relaySheet' });
    sheet.setAttribute('aria-label', title);
    const head = make('header', {});
    const shut = button('×', () => sheet.close(), '');
    shut.setAttribute('aria-label', '关掉');
    head.append(make('span', { textContent: title }), shut);
    sheet.append(head);
    if (text) sheet.append(make('div', { className: 'relay-preview', textContent: text }));
    const grid = make('div', { className: 'relay-grid' });
    grid.append(...buttons.map(([label, run]) => button(label, run)));
    sheet.append(grid);
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
    document.body.append(sheet);
    sheet.showModal();
  }

  function choose(text, copy) {
    open('给谁解', [
      ...(names.length ? names : ['']).map(to => [to || '发到聊天', () => confirm(to, text, copy)]),
      ['只复制', () => { sheet.close(); copy(); }],
    ]);
  }

  function confirm(to, text, copy) {
    open(to ? `发给${to}？` : '发到聊天？', [
      ['返回', () => choose(text, copy)],
      ['确认发送', () => {
        sheet.close();
        window.parent.postMessage({ type: 'tarot:ask', to, text }, home);
      }],
    ], text);
  }

  window.__tarotRelay = choose;
})();
