/* ---------------- TAMPILAN KARTUN (v6) ----------------
   Tokoh digambar ulang sebagai kartun bulat bergaris tepi, ubin dihaluskan (scale2x/3x).
   Bisa dikembalikan ke piksel lewat Menu > Atur. */
const LOOK_KEY = 'petualanganSantri_tampilan';
let KARTUN = true; try { KARTUN = localStorage.getItem(LOOK_KEY) !== 'piksel'; } catch (e) { }
let VW = 0, VH = 0, Q = 1;
const KSPR = {};
function cartoon(charKey, dir, frame) {
  const k = charKey + dir + frame; if (KSPR[k]) return KSPR[k];
  const ch = CHARS[charKey] || CHARS.pm_baru, t = ch.t, pal = Object.assign({}, BASEPAL, ch.pal);
  const fem = t === 'f' || t === 'g' || t === 'fb', side = dir === 'left' || dir === 'right', up = dir === 'up';
  const c = mk(80, 80), x = c.getContext('2d');
  if (dir === 'left') { x.translate(80, 0); x.scale(-1, 1); }
  const OL = '#2b1d14';
  x.lineJoin = 'round'; x.lineCap = 'round'; x.lineWidth = 2.6; x.strokeStyle = OL;
  const sh = (fill, path, noStroke) => { x.beginPath(); path(); x.fillStyle = fill; x.fill(); if (!noStroke) x.stroke(); };
  const rr = (X, Y, W, H, r) => () => { x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
  const el = (X, Y, RX, RY, a0, a1) => () => x.ellipse(X, Y, RX, RY, 0, a0 || 0, a1 === undefined ? Math.PI * 2 : a1);
  const bob = frame ? -1.5 : 0, lf = frame === 1 ? -3 : 0, rf = frame === 2 ? -3 : 0;
  const shoe = '#3a2a22', top = fem ? pal.J : pal.C, skin = pal.s;
  const longRobe = t === 'mj' || t === 'abi' || t === 'g';
  // kaki & sepatu
  {
    if (!fem && !longRobe) { sh(pal.R, rr(28, 58 + bob, 10, 14 + lf, 3)); sh(pal.R, rr(42, 58 + bob, 10, 14 + rf, 3)); }
    sh(shoe, el(32, 73 + lf, 7, 4.2)); sh(shoe, el(48, 73 + rf, 7, 4.2));
  }
  // lengan (di belakang badan saat menghadap samping)
  const armY = 47 + bob, sw = frame === 1 ? 3 : frame === 2 ? -3 : 0;
  const arm = (X, s) => { sh(top, rr(X - 5, armY + s, 10, 17, 5)); sh(skin, el(X, armY + 17 + s, 4.2, 4)); };
  if (side) arm(38, -sw);
  // badan
  const bodyBot = longRobe ? 72 : fem ? 70 : 64;
  sh(top, () => { x.moveTo(27, 44 + bob); x.quadraticCurveTo(40, 40 + bob, 53, 44 + bob); x.lineTo(56, bodyBot + bob); x.quadraticCurveTo(40, bodyBot + 3 + bob, 24, bodyBot + bob); x.closePath(); });
  if (fem) { // rok / gamis bawah
    sh(pal.R, () => { x.moveTo(26, 60 + bob); x.lineTo(54, 60 + bob); x.lineTo(57, 72); x.quadraticCurveTo(40, 75, 23, 72); x.closePath(); });
    if (t === 'fb') { x.fillStyle = pal.w || shade(pal.R, .5); for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(28 + i * 5, 66 + (i % 2) * 3, 1.3, 0, 7); x.fill(); } }
  }
  if (!up && !fem) {
    if (t === 'mb') { x.fillStyle = pal.w; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(30 + (i % 3) * 10 + (Math.floor(i / 3) % 2) * 4, 48 + Math.floor(i / 3) * 6 + bob, 1.6, 0, 7); x.fill(); } }
    else if (t === 'abi') { x.strokeStyle = pal.x; x.lineWidth = 3; x.beginPath(); x.moveTo(side ? 44 : 34, 45 + bob); x.lineTo(side ? 50 : 48, 70 + bob); x.stroke(); x.strokeStyle = pal.z; x.beginPath(); x.moveTo(side ? 47 : 38, 45 + bob); x.lineTo(side ? 53 : 52, 69 + bob); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6; }
    else if (!side) { x.strokeStyle = pal.w; x.lineWidth = 2.4; x.beginPath(); x.moveTo(40, 45 + bob); x.lineTo(40, bodyBot - 3 + bob); x.stroke(); x.fillStyle = pal.w; [50, 55, 60].forEach(y => { if (y < bodyBot - 2) { x.beginPath(); x.arc(40, y + bob, 1.3, 0, 7); x.fill(); } }); x.strokeStyle = OL; x.lineWidth = 2.6; }
  }
  if (!side) { arm(23, sw); arm(57, -sw); } else arm(45, sw);
  // kepala
  const hx = side ? 42 : 40, hy = 28 + bob;
  if (fem) {
    // kerudung: lingkar luar + juntai ke bahu
    sh(pal.J, () => { x.moveTo(20, 54 + bob); x.quadraticCurveTo(18, 34 + bob, 24, 22 + bob); x.arc(40, 27 + bob, 18.5, Math.PI * 1.05, Math.PI * 1.95); x.quadraticCurveTo(62, 34 + bob, 60, 54 + bob); x.quadraticCurveTo(40, (t === 'g' ? 62 : 58) + bob, 20, 54 + bob); x.closePath(); });
    if (!up) { x.strokeStyle = pal.j; x.lineWidth = 2; x.beginPath(); x.moveTo(26, 50 + bob); x.quadraticCurveTo(40, 56 + bob, 54, 50 + bob); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6; }
    if (!up) sh(skin, el(side ? 46 : 40, 30 + bob, side ? 10.5 : 12.5, 13));
  } else {
    sh(skin, el(hx, hy + 1, 17, 16.5));
    if (t === 'm' || t === 'mb' || t === 'mj') { // rambut atau peci (jika H putih)
      const white = pal.H.toLowerCase() === '#ffffff' || pal.H.toLowerCase() === '#f4f4f4';
      if (white) sh(pal.H, rr(hx - 14, hy - 17, 28, 12, 5)); // peci putih
      else if (up) sh(pal.H, el(hx, hy, 17.5, 17));
      else sh(pal.H, () => { x.moveTo(hx - 17, hy + 2); x.quadraticCurveTo(hx - 18, hy - 18, hx, hy - 17); x.quadraticCurveTo(hx + 18, hy - 18, hx + 17, hy + 2); x.quadraticCurveTo(hx + (side ? 4 : 8), hy - 8, hx - 2, hy - 7); x.quadraticCurveTo(hx - 10, hy - 6, hx - 17, hy + 2); x.closePath(); });
      if (white && up) sh(pal.k, el(hx, hy + 4, 16, 11), true);
    } else if (t === 'u') { // peci hitam/berwarna + rambut belakang
      if (up) sh(pal.k, el(hx, hy + 3, 16.5, 13));
      sh(pal.H, rr(hx - 14, hy - 18, 28, 13, 4)); x.fillStyle = pal.h; x.fillRect(hx - 13, hy - 9, 26, 2);
    } else if (t === 'abi') { // imamah putih
      sh(pal.H, el(hx, hy - 10, 19, 10)); x.strokeStyle = pal.h; x.lineWidth = 1.6; x.beginPath(); x.moveTo(hx - 15, hy - 12); x.quadraticCurveTo(hx, hy - 4, hx + 15, hy - 12); x.moveTo(hx - 12, hy - 17); x.quadraticCurveTo(hx, hy - 10, hx + 12, hy - 17); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6;
    }
  }
  // wajah
  if (!up) {
    const fx = side ? 47 : 40, fy = 31 + bob, gap = side ? 0 : 7;
    const beard = (t === 'u' && pal.b && pal.b !== pal.s) || t === 'abi';
    if (beard) sh(t === 'abi' ? '#e8e8e8' : pal.b, () => { x.moveTo(fx - (side ? 6 : 10), fy + 6); x.quadraticCurveTo(fx, fy + 17, fx + (side ? 9 : 10), fy + 6); x.quadraticCurveTo(fx, fy + 11, fx - (side ? 6 : 10), fy + 6); x.closePath(); });
    const eyes = side ? [fx + 2] : [fx - gap, fx + gap];
    eyes.forEach(ex => { x.fillStyle = pal.e; x.beginPath(); x.ellipse(ex, fy, 2.6, 3.4, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + .9, fy - 1.3, 1, 0, 7); x.fill(); });
    if ((t === 'u' || t === 'g' || t === 'abi') && pal.g && pal.g !== pal.s) { x.strokeStyle = pal.g; x.lineWidth = 1.5; eyes.forEach(ex => { x.beginPath(); x.arc(ex, fy, 5, 0, 7); x.stroke(); }); if (!side) { x.beginPath(); x.moveTo(fx - 2, fy); x.lineTo(fx + 2, fy); x.stroke(); } x.strokeStyle = OL; x.lineWidth = 2.6; }
    x.fillStyle = pal.p; x.globalAlpha = .55; (side ? [fx - 3] : [fx - 11, fx + 11]).forEach(bx => { x.beginPath(); x.ellipse(bx, fy + 5, 3, 2, 0, 0, 7); x.fill(); }); x.globalAlpha = 1;
    x.strokeStyle = pal.m; x.lineWidth = 1.8; x.beginPath(); x.arc(side ? fx + 3 : fx, fy + 6, 3, .15 * Math.PI, .85 * Math.PI); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6;
  }
  return (KSPR[k] = c);
}
/* pembesar piksel yang menghaluskan tepi (EPX / Scale2x & Scale3x) */
function scaleX(src, f) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const out = mk(w * f, h * f), oc = out.getContext('2d'), od = oc.createImageData(w * f, h * f), D = new Uint32Array(od.data.buffer), Sx = new Uint32Array(sd.buffer.slice(0));
  const px = (X, Y) => Sx[clamp(Y, 0, h - 1) * w + clamp(X, 0, w - 1)], W2 = w * f;
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) {
    const E = px(X, y), B = px(X, y - 1), Dd = px(X - 1, y), F = px(X + 1, y), H = px(X, y + 1);
    const o = y * f * W2 + X * f;
    if (f === 2) {
      const ok = B !== H && Dd !== F;
      D[o] = ok && Dd === B ? Dd : E; D[o + 1] = ok && B === F ? F : E; D[o + W2] = ok && Dd === H ? Dd : E; D[o + W2 + 1] = ok && H === F ? F : E;
    } else {
      const A = px(X - 1, y - 1), Cc = px(X + 1, y - 1), G2 = px(X - 1, y + 1), I = px(X + 1, y + 1), ok = B !== H && Dd !== F;
      const r = ok ? [Dd === B ? Dd : E, (Dd === B && E !== Cc) || (B === F && E !== A) ? B : E, B === F ? F : E,
        (Dd === B && E !== G2) || (Dd === H && E !== A) ? Dd : E, E, (B === F && E !== I) || (H === F && E !== Cc) ? F : E,
        Dd === H ? Dd : E, (Dd === H && E !== I) || (H === F && E !== G2) ? H : E, H === F ? F : E] : [E, E, E, E, E, E, E, E, E];
      for (let j = 0; j < 9; j++) D[o + Math.floor(j / 3) * W2 + j % 3] = r[j];
    }
  }
  oc.putImageData(od, 0, 0); return out;
}
function hq(img) {
  if (!KARTUN || Q < 2) return img;
  const key = '_hq' + Q; if (img[key]) return img[key];
  return (img[key] = Q === 3 ? scaleX(img, 3) : Q >= 4 ? scaleX(scaleX(img, 2), 2) : scaleX(img, 2));
}
function setLook(on) {
  KARTUN = !!on; try { localStorage.setItem(LOOK_KEY, on ? 'kartun' : 'piksel'); } catch (e) { }
  resize();
}
