const MOVE_MS = 150;
/* v8.0: gerak analog. Pemain bergerak bebas per piksel (joystick atau keyboard 8 arah), menabrak ubin padat.
   G.x / G.y tetap = ubin tempat kaki pemain, dipakai cerita, pintu, barang, dan simpanan. */
const SPEED = TS / MOVE_MS;            // piksel per milidetik (sama dengan kecepatan lama)
const Stick = { x: 0, y: 0, on: false };
const HB = { x0: 3.5, x1: 12.5, y0: 9, y1: 15.5 };
function placePlayer() { Pl.px = G.x * TS; Pl.py = G.y * TS; Pl.moving = false; Pl.animT = 0; }
function hbTiles(px, py) {
  const a = Math.floor((px + HB.x0) / TS), b = Math.floor((px + HB.x1) / TS), c = Math.floor((py + HB.y0) / TS), d = Math.floor((py + HB.y1) / TS), out = [];
  for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) out.push([x, y]);
  return out;
}
function solidAt(x, y) {
  if (!inMap(x, y)) return true;
  if (SOLID.has(tileAt(x, y))) return true;
  if (window.Net && Net.blocks(x, y)) return true;
  const b = bossHere(); if (b && b.x === x && b.y === y) return true;
  return false;
}
function canAt(px, py) {
  const cur = hbTiles(Pl.px, Pl.py).map(([x, y]) => x + ',' + y);
  for (const [x, y] of hbTiles(px, py)) {
    if (solidAt(x, y)) return false;
    const k = x + ',' + y; if (cur.includes(k)) continue;
    if (npcAt(x, y)) return false;
    const w = warpAt(x, y); if (w && w.only && w.only !== G.gender && !(G.staff && G.staff.r === 'admin')) { Pl.deny = w; return false; }
  }
  return true;
}
function slideAt(axis, s) {
  const sp = Math.abs(s);
  for (let o = 1; o <= 7; o++) for (const sg of [-1, 1]) {
    const ox = axis === 'x' ? s : sg * o, oy = axis === 'x' ? sg * o : s;
    if (canAt(Pl.px + ox, Pl.py + oy)) { if (axis === 'x') Pl.py += sg * Math.min(sp, o); else Pl.px += sg * Math.min(sp, o); return true; }
  }
  return false;
}
function inputVec() {
  if (Stick.on) return [Stick.x, Stick.y];
  let x = 0, y = 0; if (held.left) x--; if (held.right) x++; if (held.up) y--; if (held.down) y++;
  const m = Math.hypot(x, y); return m ? [x / m, y / m] : [0, 0];
}
function updateWorld(dt) {
  if (mode !== 'world' || busy) { Pl.moving = false; return; }
  const [vx, vy] = inputVec(), mag = Math.hypot(vx, vy);
  if (mag < .08) { if (Pl.moving && window.Net) Net.moved(true); Pl.moving = false; Pl.animT = 0; return; }
  G.dir = Math.abs(vx) > Math.abs(vy) * 1.05 ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up');
  const dx = vx * SPEED * dt, dy = vy * SPEED * dt, n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 3));
  let moved = false; Pl.deny = null;
  for (let i = 0; i < n; i++) {
    const sx = dx / n, sy = dy / n;
    if (sx) { if (canAt(Pl.px + sx, Pl.py)) { Pl.px += sx; moved = true; } else if (Math.abs(vy) < .35 && slideAt('x', sx)) moved = true; }
    if (sy) { if (canAt(Pl.px, Pl.py + sy)) { Pl.py += sy; moved = true; } else if (Math.abs(vx) < .35 && slideAt('y', sy)) moved = true; }
  }
  Pl.moving = moved;
  if (moved) { Pl.animT += dt * Math.min(1, mag + .25); if (window.Net) Net.moved(); }
  else {
    if (Pl.deny && T - (Pl.denyT || 0) > 2500) {
      const w = Pl.deny; Pl.denyT = T; releaseAll(); Stick.x = Stick.y = 0;
      say([{ t: w.only === 'f' ? `${MAPS[w.to].name} adalah Asrama Putri. Santri putra tidak boleh masuk.` : `${MAPS[w.to].name} adalah Asrama Putra. Santri putri tidak boleh masuk.` }]); return;
    }
    if (T - Pl.bumpT > 450) { Snd.sfx('bump'); Pl.bumpT = T; }
  }
  const tx = Math.floor((Pl.px + 8) / TS), ty = Math.floor((Pl.py + 12) / TS);
  if (tx !== G.x || ty !== G.y) { G.x = tx; G.y = ty; onStep(); }
}
/* masuk gedung langsung, tanpa layar hitam */
async function warpTo(to, tx, ty, dir) {
  busy = true; Snd.sfx('door');
  G.map = to; G.x = tx; G.y = ty; G.dir = dir || G.dir; const first = !G.seen[to]; G.seen[to] = 1;
  placePlayer(); Snd.setTrack(musicFor()); updHUD(); Pl.sinceBattle = 0; if (window.Net) Net.moved(true);
  busy = false;
  toast((first ? '📍 Tempat baru: ' : '📍 ') + MAPS[to].name);
  if (window.Kelas) Kelas.arrive(to);
}
/* tokoh terdekat di depan pemain (untuk tombol A dengan gerak analog) */
function nearNPC() {
  const px = Pl.px + 8, py = Pl.py + 12, [fx, fy] = DIRV[G.dir]; let best = null, bd = 1e9;
  NPCS.forEach(n => {
    if (n.map !== G.map) return;
    const t = n.mv ? Math.min(1, n.mv.t) : 1, nx = (n.mv ? n.mv.fx + (n.x - n.mv.fx) * t : n.x) * TS + 8, ny = (n.mv ? n.mv.fy + (n.y - n.mv.fy) * t : n.y) * TS + 12;
    const dx = nx - px, dy = ny - py, d = Math.hypot(dx, dy); if (d > 24) return;
    const front = (dx * fx + dy * fy) / (d || 1); if (d > 15 && front < .3) return;
    const sc = d - front * 6; if (sc < bd) { bd = sc; best = n; }
  });
  return best;
}
