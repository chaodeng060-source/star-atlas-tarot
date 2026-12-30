// One local collection per deck. Positions follow tarot-cards.js (hint is the question).
(() => {
  'use strict';
  const root = typeof window === 'undefined' ? globalThis : window;
  const engine = root.TarotEngine ??= {};

  function label(value) {
    if (typeof value !== 'string' || !value.trim()) throw new RangeError('请填写名称或编号');
    return value.trim();
  }

  function normalize(deckId, { id, name, when = '', positions, deckId: owner = deckId }) {
    if (owner !== deckId) throw new RangeError('请使用对应牌组的牌阵');
    if (typeof when !== 'string' || !Array.isArray(positions) || positions.length < 1 || positions.length > 12) {
      throw new RangeError('用途应为文字，牌位应为 1 到 12 个');
    }
    const used = new Set();
    const slots = Array.from(positions, ({ id, name, hint = '', x, y, rot = 0 }, index) => {
      const key = id === undefined ? 'slot-' + (index + 1) : label(id);
      if (used.has(key) || typeof hint !== 'string' || ![x, y, rot].every(Number.isFinite)) {
        throw new RangeError('请检查牌位编号、提问和坐标');
      }
      used.add(key);
      return { id: key, name: label(name), hint: hint.trim(), x, y, rot };
    });
    return { id: label(id), deckId, name: label(name), when: when.trim(), positions: slots };
  }

  function customSpreads(id = 'rws', storage) {
    const deckId = label(id);
    const key = 'tarot.custom-spreads.v1.' + deckId;
    const local = () => storage ?? root.localStorage;

    function read() {
      const raw = local().getItem(key);
      const items = new Map();
      if (!raw) return items;
      let rows;
      try {
        rows = JSON.parse(raw);
      } catch {
        return items;
      }
      if (!Array.isArray(rows)) return items;
      for (const row of rows) {
        if (row?.deckId !== deckId) continue;
        try {
          const item = normalize(deckId, row);
          items.set(item.id, item);
        } catch {
          // A damaged record must not hide its neighbours.
        }
      }
      return items;
    }

    function change(id, edit) {
      const items = read();
      if (id !== null && !items.has(id)) throw new RangeError('未找到要修改的牌阵');
      const result = edit(items.get(id));
      let saved;
      if (result === null) {
        items.delete(id);
      } else {
        saved = normalize(deckId, result);
        items.set(saved.id, saved);
      }
      local().setItem(key, JSON.stringify([...items.values()]));
      return saved;
    }

    const newId = () => 'custom-' + root.crypto.getRandomValues(new Uint32Array(3)).join('-');
    return Object.freeze({
      list() {
        try {
          return [...read().values()];
        } catch {
          // Storage may be unavailable. Writes still report errors instead of claiming success.
          return [];
        }
      },
      create(data) {
        return change(null, () => ({ ...data, id: newId() }));
      },
      update(id, data) {
        return change(label(id), old => ({ ...old, ...data, id: old.id }));
      },
      rename(id, name) {
        return change(label(id), old => ({ ...old, name }));
      },
      copy(id, name) {
        return change(label(id), old => ({ ...old, id: newId(), name: name ?? old.name + ' 副本' }));
      },
      remove(id) {
        return change(label(id), () => null);
      },
    });
  }

  engine.customSpreads = customSpreads;
})();
