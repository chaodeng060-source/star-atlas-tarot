'use strict';
/*
 * Classic script. Give mount the size of the playable area (no padding).
 * A new table opens by itself. start(n) runs a fresh count, stop() freezes
 * the table. onChange receives {phase, circles, target}. Snapshot and restore
 * alongside the same deck. Restoring an interrupted gesture leaves it paused.
 * onDone({order, turned}) fires after the last card lands.
 */
function createMix({ mount, deck, backImage = 'img/card-back.webp', reduced = false, onChange, onDone }) {
  const TAU = 2 * Math.PI, STEPS = 48, TICK = 1000 / 60;
  const cw = 56, ch = 104, pad = 6;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  const angles = 144, tiles = new Array(angles);
  const scale = Math.min(1.5, devicePixelRatio || 1);
  const image = typeof backImage === 'string' ? new Image() : backImage;
  const cards = deck.order().map(id => ({
    id, held: false, x: 0, y: 0, a: 0, cos: 1, sin: 0, vx: 0, vy: 0, spin: 0,
    homeX: 0, homeY: 0, minX: 0, minY: 0
  }));
  const count = cards.length;
  const fingers = new Map();
  const left = {}, right = {};
  const status = { phase: 'opening', circles: 0, target: 0 };
  let width = 0, height = 0, ready = false, disposed = false;
  let tick = 0, rest = 0, stride = 1, frame = 0, last = 0, remainder = 0;
  let transition = 0, progress = 0, result = null, handCount = 0;
  let tableX = 0, tableY = 0;

  function change(phase) {
    status.phase = phase;
    onChange?.(status);
  }

  function cacheBack() {
    // One downsample, one shadow. Rotated draws reuse exactly this bitmap.
    const tile = document.createElement('canvas');
    const k = 2;
    tile.width = (cw + pad * 2) * k;
    tile.height = (ch + pad * 2) * k;
    const g = tile.getContext('2d');
    g.scale(k, k);
    g.translate(pad, pad);
    g.beginPath();
    g.roundRect(0, 0, cw, ch, 3);
    const day = document.documentElement.dataset.theme === 'day';
    g.shadowColor = day ? 'rgba(96,66,30,.42)' : 'rgba(14,3,6,.66)';
    g.shadowOffsetY = 1.25 * k;
    g.shadowBlur = 3.5 * k;
    g.fillStyle = day ? '#efe3ca' : '#ac7938';
    g.fill();
    g.shadowColor = 'transparent';
    g.clip();
    g.imageSmoothingQuality = 'high';
    g.drawImage(image, 0, 0, cw, ch - 1);
    g.strokeStyle = day ? '#a27b3c' : '#d0a668';
    g.lineWidth = 1.65;
    g.stroke();
    // Cache individual rotations, cropped to their bounds. No resampling in
    // the frame loop, including on software canvas implementations.
    for (let i = 0; i < angles; i++) {
      const r = i * TAU / angles;
      const ca = Math.abs(Math.cos(r)), sa = Math.abs(Math.sin(r));
      const bit = document.createElement('canvas');
      bit.width = 2 * Math.ceil((cw * ca + ch * sa + 2 * pad) * scale / 2);
      bit.height = 2 * Math.ceil((ch * ca + cw * sa + 2 * pad) * scale / 2);
      const brush = bit.getContext('2d');
      brush.translate(bit.width/2, bit.height/2);
      brush.rotate(r);
      brush.scale(scale/k, scale/k);
      brush.drawImage(tile, -tile.width/2, -tile.height/2);
      tiles[i] = bit;
    }
    ready = true;
    wake();
  }

  function limit(c) {
    c.cos = Math.cos(c.a);
    c.sin = Math.sin(c.a);
    c.minX = 1.8 + (cw * Math.abs(c.cos) + ch * Math.abs(c.sin)) / 2;
    c.minY = 1.8 + (ch * Math.abs(c.cos) + cw * Math.abs(c.sin)) / 2;
    clampPosition(c);
  }

  function clampPosition(c) {
    c.x = Math.max(c.minX, Math.min(width - c.minX, c.x));
    c.y = Math.max(c.minY, Math.min(height - c.minY, c.y));
  }

  function spread() {
    // Randomize the locations, never the layer order. Use unbiased uint32 draws.
    const slots = Array.from({ length: count }, (_, i) => i);
    const words = new Uint32Array(count * 4);
    crypto.getRandomValues(words);
    let index = 0;
    function random(n) {
      const end = Math.floor(4294967296 / n) * n;
      let r;
      do {
        if (index === words.length) { crypto.getRandomValues(words); index = 0; }
        r = words[index++];
      } while (r >= end);
      return r % n;
    }
    const columns = Math.round(Math.sqrt(count * width / height * 1.7));
    const rows = Math.ceil(count / columns);
    for (let i = 0; i < count; i++) {
      const j = random(count - i);
      const slot = slots[j];
      slots[j] = slots[count - i - 1];
      const c = cards[i], row = Math.floor(slot / columns);
      const cols = Math.min(columns, count - row * columns);
      const u = (slot % columns) / Math.max(1, cols - 1);
      const v = row / Math.max(1, rows - 1);
      c.homeX = cw / 2 + 48 + u * (width - cw - 96);
      c.homeY = ch / 2 + 52 + v * (height - ch - 104);
      c.x = c.homeX + random(23) - 11;
      c.y = c.homeY + random(29) - 14;
      c.a = (random(2001) - 1000) * (u === 0 || u === 1 ? .00038 : .00128);
      limit(c);
    }
    balance();
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (disposed || !w || !h || (width === w && height === h)) return;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const prevW = width, prevH = height;
    width = w;
    height = h;
    if (prevW) {
      for (const c of cards) {
        c.x *= w / prevW;
        c.y *= h / prevH;
        c.homeX *= w / prevW;
        c.homeY *= h / prevH;
        limit(c);
      }
      balance();
    } else spread();
    wake();
  }

  // Keep friction local. A moving card trades its resting area with another
  // card when this reduces their combined displacement. Nothing snaps to a grid.
  function settle(glide = true) {
    if (++stride >= count) stride = 1;
    for (let i = 0; i < count; i++) {
      const c = cards[i], b = cards[(i + stride) % count];
      if ((c.x - b.x) * (c.homeX - b.homeX) + (c.y - b.y) * (c.homeY - b.homeY) < 0) {
        const x = c.homeX, y = c.homeY;
        c.homeX = b.homeX; c.homeY = b.homeY;
        b.homeX = x; b.homeY = y;
      }
      if (c.held) continue;
      const dx = c.homeX - c.x, dy = c.homeY - c.y;
      const d2 = dx * dx + dy * dy;
      const pull = d2 > 1600 ? Math.min(.25, 10 / Math.sqrt(d2)) : d2 > 625 ? .085 : .009;
      c.x += dx * pull;
      c.y += dy * pull;
      if (glide) {
        c.x += c.vx; c.y += c.vy; c.a += c.spin;
        c.vx *= .74; c.vy *= .74; c.spin *= .78;
        limit(c);
      } else clampPosition(c);
    }
    balance();
  }

  function balance() {
    for (let pass = 0; pass < 3; pass++) {
      let x = 0, y = 0;
      for (let i = 0; i < count; i++) { x += cards[i].x; y += cards[i].y; }
      const dx = width / 2 - x / count, dy = height / 2 - y / count;
      if (dx * dx + dy * dy < 9) return;
      for (let i = 0; i < count; i++) {
        const c = cards[i];
        if (!c.held) { c.x += dx; c.y += dy; clampPosition(c); }
      }
    }
  }

  // Slot zero is topmost, including during collection. Hand pressure pushes
  // the leading card over or under its neighbours, depending on contact side.
  function slide(index, to) {
    const c = cards[index];
    if (index > to) {
      for (let i = index; i > to; i--) cards[i] = cards[i - 1];
    } else {
      for (let i = index; i < to; i++) cards[i] = cards[i + 1];
    }
    cards[to] = c;
  }

  function push(hand, dx, dy, distance) {
    const x = hand.x, y = hand.y;
    hand.x += dx; hand.y += dy;
    hand.slip += distance;
    const cross = hand.slip >= 14;
    let best = Infinity, lead = -1, over = false;
    for (let i = 0; i < count; i++) {
      const c = cards[i];
      const rx = x - c.x, ry = y - c.y;
      const d2 = rx * rx + ry * ry;
      const grip = c === hand.grip;
      if (!grip && (c.held || d2 > 104 * 104)) continue;
      const weight = 1 - d2 / (104 * 104);
      const force = grip ? 1 : weight * weight * .68;
      const torque = (rx * dy - ry * dx) * force / 2450;
      if (cross && !grip) {
        const score = d2 + 46 * (rx * dx + ry * dy) / distance;
        if (score < best) { best = score; lead = i; over = torque > 0; }
      }
      c.x += dx * force; c.y += dy * force;
      if (grip) {
        // Rotate about the point of contact, keeping it under the fingertip.
        const sin = Math.sin(torque), diff = 1 - Math.cos(torque);
        c.x += rx * diff + ry * sin;
        c.y += ry * diff - rx * sin;
      }
      c.a += torque;
      c.vx = c.vx * .35 + dx * force * .19;
      c.vy = c.vy * .35 + dy * force * .19;
      c.spin = c.spin * .35 + torque * .23;
      limit(c);
    }
    if (cross) {
      hand.slip -= 14;
      if (lead >= 0) slide(lead, over ? fingers.size : count - 1);
    }
  }

  function orbit(n) {
    // Two mirrored circles. Each lap changes where the palms meet.
    const a = n * TAU / STEPS;
    const x = width * (.31 + .195 * Math.cos(a));
    const y = height * (.5 + .304 * Math.sin(a));
    const skew = Math.sin(a * .25) * 22;
    if (!n) {
      left.x = x; left.y = y; right.x = width - x; right.y = y;
      left.slip = right.slip = 0;
      return;
    }
    const dx = x + skew - left.x, dy = y - left.y;
    const ex = width - x + skew - right.x, ey = y - right.y;
    push(left, dx, dy, Math.sqrt(dx * dx + dy * dy));
    push(right, ex, ey, Math.sqrt(ex * ex + ey * ey));
    settle();
  }

  function countTurn(hand) {
    const dx = hand.x - hand.lastX, dy = hand.y - hand.lastY;
    if (dx * dx + dy * dy < 25) return;
    hand.lastX = hand.x; hand.lastY = hand.y;
    const angle = Math.atan2(dy, dx);
    if (hand.heading !== null) {
      let turn = angle - hand.heading;
      if (turn > Math.PI) turn -= TAU;
      if (turn < -Math.PI) turn += TAU;
      // Reversing along a line is not a circular stroke.
      if (Math.abs(turn) < 2.5) hand.angle += turn;
      // On returning to the start, the final bend back into the first
      // segment hasn't arrived yet. This also handles sparse touch samples.
      const x = hand.x - hand.originX, y = hand.y - hand.originY;
      const closed = x*x + y*y <= Math.max(36, .36 * (dx*dx + dy*dy));
      if (Math.abs(hand.angle) >= (closed ? 1.5 * Math.PI : TAU - .04)) {
        hand.angle -= Math.sign(hand.angle) * TAU;
        if (++hand.laps > handCount) {
          handCount = hand.laps;
          status.circles++;
          change('manual');
        }
      }
    }
    hand.heading = angle;
  }

  function press(e) {
    if (disposed || !ready || fingers.size >= 2 || e.button !== 0 ||
        status.phase === 'gathering' || status.phase === 'done') return;
    const rect = mount.getBoundingClientRect();
    tableX = rect.left; tableY = rect.top;
    const x = e.clientX - tableX, y = e.clientY - tableY;
    if (status.phase === 'auto') stop();
    if (!fingers.size) handCount = 0;
    let grip = null;
    for (let i = 0; i < count; i++) {
      const c = cards[i], dx = x - c.x, dy = y - c.y;
      if (!c.held && Math.abs(dx*c.cos + dy*c.sin) <= cw/2 &&
          Math.abs(dy*c.cos - dx*c.sin) <= ch/2) {
        grip = c;
        c.held = true;
        break;
      }
    }
    fingers.set(e.pointerId, { x, y, lastX: x, lastY: y, originX: x, originY: y, heading: null,
      angle: 0, laps: handCount, slip: 0, moved: false, grip });
    canvas.setPointerCapture(e.pointerId);
    change('manual');
    wake();
  }

  function move(e) {
    const hand = fingers.get(e.pointerId);
    if (!hand) return;
    const dx = Math.max(0, Math.min(width, e.clientX - tableX)) - hand.x;
    const dy = Math.max(0, Math.min(height, e.clientY - tableY)) - hand.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < .1) return;
    if (!hand.moved && hand.grip) slide(cards.indexOf(hand.grip), 0);
    hand.moved = true;
    const parts = Math.ceil(distance / 12);
    // Release pressure along the path even when motion is reduced or
    // several touch samples arrive between paints.
    for (let j = 0; j < parts; j++) {
      push(hand, dx/parts, dy/parts, distance/parts);
      settle(false);
    }
    countTurn(hand);
    rest = reduced ? 0 : 19;
    wake();
  }

  function drag(e) {
    const events = e.getCoalescedEvents?.();
    if (events?.length) {
      for (let i = 0; i < events.length; i++) move(events[i]);
    } else move(e);
  }

  function release(e) {
    const hand = fingers.get(e.pointerId);
    if (!hand) return;
    if (e.type === 'pointerup') move(e);
    if (hand.grip) hand.grip.held = false;
    fingers.delete(e.pointerId);
    if (!fingers.size) change('ready');
  }

  function freeze() {
    fingers.clear();
    rest = 0;
    for (let i = 0; i < count; i++) {
      const c = cards[i];
      c.vx = c.vy = c.spin = 0;
      c.held = false;
    }
  }

  function start(n = 1) {
    if (disposed || result || !width || !Number.isInteger(n) || n < 1 || n > 30) return;
    freeze();
    tick = status.circles = 0;
    status.target = n;
    last = remainder = 0;
    orbit(0);
    change('auto');
    wake();
  }

  function stop() {
    if (disposed || result) return;
    freeze();
    change('ready');
    wake();
  }

  function gather() {
    if (disposed || result || !width) return;
    freeze();
    const order = cards.map(c => c.id);
    const turned = cards.filter(c => c.cos < 0).map(c => c.id);
    deck.gather({ order, turned });
    result = { order, turned };
    transition = 0;
    change('gathering');
    wake();
  }

  function paint() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const stacking = status.phase === 'gathering' || status.phase === 'done';
    const moving = stacking || status.phase === 'opening';
    const ease = progress * progress * (3 - 2 * progress);
    const zoom = moving ? 1 + .41 * (stacking ? ease : 1 - ease) : 1;
    // A single magnification keeps every card sharp as the stack approaches.
    if (moving || canvas.style.scale) canvas.style.scale = zoom === 1 ? '' : String(zoom);
    for (let i = count - 1; i >= 0; i--) {
      const c = cards[i];
      let x = c.x, y = c.y, a = c.a;
      if (moving) {
        const depth = i / (count - 1);
        const t = Math.max(0, Math.min(1, (progress - .22 * depth) / .78));
        const eased = t * t * (3 - 2 * t);
        const k = stacking ? eased : 1 - eased;
        a += (Math.round(a / Math.PI) * Math.PI - a) * k;
        x += (width / 2 + (depth - .5) * 4 - x) * k;
        y += (height / 2 + (depth - .5) * 9 - y) * k;
      }
      const slot = Math.round(a * angles / TAU);
      const bit = tiles[(slot % angles + angles) % angles];
      if (moving) {
        const mx = (bit.width / (2 * scale) - pad + 1) * zoom;
        const my = (bit.height / (2 * scale) - pad + 1) * zoom;
        x = width/2 + (Math.max(mx, Math.min(width - mx, x)) - width/2) / zoom;
        y = height/2 + (Math.max(my, Math.min(height - my, y)) - height/2) / zoom;
      }
      ctx.drawImage(bit, Math.round(x * scale) - bit.width/2, Math.round(y * scale) - bit.height/2);
    }
  }

  function wake() {
    if (!frame && ready && width && !disposed) frame = requestAnimationFrame(render);
  }

  function render(now) {
    frame = 0;
    const dt = last ? Math.min(64, now - last) : 0;
    last = now;
    let finished = false;
    if (status.phase === 'opening' || status.phase === 'gathering') {
      if (!transition) transition = now;
      progress = reduced ? 1 : Math.min(1, (now - transition) / 640);
      if (progress === 1) {
        finished = status.phase === 'gathering';
        change(finished ? 'done' : 'ready');
      }
    } else if (status.phase === 'auto') {
      remainder += dt;
      while (remainder >= TICK && status.phase === 'auto') {
        remainder -= TICK;
        orbit(++tick);
        if (tick % STEPS === 0) {
          status.circles++;
          change(status.circles === status.target ? 'ready' : 'auto');
        }
      }
    } else if (rest > 0) {
      rest--;
      settle();
    }
    paint();
    if (finished) onDone?.(result);
    if (rest || status.phase === 'auto' || status.phase === 'gathering' || status.phase === 'opening') wake();
    else last = remainder = 0;
  }

  function snapshot() {
    return {
      v: 1, width, height, circles: status.circles, gathered: !!result, stride,
      cards: cards.map(({ id, x, y, a, homeX, homeY }) => ({ id, x, y, a, homeX, homeY }))
    };
  }

  function restore(saved) {
    const expected = new Set(deck.order());
    if (disposed || saved?.v !== 1 || !saved.width || !saved.height ||
        saved.cards.length !== count || !saved.cards.every(c => expected.delete(c.id) &&
          [c.x, c.y, c.a, c.homeX, c.homeY].every(Number.isFinite))) {
      throw new RangeError('牌桌与牌堆不一致');
    }
    freeze();
    const sx = width / saved.width, sy = height / saved.height;
    for (let i = 0; i < count; i++) {
      const c = saved.cards[i];
      Object.assign(cards[i], { id: c.id, a: c.a, x: c.x*sx, y: c.y*sy,
        homeX: c.homeX*sx, homeY: c.homeY*sy });
      limit(cards[i]);
    }
    stride = saved.stride;
    status.circles = saved.circles;
    status.target = 0;
    progress = 1;
    result = saved.gathered ? {
      order: cards.map(c => c.id), turned: cards.filter(c => c.cos < 0).map(c => c.id)
    } : null;
    change(result ? 'done' : 'ready');
    wake();
  }

  function destroy() {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    image.removeEventListener('load', cacheBack);
    fingers.clear();
    tiles.fill(null);
    canvas.remove();
  }

  canvas.className = 'mix-canvas';
  canvas.setAttribute('aria-label', '混洗牌桌，按住画圈搓牌');
  canvas.addEventListener('pointerdown', press);
  canvas.addEventListener('pointermove', drag);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', release);
  mount.append(canvas);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  if (typeof backImage === 'string') image.src = backImage;
  if (image.complete && image.naturalWidth) cacheBack();
  image.addEventListener('load', cacheBack);
  return { start, stop, gather, snapshot, restore, destroy };
}
