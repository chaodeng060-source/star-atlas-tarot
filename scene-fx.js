(() => {
  'use strict';

  const STAGE_W = 361;
  const STAGE_H = 642;
  const MAX_SKY_STARS = 18;
  const MAX_PETALS = 12;
  const MAX_SEEDS = 12;
  const MAX_MIST_WIPES = 10;
  const MAX_PUFFS = 8;

  const REDUCED_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isDay = () => document.documentElement.dataset.theme === 'day';
  const isReduced = () => REDUCED_MQ.matches;

  // 七支互不重叠的烛火坐标与热区（基于 361x642 舞台百分比）
  const CANDLES = [
    { id: 0, fx: 3.7, fy: 25.2, box: [0.0, 19.0, 8.5, 30.0], side: 'L' },
    { id: 1, fx: 13.1, fy: 30.9, box: [8.8, 25.5, 17.0, 32.0], side: 'L' },
    { id: 2, fx: 10.6, fy: 33.9, box: [6.8, 32.2, 15.3, 38.4], side: 'L' },
    { id: 3, fx: 4.2, fy: 55.3, box: [0.0, 49.8, 9.5, 59.5], side: 'L' },
    { id: 4, fx: 96.2, fy: 25.1, box: [91.5, 19.0, 100.0, 30.0], side: 'R' },
    { id: 5, fx: 88.1, fy: 32.1, box: [83.5, 27.5, 91.3, 36.8], side: 'R' },
    { id: 6, fx: 96.4, fy: 54.8, box: [91.5, 49.5, 100.0, 59.5], side: 'R' },
  ];

  // 三只木板星空里的星兽热区与实际像素贴合点阵（紧贴轮廓，留足周围纯星空点亮新星）
  const BEASTS = [
    {
      id: 0,
      box: [39.8, 21.2, 48.8, 28.0],
      nodes: [
        [42.2, 23.5], [44.3, 21.6], [47.2, 21.6], [46.7, 23.3],
        [44.4, 24.4], [42.0, 25.6], [41.7, 27.2], [44.5, 27.1], [46.9, 26.8],
      ],
    },
    {
      id: 1,
      box: [36.8, 29.8, 47.8, 36.6],
      nodes: [
        [40.9, 30.2], [43.5, 30.2], [47.3, 30.4], [43.3, 32.0],
        [41.2, 32.1], [37.6, 34.4], [40.6, 34.3], [43.4, 34.2],
        [46.5, 34.5], [37.5, 36.3], [44.7, 36.0], [46.7, 36.0],
      ],
    },
    {
      id: 2,
      box: [52.2, 31.8, 64.2, 38.2],
      nodes: [
        [52.6, 31.7], [56.0, 32.5], [59.4, 32.6], [63.5, 32.6],
        [56.8, 34.2], [52.8, 34.8], [59.5, 34.2], [62.9, 34.3],
        [53.4, 36.0], [56.5, 36.0], [59.9, 36.0], [62.9, 36.2],
        [52.6, 37.8], [55.4, 37.5], [60.8, 37.7], [63.1, 37.3],
      ],
    },
  ];

  // 月亮与两旁花枝、石榴热区（完全避开蜡烛与幕布）
  const MOON = { cx: 58.4, cy: 26.4, box: [53.0, 22.0, 63.8, 30.6] };
  const CURTAINS = [
    { id: 'L', box: [17.2, 21.5, 32.5, 61.0] },
    { id: 'R', box: [67.5, 21.5, 83.2, 61.0] },
  ];
  const FLOWERS = [
    { id: 'L1', box: [0.0, 39.0, 16.5, 49.4] },
    { id: 'L2', box: [9.8, 50.0, 16.6, 59.0] },
    { id: 'R1', box: [83.5, 37.2, 100.0, 49.0] },
  ];
  const POMEGRANATES = [
    { id: 'L', cx: 12.8, cy: 63.8, box: [5.0, 59.8, 20.5, 69.0] },
    { id: 'R', cx: 87.6, cy: 64.0, box: [79.8, 59.8, 95.5, 69.0] },
  ];

  function inBox(px, py, box) {
    return px >= box[0] && px <= box[2] && py >= box[1] && py <= box[3];
  }

  function inArchSky(px, py) {
    if (px < 33.0 || px > 67.0 || py < 19.0 || py > 54.5) return false;
    if (py < 30.0) {
      const dx = (px - 50.0) / 17.0;
      const dy = (30.0 - py) / 11.0;
      return dx * dx + dy * dy <= 1.04;
    }
    return true;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  // The four tapers and four overhead candles belong to separate scenes.
  function daylightCandles(anchor) {
    const shell = document.getElementById('atlasShell');
    const sets = [
      [[37,580,'#594436'],[97,651,'#ddcbb5'],[625,651,'#a28e78'],[686,580,'#624d3b']],
      [[97,72],[659,72],[97,1271],[659,1271]]
    ];
    return sets.map((points, table) => {
      const lights = document.createElement('div');
      lights.className = table ? 'sun-lights table-lights' : 'sun-lights arch-lights';
      (table ? shell : anchor).append(lights);
      return points.map(([x,y,tone], i) => {
        const el = document.createElement(table ? 'button' : 'span');
        el.className = 'sun-wick';
        el.style.left = x / (table ? 756 : 722) * 100 + '%';
        el.style.top = y / (table ? 1344 : 1284) * 100 + '%';
        if (tone) el.style.setProperty('--wall', tone);
        if (table) {
          el.type = 'button';
          el.setAttribute('aria-label','桌角蜡烛 ' + (i + 1));
          el.setAttribute('aria-pressed','true');
          el.onclick = () => toggle();
        }
        el.innerHTML = '<i></i><svg viewBox="0 0 20 60" aria-hidden="true"><path d="M10 60 C15 49 2 44 10 33 S17 17 8 3"/></svg>';
        lights.append(el);
        function toggle() {
          const off = el.classList.toggle('unlit');
          if (table) el.setAttribute('aria-pressed',String(!off));
        }
        return {el, toggle, x:x / 7.22, y:y / 12.84};
      });
    });
  }

  // Listen passively, even on the captured path of a card drag.
  // Feathers live on one small canvas; each is redrawn in thin columns so the vane bends as it rides the air.
  function featherBreeze(shell) {
    const sky = shell.querySelector('.plume-sky');
    if (!sky) return;
    const ctx = sky.getContext('2d');
    const art = {};
    for (const k of ['near', 'mid', 'mid-b', 'far']) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => { art[k] = img; if (isReduced()) draw(); };
      img.src = `img/feather-${k}.webp?v=11`;
    }
    const bench = document.createElement('canvas');
    const btx = bench.getContext('2d');
    // They fall along the two sides, in front of the pillars; the window and the deck stay clear.
    // size/swing/lift are px, bank is degrees at the ends of a swing, period is seconds per full swing.
    const specs = [
      { depth: 1.00, k: 'near', size: 80, from: [0.71, 0.04], to: [0.67, 0.42], yNorm: 0.34, fallDur: 22, swing: 16, lift: 6, bank: 11, period: 11.5, baseOp: 0.96, phase: 0.6, flip: false },
      { depth: 0.70, k: 'mid', size: 60, from: [0.29, 0.06], to: [0.32, 0.42], yNorm: 0.62, fallDur: 25, swing: 13, lift: 4, bank: 10, period: 10.4, baseOp: 0.94, phase: 2.6, flip: false },
      { depth: 0.60, k: 'mid-b', size: 52, from: [0.03, 0.10], to: [0.06, 0.42], yNorm: 0.16, fallDur: 27, swing: 9, lift: 4, bank: 10, period: 10.9, baseOp: 0.92, phase: 4.4, flip: false },
      { depth: 0.40, k: 'far', size: 40, from: [0.97, 0.08], to: [0.94, 0.41], yNorm: 0.78, fallDur: 31, swing: 8, lift: 3, bank: 9, period: 12.0, baseOp: 0.84, phase: 5.5, flip: false },
      { depth: 0.30, k: 'far', size: 32, from: [0.25, 0.04], to: [0.28, 0.33], yNorm: 0.1, fallDur: 33, swing: 8, lift: 2, bank: 9, period: 11.2, baseOp: 0.76, phase: 1.5, flip: true },
    ];
    const feathers = specs.map((cfg) => {
      return {
        ...cfg,
        simT: cfg.phase * 1.4,
        windX: 0, windY: 0, windVx: 0, windVy: 0,
        windSpin: 0, windSpinVel: 0,
        px: 0, py: 0,
      };
    });

    let shellW = shell.clientWidth || 390;
    let shellH = shell.clientHeight || 844;
    let shellLeft = 0;
    let shellTop = 0;
    const syncRect = () => {
      const r = shell.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        shellW = r.width; shellH = r.height; shellLeft = r.left; shellTop = r.top;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(shellW * dpr), h = Math.round(shellH * 0.56 * dpr);
        if (sky.width !== w || sky.height !== h) { sky.width = w; sky.height = h; }
      }
    };
    syncRect();
    new ResizeObserver(() => { syncRect(); if (isReduced()) draw(); }).observe(shell);

    function applyPose(f) {
      const a = f.simT * 2 * Math.PI / f.period + f.phase;
      const slow = f.simT * 0.23 + f.phase * 2.1;
      const s = Math.sin(a);
      // No two rocks are the same width.
      const wide = 0.80 + 0.20 * Math.sin(slow);
      const px = (f.from[0] + (f.to[0] - f.from[0]) * f.yNorm) * shellW + f.swing * wide * s + f.windX;
      const py = (f.from[1] + (f.to[1] - f.from[1]) * f.yNorm) * shellH - f.lift * wide * s * s + f.windY;
      f.px = px;
      f.py = py;

      // Bank with the arc: level at the low point, outer edge raised at each end.
      f.rot = (-f.bank * wide * s + 2 * Math.sin(slow * 0.6) + clamp(f.windVx * 0.18, -28, 28)) * Math.PI / 180;
      // One slow breath of the vane, no ripple.
      f.cup = 0.012 + 0.022 * Math.cos(a) + clamp(Math.abs(f.windVx) * 0.0007, 0, 0.10);
      f.squash = 0.93 + 0.05 * Math.cos(a * 0.5 + f.phase) - clamp(Math.abs(f.windSpin) * 0.25, 0, 0.18);

      const tIn = clamp(f.yNorm / 0.18, 0, 1);
      const tOut = clamp((1 - f.yNorm) / 0.24, 0, 1);
      f.op = f.baseOp * tIn * tIn * (3 - 2 * tIn) * tOut * tOut * (3 - 2 * tOut);
    }

    function draw() {
      const dpr = sky.width / shellW;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, sky.width, sky.height);
      ctx.globalCompositeOperation = 'source-over';
      for (let i = feathers.length - 1; i >= 0; i--) {
        const f = feathers[i];
        const img = art[f.k];
        if (!img || f.op < 0.01) continue;
        const S = Math.round(f.size * dpr), H = Math.round(S * 1.24), pad = (H - S) / 2;
        if (bench.width < S || bench.height < H) { bench.width = Math.max(bench.width, S); bench.height = Math.max(bench.height, H); }
        btx.clearRect(0, 0, bench.width, bench.height);
        const step = 2;
        for (let x = 0; x < S; x += step) {
          const w = Math.min(step, S - x), t = (x / S) * 2 - 1;
          const dy = -f.cup * t * t * S;
          btx.drawImage(img, (x / S) * img.width, 0, (w / S) * img.width, img.height, x, pad + dy, w, S);
        }
        const c = Math.cos(f.rot), s = Math.sin(f.rot), m = f.flip ? -1 : 1, q = f.squash;
        ctx.setTransform(c * m, s * m, -s * q, c * q, f.px * dpr, f.py * dpr);
        ctx.globalAlpha = f.op;
        ctx.drawImage(bench, 0, 0, S, H, -S / 2, -H / 2, S, H);
      }
    }

    for (const f of feathers) applyPose(f);

    let rafId = 0;
    let lastTick = 0;
    const tick = (now) => {
      if (!isDay() || isReduced() || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000));
      lastTick = now;

      for (const f of feathers) {
        f.simT += dt;
        // Nearly steady sinking, a touch slower at the ends of each sway.
        const c = Math.cos(f.simT * 2 * Math.PI / f.period + f.phase);
        const speedMod = 0.82 + 0.36 * c * c;
        f.yNorm = (f.yNorm + (dt / f.fallDur) * speedMod) % 1;

        // Critically damped soft spring so swipe breeze glides feathers aside and drifts back slowly.
        f.windVx += (-0.78 * f.windX - 1.78 * f.windVx) * dt;
        f.windVy += (-0.78 * f.windY - 1.78 * f.windVy) * dt;
        f.windX += f.windVx * dt;
        f.windY += f.windVy * dt;
        f.windSpinVel *= Math.exp(-1.7 * dt);
        f.windSpin = (f.windSpin + f.windSpinVel * dt) * Math.exp(-0.5 * dt);

        applyPose(f);
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    function syncLoop() {
      if (isDay() && !isReduced() && !document.hidden) {
        if (!rafId) {
          syncRect();
          lastTick = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      } else {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        if (isReduced()) {
          for (const f of feathers) {
            f.windX = f.windY = f.windVx = f.windVy = f.windSpin = f.windSpinVel = 0;
            applyPose(f);
          }
          syncRect();
          draw();
        }
      }
    }

    let lastPtr = null;
    const remember = e => {
      syncRect();
      lastPtr = { id: e.pointerId, x: e.clientX - shellLeft, y: e.clientY - shellTop };
    };
    shell.addEventListener('pointerdown', remember, { capture: true, passive: true });
    shell.addEventListener('pointermove', e => {
      if (!isDay() || isReduced()) return;
      const cx = e.clientX - shellLeft;
      const cy = e.clientY - shellTop;
      const p = lastPtr && lastPtr.id === e.pointerId ? lastPtr : null;
      lastPtr = { id: e.pointerId, x: cx, y: cy };
      if (!p) return;
      const dx = cx - p.x;
      const dy = cy - p.y;
      const len2 = dx * dx + dy * dy;
      if (len2 < 1.5) return;
      const len = Math.sqrt(len2);

      for (const f of feathers) {
        const rx = f.px - p.x;
        const ry = f.py - p.y;
        const t = clamp((rx * dx + ry * dy) / len2, 0, 1);
        const dist = Math.hypot(rx - t * dx, ry - t * dy);
        const radius = 84 + 46 * f.depth;
        if (dist > radius) continue;
        const falloff = Math.pow(1 - dist / radius, 1.35);
        const gust = clamp(len, 3, 28) * 0.72 * falloff * (0.65 + 0.55 * f.depth);
        f.windVx = clamp(f.windVx + (dx / len) * gust * 11, -180, 180);
        f.windVy = clamp(f.windVy + (dy / len) * gust * 6.5 - 24 * falloff, -120, 90);
        f.windSpinVel = clamp(f.windSpinVel + Math.sign(dx || 1) * gust * 0.28, -5.5, 5.5);
      }
    }, { capture: true, passive: true });

    document.addEventListener('tarotlight', syncLoop);
    document.addEventListener('visibilitychange', syncLoop);
    REDUCED_MQ.addEventListener('change', syncLoop);
    syncLoop();
  }

  function init() {
    const anchor = document.querySelector('.stage-anchor');
    const fxLayer = document.getElementById('fxLayer');
    const mistCanvas = document.getElementById('mistCanvas');
    if (!anchor || !fxLayer || !mistCanvas) return null;

    featherBreeze(document.getElementById('atlasShell'));
    const [archLights, tableLights] = daylightCandles(anchor);
    const candleEls = CANDLES.map(c => ({
      flame: anchor.querySelector(`.cf${c.id + 1}`),
      snuff: anchor.querySelector(`.cs${c.id + 1}`),
      lit: true,
    }));

    const smokeSideEls = [anchor.querySelector('.sw1'), anchor.querySelector('.sw2')];
    const dimLeftEl = anchor.querySelector('.ambient-dim-left');
    const dimRightEl = anchor.querySelector('.ambient-dim-right');
    const bgImgEl = anchor.querySelector('.theatre-bg');
    const curtainEls = [
      { drape: anchor.querySelector('.curtain-drape-l'), tassel: anchor.querySelector('.curtain-tassel-l'), angle: 0, vel: 0, tVel: 0, tAngle: 0, steady: false },
      { drape: anchor.querySelector('.curtain-drape-r'), tassel: anchor.querySelector('.curtain-tassel-r'), angle: 0, vel: 0, tVel: 0, tAngle: 0, steady: false },
    ];

    function paintCurtainSprites() {
      if (isDay() || !bgImgEl || !bgImgEl.complete || !bgImgEl.naturalWidth) return;
      const nw = bgImgEl.naturalWidth;
      const nh = bgImgEl.naturalHeight;
      const specs = [
        [curtainEls[0].drape, 0.152, 0.200, 0.188, 0.405],
        [curtainEls[0].tassel, 0.158, 0.410, 0.133, 0.196],
        [curtainEls[1].drape, 0.660, 0.200, 0.188, 0.405],
        [curtainEls[1].tassel, 0.710, 0.410, 0.133, 0.196],
      ];
      for (const [cv, lx, ty, ww, hh] of specs) {
        if (!cv) continue;
        const cctx = cv.getContext('2d');
        const cw = cv.width;
        const ch = cv.height;
        cctx.clearRect(0, 0, cw, ch);
        cctx.save();
        cctx.filter = 'brightness(0.96)'; // 底图已经调好色
        cctx.drawImage(bgImgEl, lx * nw, ty * nh, ww * nw, hh * nh, 0, 0, cw, ch);
        cctx.restore();
        cctx.save();
        cctx.globalCompositeOperation = 'destination-in';
        const g = cctx.createRadialGradient(cw / 2, ch * 0.48, Math.min(cw, ch) * 0.18, cw / 2, ch * 0.5, Math.max(cw, ch) * 0.52);
        g.addColorStop(0, 'rgba(0,0,0,0.96)');
        g.addColorStop(0.62, 'rgba(0,0,0,0.72)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        cctx.fillStyle = g;
        cctx.fillRect(0, 0, cw, ch);
        cctx.restore();
      }
    }
    if (bgImgEl) {
      if (bgImgEl.complete && bgImgEl.naturalWidth) paintCurtainSprites();
      bgImgEl.addEventListener('load', paintCurtainSprites);
    }
    const moonHaloEl = anchor.querySelector('.moon-halo-ring');
    let moonTimer = 0;
    let moonLitReduced = false;

    // 预建星兽微光点阵节点（无硬描边）
    const beastEls = BEASTS.map(b => {
      const group = document.createElement('div');
      group.className = 'beast-constellation';
      for (const [nx, ny] of b.nodes) {
        const dot = document.createElement('span');
        dot.className = 'beast-node';
        dot.style.left = `${nx}%`;
        dot.style.top = `${ny}%`;
        group.appendChild(dot);
      }
      fxLayer.appendChild(group);
      return { el: group, timer: 0, litReduced: false };
    });

    // 对象池：星空新亮星、蜡烛熄灭烟、花瓣、石榴籽
    const starPool = [];
    for (let i = 0; i < MAX_SKY_STARS; i++) {
      const el = document.createElement('span');
      el.className = 'sky-star-spark';
      fxLayer.appendChild(el);
      starPool.push({ el, active: false, born: 0 });
    }
    let starCursor = 0;

    const puffPool = [];
    for (let i = 0; i < MAX_PUFFS; i++) {
      const el = document.createElement('span');
      el.className = 'snuff-puff';
      fxLayer.appendChild(el);
      puffPool.push({ el, active: false, x: 0, y: 0, vy: 0, vx: 0, age: 0, life: 1.5 });
    }
    let puffCursor = 0;

    const petalPool = [];
    for (let i = 0; i < MAX_PETALS; i++) {
      const el = document.createElement('span');
      el.className = 'fx-petal';
      fxLayer.appendChild(el);
      petalPool.push({ el, active: false, x: 0, y: 0, vx: 0, vy: 0, rot: 0, phase: 0, landed: false, age: 0, floorY: 72 });
    }
    let petalCursor = 0;

    const seedPool = [];
    for (let i = 0; i < MAX_SEEDS; i++) {
      const el = document.createElement('span');
      el.className = 'fx-seed';
      fxLayer.appendChild(el);
      seedPool.push({ el, active: false, x: 0, y: 0, vx: 0, vy: 0, age: 0, floorY: 72, rest: false });
    }
    let seedCursor = 0;

    // 离线预绘雾气贴图（只在有擦拭未合上时轻绘至 mistCanvas，其余零消耗）
    const offMist = document.createElement('canvas');
    offMist.width = mistCanvas.width;
    offMist.height = mistCanvas.height;
    const octx = offMist.getContext('2d');
    function paintBaseMist() {
      const w = offMist.width;
      const h = offMist.height;
      octx.clearRect(0, 0, w, h);
      const puffs = [
        [w * 0.28, h * 0.56, w * 0.42, h * 0.34, 0.14],
        [w * 0.72, h * 0.48, w * 0.40, h * 0.32, 0.12],
        [w * 0.50, h * 0.68, w * 0.52, h * 0.30, 0.11],
        [w * 0.46, h * 0.22, w * 0.26, h * 0.26, 0.08],
      ];
      for (const [cx, cy, rx, ry, a] of puffs) {
        octx.save();
        octx.translate(cx, cy);
        octx.scale(1, ry / Math.max(rx, 1));
        const g = octx.createRadialGradient(0, 0, 0, 0, 0, rx);
        g.addColorStop(0, `rgba(176, 194, 214, ${a})`);
        g.addColorStop(0.55, `rgba(159, 176, 196, ${a * 0.45})`);
        g.addColorStop(1, 'rgba(159, 176, 196, 0)');
        octx.fillStyle = g;
        octx.beginPath();
        octx.arc(0, 0, rx, 0, Math.PI * 2);
        octx.fill();
        octx.restore();
      }
    }
    paintBaseMist();

    const mctx = mistCanvas.getContext('2d');
    function drawMist(nowMs) {
      const w = mistCanvas.width;
      const h = mistCanvas.height;
      mctx.clearRect(0, 0, w, h);
      mctx.drawImage(offMist, 0, 0);
      if (mistWipes.length) {
        mctx.save();
        mctx.globalCompositeOperation = 'destination-out';
        for (let i = mistWipes.length - 1; i >= 0; i--) {
          const wp = mistWipes[i];
          const age = (nowMs - wp.t0) / 1000;
          if (age >= 4.2) {
            mistWipes.splice(i, 1);
            continue;
          }
          // 前 1.2 秒清晰擦开，后 3 秒慢慢合上
          const heal = age < 1.0 ? 1 : 1 - clamp((age - 1.0) / 3.2, 0, 1);
          const rad = wp.r * (0.72 + 0.28 * heal);
          const g = mctx.createRadialGradient(wp.x, wp.y, rad * 0.15, wp.x, wp.y, rad);
          g.addColorStop(0, `rgba(0, 0, 0, ${(0.95 * heal).toFixed(3)})`);
          g.addColorStop(0.65, `rgba(0, 0, 0, ${(0.55 * heal).toFixed(3)})`);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          mctx.fillStyle = g;
          mctx.beginPath();
          mctx.arc(wp.x, wp.y, rad, 0, Math.PI * 2);
          mctx.fill();
        }
        mctx.restore();
      }
    }

    const mistWipes = [];
    drawMist(performance.now());

    let currentPhase = 'open';
    let currentFree = false;
    let rafId = 0;
    let lastTick = 0;
    let lastMistDraw = 0;

    function syncAmbient() {
      let leftLit = 0;
      let leftTotal = 0;
      let rightLit = 0;
      let rightTotal = 0;
      CANDLES.forEach((c, i) => {
        const lit = candleEls[i].lit;
        if (c.side === 'L') {
          leftTotal += 1;
          if (lit) leftLit += 1;
        } else {
          rightTotal += 1;
          if (lit) rightLit += 1;
        }
      });
      if (dimLeftEl) dimLeftEl.style.opacity = ((1 - leftLit / leftTotal) * 0.52).toFixed(3);
      if (dimRightEl) dimRightEl.style.opacity = ((1 - rightLit / rightTotal) * 0.52).toFixed(3);
      if (smokeSideEls[0]) smokeSideEls[0].classList.toggle('is-dim', leftLit === 0);
      if (smokeSideEls[1]) smokeSideEls[1].classList.toggle('is-dim', rightLit === 0);
    }

    function ensureLoop() {
      if (rafId) return;
      lastTick = performance.now();
      const step = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000));
        lastTick = now;
        let needMore = false;

        // 1. 幕布与流苏摆动阻尼
        if (!isReduced()) {
          for (const cur of curtainEls) {
            if (Math.abs(cur.angle) > 0.02 || Math.abs(cur.vel) > 0.05 ||
                Math.abs(cur.tAngle) > 0.03 || Math.abs(cur.tVel) > 0.05) {
              const acc = -26 * cur.angle - 3.6 * cur.vel;
              cur.vel += acc * dt;
              cur.angle += cur.vel * dt;
              const tAcc = -34 * (cur.tAngle - cur.angle * 1.45) - 3.0 * cur.tVel;
              cur.tVel += tAcc * dt;
              cur.tAngle += cur.tVel * dt;
              if (cur.drape) {
                cur.drape.style.visibility = 'visible';
                cur.drape.style.transform = `rotate(${cur.angle.toFixed(2)}deg) skewX(${(-cur.angle * 0.35).toFixed(2)}deg)`;
              }
              if (cur.tassel) {
                cur.tassel.style.visibility = 'visible';
                cur.tassel.style.transform = `rotate(${cur.tAngle.toFixed(2)}deg) translateX(${(cur.tAngle * 0.45).toFixed(2)}px)`;
              }
              needMore = true;
            } else if (cur.angle !== 0 || cur.tAngle !== 0) {
              cur.angle = cur.vel = cur.tAngle = cur.tVel = 0;
              if (cur.drape) {
                cur.drape.style.transform = '';
                cur.drape.style.visibility = 'hidden';
              }
              if (cur.tassel) {
                cur.tassel.style.transform = '';
                cur.tassel.style.visibility = 'hidden';
              }
            }
          }
        }

        // 2. 熄烛缕烟粒子
        for (const pf of puffPool) {
          if (!pf.active) continue;
          pf.age += dt;
          if (pf.age >= pf.life) {
            pf.active = false;
            pf.el.style.opacity = '0';
            continue;
          }
          needMore = true;
          pf.x += pf.vx * dt;
          pf.y += pf.vy * dt;
          const k = pf.age / pf.life;
          const op = k < 0.2 ? (k / 0.2) * 0.72 : (1 - (k - 0.2) / 0.8) * 0.72;
          const sc = 0.7 + k * 1.6;
          pf.el.style.transform = `translate3d(${pf.x.toFixed(1)}px, ${pf.y.toFixed(1)}px, 0) scale(${sc.toFixed(2)})`;
          pf.el.style.opacity = op.toFixed(3);
        }

        // 3. 落桌花瓣
        for (const pt of petalPool) {
          if (!pt.active) continue;
          pt.age += dt;
          if (pt.age >= 5.2) {
            pt.active = false;
            pt.el.style.opacity = '0';
            continue;
          }
          needMore = true;
          if (!pt.landed) {
            pt.y += pt.vy * dt;
            pt.x += Math.sin(pt.age * 4.2 + pt.phase) * 14 * dt + pt.vx * dt;
            pt.rot += 46 * dt;
            if (pt.y >= pt.floorY) {
              pt.y = pt.floorY;
              pt.landed = true;
            }
          }
          const op = pt.age > 3.6 ? clamp(1 - (pt.age - 3.6) / 1.6, 0, 1) : 0.92;
          pt.el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) rotate(${pt.rot.toFixed(1)}deg)`;
          pt.el.style.opacity = op.toFixed(3);
        }

        // 4. 滚落石榴籽
        for (const sd of seedPool) {
          if (!sd.active) continue;
          sd.age += dt;
          if (sd.age >= 4.4) {
            sd.active = false;
            sd.el.style.opacity = '0';
            continue;
          }
          needMore = true;
          if (!sd.rest) {
            sd.vy += 420 * dt;
            sd.x += sd.vx * dt;
            sd.y += sd.vy * dt;
            if (sd.y >= sd.floorY) {
              sd.y = sd.floorY;
              if (Math.abs(sd.vy) > 42) {
                sd.vy = -sd.vy * 0.36;
                sd.vx *= 0.65;
              } else {
                sd.vy = 0;
                sd.vx *= 0.86;
                if (Math.abs(sd.vx) < 6) sd.rest = true;
              }
            }
          }
          const op = sd.age > 2.8 ? clamp(1 - (sd.age - 2.8) / 1.6, 0, 1) : 0.96;
          sd.el.style.transform = `translate3d(${sd.x.toFixed(1)}px, ${sd.y.toFixed(1)}px, 0)`;
          sd.el.style.opacity = op.toFixed(3);
        }

        // 5. 薄雾擦痕合上（节流至约 30fps 平滑合拢，避免每帧整幅画布重刷）
        if (mistWipes.length) {
          if (now - lastMistDraw >= 32) {
            lastMistDraw = now;
            drawMist(now);
          }
          if (mistWipes.length) needMore = true;
        }

        if (needMore) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = 0;
        }
      };
      rafId = requestAnimationFrame(step);
    }

    function toggleCandle(idx) {
      if (isDay()) {
        archLights[idx]?.toggle();
        return;
      }
      const c = CANDLES[idx];
      const st = candleEls[idx];
      if (!c || !st) return;
      st.lit = !st.lit;
      if (st.flame) st.flame.classList.toggle('is-snuffed', !st.lit);
      if (st.snuff) st.snuff.classList.toggle('is-snuffed', !st.lit);
      syncAmbient();
      if (!st.lit && !isReduced()) {
        const pf = puffPool[puffCursor % MAX_PUFFS];
        puffCursor += 1;
        const rect = anchor.getBoundingClientRect();
        pf.x = (c.fx / 100) * rect.width;
        pf.y = (c.fy / 100) * rect.height;
        pf.vx = (c.side === 'L' ? 6 : -6);
        pf.vy = -26;
        pf.age = 0;
        pf.life = 1.45;
        pf.active = true;
        ensureLoop();
      }
    }

    function spawnSkyStar(pxPct, pyPct) {
      const s = starPool[starCursor % MAX_SKY_STARS];
      starCursor += 1;
      s.active = true;
      s.born = performance.now();
      s.el.style.left = `${pxPct.toFixed(2)}%`;
      s.el.style.top = `${pyPct.toFixed(2)}%`;
      s.el.classList.remove('is-lit');
      void s.el.offsetWidth;
      s.el.classList.add('is-lit');
    }

    function pulseBeast(idx) {
      const b = beastEls[idx];
      if (!b) return;
      if (isReduced()) {
        b.litReduced = !b.litReduced;
        b.el.classList.toggle('is-lit', b.litReduced);
        return;
      }
      clearTimeout(b.timer);
      b.el.classList.add('is-lit');
      b.timer = setTimeout(() => b.el.classList.remove('is-lit'), 1800);
    }

    function pulseMoon() {
      if (!moonHaloEl) return;
      if (isReduced()) {
        moonLitReduced = !moonLitReduced;
        moonHaloEl.classList.toggle('is-lit', moonLitReduced);
        return;
      }
      clearTimeout(moonTimer);
      moonHaloEl.classList.remove('is-lit');
      void moonHaloEl.offsetWidth;
      moonHaloEl.classList.add('is-lit');
      moonTimer = setTimeout(() => moonHaloEl.classList.remove('is-lit'), 1900);
    }

    function nudgeCurtain(idx, dirSign, speed = 1) {
      const cur = curtainEls[idx];
      if (!cur) return;
      if (isReduced()) {
        cur.steady = !cur.steady;
        if (cur.drape) cur.drape.style.visibility = cur.steady ? 'visible' : 'hidden';
        if (cur.tassel) cur.tassel.style.visibility = cur.steady ? 'visible' : 'hidden';
        return;
      }
      cur.vel += dirSign * 14 * clamp(speed, 0.7, 2.2);
      cur.tVel -= dirSign * 8 * clamp(speed, 0.7, 2.2);
      ensureLoop();
    }

    function dropPetal(pxPct, pyPct) {
      if (isReduced()) return;
      const pt = petalPool[petalCursor % MAX_PETALS];
      petalCursor += 1;
      const rect = anchor.getBoundingClientRect();
      pt.x = (pxPct / 100) * rect.width;
      pt.y = (pyPct / 100) * rect.height;
      pt.floorY = clamp(rect.height * (0.68 + Math.random() * 0.045), 390, rect.height - 8);
      pt.vx = pxPct < 50 ? 12 + Math.random() * 14 : -12 - Math.random() * 14;
      pt.vy = 48 + Math.random() * 18;
      pt.rot = Math.random() * 120;
      pt.phase = Math.random() * 6.28;
      pt.landed = false;
      pt.age = 0;
      pt.active = true;
      ensureLoop();
    }

    function rollSeeds(sideIdx, pxPct, pyPct) {
      if (isReduced()) return;
      const rect = anchor.getBoundingClientRect();
      const count = 1 + (Math.random() > 0.45 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const sd = seedPool[seedCursor % MAX_SEEDS];
        seedCursor += 1;
        sd.x = (pxPct / 100) * rect.width;
        sd.y = (pyPct / 100) * rect.height;
        sd.floorY = clamp(rect.height * (0.695 + Math.random() * 0.03), 400, rect.height - 6);
        const dir = sideIdx === 0 ? 1 : -1;
        sd.vx = dir * (28 + Math.random() * 34);
        sd.vy = -(75 + Math.random() * 50);
        sd.age = 0;
        sd.rest = false;
        sd.active = true;
      }
      ensureLoop();
    }

    function wipeMistAt(clientX, clientY) {
      if (isDay()) return;
      const mRect = mistCanvas.getBoundingClientRect();
      if (!mRect.width || !mRect.height) return false;
      if (clientX < mRect.left || clientX > mRect.right || clientY < mRect.top || clientY > mRect.bottom) return false;
      const mx = ((clientX - mRect.left) / mRect.width) * mistCanvas.width;
      const my = ((clientY - mRect.top) / mRect.height) * mistCanvas.height;
      mistWipes.push({ x: mx, y: my, r: 44, t0: performance.now() });
      if (mistWipes.length > MAX_MIST_WIPES) mistWipes.shift();
      lastMistDraw = performance.now();
      drawMist(lastMistDraw);
      ensureLoop();
      return true;
    }

    function stagePct(clientX, clientY) {
      const r = anchor.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      return {
        x: ((clientX - r.left) / r.width) * 100,
        y: ((clientY - r.top) / r.height) * 100,
      };
    }

    // 根据坐标判定命中的单一不重叠热区（洗牌、抽牌阶段只留蜡烛和星空）
    function hitTest(clientX, clientY) {
      if (currentFree) return null; // 俯视桌面没有剧场热区。
      const pt = stagePct(clientX, clientY);
      if (!pt) return null;
      if (isDay()) {
        const idx = archLights.findIndex(c => Math.abs(c.x - pt.x) < 5.2 && Math.abs(c.y - pt.y) < 3.7);
        return idx < 0 ? null : {type:'candle',idx,pt};
      }
      const onlyCandlesAndSky = currentPhase === 'overhand' || currentPhase === 'draw';

      for (let i = 0; i < CANDLES.length; i++) {
        if (inBox(pt.x, pt.y, CANDLES[i].box)) return { type: 'candle', idx: i, pt };
      }

      if (inBox(pt.x, pt.y, MOON.box)) return { type: 'moon', pt };
      for (let i = 0; i < BEASTS.length; i++) {
        if (inBox(pt.x, pt.y, BEASTS[i].box)) return { type: 'beast', idx: i, pt };
      }
      if (inArchSky(pt.x, pt.y)) return { type: 'sky', pt };

      if (onlyCandlesAndSky) return null;

      for (let i = 0; i < CURTAINS.length; i++) {
        if (inBox(pt.x, pt.y, CURTAINS[i].box)) return { type: 'curtain', idx: i, pt };
      }
      for (let i = 0; i < POMEGRANATES.length; i++) {
        if (inBox(pt.x, pt.y, POMEGRANATES[i].box)) return { type: 'pomegranate', idx: i, pt };
      }
      for (let i = 0; i < FLOWERS.length; i++) {
        if (inBox(pt.x, pt.y, FLOWERS[i].box)) return { type: 'flower', idx: i, pt };
      }
      return null;
    }

    function triggerTap(hit) {
      if (!hit) return false;
      if (hit.type === 'candle') { toggleCandle(hit.idx); return true; }
      if (hit.type === 'moon') { pulseMoon(); return true; }
      if (hit.type === 'beast') { pulseBeast(hit.idx); return true; }
      if (hit.type === 'sky') { spawnSkyStar(hit.pt.x, hit.pt.y); return true; }
      if (hit.type === 'flower') { dropPetal(hit.pt.x, hit.pt.y); return true; }
      if (hit.type === 'pomegranate') { rollSeeds(hit.idx, hit.pt.x, hit.pt.y); return true; }
      if (hit.type === 'curtain') { nudgeCurtain(hit.idx, hit.idx === 0 ? 1 : -1, 0.9); return true; }
      return false;
    }

    function runFirstVisitHint() {
      if (isReduced()) return;
      setTimeout(() => {
        const c = candleEls[1]?.flame;
        if (c && candleEls[1].lit) {
          c.classList.add('is-intro-hint');
          setTimeout(() => c.classList.remove('is-intro-hint'), 1400);
        }
        const hintStar = anchor.querySelector('.intro-star-hint');
        if (hintStar) {
          hintStar.classList.add('is-intro-hint');
          setTimeout(() => hintStar.classList.remove('is-intro-hint'), 1500);
        }
      }, 650);
    }

    runFirstVisitHint();

    return {
      setPhase(phase, free = false) {
        const leavingOpen = currentPhase === 'open' && phase !== 'open';
        currentPhase = phase;
        currentFree = !!free;
        if (leavingOpen || phase === 'overhand' || phase === 'draw') {
          mistWipes.length = 0;
          drawMist(performance.now());
          for (const cur of curtainEls) {
            cur.angle = cur.vel = cur.tAngle = cur.tVel = 0;
            if (cur.drape) { cur.drape.style.transform = ''; cur.drape.style.visibility = 'hidden'; }
            if (cur.tassel) { cur.tassel.style.transform = ''; cur.tassel.style.visibility = 'hidden'; }
          }
          for (const pt of petalPool) { pt.active = false; pt.el.style.opacity = '0'; }
          for (const sd of seedPool) { sd.active = false; sd.el.style.opacity = '0'; }
          for (const st of starPool) { st.active = false; st.el.classList.remove('is-lit'); }
        }
      },
      hitTest,
      triggerTap,
      nudgeCurtain,
      wipeMistAt,
      getState() {
        return {
          phase: currentPhase,
          free: currentFree,
          candlesLit: isDay() ? (currentFree ? tableLights : archLights).map(c => !c.el.classList.contains('unlit'))
            : candleEls.map(c => c.lit),
          skyStarsActive: starPool.filter(s => s.el.classList.contains('is-lit')).length,
          beastsLit: beastEls.map(b => b.el.classList.contains('is-lit')),
          moonLit: moonHaloEl ? moonHaloEl.classList.contains('is-lit') : false,
          curtainAngles: curtainEls.map(c => Number(c.angle.toFixed(2))),
          petalsActive: petalPool.filter(p => p.active).length,
          seedsActive: seedPool.filter(s => s.active).length,
          mistWipes: mistWipes.length,
          caps: { stars: MAX_SKY_STARS, petals: MAX_PETALS, seeds: MAX_SEEDS, puffs: MAX_PUFFS },
        };
      },
    };
  }

  window.__tarotSceneFxInit = init;
})();
