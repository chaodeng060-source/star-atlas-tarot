// Work only with faces that have been revealed. No dependency on private deck snapshots.
(() => {
  'use strict';
  const root = typeof window === 'undefined' ? globalThis : window;
  const engine = root.TarotEngine ??= {};

  function meaningFor({ cardId, reversed, deckId = 'rws' }) {
    const row = engine.MEANINGS[cardId];
    if (deckId !== 'rws' || !Number.isInteger(cardId) || !row || typeof reversed !== 'boolean') {
      throw new RangeError('需要已翻开的韦特牌和明确的正逆位');
    }
    return {
      cardId, reversed, sourceId: row.card_id, theme: row.core_theme,
      keywords: reversed ? row.reversed_keywords : row.upright_keywords,
      meaning: reversed ? row.reversed_meaning : row.upright_meaning,
    };
  }

  function groups(cards, field, keyFor) {
    const buckets = new Map();
    for (const card of cards) {
      const key = keyFor(card);
      if (key == null) continue;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(card.id);
    }
    return [...buckets].filter(([, ids]) => ids.length > 1)
      .map(([key, cardIds]) => ({ [field]: key, cardIds }));
  }

  // Compare printed numerals, including Roman majors and aces. Court ranks are not numerals.
  function numberOf(card) {
    if (card.arcana === 'major') return card.id;
    const n = Number(card.number);
    return n <= 10 ? n : null;
  }

  function readSpread(spread, draws) {
    if ((spread.deckId && spread.deckId !== 'rws') || spread.id?.startsWith('lenormand-')) {
      throw new RangeError('此牌阵不使用韦特牌意');
    }
    const positions = spread.positions.map(p => p.id);
    const byPosition = new Map();
    const seen = new Set();
    draws.forEach((draw, i) => {
      const id = draw.positionId ?? positions[i];
      if (!positions.includes(id) || byPosition.has(id) || seen.has(draw.cardId)) {
        throw new RangeError('请检查牌位和重复牌');
      }
      byPosition.set(id, meaningFor(draw));
      seen.add(draw.cardId);
    });
    const readings = positions.filter(id => byPosition.has(id))
      .map(positionId => ({ positionId, ...byPosition.get(positionId) }));
    const cards = readings.map(r => engine.CARDS[r.cardId]);
    const total = readings.length;
    const reversed = readings.filter(r => r.reversed).length;
    // Keep the position order of complete links. The spread's guidance stays in the catalogue.
    const links = (spread.links ?? [])
      .filter(link => link.ids.every(id => byPosition.has(id)))
      .map(({ ids }) => ({ ids: ids.slice(), cardIds: ids.map(id => byPosition.get(id).cardId) }));
    const facts = {
      sameSuit: groups(cards, 'suit', c => c.arcana === 'minor' ? c.suit : null),
      sameNumber: groups(cards, 'number', numberOf),
      majorCount: cards.filter(c => c.arcana === 'major').length,
      orientation: {
        total, upright: total - reversed, reversed,
        uprightRatio: total ? (total - reversed) / total : 0,
        reversedRatio: total ? reversed / total : 0,
      },
      links,
    };
    return { facts, readings };
  }

  Object.assign(engine, { meaningFor, readSpread });
})();
