// 抽完把牌直接发给自己的 AI。地址和 key 只存在本机浏览器里，点名字时才联网，只发给填的那个地址。
// 想接自己的聊天页面：在这个文件之前定义 window.__tarotRelay = (text, copy) => { … }，这里就会让开。
(() => {
  if (window.__tarotRelay) return;
  const KEY = 'tarot.relay.v1';
  const RULE = '有人抽了塔罗或雷诺曼，把牌面发给你解。照着牌面和牌位说，先给结论再说理由，直说，用平常说话的中文，不要用 Markdown 符号。';

  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };
  const load = () => {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  };
  const save = list => {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
  };
  const endpoint = url => {
    const base = url.trim().replace(/\/+$/, '');
    return /\/chat\/completions$/.test(base) ? base : `${base}/chat/completions`;
  };

  let sheet;
  let pending;
  function open(title, body) {
    pending?.abort();
    if (!sheet) {
      sheet = make('dialog', { id: 'relaySheet' });
      sheet.addEventListener('close', () => pending?.abort());
      sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
      document.body.append(sheet);
    }
    const shut = make('button', { type: 'button', textContent: '×', ariaLabel: '关掉' });
    shut.addEventListener('click', () => sheet.close());
    sheet.setAttribute('aria-label', title);
    sheet.replaceChildren(make('header', {}, make('span', { textContent: title }), shut), body);
    if (!sheet.open) sheet.showModal();
  }
  const button = (label, run, cls = 'crimson-btn') => {
    const b = make('button', { type: 'button', className: cls, textContent: label });
    b.addEventListener('click', run);
    return b;
  };

  function choose(text, copy) {
    const list = load();
    const grid = make('div', { className: 'relay-grid' });
    for (const ai of list) grid.append(button(ai.name, () => confirm(ai, text, copy)));
    grid.append(button(list.length ? '再加一个' : '填上我的 AI', () => edit(null, text, copy)));
    grid.append(button('只复制', () => { sheet.close(); copy(); }));
    const body = make('div', {}, grid);
    if (list.length) {
      const row = make('div', { className: 'relay-edit' });
      for (const ai of list) row.append(button(`改「${ai.name}」`, () => edit(ai, text, copy), 'more'));
      body.append(row);
    }
    open('给谁解', body);
  }

  function confirm(ai, text, copy) {
    open(`发给${ai.name}？`, make('div', {},
      make('div', { className: 'relay-answer relay-preview', textContent: text }),
      make('p', { className: 'relay-note', textContent: `会发到 ${new URL(endpoint(ai.url)).host}` }),
      make('div', { className: 'relay-grid' },
        button('返回', () => choose(text, copy)),
        button('确认发送', () => ask(ai, text, copy)))));
  }

  function edit(ai, text, copy) {
    const form = make('form', { className: 'relay-form', autocomplete: 'off' });
    const field = (name, label, holder, extra = {}) => {
      const input = make(extra.rows ? 'textarea' : 'input', { name, placeholder: holder, value: ai?.[name] || '', ...extra });
      form.append(make('label', {}, make('span', { textContent: label }), input));
      return input;
    };
    const inputs = [
      field('name', '叫什么', '比如它的名字', { required: true, maxLength: 12 }),
      field('url', '接口地址', 'https://api.deepseek.com', { required: true, type: 'url' }),
      field('model', '模型', '服务商写的模型名', { required: true }),
      field('key', 'API key', '只存在这台设备上', { type: 'password' }),
      field('persona', '它是谁（可不填）', '比如：你是我的朋友，说话直', { rows: 2, maxLength: 2000 }),
    ];
    const note = make('p', { className: 'relay-note', textContent: '要兼容 OpenAI 格式的接口。key 存在浏览器里，别在公用设备上填。' });
    const submit = make('button', { type: 'submit', className: 'crimson-btn', textContent: '存好' });
    form.append(note, submit);
    if (ai) {
      form.append(button('删掉它', () => {
        save(load().filter(x => x.id !== ai.id));
        choose(text, copy);
      }, 'more'));
    }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const next = { id: ai?.id || Date.now().toString(36) };
      for (const input of inputs) next[input.name] = input.value.trim();
      const list = load();
      const at = list.findIndex(x => x.id === next.id);
      if (at < 0) list.push(next); else list[at] = next;
      if (save(list)) choose(text, copy);
      else note.textContent = '这个浏览器不让存，没存上。';
    });
    open(ai ? `改「${ai.name}」` : '填上我的 AI', form);
  }

  async function ask(ai, text, copy) {
    const out = make('div', { className: 'relay-answer', textContent: `${ai.name}在看牌…` });
    out.setAttribute('aria-live', 'polite');
    const foot = make('div', { className: 'relay-grid' });
    open(ai.name, make('div', {}, out, foot));
    const mine = pending = new AbortController();
    const timer = setTimeout(() => mine.abort('timeout'), 120000);
    let done = false;
    try {
      const res = await fetch(endpoint(ai.url), {
        method: 'POST',
        signal: mine.signal,
        headers: { 'Content-Type': 'application/json', ...(ai.key ? { Authorization: `Bearer ${ai.key}` } : {}) },
        body: JSON.stringify({
          model: ai.model,
          messages: [
            { role: 'system', content: ai.persona ? `${ai.persona}\n\n${RULE}` : RULE },
            { role: 'user', content: text },
          ],
        }),
      });
      if (!res.ok) {
        out.textContent = res.status === 401 || res.status === 403 ? 'key 不对，或者没有权限。'
          : res.status === 402 || res.status === 429 ? '额度用完了，或者问得太快。'
          : res.status === 404 ? '地址或模型名不对。'
          : `没发成，对面回了 ${res.status}。`;
      } else {
        const answer = (await res.json())?.choices?.[0]?.message?.content;
        done = typeof answer === 'string' && !!answer.trim();
        out.textContent = done ? answer.trim() : '收到了回信，但里面没有字。';
      }
    } catch {
      if (mine.signal.aborted && mine.signal.reason !== 'timeout') return;
      out.textContent = mine.signal.aborted ? '等了两分钟还没回，先不等了。'
        : '没连上。地址可能写错了，也可能这家不让网页直接连，换一家或用「只复制」。';
    } finally {
      clearTimeout(timer);
    }
    foot.append(button(done ? '再解一次' : '再试一次', () => ask(ai, text, copy)), button('换一个', () => choose(text, copy)));
  }

  window.__tarotRelay = choose;
})();
