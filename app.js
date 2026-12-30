(() => {
  'use strict';

  const E = window.TarotEngine;
  const UI = window.TarotSpreadUI;
  if (!E || !UI) return;

  const SESSION_KEY = 'celestial.tarot.session.v1';
  const REDUCED_MOTION_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReducedMotion = () => REDUCED_MOTION_MQ.matches;

  const byId = id => document.getElementById(id);

  // ---- DOM 引用 ----
  const atlasShell = byId('atlasShell');
  const btnReset = byId('btnReset');

  const viewOpen = byId('viewOpen');
  const openDeckStage = byId('openDeckStage');
  const openDeckMount = byId('openDeckMount');
  const questionInput = byId('questionInput');
  const btnOpenSpreads = byId('btnOpenSpreads');

  const viewSpreads = byId('viewSpreads');
  const btnSpreadsBack = byId('btnSpreadsBack');
  const btnEnterShuffle = byId('btnEnterShuffle');
  const btnOpenCatalog = byId('btnOpenCatalog');
  const btnOpenBuilder = byId('btnOpenBuilder');
  const btnOpenDecks = byId('btnOpenDecks');
  const openDeckBadge = byId('openDeckBadge');
  const featuredGrid = byId('featuredGrid');
  const spreadPreviewArt = byId('spreadPreviewArt');
  const spreadPreviewName = byId('spreadPreviewName');
  const spreadPreviewWhen = byId('spreadPreviewWhen');

  const viewCatalog = byId('viewCatalog');
  const btnCatalogBack = byId('btnCatalogBack');
  const catalogHeadTitle = byId('catalogHeadTitle');
  const catalogListPanel = byId('catalogListPanel');
  const catalogSearchInput = byId('catalogSearchInput');
  const btnCatalogClear = byId('btnCatalogClear');
  const catalogCategories = byId('catalogCategories');
  const catalogMetaLine = byId('catalogMetaLine');
  const catalogList = byId('catalogList');
  const catalogDetailPanel = byId('catalogDetailPanel');
  const catalogDetailFoot = byId('catalogDetailFoot');
  const detailDiagramBox = byId('detailDiagramBox');
  const detailName = byId('detailName');
  const detailTags = byId('detailTags');
  const detailWhen = byId('detailWhen');
  const detailOrigin = byId('detailOrigin');
  const detailPosList = byId('detailPosList');
  const detailLinksBox = byId('detailLinksBox');
  const btnUseCatalogSpread = byId('btnUseCatalogSpread');

  const viewBuilder = byId('viewBuilder');
  const btnBuilderBack = byId('btnBuilderBack');
  const savedCustomSection = byId('savedCustomSection');
  const savedCustomList = byId('savedCustomList');
  const btnNewCustom = byId('btnNewCustom');
  const builderNameInput = byId('builderNameInput');
  const btnBuilderCountDec = byId('btnBuilderCountDec');
  const builderCountText = byId('builderCountText');
  const btnBuilderCountInc = byId('btnBuilderCountInc');
  const builderStage = byId('builderStage');
  const builderSlotChips = byId('builderSlotChips');
  const builderSlotNameCaption = byId('builderSlotNameCaption');
  const builderSlotNameInput = byId('builderSlotNameInput');
  const builderSlotHintInput = byId('builderSlotHintInput');
  const btnSaveCustomSpread = byId('btnSaveCustomSpread');

  const viewDecks = byId('viewDecks');
  const btnDecksBack = byId('btnDecksBack');
  const deckList = byId('deckList');
  const btnConfirmDeck = byId('btnConfirmDeck');

  const viewOverhand = byId('viewOverhand');
  const btnShuffleMix = byId('btnShuffleMix');
  const ohCtrlBar = byId('ohCtrlBar');
  const mixCtrlBar = byId('mixCtrlBar');
  const ohPrompt = byId('ohPrompt');
  const ohCountInput = byId('ohCountInput');
  const btnOhGo = byId('btnOhGo');
  const ohFixedInput = byId('ohFixedInput');
  const btnOhTurnHalf = byId('btnOhTurnHalf');
  const ohTurnHalfState = byId('ohTurnHalfState');
  const ohArena = byId('ohArena');
  const ohDeckCenter = byId('ohDeckCenter');
  const ohPoolLayer = byId('ohPoolLayer');
  const ohThumbMark = byId('ohThumbMark');
  const mixArena = byId('mixArena');
  const mixMount = byId('mixMount');
  const mixRoundsInput = byId('mixRoundsInput');
  const btnMixRoundsDec = byId('btnMixRoundsDec');
  const btnMixRoundsInc = byId('btnMixRoundsInc');
  const btnMixStart = byId('btnMixStart');
  const btnMixGather = byId('btnMixGather');
  const btnToDraw = byId('btnToDraw');

  const viewTable = byId('viewTable');
  const readingAltar = byId('readingAltar');
  const slotFrame = byId('slotFrame');
  const slotEmptyMark = byId('slotEmptyMark');
  const cardSlotBtn = byId('cardSlotBtn');
  const slotBackFace = byId('slotBackFace');
  const slotFrontFace = byId('slotFrontFace');
  const placedPrompt = byId('placedPrompt');
  const readingPanel = byId('readingPanel');
  const readingTitle = byId('readingTitle');
  const readingOrient = byId('readingOrient');
  const readingEn = byId('readingEn');
  const readingKeywords = byId('readingKeywords');
  const readingLine = byId('readingLine');
  // 牌意在标点处换行，一口气一行
  function breakLine(text) { return text.replace(/([，；。！？])(?=[^，；。！？])/g, '$1\n'); }

  const drawDock = byId('drawDock');
  const drawSpreadPreview = byId('drawSpreadPreview');
  const drawSpreadMini = byId('drawSpreadMini');
  const drawTargetTitle = byId('drawTargetTitle');
  const drawTargetHint = byId('drawTargetHint');
  const drawNumInput = byId('drawNumInput');
  const btnDrawByNum = byId('btnDrawByNum');
  const btnDrawTop = byId('btnDrawTop');
  const multiAltar = byId('multiAltar');
  const multiSpreadName = byId('multiSpreadName');
  const multiSpreadProgress = byId('multiSpreadProgress');
  const spreadBoardStage = byId('spreadBoardStage');
  const spreadBoard = byId('spreadBoard');
  const multiReadingPanel = byId('multiReadingPanel');
  const fullReadingSheet = byId('fullReadingSheet');
  const btnCloseFullReading = byId('btnCloseFullReading');
  const fullReadingTitle = byId('fullReadingTitle');
  const fullReadingBody = byId('fullReadingBody');
  const tableFoot = byId('tableFoot');
  const btnFlipCard = byId('btnFlipCard');
  const btnNewReading = byId('btnNewReading');
  const btnRelay = byId('btnRelay');

  const flightLayer = byId('flightLayer');
  const zoomBackdrop = byId('zoomBackdrop');
  const zoomArt = byId('zoomArt');
  const zoomTitle = byId('zoomTitle');
  const zoomOrient = byId('zoomOrient');
  const zoomEn = byId('zoomEn');
  const zoomLine = byId('zoomLine');
  const btnZoomClose = byId('btnZoomClose');

  // ---- 无偏随机与数学工具 ----
  function randInt(maxExcl) {
    const limit = Math.floor(0x100000000 / maxExcl) * maxExcl;
    const buf = new Uint32Array(1);
    while (true) {
      crypto.getRandomValues(buf);
      if (buf[0] < limit) return buf[0] % maxExcl;
    }
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  // ---- 状态 ----
  let deck = null;
  let ohLeftPackets = [];
  let ohRightPile = [];
  let ohVisualFlipped = new Set();
  let ohLastFeelCount = 9;

  const state = {
    isDay: false,
    phase: 'open', // open | overhand | cut | draw | placed | revealed
    subView: 'open', // open | spreads | catalog | builder | decks
    question: '',
    spreadId: 'single',
    spreadSnapshot: null,
    deckId: 'rws',
    starSeed: 1,
    ohShuffleDone: 0,
    ohPeelLog: [],
    ohFixedCount: null,
    ohCountDraft: '',
    ohTurnHalf: false,
    ohLeftLens: [],
    ohRightLen: 0,
    shuffleMode: 'overhand', // overhand | mix
    mixRounds: 7,
    mixSnapshot: null,
    cut: null, cutCount: 3,
    drawDraft: '',
    placedCards: [], // [{ positionId, backId }]
    revealedCards: {}, // { [backId]: { cardId, reversed } }
    focusedSlotIdx: 0,
    placedBackId: null,
    revealedInfo: null,
  };

  function activeDeckDef() {
    return UI.getDeckById(state.deckId);
  }

  function syncPacketLimits() {
    const def = activeDeckDef();
    const [first, count, before] = moveFields;
    const limits = UI.packetLimits(def, first.valueAsNumber || 1, count.valueAsNumber || 1);
    first.max = limits.start;
    count.max = limits.take;
    before.max = limits.before;
    ohFixedInput.max = limits.fixed;
    btnOhTurnHalf.hidden = !def.reversals;
  }

  function activeSpread() {
    if (state.phase !== 'open' && state.spreadSnapshot?.positions?.length) {
      return state.spreadSnapshot;
    }
    return UI.findSpreadById(state.spreadId, state.deckId);
  }

  function isSingleSpread() {
    return (activeSpread()?.positions?.length || 1) === 1;
  }

  // ---- 牌背纹理预解码与离屏缓存（供洗牌、移牌与摊开选流畅复用） ----
  const isDay = () => document.documentElement.dataset.theme === 'day';
  let activeBackTexture;
  const backImg = new Image();
  backImg.decoding = 'async';
  const BACK_CACHE_W = 164;
  const BACK_CACHE_H = 302;
  const BACK_CACHE_PAD = 16;
  let backCardCanvas = null;
  let backCardSelCanvas = null;

  function makeBackTile(selected) {
    const pad = BACK_CACHE_PAD;
    const cw = BACK_CACHE_W;
    const ch = BACK_CACHE_H;
    const off = document.createElement('canvas');
    off.width = cw + pad * 2;
    off.height = ch + pad * 2;
    const octx = off.getContext('2d');
    const r = 10;

    octx.save();
    octx.beginPath();
    octx.roundRect(pad, pad, cw, ch, r);
    if (selected) {
      octx.shadowColor = 'rgba(255, 207, 138, 0.80)';
      octx.shadowBlur = 14;
    } else {
      octx.shadowColor = isDay() ? 'rgba(96, 66, 30, 0.45)' : 'rgba(0, 0, 0, 0.78)';
      octx.shadowBlur = 10;
      octx.shadowOffsetY = 5;
    }
    octx.fillStyle = isDay() ? '#f3ead7' : '#0b0d18';
    octx.fill();
    octx.restore();

    octx.save();
    octx.beginPath();
    octx.roundRect(pad, pad, cw, ch, r);
    octx.clip();
    octx.drawImage(backImg, pad, pad, cw, ch);
    octx.strokeStyle = selected ? 'rgba(232, 188, 108, 0.96)' : isDay() ? 'rgba(150, 112, 54, 0.8)' : 'rgba(222, 192, 130, 0.55)';
    octx.lineWidth = selected ? 3.2 : 2;
    octx.strokeRect(pad + 1, pad + 1, cw - 2, ch - 2);
    octx.restore();
    return off;
  }

  function buildBackCache() {
    if (!backImg.complete || !backImg.naturalWidth) return;
    backCardCanvas = makeBackTile(false);
    backCardSelCanvas = makeBackTile(true);
    if (state.phase === 'draw') scheduleFanPaint();
  }
  const artReady = () => atlasShell.classList.remove('art-wait');
  backImg.onload = () => { buildBackCache(); artReady(); };
  backImg.onerror = artReady;

  // 只替换视图纹理；不重建牌堆、手势、扇面和正在运动的混洗实例。
  function updateArt() {
    const prefix = isDay() ? 'img/day-' : 'img/';
    activeBackTexture = prefix + 'card-back.webp';
    atlasShell.classList.add('art-wait');
    document.querySelector('.theatre-bg').src = prefix + 'theatre-bg.webp';
    backImg.src = activeBackTexture;
    for (const img of atlasShell.querySelectorAll('.open-card img, .flying-card img, .card-back-face img, .oh-pkt-face img, .deck-back-preview')) {
      img.src = activeBackTexture;
    }
  }

  // ---- 存档（绝不在动画帧内调用） ----
  function saveSession() {
    if (!deck) return;
    if (state.phase === 'overhand' && state.shuffleMode === 'mix' && mixInstance) {
      try {
        state.mixSnapshot = mixInstance.snapshot();
      } catch {}
    }
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        v: 4,
        deck: deck.snapshot(),
        phase: state.phase,
        question: state.question,
        spreadId: state.spreadId,
        spreadSnapshot: state.spreadSnapshot,
        deckId: state.deckId,
        starSeed: state.starSeed,
        ohShuffleDone: state.ohShuffleDone,
        ohPeelLog: state.ohPeelLog,
        ohFixedCount: state.ohFixedCount,
        ohCountDraft: state.ohCountDraft,
        ohTurnHalf: state.ohTurnHalf,
        ohLeftLens: state.ohLeftLens,
        ohRightLen: state.ohRightLen,
        ohVisualFlipped: [...ohVisualFlipped],
        shuffleMode: state.shuffleMode,
        mixRounds: state.mixRounds,
        mixSnapshot: state.mixSnapshot,
        cut: state.cut, cutCount: state.cutCount,
        drawDraft: state.drawDraft,
        placedCards: state.placedCards,
        revealedCards: state.revealedCards,
        focusedSlotIdx: state.focusedSlotIdx,
        placedBackId: state.placedBackId,
        revealedInfo: state.revealedInfo,
      }));
    } catch {}
  }

  function restoreOhStateFromDeck() {
    if (!deck) return;
    const ord = deck.order();
    const sumL = state.ohLeftLens.reduce((a, b) => a + b, 0);
    if (state.ohRightLen + sumL === ord.length && state.ohLeftLens.length > 0) {
      let off = 0;
      ohRightPile = ord.slice(0, state.ohRightLen);
      off += state.ohRightLen;
      ohLeftPackets = state.ohLeftLens.map((len) => {
        const s = ord.slice(off, off + len);
        off += len;
        return s;
      });
    } else {
      ohLeftPackets = ord.length ? [ord] : [];
      ohRightPile = [];
      state.ohLeftLens = ohLeftPackets.map((p) => p.length);
      state.ohRightLen = 0;
    }
  }

  function startFreshSession() {
    stopAllMotion(true);
    teardownMix();
    stopFanInertia();
    const deckDef = activeDeckDef();
    deck = E.createDeck({ deck: deckDef.rules });
    drawBusy = flipBusy = false;
    dropLift();
    landing = Promise.resolve();
    fanDrag = null;
    finishGlide();
    slotFrame.classList.remove('is-shining');
    atlasShell.classList.remove('is-dawn-lit');
    cardSlotBtn.classList.remove('is-revealed');
    cardSlotBtn.getAnimations().forEach(a => a.cancel());
    fullReadingSheet.hidden = true;
    zoomBackdrop.hidden = true;
    spreadBoard.replaceChildren();
    spreadBoard.dataset.boardKey = '';
    gatherOpenDeck(false);
    state.phase = 'open';
    state.subView = 'open';
    state.question = '';
    state.spreadId = UI.findSpreadById(state.spreadId, state.deckId)?.id || 'single';
    state.spreadSnapshot = null;
    state.deckId = deckDef.id;
    state.shuffleMode = 'overhand';
    state.mixRounds = 7;
    state.mixSnapshot = null;
    state.cut = null;
    state.cutCount = 3;
    cutArena.replaceChildren();
    cutDrag = null;
    ohOptions.querySelector('form').reset();
    syncPacketLimits();
    state.starSeed = 1 + randInt(999999);
    state.ohShuffleDone = 0;
    state.ohPeelLog = [];
    state.ohFixedCount = null;
    state.ohCountDraft = '7';
    state.ohTurnHalf = false;
    state.drawDraft = '';
    state.placedCards = [];
    state.revealedCards = {};
    state.focusedSlotIdx = 0;
    state.placedBackId = null;
    state.revealedInfo = null;
    ohVisualFlipped.clear();
    const ord = deck.order();
    ohLeftPackets = [ord];
    ohRightPile = [];
    state.ohLeftLens = [ord.length];
    state.ohRightLen = 0;
    window.__tarotOverhandHistory = [];
    questionInput.value = '';
    drawNumInput.value = '';
    saveSession();
    syncView(false);
  }

  function restoreOrCreateSession() {
    window.__tarotOverhandHistory = [];
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if ((data?.v === 4 || data?.v === 3 || data?.v === 2) && data.deck) {
          deck = E.restore(data.deck, UI.getDeckById(data.deckId).rules);
          state.phase = ['open', 'overhand', 'cut', 'draw', 'placed', 'revealed'].includes(data.phase) ? data.phase : 'open';
          state.subView = 'open';
          state.question = typeof data.question === 'string' ? data.question : '';
          state.deckId = UI.getDeckById(data.deckId)?.id || 'rws';
          syncPacketLimits();
          state.spreadId = UI.findSpreadById(data.spreadId, state.deckId).id;
          state.spreadSnapshot = data.spreadSnapshot?.positions?.length ? data.spreadSnapshot : UI.findSpreadById(state.spreadId, state.deckId);
          state.starSeed = Number.isInteger(data.starSeed) ? data.starSeed : 1;
          state.ohShuffleDone = Number.isInteger(data.ohShuffleDone) ? data.ohShuffleDone : 0;
          state.ohPeelLog = Array.isArray(data.ohPeelLog) ? data.ohPeelLog.slice(-20) : [];
          state.ohFixedCount = Number.isInteger(data.ohFixedCount) ? data.ohFixedCount : null;
          state.ohCountDraft = typeof data.ohCountDraft === 'string' ? data.ohCountDraft : '';
          state.ohTurnHalf = activeDeckDef().reversals && !!data.ohTurnHalf;
          state.shuffleMode = state.phase === 'overhand' && data.shuffleMode === 'mix' && !data.mixSnapshot?.gathered ? 'mix' : 'overhand';
          state.mixRounds = Number.isInteger(data.mixRounds) ? clamp(data.mixRounds, 1, 30) : 7;
          state.mixSnapshot = state.shuffleMode === 'mix' ? (data.mixSnapshot || null) : null;
          state.cutCount = data.cutCount === 2 ? 2 : 3;
          state.cut = data.cut || null;
          if (state.phase === 'overhand' && data.shuffleMode === 'free' && data.pockets?.length) {
            const sizes = data.pockets.map(p => p.count);
            state.cut = {sizes:[activeDeckDef().size - sizes.reduce((a,b) => a+b,0), ...sizes].filter(Boolean), picked:[], done:false};
            state.phase = 'cut';
          }
          state.ohLeftLens = Array.isArray(data.ohLeftLens) ? data.ohLeftLens : [deck.order().length];
          state.ohRightLen = Number.isInteger(data.ohRightLen) ? data.ohRightLen : 0;
          state.drawDraft = typeof data.drawDraft === 'string' ? data.drawDraft : '';
          state.placedBackId = typeof data.placedBackId === 'string' ? data.placedBackId : null;
          state.revealedInfo = data.revealedInfo || null;
          if (data.v >= 4 && Array.isArray(data.placedCards)) {
            state.placedCards = data.placedCards.filter(p => p && typeof p.positionId === 'string' && typeof p.backId === 'string');
            state.revealedCards = data.revealedCards && typeof data.revealedCards === 'object' ? data.revealedCards : {};
            state.focusedSlotIdx = Number.isInteger(data.focusedSlotIdx) ? data.focusedSlotIdx : 0;
          } else {
            state.placedCards = state.placedBackId ? [{ positionId: 'now', backId: state.placedBackId }] : [];
            state.revealedCards = (state.placedBackId && state.revealedInfo) ? { [state.placedBackId]: state.revealedInfo } : {};
            state.focusedSlotIdx = 0;
          }
          const sp = activeSpread();
          if (state.phase === 'draw' && sp && state.placedCards.length >= sp.positions.length) {
            state.phase = 'placed';
          }
          ohVisualFlipped = new Set(activeDeckDef().reversals && Array.isArray(data.ohVisualFlipped) ? data.ohVisualFlipped : []);
          restoreOhStateFromDeck();
          questionInput.value = state.question;
          syncView(false);
          return;
        }
      }
    } catch {}
    startFreshSession();
  }

  // ---- 牌序逻辑（严格沿用 edf658ac 的 prepareOhStroke / commitOhStroke） ----
  function chooseNaturalPeelCount(maxAvail) {
    const hi = Math.min(15, maxAvail);
    const lo = Math.min(4, hi);
    if (hi <= lo) return hi;
    let pick = lo + randInt(hi - lo + 1);
    if (pick === ohLastFeelCount && hi > lo) {
      pick = lo + ((pick - lo + 1 + randInt(hi - lo)) % (hi - lo + 1));
    }
    ohLastFeelCount = pick;
    return pick;
  }

  function prepareOhStroke() {
    if (!deck) return null;
    const fixed = state.ohFixedCount;
    const desiredPeel = fixed !== null ? fixed : chooseNaturalPeelCount(16);
    let startedPass = false;
    if (ohRightPile.length === 0 || (fixed !== null && ohRightPile.length < fixed)) {
      const all = [...ohRightPile, ...ohLeftPackets.flat()];
      const maxK0 = Math.max(1, all.length - (fixed !== null ? fixed : Math.max(desiredPeel, 24)));
      const k0 = fixed !== null
        ? Math.max(1, Math.min(fixed, maxK0, 18))
        : Math.max(6, Math.min(maxK0, 6 + randInt(11)));
      ohLeftPackets = [all.slice(0, k0)];
      ohRightPile = all.slice(k0);
      startedPass = true;
    }
    const peelCount = fixed !== null ? fixed : Math.min(desiredPeel, ohRightPile.length);
    const pulledCards = ohRightPile.slice();
    const peeledSlice = pulledCards.slice(0, peelCount);
    const remPile = pulledCards.slice(peelCount);
    const passEnded = remPile.length === 0 || (fixed !== null ? remPile.length < fixed : remPile.length <= 5);
    return {
      peelCount,
      turnHalf: !!state.ohTurnHalf,
      pulledCards,
      peeledSlice,
      remPile,
      passEnded,
      isPassStart: startedPass,
      u: 0,
      committed: false,
    };
  }

  function commitOhStroke(stroke) {
    if (!stroke || stroke.committed || !deck) return;
    stroke.committed = true;
    const before = deck.order();
    ohLeftPackets.unshift(stroke.peeledSlice);
    if (stroke.passEnded) {
      if (stroke.remPile.length > 0) {
        ohLeftPackets.unshift(stroke.remPile);
      }
      ohRightPile = [];
    } else {
      ohRightPile = stroke.remPile;
    }

    const afterOrder = [...ohRightPile, ...ohLeftPackets.flat()];
    const turned = stroke.turnHalf ? stroke.pulledCards.slice() : [];
    if (stroke.turnHalf) {
      for (const id of turned) {
        if (ohVisualFlipped.has(id)) ohVisualFlipped.delete(id);
        else ohVisualFlipped.add(id);
      }
    }
    deck.gather({ order: afterOrder, turned });

    state.ohShuffleDone += 1;
    state.ohPeelLog.push(stroke.peelCount);
    if (state.ohPeelLog.length > 20) state.ohPeelLog.shift();
    state.ohLeftLens = ohLeftPackets.map((p) => p.length);
    state.ohRightLen = ohRightPile.length;

    window.__tarotOverhandHistory.push({
      step: state.ohShuffleDone,
      peeled: stroke.peelCount,
      turnHalf: stroke.turnHalf,
      pulledCount: stroke.pulledCards.length,
      turnedCount: turned.length,
      before,
      after: deck.order(),
    });
    saveSession();
  }

  // ---- 预建叠洗 DOM 池（洗牌帧内零新建元素、零写字、零读布局） ----
  const POOL_SIZE = 12;
  const pktPool = [];
  const CW = 135;
  const CH = 249;
  const LX0 = 0;
  const LY0 = 0;
  const LROT0 = 0;

  function initOhPool() {
    ohPoolLayer.replaceChildren();
    pktPool.length = 0;
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement('div');
      el.className = 'oh-pkt';
      el.dataset.poolIdx = String(i);
      el.style.display = 'none';

      const edgeL = document.createElement('div');
      edgeL.className = 'oh-edge oh-edge-l';
      edgeL.style.opacity = '0';
      const edgeR = document.createElement('div');
      edgeR.className = 'oh-edge oh-edge-r';
      edgeR.style.opacity = '0';
      const face = document.createElement('div');
      face.className = 'oh-pkt-face';
      const img = document.createElement('img');
      img.alt = '';
      img.draggable = false;
      face.appendChild(img);

      el.appendChild(edgeL);
      el.appendChild(edgeR);
      el.appendChild(face);
      ohPoolLayer.appendChild(el);

      pktPool.push({
        idx: i,
        el,
        edgeL,
        edgeR,
        img,
        visible: false,
        x: 0,
        y: 0,
        rot: 0,
        sc: 1,
        z: 20,
        op: 1,
        thickL: 0,
        thickR: 0,
      });
    }
  }
  initOhPool();
  const handSlots = pktPool.splice(7);
  const landings = new Map();

  function applyPktStyle(slot, x, y, rot, sc, z, op, thickL, thickR) {
    slot.x = x;
    slot.y = y;
    slot.rot = rot;
    slot.sc = sc;
    if (!slot.visible) {
      slot.visible = true;
      slot.el.style.display = 'block';
    }
    slot.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    if (slot.z !== z) {
      slot.z = z;
      slot.el.style.zIndex = String(z);
    }
    if (slot.op !== op) {
      slot.op = op;
      slot.el.style.opacity = op.toFixed(3);
    }
    if (Math.abs(slot.thickL - thickL) > 0.02) {
      slot.thickL = thickL;
      slot.edgeL.style.transform = `scaleX(${thickL.toFixed(3)})`;
      slot.edgeL.style.opacity = thickL > 0.02 ? '1' : '0';
    }
    if (Math.abs(slot.thickR - thickR) > 0.02) {
      slot.thickR = thickR;
      slot.edgeR.style.transform = `scaleX(${thickR.toFixed(3)})`;
      slot.edgeR.style.opacity = thickR > 0.02 ? '1' : '0';
    }
  }

  function hideUnusedPool(usedCount) {
    for (let i = usedCount; i < pktPool.length; i++) {
      const slot = pktPool[i];
      if (slot.visible) {
        slot.visible = false;
        slot.el.style.display = 'none';
      }
    }
  }

  // ---- 连续拨牌洗几何（静止居中、左右对称让开、重心不偏离中线） ----
  function ohMaxSplit() {
    const w = ohArena.clientWidth || 361;
    return clamp(w * 0.2, 58, 72);
  }

  function rotBBox(cx, cy, w, h, deg) {
    const rad = (deg * Math.PI) / 180;
    const ca = Math.abs(Math.cos(rad));
    const sa = Math.abs(Math.sin(rad));
    const hw = 0.5 * (w * ca + h * sa);
    const hh = 0.5 * (w * sa + h * ca);
    return { minX: cx - hw, maxX: cx + hw, minY: cy - hh, maxY: cy + hh };
  }

  function bboxesOverlap(a, b) {
    return a.minX < b.maxX && a.maxX > b.minX && a.minY < b.maxY && a.maxY > b.minY;
  }

  let ohActiveStroke = null;
  let ohAuto = { running: false, target: 0, done: 0 };
  let ohDrag = null;
  let ohRafId = 0;
  let strokeTimer = 0;
  let ohCushionT = 1;
  let ohPrevZFront = false;
  let ohPrevFrameTime = 0;
  let ohPrevPulledPos = null;
  let ohStrokeIndex = 0;

  window.__tarotTelemetry = { recording: false, frames: [], zSwitches: [] };

  let ohSettleRaf = 0;
  let settleEnd = 0;
  function cancelOhSettle() {
    clearTimeout(settleEnd);
    if (ohSettleRaf) cancelAnimationFrame(ohSettleRaf);
    ohSettleRaf = 0;
  }

  function settleOhPile() {
    cancelOhSettle();
    const parts = pktPool.filter((s) => s.visible && s.op > 0)
      .map((s) => ({ s, x: s.x, y: s.y, rot: s.rot, sc: s.sc, op: s.op, tl: s.thickL, tr: s.thickR }));
    if (isReducedMotion() || parts.length < 2) {
      renderOhResting();
      return;
    }
    const far = parts.reduce((m, q) => Math.max(m, Math.hypot(q.x - LX0, q.y - LY0)), 0);
    const ms = clamp(150 + far * 1.4, 170, 340);
    let t0 = 0;
    const step = (now) => {
      if (!t0) t0 = now;
      const t = clamp((now - t0) / ms, 0, 1);
      const k = smoothstep(t);
      for (const q of parts) {
        const turn = Math.round((q.rot - LROT0) / 180) * 180;
        applyPktStyle(
          q.s,
          q.x + (LX0 - q.x) * k, q.y + (LY0 - q.y) * k,
          q.rot + (LROT0 + turn - q.rot) * k, q.sc + (1 - q.sc) * k,
          q.s.z, q.op + (1 - q.op) * k,
          q.tl * (1 - k), q.tr * (1 - k)
        );
      }
      if (t < 1) {
        ohSettleRaf = requestAnimationFrame(step);
      } else {
        ohSettleRaf = 0;
        settleEnd = setTimeout(renderOhResting, 0);
      }
    };
    ohSettleRaf = requestAnimationFrame(step);
  }

  function renderOhResting() {
    cancelOhSettle();
    if (!deck) return;
    if (ohLeftPackets.length === 0 && ohRightPile.length === 0) {
      const ord = deck.order();
      ohLeftPackets = ord.length ? [ord] : [];
    }
    const vis = ohLeftPackets.slice(0, 5);
    let idxUsed = 0;
    for (let i = vis.length - 1; i >= 0; i--) {
      const op = i >= 4 ? 0.55 : 1;
      applyPktStyle(
        pktPool[idxUsed++],
        LX0, LY0 + i * 1.1, LROT0, 1.0 - i * 0.004,
        36 - i * 4,
        op,
        0,
        0
      );
    }
    if (ohRightPile.length > 0) {
      applyPktStyle(
        pktPool[idxUsed++],
        LX0, LY0, LROT0, 1,
        52,
        1,
        0,
        0
      );
    }
    hideUnusedPool(idxUsed);
  }

  function renderOhFrame(stroke, u, nowMs) {
    if (!stroke) {
      renderOhResting();
      return;
    }
    stroke.u = u;
    const vis = ohLeftPackets.slice(0, 4);
    const pushT = u >= 0.76 ? smoothstep((u - 0.76) / 0.24) : 0;
    const squareT = stroke.passEnded && u >= 0.76 ? smoothstep((u - 0.76) / 0.24) : 0;

    let cushionY = 0;
    let cushionRot = 0;
    if (ohCushionT < 1) {
      const c = ohCushionT;
      const damp = Math.sin(Math.PI * c) * Math.exp(-2.8 * c);
      cushionY = 2.0 * damp;
      cushionRot = -0.5 * damp;
    }

    const dPeak = ohMaxSplit();
    const dRest = dPeak * 0.70;
    const dPeel = dPeak * 0.28;
    let splitD;
    if (stroke.isPassStart) {
      if (u < 0.42) splitD = dPeak * smoothstep(u / 0.42);
      else if (u < 0.78) splitD = dPeak + (dPeel - dPeak) * smoothstep((u - 0.42) / 0.36);
      else splitD = dPeel + ((stroke.passEnded ? 0 : dRest) - dPeel) * smoothstep((u - 0.78) / 0.22);
    } else {
      if (u < 0.34) splitD = dRest + (dPeak - dRest) * smoothstep(u / 0.34);
      else if (u < 0.78) splitD = dPeak + (dPeel - dPeak) * smoothstep((u - 0.34) / 0.44);
      else splitD = dPeel + ((stroke.passEnded ? 0 : dRest) - dPeel) * smoothstep((u - 0.78) / 0.22);
    }

    const ratio = dPeak ? splitD / dPeak : 0;
    const leftX = -splitD;
    const leftRot = -3.8 * ratio;
    const rightX = splitD;
    const rightY = -12 * Math.sin(Math.PI * clamp(u / 0.86, 0, 1));
    const rightBaseRot = 3.8 * ratio;

    let idxUsed = 0;
    const leftBoxes = [];
    const leftTelemetry = [];

    for (let i = vis.length - 1; i >= 0; i--) {
      const s = (i + pushT) * (1 - squareT);
      const op = s > 3.2 ? clamp(1 - (s - 3.2) * 0.75, 0, 1) : 1;
      const lx = leftX;
      const ly = 4 * ratio + s * 1.1 + (i === 0 ? cushionY * 0.55 : 0);
      const lrot = leftRot + (i === 0 ? cushionRot * 0.5 : 0);
      const lsc = 1.0 - s * 0.004;
      const z = 36 - i * 4;
      applyPktStyle(pktPool[idxUsed++], lx, ly, lrot, lsc, z, op, 0, 0);
      leftBoxes.push(rotBBox(lx, ly, CW * lsc, CH * lsc, lrot));
      leftTelemetry.push({ slot: i, x: lx, y: ly, rot: lrot, z });
    }

    const flipDeg = stroke.turnHalf && u > 0.14
      ? 180 * smoothstep((u - 0.14) / 0.72)
      : 0;
    const totalRot = rightBaseRot + flipDeg;

    let isFront;
    if (!stroke.isPassStart) {
      isFront = true;
    } else if (u < 0.42) {
      isFront = false;
    } else if (u >= 0.48) {
      isFront = true;
    } else {
      const pb = rotBBox(rightX, rightY, CW, CH, totalRot);
      isFront = !leftBoxes.some((lb) => bboxesOverlap(pb, lb));
    }

    if (stroke.isPassStart && isFront && !ohPrevZFront && window.__tarotTelemetry.recording) {
      const pb = rotBBox(rightX, rightY, CW, CH, totalRot);
      const overlap = leftBoxes.some((lb) => bboxesOverlap(pb, lb));
      const minGap = leftBoxes.reduce((m, lb) => Math.min(m, pb.minX - lb.maxX), Infinity);
      window.__tarotTelemetry.zSwitches.push({
        t: nowMs,
        stroke: ohStrokeIndex,
        u,
        overlap,
        minGapPx: minGap,
        pulledBox: pb,
        leftBoxes,
      });
    }
    ohPrevZFront = isFront;

    const zPulled = isFront ? 52 : 12;
    for (const z of [12, 52]) {
      applyPktStyle(pktPool[idxUsed++], rightX, rightY, totalRot, 1,
        z, z === zPulled ? 1 : 0, 0, 0);
    }
    hideUnusedPool(idxUsed);

    if (window.__tarotTelemetry.recording) {
      let speed = 0;
      if (ohPrevPulledPos && ohPrevFrameTime > 0) {
        const dt = (nowMs - ohPrevFrameTime) / 1000;
        if (dt > 0.0005) {
          speed = Math.hypot(rightX - ohPrevPulledPos.x, rightY - ohPrevPulledPos.y) / dt;
        }
      }
      window.__tarotTelemetry.frames.push({
        t: nowMs,
        stroke: ohStrokeIndex,
        isPassStart: stroke.isPassStart,
        u,
        x: rightX,
        y: rightY,
        leftX,
        combinedCenterX: (leftX + rightX) / 2,
        rot: totalRot,
        z: zPulled,
        speed,
        left: leftTelemetry,
      });
      ohPrevPulledPos = { x: rightX, y: rightY };
      ohPrevFrameTime = nowMs;
    }
  }

  function stopAllMotion(settle = true) {
    if (ohRafId) {
      cancelAnimationFrame(ohRafId);
      ohRafId = 0;
    }
    ohAuto.running = false;
    cancelOhSettle();
    clearTimeout(strokeTimer);
    clearHands();
    if (ohActiveStroke && !ohActiveStroke.committed) {
      if (ohActiveStroke.u >= 0.5) {
        commitOhStroke(ohActiveStroke);
      } else {
        restoreOhStateFromDeck();
      }
      ohActiveStroke = null;
    }
    if (settle && state.phase === 'overhand') {
      if (ohRightPile.length > 0) {
        ohLeftPackets.unshift(ohRightPile);
        ohRightPile = [];
      }
      if (ohLeftPackets.length > 1) {
        ohLeftPackets = [ohLeftPackets.flat()];
      }
      state.ohLeftLens = ohLeftPackets.map((p) => p.length);
      state.ohRightLen = 0;
      saveSession();
      settleOhPile();
      syncOhControls();
    }
  }

  function startAutoOverhand(targetCount) {
    if (state.phase !== 'overhand' || !deck) return;
    stopAllMotion(false);

    ohAuto = { running: true, target: targetCount, done: 0 };
    ohPrevZFront = false;
    ohPrevPulledPos = null;
    ohPrevFrameTime = 0;
    ohStrokeIndex = 0;

    function startStroke() {
      const stroke = prepareOhStroke();
      ohActiveStroke = stroke;
      ohPrevZFront = !stroke.isPassStart;
      if (stroke.isPassStart) ohPrevPulledPos = null;
      syncOhControls();
      const finish = () => {
        commitOhStroke(stroke);
        ohAuto.done++;
        ohStrokeIndex++;
        ohActiveStroke = null;
        if (ohAuto.done >= ohAuto.target) {
          stopAllMotion(true);
        } else {
          startStroke();
        }
      };
      if (isReducedMotion()) {
        strokeTimer = setTimeout(finish, 32);
        return;
      }
      const duration = targetCount === 1 ? 760 : 540;
      const start = performance.now();
      const tick = (now) => {
        const elapsed = Math.max(0, now - start);
        ohCushionT = ohAuto.done ? Math.min(1, elapsed / 180) : 1;
        renderOhFrame(stroke, Math.min(1, elapsed / duration), now);
        if (elapsed < duration) ohRafId = requestAnimationFrame(tick);
        else strokeTimer = setTimeout(finish, 0);
      };
      tick(start);
    }
    startStroke();
  }

  function retireHand(slot) {
    slot.el.style.display = 'none';
    slot.visible = false;
    landings.delete(slot);
  }

  function clearHands() {
    for (const slot of handSlots) {
      const flight = landings.get(slot);
      if (flight) cancelAnimationFrame(flight.raf);
      retireHand(slot);
    }
    ohDrag = null;
    packetCount.hidden = landingLine.hidden = true;
    ohThumbMark.classList.remove('is-pressing');
  }

  function landHand(d, turn) {
    const slot = d.slot;
    if (isReducedMotion() || !d.distance) {
      retireHand(slot);
      return;
    }
    const flight = { start: performance.now(), x: slot.x, y: slot.y };
    landings.set(slot, flight);
    const duration = clamp(165 + d.distance, 200, 380);
    function tick(now) {
      const t = clamp((now - flight.start) / duration, 0, 1);
      const k = smoothstep(t);
      applyPktStyle(slot, flight.x + (LX0 - flight.x) * k,
        flight.y + (LY0 - flight.y) * k - Math.sin(Math.PI * t) * 10,
        LROT0 + (turn ? k * 180 : 0), 1, slot.z, 1 - smoothstep((t - 0.8) * 5),
        0, 0);
      if (t < 1) flight.raf = requestAnimationFrame(tick);
      else {
        retireHand(slot);
      }
    }
    flight.raf = requestAnimationFrame(tick);
  }

  function countSwipe() {
    const stroke = prepareOhStroke();
    commitOhStroke(stroke);
    if (!ohDrag) renderOhResting();
    syncOhControls();
  }

  function segDistToOrigin(x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1;
    const len2 = vx * vx + vy * vy;
    if (len2 < 1e-4) return Math.hypot(x2, y2);
    const t = clamp(-(x1 * vx + y1 * vy) / len2, 0, 1);
    return Math.hypot(x1 + t * vx, y1 + t * vy);
  }
  // Drag one packet out sideways, then insert it among the remaining cards.
  const landingLine = byId('landingLine');
  const packetCount = byId('packetCount');
  const moveFields = ['cutStart','cutCount','cutBefore'].map(byId);
  const ohOptions = byId('ohOptions');

  function movePacket(start, count, before) {
    const order = deck.order();
    const packet = order.splice(start - 1, count);
    order.splice(before - 1, 0, ...packet);
    deck.gather({order, turned: state.ohTurnHalf ? packet : []});
    syncStack();
    renderOhResting();
    saveSession();
  }

  function syncStack() {
    ohLeftPackets = [deck.order()];
    ohRightPile = [];
    state.ohLeftLens = [ohLeftPackets[0].length];
    state.ohRightLen = 0;
  }

  byId('ohMore').onclick = () => {
    if (!ohDrag) ohOptions.showModal();
  };
  byId('btnCut').onclick = () => {
    const [first, size, pos] = moveFields;
    const n = deck.order().length;
    syncPacketLimits();
    if (!ohOptions.querySelector('form').reportValidity()) return;
    movePacket(first.valueAsNumber, size.valueAsNumber, pos.valueAsNumber);
    ohOptions.close();
    flashLine((pos.valueAsNumber - 1) / (n - size.valueAsNumber));
  };
  for (const input of moveFields) {
    input.required = true;
    input.oninput = syncPacketLimits;
    input.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); byId('btnCut').click(); }
    };
  }

  let lineTimer;
  function flashLine(fraction) {
    clearTimeout(lineTimer);
    landingLine.style.top = (fraction * 100) + '%';
    landingLine.hidden = false;
    lineTimer = setTimeout(() => { landingLine.hidden = true; }, 450);
  }

  function followPacket(d, e) {
    const {rect, slot, count} = d;
    const dx = e.clientX - d.x;
    const x = clamp(dx, -d.room, d.room);
    const y = clamp(e.clientY - d.y, -rect.top + 92, d.bottom);
    const returning = Math.abs(e.clientX - (rect.left + rect.width / 2)) <= rect.width / 2 + 6;
    if (Math.abs(dx) >= 38) d.out = true;
    if (d.out && returning && Math.abs(dx) < 34) d.returned = true;
    const fraction = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    d.zone = Math.min(2, Math.floor(fraction * 3));
    const over = d.returned && returning && e.clientY > rect.top - 20 && e.clientY < rect.bottom + 20;
    d.drop = over ? 1 + Math.round((activeDeckDef().size - count) * d.zone / 2) : null;
    applyPktStyle(slot, x, y, x * .028, 1, over ? 60 : 5, over ? .77 : 1, 0, 0);
    packetCount.textContent = count + ' 张';
    packetCount.hidden = false;
    packetCount.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    landingLine.hidden = !over;
    if (over) landingLine.style.top = (d.zone * 50) + '%';
  }


  ohArena.addEventListener('pointerdown', (e) => {
    if (state.phase !== 'overhand' || state.shuffleMode !== 'overhand' || !deck || ohAuto.running || ohDrag || e.button !== 0) return;
    const bgHit = window.__tarotSceneFx?.hitTest(e.clientX, e.clientY);
    if (bgHit && (bgHit.type === 'candle' || e.clientY < ohDeckCenter.getBoundingClientRect().top - 8)) return;
    ohDeckCenter.getAnimations().forEach(a => a.cancel());
    cancelOhSettle();
    renderOhResting();
    const slot = handSlots.find(s => !landings.has(s)) || landings.keys().next().value;
    if (landings.has(slot)) {
      cancelAnimationFrame(landings.get(slot).raf);
      retireHand(slot);
    }
    const rect = ohDeckCenter.getBoundingClientRect();
    const arena = ohArena.getBoundingClientRect();
    const count = Number(moveFields[1].value) || 14;
    ohDrag = {
      rect, count:clamp(Math.trunc(count), 1, activeDeckDef().size - 1),
      time:e.timeStamp, room:(arena.width - rect.width)/2 - 8, bottom:arena.bottom - rect.bottom - 30,
      onDeck: e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom,
      pointerId: e.pointerId, x: e.clientX, y: e.clientY,
      lastDx: 0, lastDy: 0, maxD: ohMaxSplit(),
      slot, distance: 0, peak: 0,
    };
    applyPktStyle(slot, LX0, LY0, LROT0, 1, 60, 1, 0, 0);
    ohThumbMark.classList.add('is-pressing');
    ohArena.setPointerCapture(e.pointerId);
  });

  function followOhHand(e) {
    const d = ohDrag;
    if (!d || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.intent && Math.hypot(dx,dy) >= 10) {
      const held = e.timeStamp - d.time >= 180;
      const sideways = Math.abs(dx) > Math.abs(dy) * 1.2;
      d.intent = d.onDeck && sideways && (held || Math.abs(dx) > Math.abs(dy) * 2) ? 'move' : 'wash';
      if (d.intent === 'move') {
        const height = (d.y - d.rect.top) / d.rect.height;
        d.start = 1 + Math.round(height * (activeDeckDef().size - d.count));
        ohThumbMark.classList.remove('is-pressing');
        clearTimeout(lineTimer);
      }
    }
    if (d.intent === 'move') return followPacket(d,e);
    d.distance = Math.hypot(dx, dy);
    const previousPeak = d.peak;
    d.peak = Math.max(d.peak, d.distance);
    const xR = clamp(dx * 0.65, -d.maxD, d.maxD);
    const yR = clamp(dy * 0.35, -36, 24);
    const xL = -xR;
    const ratio = d.maxD ? Math.abs(xR) / d.maxD : 0;
    const rotR = (xR / Math.max(d.maxD, 1)) * 4.2;
    const rotL = -rotR;
    for (let i = 0; i < pktPool.length; i++) {
      const pSlot = pktPool[i];
      if (pSlot.visible) {
        applyPktStyle(pSlot, xL, 4 * ratio + i * 0.8, rotL, pSlot.sc, pSlot.z, pSlot.op, 0, 0);
      }
    }
    applyPktStyle(d.slot, xR, yR, rotR, 1, 60, 1, 0, 0);
    if (previousPeak >= 26 && segDistToOrigin(d.lastDx, d.lastDy, dx, dy) <= 14) {
      countSwipe();
      d.peak = d.distance;
    }
    d.lastDx = dx;
    d.lastDy = dy;
  }
  ohArena.addEventListener('pointermove', followOhHand);

  function releaseOverhandDrag(e) {
    const d = ohDrag;
    if (!d || e.pointerId !== d.pointerId) return;
    if (e.type === 'pointerup') followOhHand(e);
    ohDrag = null;
    ohThumbMark.classList.remove('is-pressing');
    if (d.intent === 'move') {
      packetCount.hidden = landingLine.hidden = true;
      retireHand(d.slot);
      if (d.drop && e.type === 'pointerup') {
        movePacket(d.start, d.count, d.drop);
        flashLine(d.zone / 2);
      }
      return;
    }
    const earned = e.type === 'pointerup' && d.peak >= 22;
    if (earned) countSwipe();
    landHand(d, earned && state.ohTurnHalf);
    settleOhPile();
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    ohArena.addEventListener(event, releaseOverhandDrag);
  }

  function syncOhControls() {
    const running = ohAuto.running;
    if (document.activeElement !== ohCountInput) ohCountInput.value = state.ohCountDraft || '7';
    if (document.activeElement !== ohFixedInput) ohFixedInput.value = state.ohFixedCount ?? '';
    btnOhTurnHalf.setAttribute('aria-checked', String(state.ohTurnHalf));
    ohTurnHalfState.textContent = state.ohTurnHalf ? '开' : '关';
    byId('ohMore').disabled = ohCountInput.disabled = running;
    btnOhGo.textContent = running ? '停 · ' + (ohAuto.done + 1) : '帮我洗';
    ohPrompt.textContent = running ? '再点一下就停' : '按住牌上下甩，觉得够了就停';
  }
  ohCountInput.required = true;
  ohCountInput.oninput = () => {
    state.ohCountDraft = ohCountInput.value;
    saveSession();
  };
  ohCountInput.onkeydown = e => { if (e.key === 'Enter') btnOhGo.click(); };
  btnOhGo.onclick = () => {
    if (ohDrag) return;
    if (ohAuto.running) return stopAllMotion(true);
    if (ohCountInput.reportValidity()) startAutoOverhand(ohCountInput.valueAsNumber);
  };
  ohFixedInput.oninput = () => {
    if (!ohFixedInput.validity.valid) return;
    state.ohFixedCount = ohFixedInput.valueAsNumber || null;
    saveSession();
  };
  btnOhTurnHalf.onclick = () => {
    if (!activeDeckDef().reversals) return;
    state.ohTurnHalf = !state.ohTurnHalf;
    syncOhControls();
    saveSession();
  };

  let mixInstance = null;
  let mixStatus = {phase:'opening'};
  let mixTimer;
  const touches = new Set();
  function teardownMix() {
    clearTimeout(mixTimer);
    touches.clear();
    mixInstance?.destroy();
    mixInstance = null;
    mixArena.classList.remove('touching', 'started');
  }

  function updateMix(st) {
    mixStatus = {...st};
    const auto = st.phase === 'auto';
    const busy = auto || st.phase === 'gathering';
    mixRoundsInput.disabled = busy;
    btnMixRoundsDec.disabled = busy || state.mixRounds <= 1;
    btnMixRoundsInc.disabled = busy || state.mixRounds >= 30;
    btnMixStart.disabled = btnMixGather.disabled = byId('backToStack').disabled = st.phase === 'gathering';
    btnMixStart.textContent = auto ? '停 · ' + st.circles : '帮我搓';
    if (auto) mixArena.classList.add('started');
    if (st.phase === 'ready' || st.phase === 'gathering' || auto) saveSession();
  }

  function openMix(snapshot) {
    teardownMix();
    mixRoundsInput.value = state.mixRounds;
    mixInstance = window.createMix({
      mount: mixMount, deck,
      backImage: backImg,
      reduced: isReducedMotion(), onChange: updateMix,
      onDone() {
        syncStack();
        state.mixSnapshot = null;
        changeWash('overhand');
      }
    });
    if (snapshot && !snapshot.gathered) mixInstance.restore(snapshot);
    else updateMix({phase:'opening',circles:0});
    saveSession();
  }

  mixMount.addEventListener('pointerdown', e => {
    mixMount.getAnimations().forEach(a => a.cancel());
    clearTimeout(mixTimer);
    touches.add(e.pointerId);
    mixArena.classList.add('touching','started');
  }, true);
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    mixMount.addEventListener(event, e => {
      if (touches.delete(e.pointerId) && !touches.size) {
        mixTimer = setTimeout(() => mixArena.classList.remove('touching'), 500);
      }
    });
  }
  function setRounds(n) {
    state.mixRounds = clamp(Math.round(n), 1, 30);
    mixRoundsInput.value = state.mixRounds;
    updateMix(mixStatus);
    saveSession();
  }
  btnMixRoundsDec.onclick = () => setRounds(state.mixRounds - 1);
  btnMixRoundsInc.onclick = () => setRounds(state.mixRounds + 1);
  mixRoundsInput.onchange = () => setRounds(Number(mixRoundsInput.value));
  btnMixStart.onclick = () => {
    if (mixStatus.phase === 'auto') mixInstance.stop();
    else mixInstance.start(state.mixRounds);
  };
  btnMixGather.onclick = byId('backToStack').onclick = () => mixInstance.gather();

  function changeWash(mode) {
    if (ohDrag || state.shuffleMode === mode) return;
    if (mode === 'mix') stopAllMotion(true);
    const from = (mode === 'mix' ? ohDeckCenter : mixMount).getBoundingClientRect();
    state.shuffleMode = mode;
    syncView();
    // Align the visible packet across the two camera angles.
    if (!isReducedMotion()) {
      const target = mode === 'mix' ? mixMount : ohDeckCenter;
      const rect = target.getBoundingClientRect();
      const offset = from.top + from.height/2 - rect.top - rect.height/2;
      const zoom = mode === 'mix' ? 1.7 : 1/1.7;
      target.animate([{transform:'translateY(' + offset + 'px) scale(' + zoom + ')'}, {transform:'none'}],
        {duration:420, easing:'cubic-bezier(.25,.7,.3,1)'});
    }
    saveSession();
  }
  btnShuffleMix.onclick = () => changeWash('mix');
  byId('btnToCut').onclick = () => {
    if (ohDrag) return;
    stopAllMotion(true);
    const from = ohDeckCenter.getBoundingClientRect();
    state.phase = 'cut';
    state.cut = {sizes:[deck.order().length], picked:[], done:false};
    syncView();
    glideDeckBetween(from,cutArena.querySelector('.pile'),{duration:380});
    saveSession();
  };

  // A cut is a partition of the same deck. The original order remains
  // intact until the last pile lands, so an interrupted cut can be resumed.
  const viewCut = byId('viewCut');
  const cutArena = byId('cutArena');
  const pileCount = byId('pileCount');
  const cutStatus = byId('cutStatus');
  const btnSplit = byId('btnSplit');
  let cutDrag = null;

  function cutPiles() {
    const order = deck.order();
    return state.cut.sizes.map(n => order.splice(0,n));
  }

  function makePile(size) {
    const pile = document.createElement('button');
    pile.className = 'pile';
    pile.style.setProperty('--depth', (1 + size / 9) + 'px');
    const count = document.createElement('span');
    count.textContent = size + ' 张';
    pile.append(count);
    return pile;
  }

  function showPiles() {
    const {sizes, picked, done} = state.cut;
    const row = document.createElement('div');
    row.className = 'pile-row';
    row.dataset.split = sizes.length > 1;
    for (const i of state.cut.seats || sizes.keys()) {
      const pile = makePile(sizes[i]);
      pile.dataset.pile = i;
      pile.setAttribute('aria-label', sizes[i] + ' 张');
      if (picked.includes(i)) pile.disabled = true;
      row.append(pile);
    }
    cutArena.replaceChildren(row);
    if (picked.length) {
      const collected = makePile(picked.reduce((sum,i) => sum + sizes[i],0));
      collected.classList.add('collected');
      collected.tabIndex = -1;
      cutArena.append(collected);
    }
    cutStatus.textContent = done ? '切好了，可以抽牌了' :
      sizes.length > 1 ? '按你想要的顺序点' : '从牌上拖一沓放到旁边';
    btnSplit.textContent = sizes.length > 1 || done ? '重新切' : '帮我切';
    btnToDraw.textContent = done ? '去抽牌' : '不切了';
    pileCount.value = state.cutCount;
  }

  function updateCut(sizes, picked = [], done = false, seats = null) {
    state.cut = {sizes, picked, done, seats};
    saveSession();
    showPiles();
  }

  function collect(i) {
    const {sizes, picked} = state.cut;
    if (sizes.length === 1 || picked.includes(i)) return;
    const next = picked.concat(i);
    const from = cutArena.querySelector('[data-pile="' + i + '"]').getBoundingClientRect();
    if (next.length === sizes.length) {
      // Each later pile goes on top of the ones already collected.
      const piles = cutPiles();
      deck.gather({order:next.reverse().flatMap(j => piles[j])});
      syncStack();
      updateCut([deck.order().length], [], true);
    } else updateCut(sizes, next, false, state.cut.seats);
    const target = cutArena.querySelector('.collected') || cutArena.querySelector('.pile');
    glideDeckBetween(from, target, {duration:220});
  }

  pileCount.onchange = () => {
    state.cutCount = Number(pileCount.value) < 3 ? 2 : 3;
    pileCount.value = state.cutCount;
    saveSession();
  };
  btnSplit.onclick = () => {
    if (cutDrag) return;
    const parts = state.cutCount;
    const sizes = [];
    let n = deck.order().length;
    // Leave enough cards for each remaining pile.
    for (let k = parts; k > 1; k--) {
      const base = Math.floor(n/k);
      const take = base + randInt(13) - 6;
      sizes.push(take);
      n -= take;
    }
    updateCut(sizes.concat(n));
  };

  cutArena.addEventListener('click', e => {
    const pile = e.target.closest('[data-pile]');
    if (pile && e.detail === 0) collect(+pile.dataset.pile);
  });
  cutArena.addEventListener('pointerdown', e => {
    const pile = e.target.closest('[data-pile]');
    if (!pile || cutDrag || pile.disabled || e.button !== 0) return;
    const i = +pile.dataset.pile;
    const rect = pile.getBoundingClientRect();
    const area = cutArena.getBoundingClientRect();
    const n = state.cut.sizes[i];
    const take = clamp(Math.round(n * (e.clientY - rect.top) / rect.height), 1, n - 1);
    cutDrag = {id:e.pointerId, x:e.clientX, y:e.clientY, i, rect, area, take,
      canSplit:n > 1 && state.cut.sizes.length < 3 && !state.cut.picked.length};
    cutArena.setPointerCapture(e.pointerId);
  });
  function followCut(e) {
    const d = cutDrag;
    if (d?.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.hypot(dx,dy) < 9 && !d.moved) return;
    d.moved = true;
    if (!d.canSplit) return;
    if (!d.ghost) {
      d.ghost = makePile(d.take);
      d.ghost.classList.add('drag-pile');
      d.ghost.style.width = d.rect.width + 'px';
      cutArena.append(d.ghost);
    }
    d.side = Math.abs(dx) > 28 ? Math.sign(dx) : 0;
    const x = clamp(d.rect.left - d.area.left + dx, 5, d.area.width - d.rect.width - 5);
    const y = clamp(d.rect.top - d.area.top + dy, 4, d.area.height - d.rect.height - 36);
    d.ghost.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }
  cutArena.addEventListener('pointermove',followCut);
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    cutArena.addEventListener(event, e => {
      const d = cutDrag;
      if (d?.id !== e.pointerId) return;
      if (event === 'pointerup') followCut(e);
      cutDrag = null;
      d.ghost?.remove();
      if (event !== 'pointerup') return;
      if (!d.moved) collect(d.i);
      else if (d.side) {
        const sizes = state.cut.sizes.slice();
        sizes[d.i] -= d.take;
        sizes.splice(d.i, 0, d.take);
        // Keep the partition in deck order; only its physical seats change.
        const seats = (state.cut.seats || [...state.cut.sizes.keys()])
          .map(i => i < d.i ? i : i + 1);
        seats.splice(d.side < 0 ? 0 : seats.length, 0, d.i);
        updateCut(sizes, [], false, seats);
      }
    });
  }

  // Keep a completed drag from suppressing the very next button tap.
  for (const surface of [ohArena, cutArena, mixMount]) {
    surface.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, {passive:false});
  }

  function leaveCut(phase) {
    if (cutDrag) return;
    state.phase = phase;
    state.cut = null;
    syncView();
    saveSession();
  }
  btnToDraw.onclick = () => leaveCut('draw');
  byId('backToShuffle').onclick = () => leaveCut('overhand');

  // ---- 开场可玩牌堆（参照拨盘开场弧线手感：静止微蹭提示、横划展开>3成满摊、惯性+回弹、点抬亮金、竖拢或点空收回） ----
  const OPEN_FAN_N = 9;
  const OPEN_STACK_P = 0;
  const OPEN_FAN_SPAN = 52;
  const OPEN_PAN_MAX = 20;
  const openCards = [];
  const openJitter = Array.from({ length: OPEN_FAN_N }, (_, i) => ({
    r: ((i * 37) % 13 - 6) * 0.11,
    x: (i - (OPEN_FAN_N - 1) / 2) * 0.16,
    k: OPEN_FAN_N - 1 - i,
  }));
  let openState = 'stack'; // stack | spread
  let openSpread = OPEN_STACK_P;
  let openPan = 0;
  let openPanVel = 0;
  let openLifted = -1;
  let openNudgeRaf = 0;
  let openPanRaf = 0;
  let openSwipe = null;
  let openNudgedOnce = false;
  let openGleamToggle = false;
  let openEntering = false;

  function openCardPose(i, p, panDeg, isLifted) {
    const j = openJitter[i];
    const th = (-OPEN_FAN_SPAN / 2 + (OPEN_FAN_SPAN * i) / (OPEN_FAN_N - 1) + panDeg) * p + j.r * p;
    const rad = (th * Math.PI) / 180;
    const R = 240;
    const stackX = j.x;
    const stackY = j.k * 0.9 - 3.6;
    const arcX = R * Math.sin(rad);
    const arcY = -16 + R * (1 - Math.cos(rad)) * 0.62 - (isLifted ? 22 : 0);
    const x = stackX * (1 - p) + arcX * p;
    const y = stackY * (1 - p) + arcY * p;
    const sc = (1.0 * (1 - p) + 0.62 * p) * (isLifted ? 1.09 : 1);
    return `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${th.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
  }

  function layOpenDeck(p, animate, panDeg = openPan) {
    openSpread = p;
    openPan = panDeg;
    openCards.forEach((c, i) => {
      const lifted = openState === 'spread' && i === openLifted;
      c.el.classList.toggle('notrans', !animate);
      c.el.classList.toggle('is-lifted', lifted);
      c.el.style.zIndex = lifted ? String(30 + i) : String(10 + i);
      c.el.style.transform = openCardPose(i, p, p > 0.25 ? panDeg : 0, lifted);
    });
  }

  function stopOpenMotion() {
    if (openNudgeRaf) { cancelAnimationFrame(openNudgeRaf); openNudgeRaf = 0; }
    if (openPanRaf) { cancelAnimationFrame(openPanRaf); openPanRaf = 0; }
    openPanVel = 0;
  }

  function scheduleOpenNudge() {
    if (openNudgedOnce || isReducedMotion() || state.phase !== 'open' || openState !== 'stack') return;
    openNudgedOnce = true;
    setTimeout(() => {
      if (state.phase !== 'open' || openState !== 'stack' || openSwipe || openSpread > OPEN_STACK_P + 0.02) return;
      const t0 = performance.now();
      const step = (now) => {
        if (state.phase !== 'open' || openState !== 'stack' || openSwipe) {
          openNudgeRaf = 0;
          return;
        }
        const k = clamp((now - t0) / 1050, 0, 1);
        layOpenDeck(OPEN_STACK_P + Math.sin(k * Math.PI) * 0.13, false, 0);
        if (k < 1) openNudgeRaf = requestAnimationFrame(step);
        else {
          openNudgeRaf = 0;
          layOpenDeck(OPEN_STACK_P, false, 0);
        }
      };
      openNudgeRaf = requestAnimationFrame(step);
    }, 1050);
  }

  function gatherOpenDeck(animate = true) {
    stopOpenMotion();
    openLifted = -1;
    openPan = 0;
    openState = 'stack';
    layOpenDeck(OPEN_STACK_P, animate && !isReducedMotion(), 0);
  }

  function startOpenPanInertia() {
    if (openPanRaf) cancelAnimationFrame(openPanRaf);
    if (isReducedMotion()) {
      openPan = clamp(openPan, -OPEN_PAN_MAX, OPEN_PAN_MAX);
      layOpenDeck(1, false, openPan);
      return;
    }
    let lastT = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      openPan += openPanVel * dt;
      openPanVel *= Math.exp(-dt * 4.8);
      if (openPan > OPEN_PAN_MAX || openPan < -OPEN_PAN_MAX) {
        const bound = clamp(openPan, -OPEN_PAN_MAX, OPEN_PAN_MAX);
        openPanVel += (bound - openPan) * 32 * dt;
        openPanVel *= Math.exp(-dt * 6.0);
        openPan += (bound - openPan) * Math.min(1, 9 * dt);
      }
      layOpenDeck(1, false, openPan);
      const outOfBounds = Math.abs(openPan - clamp(openPan, -OPEN_PAN_MAX, OPEN_PAN_MAX)) > 0.15;
      if (Math.abs(openPanVel) > 0.8 || outOfBounds) {
        openPanRaf = requestAnimationFrame(tick);
      } else {
        openPan = clamp(openPan, -OPEN_PAN_MAX, OPEN_PAN_MAX);
        layOpenDeck(1, false, openPan);
        openPanRaf = 0;
      }
    };
    openPanRaf = requestAnimationFrame(tick);
  }

  function handleOpenCardTap(idx) {
    if (openState !== 'spread') return;
    const prev = openLifted;
    openLifted = prev === idx ? -1 : idx;
    layOpenDeck(1, !isReducedMotion(), openPan);
    if (openLifted === idx) {
      const cardEl = openCards[idx].el;
      openGleamToggle = !openGleamToggle;
      cardEl.classList.toggle('gleam-a', openGleamToggle);
      cardEl.classList.toggle('gleam-b', !openGleamToggle);
    }
  }

  openDeckStage.addEventListener('touchstart', e => {
    if (state.phase === 'open' && openSwipe) e.preventDefault();
  }, { passive: false });

  openDeckStage.addEventListener('pointerdown', e => {
    if (state.phase !== 'open' || openEntering || e.button !== 0 || openSwipe) return;
    const cardEl = e.target.closest('.open-card');
    if (!cardEl) {
      // 点击空白处：若不是命中的背景道具则收回成一沓（避免抢走蜡烛/星空/幕布/花果点击）
      if (openState === 'spread' && (!window.__tarotSceneFx || !window.__tarotSceneFx.hitTest(e.clientX, e.clientY))) {
        gatherOpenDeck(true);
      }
      return;
    }
    stopOpenMotion();
    openSwipe = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: performance.now(),
      startPan: openPan,
      moved: false,
      mode: '', // h | v
      cardIdx: Number(cardEl.dataset.idx),
    };
    openDeckStage.setPointerCapture(e.pointerId);
  });

  openDeckStage.addEventListener('pointermove', e => {
    const s = openSwipe;
    if (!s || e.pointerId !== s.id) return;
    const dxTotal = e.clientX - s.startX;
    const dyTotal = e.clientY - s.startY;
    if (!s.moved && Math.hypot(dxTotal, dyTotal) > 6) {
      s.moved = true;
      s.mode = Math.abs(dyTotal) > Math.abs(dxTotal) * 1.15 ? 'v' : 'h';
    }
    if (!s.moved) return;
    if (openState === 'stack') {
      if (s.mode === 'h') {
        const p = clamp(OPEN_STACK_P + Math.abs(dxTotal) / 108, OPEN_STACK_P, 1);
        layOpenDeck(p, false, 0);
      }
    } else if (openState === 'spread') {
      if (s.mode === 'v' && Math.abs(dyTotal) > 26) {
        gatherOpenDeck(true);
        openSwipe = null;
        return;
      }
      if (s.mode === 'h') {
        const now = performance.now();
        const dt = Math.max(0.004, (now - s.lastT) / 1000);
        const stepDx = e.clientX - s.lastX;
        let nextPan = openPan + stepDx * 0.24;
        if (nextPan > OPEN_PAN_MAX) nextPan = OPEN_PAN_MAX + (nextPan - OPEN_PAN_MAX) * 0.35;
        if (nextPan < -OPEN_PAN_MAX) nextPan = -OPEN_PAN_MAX + (nextPan + OPEN_PAN_MAX) * 0.35;
        openPanVel = openPanVel * 0.45 + ((stepDx * 0.24) / dt) * 0.55;
        s.lastX = e.clientX;
        s.lastT = now;
        layOpenDeck(1, false, nextPan);
      }
    }
  });

  function finishOpenSwipe(e) {
    const s = openSwipe;
    if (!s || e.pointerId !== s.id) return;
    openSwipe = null;
    if (!s.moved) {
      if (e.type === 'pointerup' && openState === 'spread') {
        handleOpenCardTap(s.cardIdx);
      }
      return;
    }
    if (openState === 'stack') {
      if (openSpread > OPEN_STACK_P + 0.24) {
        openState = 'spread';
        layOpenDeck(1, !isReducedMotion(), 0);
      } else {
        layOpenDeck(OPEN_STACK_P, !isReducedMotion(), 0);
      }
    } else if (openState === 'spread') {
      startOpenPanInertia();
    }
  }
  for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    openDeckStage.addEventListener(evt, finishOpenSwipe);
  }

  // ---- 静止牌堆与开场可玩牌组初始化 ----
  function renderRestingStaticDecks() {
    openDeckMount.replaceChildren();
    openCards.length = 0;
    for (let i = 0; i < OPEN_FAN_N; i++) {
      const card = document.createElement('div');
      card.className = 'open-card notrans';
      card.dataset.idx = String(i);
      const img = document.createElement('img');
      img.src = activeBackTexture;
      img.alt = '';
      img.draggable = false;
      const sheen = document.createElement('span');
      sheen.className = 'open-card-sheen';
      const gleam = document.createElement('span');
      gleam.className = 'open-card-gleam';
      card.append(img, sheen, gleam);
      openDeckMount.appendChild(card);
      openCards.push({ el: card });
    }
    gatherOpenDeck(false);

  }

  let glide = null;
  function finishGlide() {
    if (!glide) return;
    const { flight, el, destination } = glide;
    glide = null;
    flight.cancel();
    el.remove();
    destination.style.visibility = '';
  }
  document.addEventListener('pointerdown', finishGlide, true);

  function glideDeckBetween(fromRect, toEl, { fromRot = 0, toRot = 0, duration = 320 } = {}) {
    finishGlide();
    const toRect = toEl.getBoundingClientRect();
    if (isReducedMotion() || !fromRect.width || !toRect.width) return;
    const shellRect = byId('atlasShell').getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'flying-card';
    el.style.width = `${toRect.width}px`;
    el.style.height = `${toRect.height}px`;
    const img = document.createElement('img');
    img.src = activeBackTexture;
    img.alt = '';
    el.appendChild(img);
    flightLayer.appendChild(el);

    toEl.style.visibility = 'hidden';

    const cx0 = fromRect.left - shellRect.left + fromRect.width / 2;
    const cy0 = fromRect.top - shellRect.top + fromRect.height / 2;
    const cx1 = toRect.left - shellRect.left + toRect.width / 2;
    const cy1 = toRect.top - shellRect.top + toRect.height / 2;
    const sx0 = fromRect.width / toRect.width;
    const sy0 = fromRect.height / toRect.height;

    const flight = el.animate([
      { transform: `translate3d(${cx0 - toRect.width / 2}px,${cy0 - toRect.height / 2}px,0) rotate(${fromRot}deg) scale(${sx0},${sy0})` },
      { transform: `translate3d(${cx1 - toRect.width / 2}px,${cy1 - toRect.height / 2}px,0) rotate(${toRot}deg)` },
    ], { duration, easing: 'cubic-bezier(.2,.7,.25,1)' });
    glide = { flight, el, destination: toEl };
    flight.onfinish = () => {
      if (glide?.flight === flight) finishGlide();
    };
  }

  // ---- 阶段切换 ----
  // Demonstrations use separate visual layers, never real draws or gestures.
  let demo;
  function stopDemo() {
    demo?.remove();
    demo = null;
  }
  document.addEventListener('pointerdown', stopDemo, true);
  document.addEventListener('keydown', stopDemo, true);
  function showDemo(kind, host) {
    const key = 'tarot.seen.' + kind;
    if (isReducedMotion()) return;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, '1');
    } catch { return; }
    const sample = document.createElement('div');
    sample.setAttribute('aria-hidden','true');
    sample.className = 'demo demo-' + kind;
    if (kind === 'mix') {
      const hand = '<svg viewBox="0 0 56 76"><path d="M14 52 3 37Q0 28 9 30L18 38V8Q23 -2 27 8V26Q31 17 36 25Q43 20 45 29Q52 26 53 35V50Q52 57 47 64V71H22V65Z"/></svg>';
      sample.innerHTML = hand + hand;
    }
    demo = sample;
    host.append(sample);
    sample.onanimationend = () => { if (demo === sample) stopDemo(); };
  }

  // ---- 牌阵选择页（9种常见 + 统一选中预览）/ 更多目录 / 自定义摆阵 / 换牌组 ----
  let catalogFilter = { category: '全部', query: '', selectedId: null, detailSlotIdx: 0 };
  let builderDraft = { id: null, name: '', positions: UI.createDefaultCustomPositions(3), activeIdx: 0 };
  let builderDrag = null;
  let pendingDeckId = 'rws';

  function renderSpreadsView() {
    const featured = UI.getFeaturedSpreads(state.deckId);
    const curSpread = activeSpread();
    const deckDef = activeDeckDef();
    openDeckBadge.textContent = deckDef.name.replace(/^经典/, '');
    btnOpenDecks.hidden = UI.getVisibleDecks().length < 2;

    featuredGrid.replaceChildren();
    for (const sp of featured) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = curSpread && curSpread.id === sp.id;
      btn.className = 'spread-tile' + (selected ? ' is-selected' : '');
      btn.dataset.spreadId = sp.id;
      btn.setAttribute('aria-pressed', String(!!selected));
      btn.innerHTML = `
        <span class="spread-tile-art">${UI.renderSpreadSvg(sp, { thumb: true })}</span>
        <span class="spread-tile-name">${sp.name}</span>
        <span class="spread-tile-count">${sp.positions.length} 张</span>
      `;
      btn.addEventListener('click', () => {
        state.spreadId = sp.id;
        state.spreadSnapshot = sp;
        renderSpreadsView();
        saveSession();
      });
      featuredGrid.appendChild(btn);
    }

    if (curSpread) {
      spreadPreviewArt.innerHTML = UI.renderSpreadSvg(curSpread, { preview: true, numbered: true });
      spreadPreviewName.textContent = `${curSpread.name} · ${curSpread.positions.length} 张`;
      spreadPreviewWhen.textContent = curSpread.when;
    }
  }

  function renderCatalogView() {
    const inDetail = !!catalogFilter.selectedId;
    catalogListPanel.hidden = inDetail;
    catalogDetailPanel.hidden = !inDetail;
    catalogDetailFoot.hidden = !inDetail;
    catalogHeadTitle.textContent = inDetail ? '牌阵详情' : '全部牌阵';

    if (inDetail) {
      const sp = UI.findSpreadById(catalogFilter.selectedId, state.deckId);
      if (!sp) {
        catalogFilter.selectedId = null;
        renderCatalogView();
        return;
      }
      catalogFilter.detailSlotIdx = clamp(catalogFilter.detailSlotIdx, 0, sp.positions.length - 1);
      detailName.textContent = sp.name;
      const cats = [...(sp.category || [])].join(' · ');
      detailTags.textContent = `${sp.positions.length} 张 · ${sp.level || '入门'}${cats ? ' · ' + cats : ''}`;
      detailWhen.textContent = sp.when;
      // 只写着「通行」等于没有出处，不拿来当来源说
      detailOrigin.textContent = [
        sp.aliases?.length && `也叫：${sp.aliases.join('、')}`,
        sp.origin && sp.origin !== '通行' && `出处：${sp.origin}`,
      ].filter(Boolean).join(' · ');

      const updateDetailHighlight = () => {
        detailDiagramBox.innerHTML = UI.renderSpreadSvg(sp, {
          numbered: true,
          interactive: true,
          activeIdx: catalogFilter.detailSlotIdx,
        });
        detailDiagramBox.querySelectorAll('[data-slot-idx]').forEach(el => {
          el.addEventListener('click', () => {
            catalogFilter.detailSlotIdx = Number(el.dataset.slotIdx) || 0;
            updateDetailHighlight();
          });
        });
        detailPosList.replaceChildren();
        sp.positions.forEach((pos, idx) => {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = 'detail-pos-item' + (idx === catalogFilter.detailSlotIdx ? ' is-active' : '');
          item.innerHTML = `
            <div class="detail-pos-title">${UI.esc(positionTitle(sp, idx))}${pos.rot === 90 ? '（交叉横放）' : ''}</div>
            <div class="detail-pos-hint">${UI.esc(pos.hint)}</div>
          `;
          item.addEventListener('click', () => {
            catalogFilter.detailSlotIdx = idx;
            updateDetailHighlight();
          });
          detailPosList.appendChild(item);
        });
      };
      updateDetailHighlight();

      detailLinksBox.replaceChildren();
      if (Array.isArray(sp.links) && sp.links.length) {
        const title = document.createElement('p');
        title.className = 'reading-sec-title';
        title.textContent = '牌位怎么连着看';
        detailLinksBox.appendChild(title);
        const posNames = new Map(sp.positions.map(p => [p.id, p.name]));
        for (const link of sp.links) {
          const card = document.createElement('div');
          card.className = 'reading-link-card';
          const names = (link.ids || []).map(id => posNames.get(id) || id).join(' × ');
          card.innerHTML = `<div class="reading-link-head">${UI.esc(names)}</div><div class="reading-link-note">${link.note}</div>`;
          detailLinksBox.appendChild(card);
        }
      }
      return;
    }

    const customList = UI.loadCustomSpreads(state.deckId);
    const cats = ['全部', ...UI.getCategories(state.deckId)];
    if (customList.length) cats.push('我的');
    if (!cats.includes(catalogFilter.category)) catalogFilter.category = '全部';

    catalogCategories.replaceChildren();
    for (const cat of cats) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'cat-pill' + (catalogFilter.category === cat ? ' is-active' : '');
      pill.textContent = cat;
      pill.setAttribute('aria-selected', String(catalogFilter.category === cat));
      pill.addEventListener('click', () => {
        catalogFilter.category = cat;
        renderCatalogView();
      });
      catalogCategories.appendChild(pill);
    }

    const q = catalogFilter.query.trim().toLowerCase();
    btnCatalogClear.hidden = !q;

    const pool = catalogFilter.category === '我的'
      ? customList
      : (catalogFilter.category === '全部' ? [...customList, ...UI.getAllSpreads(state.deckId)] : UI.getAllSpreads(state.deckId));

    const matches = pool.filter(sp => {
      if (catalogFilter.category !== '全部' && catalogFilter.category !== '我的') {
        if (!sp.category?.includes(catalogFilter.category)) return false;
      }
      if (!q) return true;
      const hay = [sp.name, sp.when, sp.origin, ...(sp.aliases || []), ...(sp.category || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });

    catalogMetaLine.textContent = `共 ${matches.length} 种牌阵`;
    catalogList.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'catalog-empty';
      empty.textContent = '没有找到叫这个名字的牌阵，换个词试试';
      catalogList.appendChild(empty);
      return;
    }

    for (const sp of matches) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'catalog-item' + (state.spreadId === sp.id ? ' is-selected' : '');
      item.innerHTML = `
        <span class="catalog-item-thumb">${UI.renderSpreadSvg(sp, { thumb: true })}</span>
        <span class="catalog-item-info">
          <span class="catalog-item-head">
            <span class="catalog-item-name">${UI.esc(sp.name)}</span>
            <span class="catalog-item-badge">${sp.positions.length} 张 · ${sp.custom ? '自定' : (sp.level || '入门')}</span>
          </span>
          <span class="catalog-item-when">${UI.esc(sp.when)}</span>
        </span>
      `;
      item.addEventListener('click', () => {
        catalogFilter.selectedId = sp.id;
        catalogFilter.detailSlotIdx = 0;
        renderCatalogView();
      });
      catalogList.appendChild(item);
    }
  }

  function openSubView(name) {
    state.subView = name;
    if (name === 'catalog') {
      catalogFilter.selectedId = null;
      catalogSearchInput.value = catalogFilter.query;
      renderCatalogView();
    } else if (name === 'builder') {
      renderBuilderView();
    } else if (name === 'decks') {
      pendingDeckId = activeDeckDef().id;
      renderDecksView();
    }
    syncView();
  }

  btnSpreadsBack.addEventListener('click', () => {
    state.subView = 'open';
    syncView();
  });
  btnOpenCatalog.addEventListener('click', () => openSubView('catalog'));
  btnOpenBuilder.addEventListener('click', () => openSubView('builder'));
  btnOpenDecks.addEventListener('click', () => openSubView('decks'));

  btnCatalogBack.addEventListener('click', () => {
    if (catalogFilter.selectedId) {
      catalogFilter.selectedId = null;
      renderCatalogView();
    } else {
      state.subView = 'spreads';
      syncView();
    }
  });
  catalogSearchInput.addEventListener('input', () => {
    catalogFilter.query = catalogSearchInput.value;
    renderCatalogView();
  });
  btnCatalogClear.addEventListener('click', () => {
    catalogFilter.query = '';
    catalogSearchInput.value = '';
    renderCatalogView();
  });
  btnUseCatalogSpread.addEventListener('click', () => {
    const sp = UI.findSpreadById(catalogFilter.selectedId, state.deckId);
    if (sp) {
      state.spreadId = sp.id;
      state.spreadSnapshot = sp;
      saveSession();
    }
    catalogFilter.selectedId = null;
    state.subView = 'spreads';
    syncView();
  });

  // ---- 自定义牌阵编辑与拖动（按实际牌宽高比例缩放坐标，所见即所得） ----
  function builderCoordsToPx(x, y, stageW, stageH) {
    const padX = 12;
    const padY = 12;
    const usableW = Math.max(120, stageW - padX * 2);
    const usableH = Math.max(100, stageH - padY * 2);
    const totalWUnits = (UI.BUILDER_BOUNDS.maxX - UI.BUILDER_BOUNDS.minX) + 1.05;
    const totalHUnits = (UI.BUILDER_BOUNDS.maxY - UI.BUILDER_BOUNDS.minY) + 1.05;
    const cw = Math.max(32, Math.min(46, usableW / totalWUnits, usableH / (totalHUnits * UI.CARD_ASPECT)));
    const ch = cw * UI.CARD_ASPECT;
    const cx = stageW / 2 + x * cw;
    const cy = stageH / 2 + y * ch;
    return { cw, ch, cx, cy };
  }

  function pxToBuilderCoords(dx, dy, startX, startY, stageW, stageH) {
    const m = builderCoordsToPx(0, 0, stageW, stageH);
    const x = startX + dx / Math.max(1, m.cw);
    const y = startY + dy / Math.max(1, m.ch);
    return { x, y };
  }

  // 存不进去就留在这一页说明白，手里摆好的不丢
  const builderTip = byId('builderTip');
  const builderTipText = builderTip.textContent;
  function tryStore(action) {
    try {
      const result = action();
      builderTip.textContent = builderTipText;
      return result;
    } catch {
      builderTip.textContent = '没存上，浏览器不让存，或者空间满了';
      builderTip.scrollIntoView({ block: 'nearest' });
      return null;
    }
  }

  function renderBuilderSavedList() {
    const list = UI.loadCustomSpreads(state.deckId);
    savedCustomSection.hidden = list.length === 0;
    savedCustomList.replaceChildren();
    for (const sp of list) {
      const row = document.createElement('div');
      row.className = 'saved-custom-row';
      row.innerHTML = `
        <div class="saved-custom-meta">
          <div class="saved-custom-name">${UI.esc(sp.name)}</div>
          <div class="saved-custom-sub">${sp.positions.length} 张</div>
        </div>
        <div class="saved-custom-btns">
          <button class="mini-action-btn" type="button" data-act="use">选用</button>
          <button class="mini-action-btn" type="button" data-act="edit">编辑</button>
          <button class="mini-action-btn" type="button" data-act="dup">复制</button>
          <button class="mini-action-btn" type="button" data-act="del">删除</button>
        </div>
      `;
      row.querySelector('[data-act="use"]').addEventListener('click', () => {
        state.spreadId = sp.id;
        state.spreadSnapshot = sp;
        state.subView = 'spreads';
        saveSession();
        syncView();
      });
      row.querySelector('[data-act="edit"]').addEventListener('click', () => {
        builderDraft = {
          id: sp.id,
          name: sp.name,
          positions: sp.positions.map(p => ({ ...p })),
          activeIdx: 0,
        };
        renderBuilderView();
      });
      row.querySelector('[data-act="dup"]').addEventListener('click', () => {
        const copy = tryStore(() => UI.duplicateCustomSpread(sp.id, state.deckId));
        if (!copy) return;
        builderDraft = {
          id: copy.id,
          name: copy.name,
          positions: copy.positions.map(p => ({ ...p })),
          activeIdx: 0,
        };
        renderBuilderView();
      });
      row.querySelector('[data-act="del"]').addEventListener('click', () => {
        if (!tryStore(() => { UI.deleteCustomSpread(sp.id, state.deckId); return true; })) return;
        if (builderDraft.id === sp.id) {
          builderDraft = { id: null, name: '', positions: UI.createDefaultCustomPositions(3), activeIdx: 0 };
        }
        if (state.spreadId === sp.id) {
          state.spreadId = activeDeckDef().spreads[0].id;
          state.spreadSnapshot = null;
          saveSession();
        }
        renderBuilderView();
      });
      savedCustomList.appendChild(row);
    }
  }

  function renderBuilderStageAndFields() {
    const count = builderDraft.positions.length;
    builderDraft.activeIdx = clamp(builderDraft.activeIdx, 0, count - 1);
    if (document.activeElement !== builderNameInput) {
      builderNameInput.value = builderDraft.name;
    }
    builderCountText.textContent = `${count} 张`;
    btnBuilderCountDec.disabled = count <= 1;
    btnBuilderCountInc.disabled = count >= UI.MAX_CUSTOM_CARDS;

    const stageW = builderStage.clientWidth || 332;
    const stageH = builderStage.clientHeight || 228;

    builderStage.replaceChildren();
    builderDraft.positions.forEach((pos, idx) => {
      const m = builderCoordsToPx(pos.x, pos.y, stageW, stageH);
      const card = document.createElement('div');
      card.className = 'builder-card' + (idx === builderDraft.activeIdx ? ' is-active' : '');
      card.dataset.slotIdx = String(idx);
      card.style.width = `${m.cw.toFixed(1)}px`;
      card.style.height = `${m.ch.toFixed(1)}px`;
      card.style.transform = `translate3d(${(m.cx - m.cw / 2).toFixed(1)}px, ${(m.cy - m.ch / 2).toFixed(1)}px, 0)`;
      card.innerHTML = `<span class="builder-card-num">${idx + 1}</span><span class="builder-card-label">${UI.esc(pos.name)}</span>`;
      builderStage.appendChild(card);
    });

    builderSlotChips.replaceChildren();
    builderDraft.positions.forEach((pos, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'builder-slot-chip' + (idx === builderDraft.activeIdx ? ' is-active' : '');
      chip.textContent = `${idx + 1}·${pos.name.slice(0, 4)}`;
      chip.addEventListener('click', () => {
        builderDraft.activeIdx = idx;
        renderBuilderStageAndFields();
      });
      builderSlotChips.appendChild(chip);
    });

    const active = builderDraft.positions[builderDraft.activeIdx];
    builderSlotNameCaption.textContent = `第 ${builderDraft.activeIdx + 1} 张名字`;
    if (document.activeElement !== builderSlotNameInput) {
      builderSlotNameInput.value = active.name;
    }
    if (document.activeElement !== builderSlotHintInput) {
      builderSlotHintInput.value = active.hint;
    }
  }

  function renderBuilderView() {
    renderBuilderSavedList();
    renderBuilderStageAndFields();
  }

  btnBuilderBack.addEventListener('click', () => {
    state.subView = 'spreads';
    syncView();
  });
  btnNewCustom.addEventListener('click', () => {
    builderDraft = {
      id: null,
      name: '',
      positions: UI.createDefaultCustomPositions(3),
      activeIdx: 0,
    };
    renderBuilderView();
  });
  builderNameInput.addEventListener('input', () => {
    builderDraft.name = builderNameInput.value;
  });
  btnBuilderCountDec.addEventListener('click', () => {
    const next = Math.max(1, builderDraft.positions.length - 1);
    builderDraft.positions = UI.createDefaultCustomPositions(next, builderDraft.positions);
    builderDraft.activeIdx = clamp(builderDraft.activeIdx, 0, next - 1);
    renderBuilderStageAndFields();
  });
  btnBuilderCountInc.addEventListener('click', () => {
    const next = Math.min(UI.MAX_CUSTOM_CARDS, builderDraft.positions.length + 1);
    builderDraft.positions = UI.createDefaultCustomPositions(next, builderDraft.positions);
    builderDraft.activeIdx = next - 1;
    renderBuilderStageAndFields();
  });
  builderSlotNameInput.addEventListener('input', () => {
    const pos = builderDraft.positions[builderDraft.activeIdx];
    if (!pos) return;
    pos.name = builderSlotNameInput.value.trim() || `牌位 ${builderDraft.activeIdx + 1}`;
    const card = builderStage.querySelector(`[data-slot-idx="${builderDraft.activeIdx}"] .builder-card-label`);
    if (card) card.textContent = pos.name;
    const chip = builderSlotChips.children[builderDraft.activeIdx];
    if (chip) chip.textContent = `${builderDraft.activeIdx + 1}·${pos.name.slice(0, 4)}`;
  });
  builderSlotHintInput.addEventListener('input', () => {
    const pos = builderDraft.positions[builderDraft.activeIdx];
    if (!pos) return;
    pos.hint = builderSlotHintInput.value;
  });

  builderStage.addEventListener('pointerdown', e => {
    const card = e.target.closest('.builder-card');
    if (!card || e.button !== 0 || builderDrag) return;
    const idx = Number(card.dataset.slotIdx);
    const pos = builderDraft.positions[idx];
    if (!pos) return;
    builderDraft.activeIdx = idx;
    const rect = builderStage.getBoundingClientRect();
    builderDrag = {
      id: e.pointerId,
      idx,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: pos.x,
      startY: pos.y,
      stageW: rect.width || 332,
      stageH: rect.height || 228,
      moved: false,
    };
    builderStage.setPointerCapture(e.pointerId);
    renderBuilderStageAndFields();
    const activeCard = builderStage.querySelector(`[data-slot-idx="${idx}"]`);
    activeCard?.classList.add('is-dragging');
  });

  builderStage.addEventListener('pointermove', e => {
    const d = builderDrag;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startClientX;
    const dy = e.clientY - d.startClientY;
    if (!d.moved && Math.hypot(dx, dy) > 4) d.moved = true;
    if (!d.moved) return;
    const target = pxToBuilderCoords(dx, dy, d.startX, d.startY, d.stageW, d.stageH);
    const snapped = UI.snapPosition(d.idx, target.x, target.y, builderDraft.positions);
    builderDraft.positions[d.idx].x = snapped.x;
    builderDraft.positions[d.idx].y = snapped.y;
    const card = builderStage.querySelector(`[data-slot-idx="${d.idx}"]`);
    if (card) {
      const m = builderCoordsToPx(snapped.x, snapped.y, d.stageW, d.stageH);
      card.style.transform = `translate3d(${(m.cx - m.cw / 2).toFixed(1)}px, ${(m.cy - m.ch / 2).toFixed(1)}px, 0)`;
    }
  });

  for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    builderStage.addEventListener(evt, e => {
      const d = builderDrag;
      if (!d || e.pointerId !== d.id) return;
      builderDrag = null;
      renderBuilderStageAndFields();
    });
  }

  btnSaveCustomSpread.addEventListener('click', () => {
    const count = builderDraft.positions.length;
    const name = builderNameInput.value.trim() || `我的${count}张牌阵`;
    const positions = builderDraft.positions.map((p, idx) => ({
      id: p.id || `p${idx + 1}`,
      name: (p.name || '').trim() || `牌位 ${idx + 1}`,
      hint: (p.hint || '').trim() || `第 ${idx + 1} 张牌想提示你什么？`,
      x: p.x,
      y: p.y,
      rot: 0,
    }));
    const saved = tryStore(() => UI.saveCustomSpread({ id: builderDraft.id, name, positions }, state.deckId));
    if (!saved) return;
    builderDraft.id = saved.id;
    builderDraft.name = saved.name;
    state.spreadId = saved.id;
    state.spreadSnapshot = saved;
    saveSession();
    state.subView = 'spreads';
    syncView();
  });

  // Keep all four edges of the scan visible, including the credit.
  function paintFace(frame, def, id) {
    const card = def.cards[id];
    const img = frame.querySelector('img');
    const url = def.cardImgUrl(id);
    if (img.getAttribute('src') !== url) img.src = url;
    img.alt = card.name;
    frame.classList.toggle('is-scan', !!card.playingCard);
  }

  // ---- 换牌组页 ----
  function renderDecksView() {
    const decks = UI.getVisibleDecks();
    deckList.replaceChildren();
    for (const d of decks) {
      const card = document.createElement('button');
      card.type = 'button';
      const selected = d.id === pendingDeckId;
      card.className = 'deck-choice-card' + (selected ? ' is-selected' : '');
      card.dataset.deck = d.id;
      card.setAttribute('aria-pressed', String(selected));
      card.innerHTML = `
        <span class="deck-samples" aria-hidden="true"></span>
        <span class="deck-choice-info">
          <span class="deck-choice-title">${d.name}</span>
          <span class="deck-choice-sub">${d.size} 张 · ${d.subtitle}</span>
          <span class="deck-choice-state">${selected ? '已选中' : '点一下选用'}</span>
        </span>
      `;
      card.addEventListener('click', () => {
        pendingDeckId = d.id;
        renderDecksView();
      });
      for (const id of d.samples) {
        const sample = document.createElement('span');
        sample.append(document.createElement('img'));
        paintFace(sample, d, id);
        card.querySelector('.deck-samples').append(sample);
      }
      deckList.appendChild(card);
    }
  }

  btnDecksBack.addEventListener('click', () => {
    state.subView = 'spreads';
    syncView();
  });
  btnConfirmDeck.addEventListener('click', () => {
    if (pendingDeckId && pendingDeckId !== state.deckId) {
      const question = questionInput.value;
      state.deckId = pendingDeckId;
      state.spreadId = activeDeckDef().spreads[0].id;
      catalogFilter = { category: '全部', query: '', selectedId: null, detailSlotIdx: 0 };
      builderDraft = { id: null, name: '', positions: UI.createDefaultCustomPositions(3), activeIdx: 0 };
      startFreshSession();
      state.question = questionInput.value = question;
      state.subView = 'spreads';
      saveSession();
      syncView();
    } else {
      state.subView = 'spreads';
      syncView();
    }
  });

  function syncView() {
    const p = state.phase;
    const sub = p === 'open' ? state.subView : 'open';
    const mix = p === 'overhand' && state.shuffleMode === 'mix';
    const table = mix || p === 'cut';
    stopDemo();
    const steps = byId('steps');
    steps.hidden = btnReset.hidden = p === 'open';
    const current = p === 'overhand' ? 0 : p === 'cut' ? 1 : 2;
    Array.from(steps.children).forEach((step,i) => {
      if (i === current) step.setAttribute('aria-current','step');
      else step.removeAttribute('aria-current');
    });
    atlasShell.classList.toggle('is-dawn-lit', p === 'revealed');
    atlasShell.classList.toggle('on-table',table);
    window.__tarotSceneFx?.setPhase(p, table);
    viewOpen.hidden = p !== 'open' || sub !== 'open';
    viewSpreads.hidden = p !== 'open' || sub !== 'spreads';
    viewCatalog.hidden = p !== 'open' || sub !== 'catalog';
    viewBuilder.hidden = p !== 'open' || sub !== 'builder';
    viewDecks.hidden = p !== 'open' || sub !== 'decks';
    viewOverhand.hidden = p !== 'overhand';
    viewCut.hidden = p !== 'cut';
    viewTable.hidden = current !== 2 || p === 'open';
    ohArena.hidden = ohCtrlBar.hidden = mix;
    mixArena.hidden = !mix;
    viewTable.classList.toggle('is-card-settled', p === 'placed' || p === 'revealed');
    drawDock.hidden = p !== 'draw';
    tableFoot.hidden = p !== 'placed' && p !== 'revealed';
    btnFlipCard.hidden = p !== 'placed';
    btnNewReading.hidden = btnRelay.hidden = p !== 'revealed';

    if (!mix) teardownMix();
    if (p === 'open') {
      if (sub === 'open') {
        gatherOpenDeck(false);
        scheduleOpenNudge();
      } else if (sub === 'spreads') {
        renderSpreadsView();
      } else if (sub === 'catalog') {
        renderCatalogView();
      } else if (sub === 'builder') {
        renderBuilderView();
      } else if (sub === 'decks') {
        renderDecksView();
      }
    } else if (mix) {
      openMix(state.mixSnapshot);
      showDemo('mix',mixMount);
    } else if (p === 'overhand') {
      renderOhResting();
      syncOhControls();
      showDemo('wash',ohDeckCenter);
    } else if (p === 'cut') {
      showPiles();
      if (state.cut.sizes.length === 1 && !state.cut.done) showDemo('cut',cutArena.querySelector('.pile'));
    } else renderTableView();
  }

  // Houses in a tableau already include their number.
  function positionTitle(sp, idx) {
    const name = sp.positions[idx].name;
    return sp.id === 'lenormand-tableau' ? name : `${idx + 1}. ${name}`;
  }

  function renderDrawSpreadBanner() {
    const sp = activeSpread();
    const total = sp.positions.length;
    const isMulti = total > 1;
    viewTable.classList.toggle('is-multi-draw', isMulti);
    drawSpreadPreview.hidden = false;
    const idx = Math.min(state.placedCards.length, total - 1);
    const pos = sp.positions[idx];
    if (isMulti) {
      const placedSet = new Set(state.placedCards.map(c => c.positionId));
      drawSpreadMini.hidden = false;
      drawSpreadMini.innerHTML = UI.renderSpreadSvg(sp, {
        placedSet,
        activeIdx: idx,
      });
      drawTargetTitle.textContent = sp.id === 'lenormand-tableau'
        ? `${sp.name} · ${pos.name}（${idx + 1}/${total}）`
        : `${sp.name} · 第 ${idx + 1}/${total} 张：${pos.name}`;
      drawTargetHint.textContent = pos.hint;
    } else {
      drawSpreadMini.hidden = true;
      drawTargetTitle.textContent = `${sp.name} · ${pos.name}`;
      drawTargetHint.textContent = pos.hint;
    }
  }

  function renderTableView() {
    const p = state.phase;
    const sp = activeSpread();
    const single = isSingleSpread();

    if (p === 'draw') {
      renderDrawSpreadBanner();
      setupFan();
      if (!state.drawDraft && state.placedCards.length === 0) showDemo('fan', fan);
      readingAltar.hidden = false;
      multiAltar.hidden = true;
      return;
    }

    stopFanInertia();
    viewTable.classList.remove('is-multi-draw');

    if (single) {
      readingAltar.hidden = false;
      multiAltar.hidden = true;
      const hasPlaced = p === 'placed' || p === 'revealed';
      slotEmptyMark.hidden = hasPlaced;
      cardSlotBtn.hidden = !hasPlaced;
      placedPrompt.hidden = p !== 'placed';
      cardSlotBtn.classList.toggle('is-revealed', p === 'revealed');
      btnFlipCard.textContent = '翻开这张牌';

      if (p === 'placed' || (p === 'revealed' && !faceImg.getAttribute('src'))) prepareFace();

      if (p === 'revealed' && state.revealedInfo) {
        const info = state.revealedInfo;
        const card = activeDeckDef().cards[info.cardId];
        faceImg.alt = card?.name || '';
        readingPanel.hidden = false;
        if (card) {
          readingTitle.textContent = [card.name, card.playingCard].filter(Boolean).join(' · ');
          readingOrient.textContent = activeDeckDef().reversals === false ? '' : (info.reversed ? '逆位' : '正位');
          readingEn.textContent = card.nameEn || '';
          readingEn.parentElement.hidden = !activeDeckDef().reversals;
          const { keywords, meaning } = UI.faceMeaning(activeDeckDef(), info);
          readingKeywords.textContent = keywords.join(' · ');
          readingLine.textContent = breakLine(meaning);
        }
      } else {
        readingPanel.scrollTop = 0;
        readingPanel.hidden = true;
      }
    } else {
      readingAltar.hidden = true;
      multiAltar.hidden = false;
      renderMultiTable(sp);
    }
  }

  // ---- 开场 -> 叠洗 -> 抽牌 ----
  questionInput.addEventListener('input', () => {
    state.question = questionInput.value;
    saveSession();
  });

  btnOpenSpreads.addEventListener('click', async () => {
    if (openEntering) return;
    openEntering = true;
    if ((openState === 'spread' || openLifted >= 0 || openSpread > OPEN_STACK_P + 0.02) && !isReducedMotion()) {
      gatherOpenDeck(true);
      await new Promise(r => setTimeout(r, 220));
    } else {
      gatherOpenDeck(false);
    }
    state.question = questionInput.value.trim();
    state.subView = 'spreads';
    saveSession();
    openEntering = false;
    syncView();
  });

  btnEnterShuffle.addEventListener('click', () => {
    const sp = UI.findSpreadById(state.spreadId, state.deckId);
    state.spreadId = sp.id;
    state.spreadSnapshot = sp;
    state.placedCards = [];
    state.revealedCards = {};
    state.focusedSlotIdx = 0;
    state.placedBackId = null;
    state.revealedInfo = null;
    state.question = questionInput.value.trim();
    state.phase = 'overhand';
    state.subView = 'open';
    state.shuffleMode = 'overhand';
    saveSession();
    syncView();
  });

  btnReset.addEventListener('click', startFreshSession);
  btnNewReading.addEventListener('click', startFreshSession);

  // ---- 把这一局写成一段字，交给 AI 接着解 ----
  function relayText() {
    const sp = activeSpread();
    const def = activeDeckDef();
    const q = state.question.trim();
    const rows = sp.positions.map((pos, i) => {
      const rev = state.revealedCards[state.placedCards[i]?.backId];
      if (!rev) return '';
      const card = def.cards[rev.cardId];
      const orient = def.reversals === false ? '' : rev.reversed ? '（逆位）' : '（正位）';
      return `${positionTitle(sp, i)}：${card.name}${orient}${pos.hint ? `｜${pos.hint}` : ''}`;
    }).filter(Boolean);
    return [
      '我抽了一把牌，帮我解一下，直说就好。',
      q ? `我想问：${q}` : '我没写问题，你先看牌说说。',
      `${def.name} · 牌阵：${sp.name}`,
      '',
      ...rows,
    ].join('\n');
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const box = document.createElement('textarea');
      box.value = text;
      box.readOnly = true;
      box.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(box);
      box.select();
      const ok = document.execCommand('copy');
      box.remove();
      return ok;
    }
  }

  let relayTimer = 0;
  function relaySay(words) {
    btnRelay.textContent = words;
    clearTimeout(relayTimer);
    relayTimer = setTimeout(() => { btnRelay.textContent = '转给 AI 解'; }, 2200);
  }

  btnRelay.addEventListener('click', async () => {
    const text = relayText();
    const copy = async () => relaySay(await copyText(text) ? '已复制，去粘贴' : '没复制上，截图吧');
    if (window.__tarotRelay) window.__tarotRelay(text, copy);
    else await copy();
  });

  // ---- 抽牌逻辑：牌顶 / 报数 / 弧形摊开选牌（与开场同款弧线，弧顶朝上、每张 >= 78px、一屏 9~11 张、左右划带惯性） ----
  let drawBusy = false;

  const fan = byId('fan');
  const fanArc = byId('fanArc');

  const fanConfirm = byId('fanConfirm');
  let fanDrag = null;
  let fanSelected = -1;
  let fanCards = [];
  let fanScroll = 0;
  let fanVelocity = 0;
  let fanRaf = 0;
  let fanPaintPending = false;
  let lastFanBoxes = [];
  let lifted = null;
  const LIFT_HOLD_MS = 230;
  const LIFT_DRAW_PX = 64;
  const fanPrompt = byId('drawDeckMeta');
  const FAN_HINT = fanPrompt.textContent;

  const FAN_R = 460;
  const FAN_STEP_DEG = 5.8;
  const FAN_CARD_W = 82;
  const FAN_CARD_H = 151;
  const FAN_LIFT_SCALE = 1.13;

  function fanViewportSize() {
    return {
      w: fan.clientWidth || 361,
      h: fan.clientHeight || 274,
    };
  }

  function fanCardPose(i, scrollPos, isSelected, fanW, fanH) {
    const offset = i - scrollPos;
    const angle = offset * FAN_STEP_DEG;
    const rad = (angle * Math.PI) / 180;
    const x = fanW / 2 + FAN_R * Math.sin(rad);
    const arcDrop = FAN_R * (1 - Math.cos(Math.min(Math.abs(rad), 1.35))) * 0.65;
    const baseY = fanH - FAN_CARD_H / 2 - 48;
    const liftY = isSelected ? -24 : 0;
    const y = baseY + arcDrop + liftY;
    const scale = isSelected ? FAN_LIFT_SCALE : 1.0;
    return {
      x,
      y,
      angle,
      scale,
      w: FAN_CARD_W * scale,
      h: FAN_CARD_H * scale,
    };
  }

  function scheduleFanPaint() {
    if (fanPaintPending) return;
    fanPaintPending = true;
    requestAnimationFrame(() => {
      fanPaintPending = false;
      paintFan();
    });
  }

  function paintFan() {
    const { w: fanW, h: fanH } = fanViewportSize();
    const dpr = Math.min(1.25, window.devicePixelRatio || 1);
    const targetW = Math.round(fanW * dpr);
    const targetH = Math.round(fanH * dpr);
    if (fanArc.width !== targetW || fanArc.height !== targetH) {
      fanArc.width = targetW;
      fanArc.height = targetH;
    }
    const ctx = fanArc.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, fanW, fanH);

    const n = fanCards.length;
    if (!n) return;

    // Only the visible arc participates in painting and hit testing.
    const items = [];
    const first = Math.max(0, Math.ceil(fanScroll - 7.5));
    const last = Math.min(n - 1, Math.floor(fanScroll + 7.5));
    for (let i = first; i <= last; i++) {
      if (i === fanSelected || i === lifted?.i) continue;
      const pose = fanCardPose(i, fanScroll, false, fanW, fanH);
      if (pose.x < -95 || pose.x > fanW + 95) continue;
      items.push({i, isSel:false, ...pose});
    }
    if (fanSelected >= first && fanSelected <= last && fanSelected !== lifted?.i) {
      items.push({i:fanSelected, isSel:true, ...fanCardPose(fanSelected, fanScroll, true, fanW, fanH)});
    }

    const cachedReady = !!backCardCanvas && !!backCardSelCanvas;
    const rawReady = backImg.complete && backImg.naturalWidth > 0;

    for (const item of items) {
      const { x, y, w, h, angle, isSel } = item;
      const radians = angle * Math.PI / 180;
      const cos = dpr * Math.cos(radians), sin = dpr * Math.sin(radians);
      ctx.setTransform(cos, sin, -sin, cos, x*dpr, y*dpr);

      if (cachedReady) {
        const tex = isSel ? backCardSelCanvas : backCardCanvas;
        const padW = (BACK_CACHE_PAD / BACK_CACHE_W) * w;
        const padH = (BACK_CACHE_PAD / BACK_CACHE_H) * h;
        ctx.drawImage(tex, -w / 2 - padW, -h / 2 - padH, w + padW * 2, h + padH * 2);
      } else if (rawReady) {
        ctx.drawImage(backImg, -w / 2, -h / 2, w, h);
      } else {
        ctx.fillStyle = isDay() ? '#f3ead7' : '#0b0d18';
        ctx.fillRect(-w / 2, -h / 2, w, h);
      }
    }
    lastFanBoxes = items;
    const number = centerCardIndex() + 1;
    if (fanSelected < 0 && drawNumInput.valueAsNumber !== number && document.activeElement !== drawNumInput) {
      drawNumInput.value = number;
    }
  }

  // Pause the blended smoke and flames while fingers or inertia move the fan.
  let resumeLights;
  function setPanning(active) {
    clearTimeout(resumeLights);
    if (active) atlasShell.classList.add('is-panning');
    else resumeLights = setTimeout(() => atlasShell.classList.remove('is-panning'), 160);
  }
  function stopFanInertia() {
    setPanning(false);
    if (fanRaf) {
      cancelAnimationFrame(fanRaf);
      fanRaf = 0;
    }
    fanVelocity = 0;
  }

  function startFanInertia() {
    if (fanRaf) cancelAnimationFrame(fanRaf);
    fanVelocity = clamp(fanVelocity, -20, 20);
    const maxIdx = Math.max(0, fanCards.length - 1);
    if (isReducedMotion()) {
      setPanning(false);
      fanScroll = clamp(fanScroll, 0, maxIdx);
      paintFan();
      return;
    }
    let lastT = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      fanScroll += fanVelocity * dt;
      fanVelocity *= Math.exp(-dt * 4.0);
      if (fanScroll < 0 || fanScroll > maxIdx) {
        const bound = clamp(fanScroll, 0, maxIdx);
        fanVelocity += (bound - fanScroll) * 32 * dt;
        fanVelocity *= Math.exp(-dt * 6.5);
        fanScroll += (bound - fanScroll) * Math.min(1, 10 * dt);
      }
      paintFan();
      const out = Math.abs(fanScroll - clamp(fanScroll, 0, maxIdx)) > 0.02;
      if (Math.abs(fanVelocity) > 0.08 || out) {
        fanRaf = requestAnimationFrame(tick);
      } else {
        fanScroll = clamp(fanScroll, 0, maxIdx);
        paintFan();
        fanRaf = 0;
        fanVelocity = 0;
        setPanning(false);
      }
    };
    fanRaf = requestAnimationFrame(tick);
  }

  function centerFanOn(i) {
    if (i < 0 || !fanCards.length) return;
    const target = clamp(i, 0, fanCards.length - 1);
    if (isReducedMotion()) {
      stopFanInertia();
      fanScroll = target;
      paintFan();
      return;
    }
    stopFanInertia();
    const startS = fanScroll;
    const diff = target - startS;
    if (Math.abs(diff) < 0.01) {
      fanScroll = target;
      paintFan();
      return;
    }
    const startT = performance.now();
    const dur = clamp(160 + Math.abs(diff) * 24, 180, 320);
    const step = (now) => {
      const t = clamp((now - startT) / dur, 0, 1);
      fanScroll = startS + diff * smoothstep(t);
      paintFan();
      if (t < 1) fanRaf = requestAnimationFrame(step);
      else {
        fanScroll = target;
        fanRaf = 0;
      }
    };
    fanRaf = requestAnimationFrame(step);
  }

  function centerCardIndex() {
    if (!fanCards.length) return -1;
    return clamp(Math.round(fanScroll), 0, fanCards.length - 1);
  }

  function highlightFan(i, recenter = false) {
    fanSelected = clamp(i,0,fanCards.length-1);
    state.drawDraft = String(fanSelected + 1);
    if (document.activeElement !== drawNumInput) drawNumInput.value = state.drawDraft;
    if (recenter) centerFanOn(fanSelected);
    else scheduleFanPaint();
    saveSession();
  }

  // 长按（或直接往上拽）把一张牌提在手里：跟着手指走，提够高松手就抽它，不够就放回扇里。
  function liftCard(d) {
    if (lifted || fanDrag !== d || drawBusy || state.phase !== 'draw') return;
    const i = d.hitIdx;
    const shell = atlasShell.getBoundingClientRect();
    const box = lastFanBoxes.find(b => b.i === i);
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'lifted-card';
    el.dataset.i = i;
    el.style.width = FAN_CARD_W + 'px';
    el.style.height = FAN_CARD_H + 'px';
    const home = { x: d.rect.left - shell.left + box.x, y: d.rect.top - shell.top + box.y, a: box.angle, s: box.w / FAN_CARD_W };
    lifted = { i, el, home, cur: { ...home }, to: null, raf: 0, last: performance.now(), done: null };
    d.lift = true;
    d.liftX = d.lastX;
    d.liftY = d.lastY;
    flightLayer.append(el);
    fanSelected = i;
    state.drawDraft = String(i + 1);
    if (document.activeElement !== drawNumInput) drawNumInput.value = i + 1;
    followLift(d);
    try { navigator.vibrate?.(12); } catch {}
    paintFan();
  }

  function followLift(d) {
    const L = lifted;
    const dx = d.lastX - d.liftX;
    const dy = d.lastY - d.liftY;
    const up = clamp(-dy / LIFT_DRAW_PX, 0, 1);
    L.ready = -dy >= LIFT_DRAW_PX;
    L.el.classList.toggle('is-ready', L.ready);
    fanPrompt.textContent = L.ready ? '松手，就是这张' : '往上提，不想要就放回去';
    L.to = { x: L.home.x + dx, y: L.home.y - 30 + Math.min(dy, 24), a: L.home.a * (1 - up) * .5, s: 1.2 + up * .14 };
    runLift();
  }

  function applyLift(L) {
    const { x, y, a, s } = L.cur;
    L.el.style.transform = `translate3d(${(x - FAN_CARD_W / 2).toFixed(1)}px,${(y - FAN_CARD_H / 2).toFixed(1)}px,0) rotate(${a.toFixed(2)}deg) scale(${s.toFixed(3)})`;
  }

  function runLift() {
    const L = lifted;
    if (isReducedMotion()) {
      Object.assign(L.cur, L.to);
      applyLift(L);
      L.done?.();
      return;
    }
    if (L.raf) return;
    L.last = performance.now();
    applyLift(L);
    const step = now => {
      const k = 1 - Math.exp(-Math.min(.05, Math.max(.001, (now - L.last) / 1000)) * 24);
      L.last = now;
      let far = 0;
      for (const key of ['x', 'y', 'a', 's']) {
        const gap = L.to[key] - L.cur[key];
        L.cur[key] += gap * k;
        far = Math.max(far, Math.abs(gap) * (key === 's' ? 60 : 1));
      }
      applyLift(L);
      if (far > .4) L.raf = requestAnimationFrame(step);
      else { L.raf = 0; L.done?.(); }
    };
    L.raf = requestAnimationFrame(step);
  }

  function dropLift() {
    if (!lifted) return;
    cancelAnimationFrame(lifted.raf);
    lifted.el.remove();
    lifted = null;
    fanPrompt.textContent = FAN_HINT;
  }

  function releaseLift(draw) {
    const L = lifted;
    if (draw && L.ready) {
      const shell = atlasShell.getBoundingClientRect();
      const { x, y, a, s } = L.cur;
      const w = FAN_CARD_W * s, h = FAN_CARD_H * s;
      drawBusy = true;
      const back = deck.pick(fanCards[L.i]);
      dropLift();
      placeDrawnBackId(back, { left: shell.left + x - w / 2, top: shell.top + y - h / 2, width: w, height: h }, a, w);
      return;
    }
    const { w, h } = fanViewportSize();
    const pose = fanCardPose(L.i, fanScroll, true, w, h);
    L.to = { x: L.home.x, y: L.home.y - 24, a: pose.angle, s: FAN_LIFT_SCALE };
    L.el.classList.remove('is-ready');
    fanPrompt.textContent = FAN_HINT;
    L.done = () => { if (lifted === L) { dropLift(); paintFan(); saveSession(); } };
    runLift();
  }

  function setupFan() {
    fanCards = deck.order();
    clearTimeout(fanDrag?.hold);
    fanDrag = null;
    dropLift();
    stopFanInertia();
    drawNumInput.max = Math.max(1, fanCards.length);
    fanSelected = state.drawDraft ? clamp(+state.drawDraft - 1, 0, Math.max(0, fanCards.length - 1)) : -1;
    fanScroll = fanSelected < 0 ? Math.min(5, Math.max(0, fanCards.length - 1)) : fanSelected;
    drawNumInput.value = fanScroll + 1;
    paintFan();
  }

  function pickFanCardAt(px, py) {
    for (let k = lastFanBoxes.length - 1; k >= 0; k--) {
      const item = lastFanBoxes[k];
      const dx = px - item.x;
      const dy = py - item.y;
      const rad = (-item.angle * Math.PI) / 180;
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
      if (Math.abs(lx) <= item.w * 0.54 && Math.abs(ly) <= item.h * 0.54) {
        return item.i;
      }
    }
    return -1;
  }

  function fanCoords(e) {
    const { left, top } = fanDrag.rect;
    return {
      x: e.clientX - left,
      y: e.clientY - top,
    };
  }

  fan.addEventListener('pointerdown', e => {
    if (fanDrag || drawBusy || e.button !== 0) return;
    if (lifted) { dropLift(); paintFan(); }
    const hitPre = window.__tarotSceneFx?.hitTest(e.clientX, e.clientY);
    if (!isDay() && hitPre && hitPre.type === 'candle') return;
    stopFanInertia();
    setPanning(true);
    const rect = fan.getBoundingClientRect();
    fanDrag = {
      id: e.pointerId,
      rect,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      moved: false,
      hitIdx: -1,
    };
    const { x, y } = fanCoords(e);
    const d = fanDrag;
    d.hitIdx = pickFanCardAt(x, y);
    if (d.hitIdx >= 0) d.hold = setTimeout(liftCard, LIFT_HOLD_MS, d);
    fan.setPointerCapture(e.pointerId);
  });
  fan.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  fan.addEventListener('contextmenu', e => e.preventDefault());
  fan.addEventListener('pointermove', e => {
    if (fanDrag?.id !== e.pointerId) return;
    if (fanDrag.lift) {
      fanDrag.lastX = e.clientX;
      fanDrag.lastY = e.clientY;
      if (lifted) followLift(fanDrag);
      return;
    }
    const dxTotal = e.clientX - fanDrag.startX;
    const dyTotal = e.clientY - fanDrag.startY;
    if (!fanDrag.moved && Math.hypot(dxTotal, dyTotal) > 8) {
      clearTimeout(fanDrag.hold);
      if (fanDrag.hitIdx >= 0 && -dyTotal > Math.abs(dxTotal) * 1.3) {
        fanDrag.lastX = e.clientX;
        fanDrag.lastY = e.clientY;
        liftCard(fanDrag);
        return;
      }
      fanDrag.moved = true;
      fanSelected = -1;
      state.drawDraft = '';
    }
    if (fanDrag.moved) {
      const now = performance.now();
      const dx = e.clientX - fanDrag.lastX;
      const dt = Math.max(0.004, (now - fanDrag.lastT) / 1000);
      const maxIdx = Math.max(0, fanCards.length - 1);
      const stepPerPx = 1 / 46;
      const rawStep = -dx * stepPerPx;
      const factor = (fanScroll < 0 && rawStep < 0) || (fanScroll > maxIdx && rawStep > 0) ? 0.35 : 1;
      fanScroll += rawStep * factor;
      const instVel = (rawStep * factor) / dt;
      fanVelocity = fanVelocity * 0.5 + instVel * 0.5;
      fanDrag.lastX = e.clientX;
      fanDrag.lastT = now;
      scheduleFanPaint();
    }
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    fan.addEventListener(event, e => {
      if (fanDrag?.id !== e.pointerId) return;
      const d = fanDrag;
      fanDrag = null;
      clearTimeout(d.hold);
      if (d.lift) {
        setPanning(false);
        if (lifted) releaseLift(event === 'pointerup');
        return;
      }
      if (event !== 'pointerup') { setPanning(false); return; }
      if (d.moved) {
        if (performance.now() - d.lastT > 100) fanVelocity = 0;
        const maxIdx = Math.max(0, fanCards.length - 1);
        if (Math.abs(fanVelocity) > 0.25 || fanScroll < 0 || fanScroll > maxIdx) {
          startFanInertia();
        } else setPanning(false);
      } else {
        setPanning(false);
        const hit = d.hitIdx;
        if (hit >= 0) {
          if (hit === fanSelected) {
            drawFromFan();
          } else {
            highlightFan(hit, true);
          }
        }
      }
    });
  }

  function drawFromFan() {
    if (drawBusy || fanDrag || state.phase !== 'draw' || fanSelected < 0) return;
    stopFanInertia();
    drawBusy = true;
    const fRect = fan.getBoundingClientRect();
    const pose = fanCardPose(fanSelected, fanScroll, true, fRect.width || 361, fRect.height || 274);
    const rect = {
      left: fRect.left + pose.x - pose.w / 2,
      top: fRect.top + pose.y - pose.h / 2,
      width: pose.w,
      height: pose.h,
    };
    const back = deck.pick(fanCards[fanSelected]);
    placeDrawnBackId(back, rect, pose.angle, pose.w);
  }
  const drawOptions = byId('drawOptions');
  drawNumInput.required = true;
  drawNumInput.oninput = () => {
    if (drawNumInput.validity.valid) highlightFan(drawNumInput.valueAsNumber - 1, true);
  };
  drawNumInput.onkeydown = e => { if (e.key === 'Enter') fanConfirm.click(); };
  fanConfirm.onclick = () => {
    if (drawBusy || fanDrag || !drawNumInput.reportValidity()) return;
    fanSelected = drawNumInput.valueAsNumber - 1;
    drawFromFan();
  };
  for (const [name,step] of [['fanPrev',-1],['fanNext',1]]) {
    byId(name).onclick = () => highlightFan((fanSelected < 0 ? centerCardIndex() : fanSelected) + step,true);
  }
  byId('drawMore').onclick = () => drawOptions.showModal();
  btnDrawTop.onclick = () => {
    drawOptions.close();
    if (state.phase !== 'draw' || drawBusy) return;
    drawBusy = true;
    stopFanInertia();
    placeDrawnBackId(deck.drawTop(), fan.getBoundingClientRect(), 0, FAN_CARD_W);
  };
  btnDrawByNum.onclick = () => {
    drawOptions.close();
    drawNumInput.focus();
    drawNumInput.select();
  };

  function placeDrawnBackId(backId, fromRect, angle = 0, width = fromRect.width) {
    const sp = activeSpread();
    const positions = sp?.positions || [];
    const slotIdx = Math.min(state.placedCards.length, Math.max(0, positions.length - 1));
    const pos = positions[slotIdx] || { id: 'now', name: '此刻', hint: '' };
    deck.place(backId, pos.id);
    state.placedCards.push({ positionId: pos.id, backId });
    state.drawDraft = '';
    drawNumInput.value = '';

    if (state.placedCards.length < positions.length) {
      saveSession();
      renderDrawSpreadBanner();
      setupFan();
      const targetEl = drawSpreadMini.querySelector(`[data-slot-idx="${slotIdx}"]`) || drawSpreadMini;
      if (!isReducedMotion() && targetEl) {
        const shellRect = atlasShell.getBoundingClientRect();
        const toRect = targetEl.getBoundingClientRect();
        if (toRect.width > 0 && fromRect.width > 0) {
          const fly = document.createElement('div');
          fly.className = 'flying-card';
          fly.style.width = `${fromRect.width}px`;
          fly.style.height = `${fromRect.width * 1.75}px`;
          const img = document.createElement('img');
          img.src = activeBackTexture;
          img.alt = '';
          fly.appendChild(img);
          flightLayer.appendChild(fly);
          const cx0 = fromRect.left - shellRect.left;
          const cy0 = fromRect.top - shellRect.top;
          const cx1 = toRect.left - shellRect.left + toRect.width / 2 - fromRect.width / 2;
          const cy1 = toRect.top - shellRect.top + toRect.height / 2 - (fromRect.width * 1.75) / 2;
          fly.animate([
            { transform: `translate3d(${cx0}px,${cy0}px,0) rotate(${angle}deg) scale(1)`, opacity: 1 },
            { transform: `translate3d(${cx1}px,${cy1}px,0) rotate(0deg) scale(0.24)`, opacity: 0.7 },
          ], { duration: 240, easing: 'cubic-bezier(.2,.75,.25,1)' }).onfinish = () => fly.remove();
        }
      }
      drawBusy = false;
      return;
    }

    if (positions.length === 1) {
      state.placedBackId = backId;
    } else {
      state.placedBackId = state.placedCards[0]?.backId || backId;
    }
    state.focusedSlotIdx = 0;
    state.phase = 'placed';
    saveSession();
    syncView();
    const current = deck;
    if (!isReducedMotion()) {
      const targetEl = positions.length === 1
        ? cardSlotBtn
        : (spreadBoard.querySelector(`[data-slot-idx="${slotIdx}"]`) || spreadBoard);
      const to = targetEl.getBoundingClientRect();
      if (to.width > 0) {
        const dx = fromRect.left + fromRect.width / 2 - to.left - to.width / 2;
        const dy = fromRect.top + fromRect.height / 2 - to.top - to.height / 2;
        const scale = width / Math.max(to.width, 1);
        landing = targetEl.animate([
          { transform: `translate(${dx}px,${dy}px) rotate(${angle}deg) scale(${scale})` },
          { transform: 'scale(1)' },
        ], { duration: 300, easing: 'cubic-bezier(.2,.75,.25,1)' }).finished.catch(() => {});
      }
    }
    landing.then(() => {
      if (current !== deck) return;
      drawBusy = false;
    });
  }

  // ---- 多张摆牌、依次翻牌与牵连解读 ----
  function renderReadingSectionsHtml(reading, sp, deckDef, includeFocusHighlight) {
    const connHtml = reading.connections.map(c => `
      <div class="reading-link-card">
        <div class="reading-link-head">${c.kind} · ${UI.esc(c.title)}</div>
        <div class="reading-link-note">${UI.esc(c.note)}</div>
      </div>
    `).join('');

    const singleHtml = reading.singles.map(s => {
      const orient = deckDef.reversals ? (s.reversed ? '逆位' : '正位') : s.card?.playingCard || '';
      const cardName = s.card ? s.card.name : '未翻开';
      const focused = includeFocusHighlight && s.idx === state.focusedSlotIdx;
      return `
        <div class="reading-single-item${focused ? ' is-focused' : ''}" data-reading-idx="${s.idx}">
          <div class="reading-single-top">
            <span class="reading-single-name">${UI.esc(positionTitle(sp, s.idx))} · ${cardName}</span>
            <span class="reading-single-orient">${orient}</span>
          </div>
          <div class="reading-single-hint">问：${UI.esc(s.pos.hint)}</div>
          <div class="reading-single-hint">${s.keywords.join(' · ')}</div>
          <div class="reading-single-line">${s.line}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="reading-group">
        <div class="reading-sec-title">先看牌之间的牵连</div>
        ${connHtml}
      </div>
      <div class="reading-group">
        <div class="reading-sec-title">再看每一张牌</div>
        ${singleHtml}
      </div>
    `;
  }

  function renderMultiReadingPanel(sp) {
    const deckDef = activeDeckDef();
    const total = sp.positions.length;
    const revealedCount = state.placedCards.filter(c => !!state.revealedCards[c.backId]).length;
    multiSpreadName.textContent = `${sp.name} · ${total} 张`;
    multiSpreadProgress.textContent = `已翻 ${revealedCount}/${total}`;

    if (revealedCount < total) {
      btnFlipCard.textContent = `翻开下一张 (${revealedCount + 1}/${total})`;
      const nextIdx = sp.positions.findIndex((_, i) => {
        const p = state.placedCards[i];
        return p && !state.revealedCards[p.backId];
      });
      const focusIdx = clamp(state.focusedSlotIdx, 0, total - 1);
      const focusPlaced = state.placedCards[focusIdx];
      const focusRev = focusPlaced ? state.revealedCards[focusPlaced.backId] : null;
      const nextPos = sp.positions[Math.max(0, nextIdx)];

      let promptHtml = '';
      if (focusRev && deckDef.cards[focusRev.cardId]) {
        const c = deckDef.cards[focusRev.cardId];
        const orient = deckDef.reversals === false ? '' : (focusRev.reversed ? ' · 逆位' : ' · 正位');
        promptHtml = `
          <div class="multi-prompt-row">
            <span class="multi-prompt-text"><strong>${UI.esc(positionTitle(sp, focusIdx))} · ${c.name}${orient}</strong>：${UI.faceMeaning(deckDef, focusRev).keywords.join(' · ')}</span>
            <button class="mini-action-btn" type="button" id="btnQuickZoom">看大图</button>
            ${sp.id === 'lenormand-tableau' && total - revealedCount >= 2 ? '<button class="more" type="button" id="btnFlipAll">全部翻开</button>' : ''}
          </div>
        `;
      } else {
        promptHtml = `
          <div class="multi-prompt-row">
            <span class="multi-prompt-text">点牌背或下方按钮翻开第 ${nextIdx + 1} 张「${UI.esc(nextPos.name)}」：${UI.esc(nextPos.hint)}</span>
            ${total - revealedCount >= 2 ? '<button class="more" type="button" id="btnFlipAll">全部翻开</button>' : ''}
          </div>
        `;
      }
      multiReadingPanel.innerHTML = promptHtml;
      byId('btnFlipAll')?.addEventListener('click', flipAllMultiCards);
      byId('btnQuickZoom')?.addEventListener('click', () => {
        if (focusRev) openZoomModalForInfo(focusRev, sp.positions[focusIdx]);
      });
      return;
    }

    const reading = UI.buildSpreadReading(sp, state.placedCards, state.revealedCards, deckDef);
    multiReadingPanel.innerHTML = `
      <div class="multi-reading-toolbar">
        <span class="reading-sec-title">${sp.id === 'lenormand-tableau' ? '点一张牌，放大看邻牌' : '已全部翻开 · 解读'}</span>
        <button class="mini-action-btn" type="button" id="btnExpandReading">展开解读</button>
      </div>
      ${renderReadingSectionsHtml(reading, sp, deckDef, true)}
    `;

    byId('btnExpandReading')?.addEventListener('click', () => {
      fullReadingTitle.textContent = '牌阵完整解读';
      fullReadingBody.innerHTML = renderReadingSectionsHtml(reading, sp, deckDef, false);
      fullReadingBody.querySelectorAll('[data-reading-idx]').forEach(row => {
        row.addEventListener('click', () => {
          const idx = Number(row.dataset.readingIdx);
          const placed = state.placedCards[idx];
          const rev = placed ? state.revealedCards[placed.backId] : null;
          if (rev) openZoomModalForInfo(rev, sp.positions[idx]);
        });
      });
      fullReadingSheet.hidden = false;
    });

    multiReadingPanel.querySelectorAll('[data-reading-idx]').forEach(row => {
      row.addEventListener('click', () => {
        const idx = Number(row.dataset.readingIdx);
        const already = state.focusedSlotIdx === idx || sp.id === 'lenormand-tableau';
        state.focusedSlotIdx = idx;
        syncMultiSlotsState(sp);
        if (already) {
          const placed = state.placedCards[idx];
          const rev = placed ? state.revealedCards[placed.backId] : null;
          if (rev) openZoomModalForInfo(rev, sp.positions[idx]);
        }
      });
    });
  }

  function syncMultiSlotsState(sp) {
    const deckDef = activeDeckDef();
    const btns = spreadBoard.querySelectorAll('.spread-slot-btn');
    btns.forEach(btn => {
      const idx = Number(btn.dataset.slotIdx);
      const placed = state.placedCards[idx];
      const pos = sp.positions[idx];
      const rev = placed ? state.revealedCards[placed.backId] : null;
      const isRev = !!rev;
      btn.classList.toggle('is-revealed', isRev);
      btn.classList.toggle('is-focused', idx === state.focusedSlotIdx);
      const front = btn.querySelector('.card-front-face');
      if (front && rev) {
        const card = deckDef.cards[rev.cardId];
        front.classList.toggle('is-reversed', deckDef.reversals !== false && !!rev.reversed);
        paintFace(front, deckDef, rev.cardId);
        if (card.playingCard) btn.querySelector('.spread-slot-tag').textContent = card.name;
        btn.setAttribute('aria-label', `${pos.name}：${card?.name || ''}`);
      } else if (pos) {
        btn.setAttribute('aria-label', `翻开第 ${idx + 1} 张 ${pos.name}`);
      }
    });
    renderMultiReadingPanel(sp);
  }

  function renderMultiTable(sp) {
    spreadBoard.classList.toggle('is-tableau', sp.id === 'lenormand-tableau');
    const stageW = spreadBoardStage.clientWidth || 340;
    const stageH = spreadBoardStage.clientHeight || 360;
    const deckDef = activeDeckDef();
    const boardKey = `${sp.id}|${sp.positions.length}|${stageW}x${stageH}|${deckDef.id}`;

    if (spreadBoard.dataset.boardKey !== boardKey) {
      const layout = UI.computeSpreadLayout(sp.positions, stageW, stageH, {
        minCw: sp.id === 'lenormand-tableau' ? 1 : 42,
        maxCw: 108,
        padX: 8,
        padY: 8,
      });
      spreadBoard.dataset.boardKey = boardKey;
      spreadBoard.style.width = `${layout.totalW.toFixed(1)}px`;
      spreadBoard.style.height = `${layout.totalH.toFixed(1)}px`;
      spreadBoard.replaceChildren();

      // 检查哪些竖放牌下面压着横放交叉牌，自动把标签放在露出来的顶端
      const crossItems = layout.items.filter(it => it.rot === 90);
      const overlapsRect = (a, b) => a.left < b.left + b.width && b.left < a.left + a.width
        && a.top < b.top + b.height && b.top < a.top + a.height;

      for (const item of layout.items) {
        const underCross = item.rot === 0 && crossItems.some(c => overlapsRect(item, c));
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'spread-slot-btn'
          + (item.rot === 90 ? ' is-cross-slot' : '')
          + (underCross ? ' is-under-cross' : '');
        btn.dataset.slotIdx = String(item.idx);
        btn.style.left = `${item.left.toFixed(1)}px`;
        btn.style.top = `${item.top.toFixed(1)}px`;
        btn.style.width = `${item.width.toFixed(1)}px`;
        btn.style.height = `${item.height.toFixed(1)}px`;

        const imgCls = item.rot === 90 ? 'spread-rot-art' : '';
        const imgStyle = item.rot === 90
          ? ` style="width:${layout.cw.toFixed(1)}px;height:${layout.ch.toFixed(1)}px;"`
          : '';
        btn.innerHTML = `
          <span class="card-flipper">
            <span class="card-face card-back-face"><img class="${imgCls}"${imgStyle} src="${activeBackTexture}" alt="" draggable="false"></span>
            <span class="card-thickness" aria-hidden="true"></span>
            <span class="card-face card-front-face"><img class="${imgCls}"${imgStyle} alt="" decoding="async"></span>
          </span>
          <span class="spread-slot-tag">${item.idx + 1}${sp.id === 'lenormand-tableau' ? '' : ' ' + UI.esc(item.pos.name)}</span>
        `;
        btn.addEventListener('click', () => {
          const placed = state.placedCards[item.idx];
          if (!placed) return;
          if (!state.revealedCards[placed.backId]) {
            flipMultiCard(item.idx);
          } else {
            const already = state.focusedSlotIdx === item.idx || sp.id === 'lenormand-tableau';
            state.focusedSlotIdx = item.idx;
            syncMultiSlotsState(sp);
            if (already) {
              openZoomModalForInfo(state.revealedCards[placed.backId], item.pos);
            }
          }
        });
        spreadBoard.appendChild(btn);
      }
    }

    syncMultiSlotsState(sp);
  }

  async function flipMultiCard(slotIdx) {
    if (state.phase !== 'placed' || flipBusy) return;
    const sp = activeSpread();
    const placed = state.placedCards[slotIdx];
    if (!placed || state.revealedCards[placed.backId]) return;
    const current = deck;
    flipBusy = true;
    await landing;
    if (current !== deck) return;

    const rev = deck.reveal(placed.backId);
    state.revealedCards[placed.backId] = rev;
    state.focusedSlotIdx = slotIdx;

    const allDone = state.placedCards.every(c => !!state.revealedCards[c.backId]);
    if (allDone) state.phase = 'revealed';
    saveSession();

    syncMultiSlotsState(sp);
    if (allDone) {
      atlasShell.classList.add('is-dawn-lit');
      tableFoot.hidden = false;
      btnFlipCard.hidden = true;
      btnNewReading.hidden = btnRelay.hidden = false;
    }
    flipBusy = false;
  }

  async function flipAllMultiCards() {
    if (state.phase !== 'placed' || flipBusy) return;
    const sp = activeSpread();
    const current = deck;
    flipBusy = true;
    await landing;
    if (current !== deck) return;
    for (let i = 0; i < state.placedCards.length; i++) {
      const placed = state.placedCards[i];
      if (!state.revealedCards[placed.backId]) {
        state.revealedCards[placed.backId] = deck.reveal(placed.backId);
      }
    }
    state.phase = 'revealed';
    saveSession();
    syncView();
    flipBusy = false;
  }

  btnCloseFullReading.addEventListener('click', () => {
    fullReadingSheet.hidden = true;
  });

  // ---- 翻开与放大 ----
  const faceImg = slotFrontFace.querySelector('img');
  let faceReady = Promise.resolve();
  let landing = Promise.resolve();
  let flipBusy = false;
  function prepareFace() {
    const face = deck.snapshot().cardsByBack[state.placedBackId];
    const deckDef = activeDeckDef();
    slotFrontFace.classList.toggle('is-reversed', deckDef.reversals !== false && face.reversed);
    paintFace(slotFrontFace, deckDef, face.cardId);
    faceImg.alt = '';
    faceReady = faceImg.decode().then(() => true, () => false);
  }

  async function flipPlacedCard() {
    if (state.phase !== 'placed' || flipBusy) return;
    if (!isSingleSpread()) {
      const sp = activeSpread();
      const nextIdx = sp.positions.findIndex((_, i) => {
        const p = state.placedCards[i];
        return p && !state.revealedCards[p.backId];
      });
      if (nextIdx >= 0) await flipMultiCard(nextIdx);
      return;
    }
    if (!state.placedBackId) return;
    const current = deck;
    flipBusy = true;
    const [decoded] = await Promise.all([faceReady, landing]);
    if (current !== deck) return;
    if (!decoded) {
      flipBusy = false;
      placedPrompt.textContent = '牌面未加载，轻点重试';
      prepareFace();
      return;
    }
    state.revealedInfo = deck.reveal(state.placedBackId);
    state.revealedCards[state.placedBackId] = state.revealedInfo;
    state.phase = 'revealed';
    saveSession();
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    cardSlotBtn.classList.add('is-revealed');
    if (!isReducedMotion()) {
      await Promise.allSettled(byId('cardFlipper').getAnimations().map(a => a.finished));
      if (current !== deck) return;
      slotFrame.classList.add('is-shining');
      syncView();
      await pause(560);
      if (current !== deck) return;
      slotFrame.classList.remove('is-shining');
    } else {
      syncView();
    }
    flipBusy = false;
  }

  cardSlotBtn.addEventListener('click', () => {
    if (state.phase === 'placed') {
      flipPlacedCard();
    } else if (state.phase === 'revealed' && !flipBusy) {
      openZoomModal();
    }
  });
  btnFlipCard.addEventListener('click', flipPlacedCard);

  function openZoomModalForInfo(info, pos = null) {
    if (!info) return;
    const deckDef = activeDeckDef();
    const card = deckDef.cards[info.cardId];
    if (!card) return;
    const isRev = deckDef.reversals !== false && !!info.reversed;
    zoomArt.classList.toggle('is-reversed', isRev);
    zoomArt.replaceChildren(document.createElement('img'));
    paintFace(zoomArt, deckDef, info.cardId);
    const titlePrefix = pos ? `${pos.name} · ` : '';
    zoomTitle.textContent = titlePrefix + deckDef.faceTitle(card);
    zoomOrient.textContent = deckDef.reversals ? (isRev ? '逆位' : '正位') : '';
    zoomOrient.hidden = deckDef.reversals === false;
    zoomOrient.className = 'orient-tag ' + (isRev ? 'rev' : 'up');
    zoomEn.textContent = [card.nameEn || card.playingCard, deckDef.name].filter(Boolean).join(' · ');
    const { keywords, meaning } = UI.faceMeaning(deckDef, info);
    const posHint = pos?.hint ? `问：${pos.hint}\n` : '';
    zoomLine.textContent = `${posHint}${keywords.join(' · ')}\n${breakLine(meaning)}`;
    const sp = activeSpread();
    byId('lenNeighbors')?.remove();
    zoomBackdrop.classList.toggle('has-neighbors', sp.id === 'lenormand-tableau');
    if (sp.id === 'lenormand-tableau') {
      const index = sp.positions.indexOf(pos);
      const grid = document.createElement('div');
      grid.id = 'lenNeighbors';
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-label', '周围的牌，点按换到对应位置');
      for (const i of deckDef.neighborhood(sp, index)) {
        const placed = state.placedCards[i];
        const face = placed && state.revealedCards[placed.backId];
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.disabled = !face || i === index;
        cell.textContent = i === null ? '' : face ? deckDef.cards[face.cardId].name : '未翻';
        if (i === null) cell.style.visibility = 'hidden';
        if (i === index) cell.setAttribute('aria-current', 'true');
        cell.onclick = () => openZoomModalForInfo(face, sp.positions[i]);
        grid.append(cell);
      }
      zoomArt.after(grid);
      zoomEn.textContent = '点周围的名字看邻牌';
      zoomTitle.textContent = `${card.name} ${card.playingCard} · ${pos.name}`;
    }
    zoomBackdrop.hidden = false;
    zoomLine.parentElement.scrollTop = 0;
  }

  function openZoomModal() {
    openZoomModalForInfo(state.revealedInfo, activeSpread()?.positions?.[0] || null);
  }

  btnZoomClose.addEventListener('click', () => { zoomBackdrop.hidden = true; });
  zoomBackdrop.addEventListener('click', (e) => {
    if (e.target === zoomBackdrop) zoomBackdrop.hidden = true;
  });

  // ---- 对外暴露纯引擎与互动状态只读钩子（供自动化核对） ----
  window.__tarotInspect = () => ({
    phase: state.phase,
    subView: state.subView,
    spreadId: state.spreadId,
    spreadCount: activeSpread()?.positions?.length || 1,
    deckId: state.deckId,
    customSpreadsCount: UI.loadCustomSpreads(state.deckId).length,
    shuffleMode: state.shuffleMode,
    openPlay: { state: openState, spread: Number(openSpread.toFixed(3)), pan: Number(openPan.toFixed(2)), lifted: openLifted },
    shuffleDone: state.ohShuffleDone,
    peelLog: state.ohPeelLog.slice(),
    mix: { ...mixStatus, hasInstance: !!mixInstance },
    cut: state.cut && structuredClone(state.cut),
    remaining: deck ? deck.order() : [],
    piles: state.cut ? cutPiles() : null,
    fan: state.phase === 'draw' ? {
      scroll: Number(fanScroll.toFixed(3)),
      selected: fanSelected,
      total: fanCards.length,
      cardW: FAN_CARD_W,
      cardH: FAN_CARD_H,
      visibleBoxes: lastFanBoxes.map(b => ({ i: b.i, x: b.x, y: b.y, w: b.w, h: b.h, angle: b.angle })),
    } : null,
    placedCards: state.placedCards.map(p => ({ ...p })),
    revealedCards: structuredClone(state.revealedCards),
    spreadSlots: [...spreadBoard.querySelectorAll('.spread-slot-btn')].map(btn => {
      const r = btn.getBoundingClientRect();
      return {
        idx: Number(btn.dataset.slotIdx),
        revealed: btn.classList.contains('is-revealed'),
        focused: btn.classList.contains('is-focused'),
        left: Math.round(r.left), top: Math.round(r.top),
        width: Math.round(r.width), height: Math.round(r.height),
      };
    }),
    placedBackId: state.placedBackId,
    revealedInfo: state.revealedInfo ? { ...state.revealedInfo } : null,
    sceneFx: window.__tarotSceneFx ? window.__tarotSceneFx.getState() : null,
  });

  function setupBackgroundGestures(sceneFx) {
    if (!sceneFx) return;
    let bgPtr = null;
    atlasShell.addEventListener('pointerdown', e => {
      if (atlasShell.classList.contains('on-table') || bgPtr || e.button !== 0) return;
      if (state.phase === 'open' && state.subView !== 'open') return;
      if (e.target.closest('button, input, label, .open-card, .open-tabletop, .controls, dialog, .altar-tabletop, .multi-altar, .full-reading-sheet, .sub-page, .phase-foot, .zoom-backdrop, #cutArena, #mixMount, #fan, .draw-deck-btn, .oh-deck-center')) {
        return;
      }
      if (state.phase === 'draw') {
        const fRect = fan.getBoundingClientRect();
        if (e.clientY >= fRect.top + 38 && e.clientX >= fRect.left && e.clientX <= fRect.right) {
          return;
        }
      }
      const hit = sceneFx.hitTest(e.clientX, e.clientY);
      if (!hit && (state.phase === 'overhand' || state.phase === 'draw')) return;
      bgPtr = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastT: performance.now(), moved: false, hit };
    });

    atlasShell.addEventListener('pointermove', e => {
      const p = bgPtr;
      if (!p || e.pointerId !== p.id) return;
      const dxTotal = e.clientX - p.startX;
      const dyTotal = e.clientY - p.startY;
      if (!p.moved && Math.hypot(dxTotal, dyTotal) > 8) p.moved = true;
      if (!p.moved) return;
      if (state.phase === 'overhand' || state.phase === 'draw') {
        bgPtr = null; // 洗牌、抽牌时绝不抢拖动手势
        return;
      }
      if (p.hit?.type === 'curtain') {
        const now = performance.now();
        const dt = Math.max(0.008, (now - p.lastT) / 1000);
        const dx = e.clientX - p.lastX;
        sceneFx.nudgeCurtain(p.hit.idx, dx >= 0 ? -1 : 1, Math.min(2, Math.abs(dx) / (dt * 220)));
        p.lastX = e.clientX;
        p.lastT = now;
      } else {
        sceneFx.wipeMistAt(e.clientX, e.clientY);
      }
    });

    for (const evt of ['pointerup', 'pointercancel']) {
      atlasShell.addEventListener(evt, e => {
        const p = bgPtr;
        if (!p || e.pointerId !== p.id) return;
        bgPtr = null;
        if (evt === 'pointerup' && !p.moved && p.hit) {
          sceneFx.triggerTap(p.hit);
        }
      });
    }
  }

  function boot() {
    updateArt();
    document.addEventListener('tarotlight', updateArt);
    window.__tarotSceneFx = window.__tarotSceneFxInit ? window.__tarotSceneFxInit() : null;
    renderRestingStaticDecks();
    atlasShell.classList.add('just-loaded');
    restoreOrCreateSession();
    requestAnimationFrame(() => requestAnimationFrame(() => atlasShell.classList.remove('just-loaded')));
    window.addEventListener('load', () => setTimeout(() => {
      new Image().src = (isDay() ? 'img/day-' : 'img/') + 'table-bg.webp';
    }, 600));
    setupBackgroundGestures(window.__tarotSceneFx);
    new ResizeObserver(() => { if (state.phase === 'draw') scheduleFanPaint(); }).observe(fan);
    new ResizeObserver(() => {
      if ((state.phase === 'placed' || state.phase === 'revealed') && !isSingleSpread()) {
        renderMultiTable(activeSpread());
      }
    }).observe(spreadBoardStage);
    new ResizeObserver(() => {
      if (state.phase === 'open' && state.subView === 'builder') {
        renderBuilderStageAndFields();
      }
    }).observe(builderStage);
    window.addEventListener('pagehide', saveSession);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) saveSession();
    });
  }

  boot();
})();
