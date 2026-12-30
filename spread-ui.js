(() => {
  'use strict';

  const E = window.TarotEngine;
  if (!E) return;

  const CARD_ASPECT = 490 / 280; // 1.75
  const MAX_CUSTOM_CARDS = 12;
  const BUILDER_BOUNDS = { minX: -2.25, maxX: 2.25, minY: -1.25, maxY: 1.25, step: 0.25, sep: 1.08 };

  const SUITS = {
    wands: { name: '权杖', about: '行动和干劲' },
    cups: { name: '圣杯', about: '感情' },
    swords: { name: '宝剑', about: '想法和争执' },
    pentacles: { name: '星币', about: '钱和实际的事' },
  };

  // 自定义牌阵的名字和问题是手写的，拼进页面前先转义
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = text => String(text ?? '').replace(/[&<>"']/g, ch => ESCAPES[ch]);

  // ---- 牌组（数据来自 tarot-decks.js） ----
  function describeDeck(id, extra) {
    const def = E.getDeck(id);
    const { size, reversals } = def;
    return { ...def, rules: { id, size, reversals }, ...extra };
  }
  const DECKS = [
    describeDeck('rws', {
      name: '经典韦特',
      subtitle: '分正逆位 · 1909 年版',
      samples: [17, 19, 0],
      faceTitle: card => card.arcana === 'major' ? `${card.number} · ${card.name}` : card.name,
      cardImgUrl: cardId => `tarot-img/${String(cardId).padStart(2, '0')}.webp`,
    }),
    describeDeck('lenormand', {
      subtitle: '东多夫 · 1910 年版',
      samples: [0, 23, 2],
      faceTitle: card => card.name,
      cardImgUrl: id => `lenormand-img/${String(E.LENORMAND.cards[id].number).padStart(2, '0')}.webp`,
    }),
  ];
  function packetLimits({ size }, first = 1, count = 1) {
    return {
      start: size, take: Math.min(size - 1, size - first + 1),
      before: size - count + 1, fixed: size - 1,
    };
  }
  const getDecks = () => DECKS;

  function faceMeaning(deckDef, info) {
    if (deckDef.id === 'rws') return E.meaningFor(info);
    const card = deckDef.cards[info.cardId];
    return { keywords: card.keywords, meaning: card.line };
  }

  function getVisibleDecks() {
    return DECKS;
  }

  function getDeckById(deckId) {
    const visible = getVisibleDecks();
    return visible.find(d => d.id === deckId) || visible[0];
  }

  // ---- 牌阵目录 ----
  function getAllSpreads(deckId) {
    return getDeckById(deckId).spreads;
  }

  function getCategories(deckId) {
    if (deckId === 'lenormand') return [];
    if (Array.isArray(E.SPREAD_CATEGORIES) && E.SPREAD_CATEGORIES.length) {
      return [...E.SPREAD_CATEGORIES];
    }
    return ['日常', '爱情', '事业', '学业', '财运', '选择', '自我', '未来', '命运'];
  }

  function getFeaturedSpreads(deckId) {
    const all = getAllSpreads(deckId);
    const featured = all.filter(s => s.featured);
    if (featured.length === 9) return featured;
    return all.slice(0, 9);
  }

  // ---- 自定义牌阵存储与坐标吸附不重叠 ----
  // 存取都走 custom-spreads.js。浏览器不让存时它会抛错，由页面告诉用户，不装作已保存。
  const customStore = (deckId = 'rws') => E.customSpreads(deckId);

  function describeCustom(saved) {
    const { positions } = saved;
    return {
      ...saved,
      when: saved.when || `自己摆的 ${positions.length} 张牌阵`,
      category: [],
      level: '自定',
      custom: true,
      links: positions.length > 1
        ? [{ ids: positions.map(p => p.id), note: '按你自己定的顺序，从第一张连着读到最后一张。' }]
        : [],
      origin: '自己摆的',
    };
  }

  const loadCustomSpreads = deckId => customStore(deckId).list().reverse().map(describeCustom);
  const saveCustomSpread = ({ id, name, positions }, deckId) => describeCustom(
    id ? customStore(deckId).update(id, { name, positions }) : customStore(deckId).create({ name, positions }));
  const deleteCustomSpread = (id, deckId) => customStore(deckId).remove(id);
  const duplicateCustomSpread = (id, deckId) => describeCustom(customStore(deckId).copy(id));

  function createDefaultCustomPositions(count, existing = []) {
    const n = Math.max(1, Math.min(MAX_CUSTOM_CARDS, Math.round(count)));
    const cols = n <= 3 ? n : n <= 8 ? Math.min(4, Math.ceil(n / 2)) : 4;
    const rows = Math.ceil(n / cols);
    const gapX = 1.3;
    const gapY = 1.25;
    const out = [];
    for (let i = 0; i < n; i++) {
      const prev = existing[i];
      if (prev && i < existing.length && !overlapsOthers(prev.x, prev.y, out)) {
        out.push({
          id: prev.id || `p${i + 1}`,
          name: prev.name || `牌位 ${i + 1}`,
          hint: prev.hint || `第 ${i + 1} 张牌最想提醒什么？`,
          x: prev.x,
          y: prev.y,
          rot: 0,
        });
        continue;
      }
      const r = Math.floor(i / cols);
      const c = i % cols;
      const inRow = Math.min(cols, n - r * cols);
      const rawX = (c - (inRow - 1) / 2) * gapX;
      const rawY = (r - (rows - 1) / 2) * gapY;
      const snapped = snapPosition(out.length, rawX, rawY, out);
      out.push({
        id: prev?.id || `p${i + 1}`,
        name: prev?.name || `牌位 ${i + 1}`,
        hint: prev?.hint || `第 ${i + 1} 张牌最想提醒什么？`,
        x: snapped.x,
        y: snapped.y,
        rot: 0,
      });
    }
    return out;
  }

  function overlapsOthers(x, y, others, ignoreIdx = -1) {
    for (let i = 0; i < others.length; i++) {
      if (i === ignoreIdx) continue;
      const o = others[i];
      if (Math.abs(x - o.x) < BUILDER_BOUNDS.sep && Math.abs(y - o.y) < BUILDER_BOUNDS.sep) {
        return true;
      }
    }
    return false;
  }

  function snapPosition(activeIdx, targetX, targetY, positions) {
    const { minX, maxX, minY, maxY, step } = BUILDER_BOUNDS;
    const clampX = v => Math.max(minX, Math.min(maxX, v));
    const clampY = v => Math.max(minY, Math.min(maxY, v));
    const roundStep = v => Math.round(v / step) * step;

    let ax = clampX(targetX);
    let ay = clampY(targetY);

    // 轻度磁吸对齐同伴坐标，方便摆横排或竖排
    for (let i = 0; i < positions.length; i++) {
      if (i === activeIdx) continue;
      if (Math.abs(ax - positions[i].x) <= 0.14) ax = positions[i].x;
      if (Math.abs(ay - positions[i].y) <= 0.14) ay = positions[i].y;
    }

    const baseX = clampX(Math.round(ax * 100) / 100);
    const baseY = clampY(Math.round(ay * 100) / 100);
    const sx = clampX(roundStep(ax));
    const sy = clampY(roundStep(ay));

    if (!overlapsOthers(sx, sy, positions, activeIdx)) {
      return { x: Math.round(sx * 100) / 100, y: Math.round(sy * 100) / 100 };
    }
    if (!overlapsOthers(baseX, baseY, positions, activeIdx)) {
      return { x: baseX, y: baseY };
    }

    // 发生重叠时，在合法网格里按最近距离找不重叠落点
    const candidates = [];
    for (let gx = minX; gx <= maxX + 1e-6; gx += step) {
      for (let gy = minY; gy <= maxY + 1e-6; gy += step) {
        const cx = Math.round(gx * 100) / 100;
        const cy = Math.round(gy * 100) / 100;
        if (!overlapsOthers(cx, cy, positions, activeIdx)) {
          const dist = (cx - ax) * (cx - ax) + (cy - ay) * (cy - ay);
          candidates.push({ x: cx, y: cy, dist });
        }
      }
    }
    candidates.sort((a, b) => a.dist - b.dist);
    if (candidates.length) {
      return { x: candidates[0].x, y: candidates[0].y };
    }
    return {
      x: positions[activeIdx]?.x ?? 0,
      y: positions[activeIdx]?.y ?? 0,
    };
  }

  function findSpreadById(id, deckId) {
    const builtIn = getAllSpreads(deckId).find(s => s.id === id);
    if (builtIn) return builtIn;
    const custom = loadCustomSpreads(deckId).find(s => s.id === id);
    if (custom) return custom;
    return getAllSpreads(deckId)[0] || null;
  }

  // ---- 牌阵空间排布（1单位 x = 1牌宽，1单位 y = 1牌高，旋转90度互换宽高） ----
  function computeSpreadLayout(positions, availW, availH, opts = {}) {
    const minCw = opts.minCw ?? 44;
    const maxCw = opts.maxCw ?? 118;
    const padX = opts.padX ?? 10;
    const padY = opts.padY ?? 10;

    if (!positions || !positions.length) {
      return { cw: 72, ch: 72 * CARD_ASPECT, totalW: 72, totalH: 72 * CARD_ASPECT, items: [] };
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const boxes = positions.map((pos, idx) => {
      const rot = pos.rot === 90 ? 90 : 0;
      const uw = rot === 90 ? CARD_ASPECT : 1;
      const uh = rot === 90 ? 1 : CARD_ASPECT;
      const cx = pos.x;
      const cy = pos.y * CARD_ASPECT;
      minX = Math.min(minX, cx - uw / 2);
      maxX = Math.max(maxX, cx + uw / 2);
      minY = Math.min(minY, cy - uh / 2);
      maxY = Math.max(maxY, cy + uh / 2);
      return { pos, idx, rot, cx, cy, uw, uh };
    });

    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(CARD_ASPECT, maxY - minY);
    const fitW = Math.max(80, availW - padX * 2) / spanX;
    const fitH = Math.max(80, availH - padY * 2) / spanY;
    const cw = Math.max(minCw, Math.min(maxCw, fitW, fitH));
    const ch = cw * CARD_ASPECT;

    const usedW = spanX * cw;
    const usedH = spanY * cw;
    const totalW = Math.max(availW, usedW + padX * 2);
    const totalH = Math.max(availH, usedH + padY * 2);
    const offsetX = (totalW - usedW) / 2 - minX * cw;
    const offsetY = (totalH - usedH) / 2 - minY * cw;

    const items = boxes.map(b => {
      const w = b.uw * cw;
      const h = b.uh * cw;
      const centerX = offsetX + b.cx * cw;
      const centerY = offsetY + b.cy * cw;
      return {
        idx: b.idx,
        pos: b.pos,
        rot: b.rot,
        left: centerX - w / 2,
        top: centerY - h / 2,
        width: w,
        height: h,
        centerX,
        centerY,
      };
    });

    return { cw, ch, totalW, totalH, items };
  }

  // ---- 小小牌位图 SVG（牌阵页 9 种、目录列表、统一选中预览、详情编号与抽牌进度共用） ----
  function renderSpreadSvg(spread, options = {}) {
    const positions = spread?.positions || [];
    const interactive = !!options.interactive;
    const numbered = !!options.numbered;
    const thumb = !!options.thumb;
    const preview = !!options.preview;
    const placedSet = options.placedSet || null;
    const activeIdx = Number.isInteger(options.activeIdx) ? options.activeIdx : -1;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const rects = positions.map((pos, idx) => {
      const rot = pos.rot === 90 ? 90 : 0;
      const w = 10;
      const h = 17.5;
      const cx = pos.x * 11.4;
      const cy = pos.y * 19.2;
      const hw = (rot === 90 ? h : w) / 2;
      const hh = (rot === 90 ? w : h) / 2;
      minX = Math.min(minX, cx - hw);
      maxX = Math.max(maxX, cx + hw);
      minY = Math.min(minY, cy - hh);
      maxY = Math.max(maxY, cy + hh);
      return { idx, pos, rot, cx, cy, w, h };
    });

    if (!rects.length) return '';
    const pad = numbered ? 5 : (thumb ? 3 : 3.5);
    const contentW = (maxX - minX) + pad * 2;
    const contentH = (maxY - minY) + pad * 2;
    const minVw = thumb ? 86 : (preview ? 58 : 18);
    const minVh = thumb ? 80 : (preview ? 54 : 24);
    const vwNum = Math.max(minVw, contentW);
    const vhNum = Math.max(minVh, contentH);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const vx = (midX - vwNum / 2).toFixed(2);
    const vy = (midY - vhNum / 2).toFixed(2);
    const vw = vwNum.toFixed(2);
    const vh = vhNum.toFixed(2);

    const nodes = rects.map(r => {
      const isPlaced = placedSet ? placedSet.has(r.pos.id) : false;
      const isActive = r.idx === activeIdx;
      const cls = ['mini-card'];
      if (r.rot === 90) cls.push('is-cross');
      if (isPlaced) cls.push('is-placed');
      if (isActive) cls.push('is-active');
      const tf = r.rot ? ` transform="rotate(${r.rot} ${r.cx.toFixed(2)} ${r.cy.toFixed(2)})"` : '';
      const x = (r.cx - r.w / 2).toFixed(2);
      const y = (r.cy - r.h / 2).toFixed(2);
      const rectTag = `<rect class="${cls.join(' ')}" x="${x}" y="${y}" width="${r.w}" height="${r.h}" rx="1.6"${tf} vector-effect="non-scaling-stroke" data-slot-idx="${r.idx}"/>`;
      const labelTag = numbered
        ? `<text class="mini-num${isActive ? ' is-active' : ''}" x="${r.cx.toFixed(2)}" y="${(r.cy + 2.4).toFixed(2)}" text-anchor="middle" pointer-events="none">${r.idx + 1}</text>`
        : '';
      return interactive ? `<g class="mini-slot-hit" data-slot-idx="${r.idx}">${rectTag}${labelTag}</g>` : rectTag + labelTag;
    }).join('');

    const svgCls = ['spread-mini-svg'];
    if (thumb) svgCls.push('is-thumb');
    if (preview) svgCls.push('is-preview');
    return `<svg class="${svgCls.join(' ')}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" aria-hidden="${interactive ? 'false' : 'true'}">${nodes}</svg>`;
  }

  // ---- 解读：先说牌之间的牵连，再说单张 ----
  function buildSpreadReading(spread, placedCards, revealedCards, deckDef) {
    const entries = spread.positions.map((pos, idx) => {
      const placed = placedCards.find(p => p.positionId === pos.id);
      const rev = placed ? revealedCards[placed.backId] : null;
      return { idx, pos, backId: placed?.backId || null, rev, card: rev ? deckDef.cards[rev.cardId] : null };
    });
    const drawn = entries.filter(e => e.card);
    const byPos = new Map(drawn.map(e => [e.pos.id, e]));

    const singles = entries.map(e => {
      const { keywords, meaning } = e.card ? faceMeaning(deckDef, e.rev) : { keywords: [], meaning: '' };
      return { idx: e.idx, pos: e.pos, backId: e.backId, card: e.card, reversed: !!e.rev?.reversed, keywords, line: meaning };
    });

    if (deckDef.connections) return { connections: deckDef.connections(spread, entries), singles };

    // 1. 牌阵自己规定要连着看的位置
    const connections = (spread.links || [])
      .filter(link => link.ids.every(id => byPos.has(id)))
      .map(link => ({
        kind: '连着看',
        title: link.ids.map(id => {
          const e = byPos.get(id);
          const orient = deckDef.reversals ? (e.rev.reversed ? '·逆' : '·正') : '';
          return `${e.pos.name}（${e.card.name}${orient}）`;
        }).join(' × '),
        note: link.note,
      }));
    if (deckDef.id !== 'rws' || drawn.length < 2) return { connections, singles };

    // 2. 牌面之间的呼应，全部由 readSpread 数出来
    const { facts } = E.readSpread(spread, drawn.map(e => ({
      positionId: e.pos.id, cardId: e.rev.cardId, reversed: e.rev.reversed,
    })));
    const names = ids => ids.map(id => deckDef.cards[id].name).join('、');
    const { upright, reversed, total } = facts.orientation;

    if (facts.majorCount) {
      connections.push({
        kind: '大牌',
        title: names(drawn.filter(e => e.card.arcana === 'major').map(e => e.card.id)),
        note: facts.majorCount * 2 >= total
          ? `${total} 张里占了 ${facts.majorCount} 张，这件事分量不轻，影响会比较久。`
          : `${total} 张里有 ${facts.majorCount} 张，落在哪个位置，那里就是重点。`,
      });
    } else {
      connections.push({ kind: '大牌', title: '一张都没有', note: '说的都是日常的事，你自己动手就能改。' });
    }

    const most = Math.max(0, ...facts.sameSuit.map(g => g.cardIds.length));
    for (const { suit, cardIds } of facts.sameSuit.filter(g => g.cardIds.length === most)) {
      connections.push({
        kind: '花色',
        title: `${SUITS[suit].name}最多，有 ${cardIds.length} 张`,
        note: `${names(cardIds)}。重点在${SUITS[suit].about}。`,
      });
    }

    for (const { number, cardIds } of facts.sameNumber) {
      connections.push({
        kind: '同一个数字',
        title: `${number}：${names(cardIds)}`,
        note: '数字重复，这几张说的是同一个阶段，放在一起读。',
      });
    }

    let turn = `逆位是${names(drawn.filter(e => e.rev.reversed).map(e => e.card.id))}，先看这几处卡在哪。`;
    if (!reversed) turn = '没有逆位，阻力不大。';
    else if (!upright) turn = '全是逆位，先停一停，别急着往前推。';
    else if (reversed > upright) turn = '逆位过半，卡住的地方比顺的多。' + turn;
    connections.push({ kind: '正逆', title: `正位 ${upright} 张，逆位 ${reversed} 张`, note: turn });

    return { connections, singles };
  }

  window.TarotSpreadUI = Object.freeze({
    CARD_ASPECT,
    MAX_CUSTOM_CARDS,
    BUILDER_BOUNDS,
    esc,
    faceMeaning,
    packetLimits,
    getDecks,
    getVisibleDecks,
    getDeckById,
    getAllSpreads,
    getCategories,
    getFeaturedSpreads,
    findSpreadById,
    loadCustomSpreads,
    saveCustomSpread,
    deleteCustomSpread,
    duplicateCustomSpread,
    createDefaultCustomPositions,
    snapPosition,
    overlapsOthers,
    computeSpreadLayout,
    renderSpreadSvg,
    buildSpreadReading,
  });
})();
