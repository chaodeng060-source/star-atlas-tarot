// Classic browser script or side-effect import in Node. No storage or network I/O.
(() => {
  'use strict';
  const root = typeof window === 'undefined' ? globalThis : window;
  const DEFAULT_DECK = Object.freeze({ id: 'rws', size: 78, reversals: true });

  function check(valid, reason) {
    if (!valid) throw new RangeError(reason);
  }

  // Only the physical rules belong in a save, never card text or spread data.
  function definition(input) {
    const { id = 'custom', size, reversals } = input ?? {};
    check(typeof id === 'string' && id.trim() && Number.isSafeInteger(size) &&
      size > 0 && size <= 0xffffffff && typeof reversals === 'boolean', '牌组定义不正确');
    if (id !== DEFAULT_DECK.id) return { id, size, reversals };
    check(size === DEFAULT_DECK.size && reversals === DEFAULT_DECK.reversals, '韦特牌组定义不匹配');
    return DEFAULT_DECK;
  }

  function makePack(spec) {
    const ids = Array.from({ length: spec.size }, (_, i) => i);
    const backs = ids.map(i => 'c' + String(i).padStart(2, '0'));
    return { spec, ids, backs };
  }
  const standard = makePack(DEFAULT_DECK);

  function packFor(spec) {
    return spec === DEFAULT_DECK ? standard : makePack(spec);
  }

  // Draw a batch for one deck. Drop the incomplete interval at the top of
  // the uint32 range so every result has exactly the same number of preimages.
  function randomSource() {
    const words = new Uint32Array(256);
    let i = words.length;
    return bound => {
      const limit = Math.floor(0x100000000 / bound) * bound;
      let word;
      do {
        if (i === words.length) {
          root.crypto.getRandomValues(words);
          i = 0;
        }
        word = words[i++];
      } while (word >= limit);
      return word % bound;
    };
  }

  function shuffle(values, random) {
    const items = values.slice();
    for (let n = items.length; n > 1; n--) {
      const j = random(n);
      [items[n - 1], items[j]] = [items[j], items[n - 1]];
    }
    return items;
  }

  // Test hook: rng(bound) returns an integer in [0, bound).
  function createDeck({ deck: input = DEFAULT_DECK, reversals = true, rng = randomSource() } = {}) {
    const pack = packFor(definition(input));
    const { spec, ids, backs } = pack;
    function random(bound) {
      const n = rng(bound);
      check(Number.isInteger(n) && n >= 0 && n < bound, '随机数超出范围');
      return n;
    }
    // Independent shuffles: neither a back number nor its location encodes its face.
    const faces = shuffle(ids, random);
    const stack = shuffle(backs, random);
    const cardsByBack = {};
    stack.forEach((back, i) => {
      // The legacy option only controls the initial deal. The deck rule also applies to turns.
      cardsByBack[back] = { cardId: faces[i], reversed: spec.reversals && !!reversals && random(2) === 1 };
    });
    return deck(pack, cardsByBack, stack, new Set(), new Map(), new Set());
  }

  function subset(list, allowed, reason) {
    check(Array.isArray(list) && new Set(list).size === list.length, reason);
    for (const item of list) check(allowed.has(item), reason);
  }

  function validPosition(id) {
    return typeof id === 'string' && id.trim().length > 0;
  }

  function restore(saved, expectedDeck) {
    check(saved?.v === 1 || saved?.v === 2, '存档版本不正确');
    const spec = saved.v === 1 ? DEFAULT_DECK : definition(saved.deck);
    if (expectedDeck !== undefined) {
      const expected = definition(expectedDeck);
      check(expected.id === spec.id && expected.size === spec.size &&
        expected.reversals === spec.reversals, '存档与所选牌组不匹配');
    }
    check(Array.isArray(saved.stack) && Array.isArray(saved.drawn)
      && saved.placed && !Array.isArray(saved.placed) && typeof saved.placed === 'object'
      && saved.cardsByBack && Object.keys(saved.cardsByBack).length === spec.size,
      '存档格式不正确');
    const all = [...saved.stack, ...saved.drawn];
    check(all.length === spec.size, '存档牌数不正确');
    const pack = packFor(spec);
    const { ids, backs } = pack;
    subset(all, new Set(backs), '存档牌背重复或缺失');
    const cards = {};
    const remaining = new Set(ids);
    for (const back of backs) {
      const face = saved.cardsByBack[back];
      check(typeof face?.reversed === 'boolean' && remaining.delete(face.cardId), '存档牌面不完整或重复');
      check(spec.reversals || !face.reversed, '该牌组不使用逆位');
      cards[back] = { cardId: face.cardId, reversed: face.reversed };
    }
    const drawn = new Set(saved.drawn);
    const placed = new Map(Object.entries(saved.placed));
    check([...placed.keys()].every(validPosition), '存档牌位无效');
    subset([...placed.values()], drawn, '存档中有重复或未抽的摆牌');
    subset(saved.revealed, new Set(placed.values()), '存档中有重复或未摆的翻牌');
    return deck(pack, cards, saved.stack.slice(), drawn, placed, new Set(saved.revealed));
  }

  function deck({ spec, backs }, cards, stack, drawn, placed, revealed) {
    function order() {
      return stack.slice();
    }

    function pick(backId) {
      const index = stack.indexOf(backId);
      check(index !== -1, '这张牌不在剩余牌堆里');
      stack.splice(index, 1);
      drawn.add(backId);
      return backId;
    }

    return Object.freeze({
      order,
      overhand({ packets } = {}) {
        check(Array.isArray(packets) && packets.length, '请指定每沓张数');
        const before = order();
        let start = 0;
        const piles = [];
        for (const n of packets) {
          check(Number.isInteger(n) && n > 0, '每沓张数必须是正整数');
          piles.push(stack.slice(start, start + n));
          start += n;
        }
        check(start === stack.length, '每沓张数之和与牌堆不符');
        // Each new packet lands on top, without reversing cards inside it.
        stack = piles.reverse().flat();
        return { before, after: order(), packets: packets.slice() };
      },
      gather({ order: layout, turned = [] } = {}) {
        const available = new Set(stack);
        check(layout?.length === stack.length, '收拢的张数与牌堆不符');
        subset(layout, available, '收拢时有重复或不在桌上的牌');
        subset(turned, available, '转向记录里有重复或不在桌上的牌');
        stack = layout.slice();
        // These are half-turns since the last gather, not absolute orientations.
        if (spec.reversals) {
          for (const back of turned) cards[back].reversed = !cards[back].reversed;
        }
        return order();
      },
      cut({ at, restack } = {}) {
        check(Array.isArray(at) && at.length === 2, '请指定两个切点');
        const [a, b] = at;
        check(Number.isInteger(a) && Number.isInteger(b) && 0 < a && a < b && b < stack.length,
          '切点必须把牌堆分成三沓非空的牌');
        check(Array.isArray(restack) && restack.length === 3 && [0, 1, 2].every(i => restack.includes(i)),
          '每沓只能叠回一次');
        const piles = [stack.slice(0, a), stack.slice(a, b), stack.slice(b)];
        stack = restack.flatMap(index => piles[index]);
        return order();
      },
      drawTop() {
        check(stack.length, '牌堆已空');
        return pick(stack[0]);
      },
      pick,
      place(backId, positionId) {
        check(drawn.has(backId), '请先抽这张牌');
        check(validPosition(positionId), '请选择牌位');
        check(!placed.has(positionId), '这个牌位已有牌');
        check(![...placed.values()].includes(backId), '这张牌已经摆过了');
        placed.set(positionId, backId);
        return { backId, positionId };
      },
      reveal(backId) {
        check([...placed.values()].includes(backId), '请先把牌摆进牌阵');
        revealed.add(backId);
        // Face numbers overlap across decks. Keep legacy RWS results unchanged.
        const face = { ...cards[backId] };
        if (spec !== DEFAULT_DECK) face.deckId = spec.id;
        return face;
      },
      // Private save data: includes ALL faces. Never use as an animation payload.
      snapshot() {
        const cardsByBack = {};
        for (const back of backs) cardsByBack[back] = { ...cards[back] };
        return {
          ...(spec === DEFAULT_DECK ? { v: 1 } : { v: 2, deck: { ...spec } }),
          cardsByBack, stack: order(), drawn: [...drawn],
          placed: Object.fromEntries(placed), revealed: [...revealed],
        };
      },
    });
  }

  Object.assign(root.TarotEngine ??= {}, { DEFAULT_DECK, createDeck, restore });
})();
