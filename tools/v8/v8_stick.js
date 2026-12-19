(function () {
  /* v8.0: joystick analog. Di menu/dialog berfungsi seperti tombol arah. */
  const dp = $('dpad'); dp.innerHTML = '<div class="ring"></div><div class="knob"></div>';
  const knob = dp.querySelector('.knob'); let ptr = null, cur = null;
  function navDir(d) { if (d === cur) return; cur = d; if (d) navMove(d); }
  function upd(e) {
    const r = dp.getBoundingClientRect(), rad = r.width / 2; let dx = e.clientX - (r.left + rad), dy = e.clientY - (r.top + rad);
    const m = Math.hypot(dx, dy), lim = rad * .6; if (m > lim) { dx *= lim / m; dy *= lim / m; }
    knob.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
    const nx = dx / lim, ny = dy / lim, nm = Math.hypot(nx, ny);
    if (usesNav()) { Stick.on = false; Stick.x = Stick.y = 0; navDir(nm < .4 ? null : Math.abs(nx) > Math.abs(ny) ? (nx > 0 ? 'right' : 'left') : (ny > 0 ? 'down' : 'up')); return; }
    cur = null; const dz = .16;
    if (nm < dz) { Stick.x = Stick.y = 0; } else { const k = Math.min(1, (nm - dz) / (1 - dz)) / nm; Stick.x = nx * k; Stick.y = ny * k; }
    Stick.on = true;
  }
  function end() { ptr = null; cur = null; Stick.on = false; Stick.x = Stick.y = 0; knob.style.transform = ''; dp.classList.remove('on'); }
  dp.addEventListener('pointerdown', e => { e.preventDefault(); Snd.init(); ptr = e.pointerId; try { dp.setPointerCapture(ptr); } catch (_) { } dp.classList.add('on'); upd(e); });
  dp.addEventListener('pointermove', e => { if (e.pointerId === ptr) upd(e); });
  const endE = e => { if (e.pointerId === ptr) end(); };
  dp.addEventListener('pointerup', endE); dp.addEventListener('pointercancel', endE); dp.addEventListener('lostpointercapture', endE);
  window.addEventListener('blur', end);
  $('btnA').addEventListener('pointerdown', e => { e.preventDefault(); pressA(); });
  $('btnB').addEventListener('pointerdown', e => { e.preventDefault(); pressB(); });
})();

