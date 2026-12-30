// Look up after loading the data scripts. Only RWS uses the shared Tarot spreads.
(() => {
  'use strict';
  const root = typeof window === 'undefined' ? globalThis : window;
  const engine = root.TarotEngine ??= {};

  function getDeck(id = 'rws') {
    if (id === 'lenormand' && engine.LENORMAND) return engine.LENORMAND;
    if (id === 'rws' && engine.DEFAULT_DECK && engine.CARDS && engine.SPREADS) {
      return Object.freeze({
        ...engine.DEFAULT_DECK, name: '韦特', cards: engine.CARDS, spreads: engine.SPREADS,
      });
    }
    throw new RangeError('找不到该牌组，请先加载对应的数据');
  }

  engine.getDeck = getDeck;
})();
