// WARUNG YANG TIDAK PERNAH SEPI — cerita+alur ori, design/engine murni kit motion-hororku.
// FORMAT diisi build: 'short' 1080x1920 (canvas kit) / 'long' 1920x1080 (canvas di-resize runtime, lib tidak diubah).
const FORMAT = 'short';
const LONG = FORMAT === 'long';
if (LONG) {
  try { const c = document.querySelector('canvas'); c.width = 1920; c.height = 1080; } catch (e) {}
  try { W = 1920; H = 1080; PH = 850; } catch (e) {}
}
const SW = LONG ? 1920 : 1080, SH = LONG ? 850 : 1300, FH = LONG ? 1080 : 1920;
const U = LONG ? 0.82 : 1, V = SH / 1300;
const L = window.LINES;
const blink = (f, seed = 0) => { const k = (f + seed * 41) % (96 + seed * 17); return k === 0 ? .45 : k < 3 ? .05 : k === 3 ? .5 : 1; };
const after = (f, fr, d = 12) => ss((f - fr) / d);
function cam(cx, cy, z = 1, r = 0, dx = 0, dy = 0) { X.translate(cx + dx, cy + dy); X.rotate(r); X.scale(z, z); X.translate(-cx, -cy); }
const OC = document.createElement('canvas'); OC.width = SW; OC.height = SH;
function layer(fn, blur = 0, alpha = 1) {
  const old = X, m = old.getTransform(); X = OC.getContext('2d');
  X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
  X.clearRect(0, 0, SW, SH); X.setTransform(m); fn(); X = old;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = alpha;
  if (blur > .3) X.filter = `blur(${blur.toFixed(1)}px)`;
  X.drawImage(OC, 0, 0); X.restore();
}
const fx = v => v * SW, fy = v => v * SH;

// ---------- elemen warung ----------
function lampuGantung(x, y, s, f, warm = '255,170,80') {
  const fl = 1 + Math.sin(f * .8 + x) * .04;
  X.strokeStyle = '#120a05'; X.lineWidth = 4 * s;
  X.beginPath(); X.moveTo(x, y - 150 * s); X.lineTo(x, y - 26 * s); X.stroke();
  glow(x, y, 330 * s, warm, .42 * fl); glow(x, y, 110 * s, '255,225,170', .8 * fl);
  X.fillStyle = '#160c05'; X.beginPath();
  X.moveTo(x - 62 * s, y - 8 * s); X.lineTo(x + 62 * s, y - 8 * s); X.lineTo(x + 30 * s, y - 44 * s); X.lineTo(x - 30 * s, y - 44 * s); X.closePath(); X.fill();
  X.fillStyle = '#ffe2ae'; X.beginPath(); X.ellipse(x, y + 16 * s, 30 * s, 38 * s, 0, 0, 7); X.fill();
  X.fillStyle = '#fff6dc'; X.beginPath(); X.ellipse(x, y + 22 * s, 13 * s, 22 * s, 0, 0, 7); X.fill();
}
function piring(x, y, s, f, penuh = true, steam = true) {
  X.fillStyle = '#e8e2d4'; X.beginPath(); X.ellipse(x, y, 62 * s, 17 * s, 0, 0, 7); X.fill();
  X.fillStyle = '#cfc6b2'; X.beginPath(); X.ellipse(x, y - 3 * s, 48 * s, 12 * s, 0, 0, 7); X.fill();
  if (penuh) {
    X.fillStyle = '#f4ecd8'; X.beginPath(); X.ellipse(x - 8 * s, y - 14 * s, 34 * s, 17 * s, 0, Math.PI, 0); X.fill();
    X.fillStyle = '#8a4a1c'; X.beginPath(); X.ellipse(x + 26 * s, y - 10 * s, 17 * s, 10 * s, 0, 0, 7); X.fill();
    X.fillStyle = '#3f6b2e'; X.beginPath(); X.ellipse(x + 6 * s, y - 20 * s, 13 * s, 7 * s, -.4, 0, 7); X.fill();
  }
  if (steam) for (let i = 0; i < 3; i++) {
    const ph = (f * .9 + i * 23) % 60, a = .32 * (1 - ph / 60);
    X.strokeStyle = `rgba(240,240,235,${a})`; X.lineWidth = 5 * s; X.lineCap = 'round';
    const sx = x - 22 * s + i * 22 * s + Math.sin(f * .07 + i * 2) * 6 * s;
    X.beginPath(); X.moveTo(sx, y - 26 * s - ph * s);
    X.quadraticCurveTo(sx + 12 * s, y - 52 * s - ph * s, sx - 4 * s, y - 80 * s - ph * s); X.stroke();
  }
}
function gelas(x, y, s, f, penuh = true) {
  X.fillStyle = 'rgba(220,228,232,.85)';
  X.beginPath(); X.moveTo(x - 20 * s, y - 52 * s); X.lineTo(x + 20 * s, y - 52 * s); X.lineTo(x + 15 * s, y); X.lineTo(x - 15 * s, y); X.closePath(); X.fill();
  if (penuh) { X.fillStyle = '#5a2c10'; X.beginPath(); X.moveTo(x - 18 * s, y - 44 * s); X.lineTo(x + 18 * s, y - 44 * s); X.lineTo(x + 15 * s, y - 3 * s); X.lineTo(x - 15 * s, y - 3 * s); X.closePath(); X.fill();
    X.fillStyle = 'rgba(255,220,180,.5)'; X.beginPath(); X.ellipse(x, y - 44 * s, 18 * s, 4 * s, 0, 0, 7); X.fill(); }
}
function mejaBangku(cx, topY, s, f, opt = {}) {
  // bangku panjang + meja kayu, piring/gelas di atasnya
  X.fillStyle = '#241205';
  X.fillRect(cx - 300 * s, topY + 128 * s, 600 * s, 26 * s);
  [-260, 230].forEach(dx => X.fillRect(cx + dx * s, topY + 150 * s, 30 * s, 120 * s));
  X.fillStyle = '#3a1e08'; X.fillRect(cx - 330 * s, topY, 660 * s, 30 * s);
  X.fillStyle = '#57300f'; X.fillRect(cx - 330 * s, topY, 660 * s, 9 * s);
  [-290, 255].forEach(dx => { X.fillStyle = '#2a1606'; X.fillRect(cx + dx * s, topY + 28 * s, 34 * s, 150 * s); });
  if (opt.plates !== false) {
    piring(cx - 180 * s, topY - 6 * s, s, f, opt.penuh !== false);
    gelas(cx - 70 * s, topY - 4 * s, s, f);
    if (opt.plates2) { piring(cx + 150 * s, topY - 6 * s, s, f + 17, true); gelas(cx + 255 * s, topY - 4 * s, s, f); }
  }
}
function duduk(x, y, h, f, opt = {}) {
  y = y + h * .42; // pinggul di bangku, kaki turun ke lantai
  const eat = opt.eat ? Math.sin(f * .16 + x) * .35 : 0;
  person({ x, y, h, dir: opt.dir || 1, walk: null, pose: 'sit', lean: opt.lean ?? .16,
    cap: opt.cap || null, sarong: !!opt.sarong,
    armF: opt.armF ?? (.75 + eat), armF2: opt.armF2 ?? .55,
    armB: opt.armB ?? .45, armB2: opt.armB2 ?? .6,
    head: opt.head ?? .3, rim: opt.rim || '#a06a34', finger: !!opt.finger });
  if (opt.longHair) { // rambut panjang terbelah menjuntai
    X.strokeStyle = '#05060a'; X.lineCap = 'round';
    const hx = x + (opt.dir || 1) * h * .02, hy = y - h * .93;
    for (let i = 0; i < 16; i++) {
      const dx = (i - 8) * h * .012, len = h * (.42 + (i % 5) * .05);
      X.lineWidth = h * .011;
      X.beginPath(); X.moveTo(hx + dx, hy);
      X.quadraticCurveTo(hx + dx * 1.7 + Math.sin(f * .05 + i) * 4, hy + len * .55, hx + dx * 1.4, hy + len); X.stroke();
    }
  }
  if (opt.pale) { // wajah pucat samar profil
    const dir = opt.dir || 1, hx = x + dir * h * .055, hy = y - h * .90;
    X.save(); X.globalAlpha = .9;
    X.fillStyle = '#c3ccd2'; X.beginPath(); X.ellipse(hx, hy, h * .052, h * .075, dir * .18, 0, 7); X.fill();
    X.fillStyle = '#040507'; X.beginPath(); X.ellipse(hx + dir * h * .026, hy - h * .012, h * .011, h * .02, 0, 0, 7); X.fill();
    X.strokeStyle = 'rgba(4,5,7,.7)'; X.lineWidth = h * .006;
    X.beginPath(); X.moveTo(hx + dir * h * .026, hy + h * .01); X.lineTo(hx + dir * h * .02, hy + h * .055); X.stroke();
    X.restore();
  }
}
function bayangan(x, y, w, a = .5) {
  X.fillStyle = `rgba(0,0,0,${a})`; X.beginPath(); X.ellipse(x, y, w, w * .16, 0, 0, 7); X.fill();
}
function papanTeks(x, y, w, h, teks, fs, fg = '#ffca7a', bg = '#1c0f06') {
  X.fillStyle = bg; X.fillRect(x - w / 2, y - h / 2, w, h);
  X.strokeStyle = 'rgba(255,176,74,.55)'; X.lineWidth = 3; X.strokeRect(x - w / 2, y - h / 2, w, h);
  X.fillStyle = fg; X.font = `700 ${fs}px Georgia, serif`; X.textAlign = 'center';
  X.fillText(teks, x, y + fs * .36); X.textAlign = 'left';
}
function fotoDinding(x, y, w, h, f, opt = {}) {
  X.fillStyle = '#120a05'; X.fillRect(x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16);
  const g = X.createLinearGradient(x, y - h / 2, x, y + h / 2);
  g.addColorStop(0, opt.old ? '#8a6f4a' : '#5a4632'); g.addColorStop(1, opt.old ? '#5f4a2e' : '#33261a');
  X.fillStyle = g; X.fillRect(x - w / 2, y - h / 2, w, h);
  const n = opt.n || 3;
  for (let i = 0; i < n; i++) {
    const px = x - w / 2 + w * (i + .5) / n, py = y + h * .42, ph2 = h * .78;
    X.fillStyle = opt.pale && i === opt.paleAt ? '#aeb8be' : '#17110c';
    X.beginPath(); X.ellipse(px, py - ph2 * .72, ph2 * .13, ph2 * .17, 0, 0, 7); X.fill();
    X.beginPath(); X.moveTo(px - ph2 * .2, py); X.quadraticCurveTo(px, py - ph2 * .55, px + ph2 * .2, py); X.closePath(); X.fill();
    if (opt.bun && i === opt.bunAt) { X.beginPath(); X.arc(px - ph2 * .1, py - ph2 * .88, ph2 * .09, 0, 7); X.fill(); }
    if (opt.peci && i === opt.peciAt) { X.fillRect(px - ph2 * .13, py - ph2 * .95, ph2 * .26, ph2 * .12); }
  }
  if (opt.glow) glow(x, y, w * .9, '255,190,110', .18 + Math.sin(f * .06) * .04);
}
function sesajen(x, y, s, f, api = 0) {
  X.fillStyle = '#2a1606'; X.fillRect(x - 190 * s, y, 380 * s, 24 * s);
  [-160, 130].forEach(dx => X.fillRect(x + dx * s, y + 22 * s, 28 * s, 110 * s));
  // daun pisang + kembang tujuh rupa
  X.fillStyle = '#2e5c26'; X.beginPath(); X.ellipse(x - 60 * s, y - 8 * s, 120 * s, 26 * s, -.06, 0, 7); X.fill();
  const cols = ['#e8e2d4', '#d96a8a', '#e8b13a', '#b04a6a', '#e8e2d4', '#7a9a4a', '#d96a8a'];
  const r = rng(7);
  for (let i = 0; i < 42; i++) {
    X.fillStyle = cols[i % 7];
    X.beginPath(); X.ellipse(x - 160 * s + r() * 200 * s, y - 22 * s + r() * 26 * s, (7 + r() * 8) * s, (5 + r() * 6) * s, r() * 3, 0, 7); X.fill();
  }
  gelas(x + 105 * s, y - 4 * s, s * 1.1, f, true); // kopi hitam tanpa gula
  X.fillStyle = '#e8e2d4'; X.beginPath(); X.ellipse(x + 160 * s, y - 10 * s, 30 * s, 16 * s, 0, 0, 7); X.fill(); // telur
  // dupa berasap
  for (let i = 0; i < 3; i++) {
    const dx = x - 140 * s + i * 26 * s;
    X.strokeStyle = '#3a2410'; X.lineWidth = 4 * s;
    X.beginPath(); X.moveTo(dx, y - 6 * s); X.lineTo(dx + 6 * s, y - 95 * s); X.stroke();
    X.fillStyle = '#ff8a3a'; X.beginPath(); X.arc(dx + 6 * s, y - 97 * s, 5 * s, 0, 7); X.fill();
    const ph = (f * .7 + i * 31) % 70;
    X.strokeStyle = `rgba(230,230,225,${.3 * (1 - ph / 70)})`; X.lineWidth = 6 * s; X.lineCap = 'round';
    X.beginPath(); X.moveTo(dx + 6 * s, y - 105 * s - ph * s);
    X.quadraticCurveTo(dx + 26 * s, y - 150 * s - ph * s, dx - 2 * s, y - 195 * s - ph * s); X.stroke();
  }
  if (api > 0) apiUnggun(x, y - 10 * s, s * 2.2, f, api);
}
function apiUnggun(x, y, s, f, k = 1) {
  glow(x, y - 90 * s, 420 * s * k, '255,120,40', .55 * k);
  for (let i = 0; i < 26; i++) {
    const r = rng(i * 13 + 5), ph = ((f * (1.6 + r()) + i * 37) % 46) / 46;
    const fx2 = x + (r() - .5) * 300 * s * (1 - ph * .6), fy2 = y - ph * 330 * s * k;
    const rad = (46 - ph * 34) * s * k;
    X.fillStyle = ph < .35 ? 'rgba(255,190,80,.85)' : ph < .7 ? 'rgba(255,110,35,.7)' : 'rgba(160,50,20,.45)';
    X.beginPath(); X.ellipse(fx2, fy2, rad * .62, rad, Math.sin(f * .2 + i) * .3, 0, 7); X.fill();
  }
  for (let i = 0; i < 20; i++) { // bara beterbangan
    const r = rng(i * 29 + 3), ph = ((f * 2.2 + i * 53) % 80) / 80;
    X.fillStyle = `rgba(255,${150 + (i % 5) * 18},60,${.9 * (1 - ph)})`;
    X.beginPath(); X.arc(x + (r() - .5) * 380 * s + ph * 90 * s, y - ph * 460 * s * k, 4.5 * s, 0, 7); X.fill();
  }
}

// ---------- set ----------
function dindingWarung(f, opt = {}) {
  const g = X.createLinearGradient(0, 0, 0, SH);
  g.addColorStop(0, opt.terang ? '#6f421e' : '#3d2210');
  g.addColorStop(.65, opt.terang ? '#5c3616' : '#2e180a');
  g.addColorStop(1, '#1c0f06');
  X.fillStyle = g; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4);
  planks(-SW * .1, SH * .06, SW * 1.2, SH * .72, opt.terang ? '#65401a' : '#3a200c', Math.max(4, Math.round(6 * U)));
  // tenda garis atas
  for (let i = 0; i < 14; i++) {
    X.fillStyle = i % 2 ? '#7a3a1c' : '#c8b490';
    X.beginPath();
    const x0 = -SW * .1 + i * SW * 1.2 / 14;
    X.moveTo(x0, -SH * .02); X.lineTo(x0 + SW * 1.2 / 14, -SH * .02);
    X.lineTo(x0 + SW * 1.2 / 14 - 14 * U, SH * .085); X.lineTo(x0 + 14 * U, SH * .085); X.closePath(); X.fill();
  }
  X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-SW * .2, SH * .085, SW * 1.4, SH * .02);
  // lantai
  X.fillStyle = '#241205'; X.fillRect(-SW * .2, SH * .80, SW * 1.4, SH * .4);
  X.fillStyle = 'rgba(255,176,74,.10)'; X.beginPath(); X.ellipse(SW * .5, SH * .88, SW * .55, SH * .09, 0, 0, 7); X.fill();
  if (opt.papan !== false) papanTeks(SW * .5, SH * .155, Math.min(SW * .62, 760 * U), 74 * V + 18, 'WARUNG MAKAN', Math.round(44 * U));
  if (opt.menu) {
    papanTeks(SW * (LONG ? .13 : .17), SH * .34, 250 * U, 300 * V, '', 30);
    X.fillStyle = '#e8dcc2'; X.font = `700 ${Math.round(30 * U)}px Georgia, serif`; X.textAlign = 'center';
    ['MENU', 'NASI RAMES', 'AYAM GORENG', 'SOTO', 'KOPI', 'TEH MANIS'].forEach((t2, i) =>
      X.fillText(t2, SW * (LONG ? .13 : .17), SH * .34 - 108 * V + i * 46 * V));
    X.textAlign = 'left';
  }
  if (opt.foto) {
    fotoDinding(SW * (LONG ? .86 : .82), SH * .32, 300 * U, 200 * V, f, { n: 4, old: true, bun: true, bunAt: 1, peci: true, peciAt: 3 });
    fotoDinding(SW * (LONG ? .70 : .60), SH * .30, 210 * U, 150 * V, f, { n: 3, old: true });
  }
  lampuGantung(SW * .26, SH * .30, U * (LONG ? .9 : 1), f);
  lampuGantung(SW * .74, SH * .30, U * (LONG ? .9 : 1), f + 40);
  if (LONG) lampuGantung(SW * .5, SH * .27, U * .8, f + 80);
}
function pembeliRamai(f, opt = {}) {
  // barisan bangku penuh pembeli asing makan tanpa bicara
  const rows = LONG ? 2 : 3;
  for (let r2 = 0; r2 < rows; r2++) {
    const yBase = SH * ((LONG ? .56 : .62) + r2 * .13), s = (0.62 + r2 * .24) * U, h = SH * (.30 + r2 * .055);
    const cols = LONG ? 4 : 2;
    for (let c = 0; c < cols; c++) {
      const cx = SW * ((c + .5) / cols) + (r2 % 2 ? SW * .03 : -SW * .02);
      if (opt.skip && opt.skip(r2, c)) continue;
      mejaBangku(cx, yBase, s * .82, f + r2 * 31 + c * 17, { plates2: true });
      duduk(cx - 150 * s, yBase + 128 * s, h, f + c * 40, { eat: !opt.diam, dir: 1, pale: opt.pale, head: opt.diam ? .12 : .34 });
      duduk(cx + 165 * s, yBase + 128 * s, h * .96, f + c * 57 + 9, { eat: !opt.diam, dir: -1, pale: opt.pale, cap: (r2 + c) % 3 === 0 ? 'peci' : null, head: opt.diam ? .12 : .34 });
    }
  }
}
function perempuanUjung(x, y, h, f, opt = {}) {
  bayangan(x, y + h * .42 + 6, h * .34, opt.tanpaBayangan ? 0 : .5);
  duduk(x, y, h, f, { dir: opt.dir || -1, longHair: true, pale: true, eat: false,
    armF: opt.armF ?? .55, armF2: .5, armB: .4, armB2: .55, head: opt.head ?? .22, rim: '#c8d4de' });
}
function rian(x, y, h, f, opt = {}) {
  bayangan(x, y + 6, h * .3, .5);
  person({ x, y, h, dir: opt.dir || 1, walk: opt.walk ?? null, pose: opt.pose || null,
    lean: opt.lean ?? .05, cap: null, sarong: false,
    armF: opt.armF ?? .5, armF2: opt.armF2 ?? .3, armB: opt.armB ?? -.3, armB2: opt.armB2 ?? -.25,
    head: opt.head ?? .1, rim: '#c98a4a', finger: !!opt.finger });
}
function sari(x, y, h, f, opt = {}) {
  bayangan(x, y + 6, h * .3, .5);
  person({ x, y, h, dir: opt.dir || -1, walk: opt.walk ?? null, pose: opt.pose || null,
    lean: opt.lean ?? .06, cap: 'bun', sarong: true,
    armF: opt.armF ?? .45, armF2: opt.armF2 ?? .45, armB: opt.armB ?? .35, armB2: opt.armB2 ?? .5,
    head: opt.head ?? .16, rim: '#c98a4a' });
}
function pakDarma(x, y, h, f, opt = {}) {
  bayangan(x, y + 6, h * .32, .5);
  person({ x, y, h, dir: opt.dir || 1, walk: opt.walk ?? null, pose: opt.pose || null,
    lean: opt.lean ?? .1, cap: 'peci', sarong: true,
    armF: opt.armF ?? .4, armF2: opt.armF2 ?? .4, armB: opt.armB ?? -.35, armB2: opt.armB2 ?? -.45,
    head: opt.head ?? .14, rim: '#b57a3e', finger: !!opt.finger });
}
function buImas(x, y, h, f, opt = {}) {
  bayangan(x, y + 6, h * .3, .5);
  person({ x, y, h, dir: opt.dir || 1, walk: opt.walk ?? null, pose: opt.pose || null,
    lean: opt.lean ?? .14, cap: 'bun', sarong: true,
    armF: opt.armF ?? .4, armF2: opt.armF2 ?? .5, armB: opt.armB ?? .3, armB2: opt.armB2 ?? .55,
    head: opt.head ?? .2, rim: '#d8c8b0' });
}
function closeUp(f, t, who, opt = {}) {
  // close-up wajah kena cahaya lampu, latar warung blur (cara repo face())
  layer(() => { dindingWarung(f, { terang: true, menu: true, foto: true }); pembeliRamai(f, {}); }, 8, .92);
  X.fillStyle = 'rgba(10,5,2,.42)'; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4);
  const dir = opt.dir || 1, cx = SW * (dir > 0 ? .42 : .58), cy = SH * .52;
  const s = SH * (opt.s || .62);
  if (who === 'PEREMPUAN') { // wajah pucat + rambut panjang, mata hitam cekung
    const fs2 = s * .82;
    glow(cx + dir * fs2 * .3, cy, fs2 * .8, '200,215,230', .22);
    // rambut di belakang wajah
    X.strokeStyle = '#05060a'; X.lineCap = 'round';
    for (let i = 0; i < 30; i++) {
      const hx = cx + (i - 15) * fs2 * .052, len = fs2 * (1.15 + (i % 6) * .13);
      X.lineWidth = fs2 * .026;
      X.beginPath(); X.moveTo(hx, cy - fs2 * .52);
      X.quadraticCurveTo(hx + Math.sin(f * .05 + i * 1.7) * fs2 * .06, cy + len * .3, hx - fs2 * .04, cy - fs2 * .52 + len); X.stroke();
    }
    X.save(); X.translate(cx, cy); X.rotate(dir * .08);
    X.fillStyle = '#bcc6cd'; X.beginPath(); X.ellipse(0, 0, fs2 * .27, fs2 * .42, 0, 0, 7); X.fill();
    X.fillStyle = 'rgba(90,105,120,.5)'; X.beginPath(); X.ellipse(dir * fs2 * .12, 0, fs2 * .15, fs2 * .42, 0, -Math.PI / 2, Math.PI / 2, dir < 0); X.fill();
    X.fillStyle = '#040507';
    X.beginPath(); X.ellipse(dir * fs2 * .09, -fs2 * .09, fs2 * .038, fs2 * .072, dir * .15, 0, 7); X.fill();
    X.beginPath(); X.ellipse(-dir * fs2 * .12, -fs2 * .07, fs2 * .034, fs2 * .064, -dir * .15, 0, 7); X.fill();
    X.fillStyle = 'rgba(235,242,250,.95)';
    X.beginPath(); X.arc(dir * fs2 * .105, -fs2 * .06, fs2 * .011, 0, 7); X.fill();
    X.strokeStyle = 'rgba(4,5,7,.75)'; X.lineCap = 'round'; X.lineWidth = fs2 * .014;
    X.beginPath(); X.moveTo(dir * fs2 * .09, -fs2 * .005); X.lineTo(dir * fs2 * .07, fs2 * .21); X.stroke();
    X.beginPath(); X.ellipse(dir * fs2 * .02, fs2 * .27, fs2 * .062, fs2 * .03 + Math.abs(Math.sin(f * .5)) * fs2 * .018, 0, 0, 7); X.stroke();
    X.restore();
    // helai depan tipis di sisi wajah saja
    X.strokeStyle = 'rgba(5,6,10,.9)'; X.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const side = i < 4 ? -1 : 1, hx = cx + side * fs2 * (.24 + (i % 4) * .045), len = fs2 * (1.0 + (i % 3) * .16);
      X.lineWidth = fs2 * .016;
      X.beginPath(); X.moveTo(hx, cy - fs2 * .5);
      X.quadraticCurveTo(hx + side * fs2 * .05, cy + len * .25, hx - side * fs2 * .02, cy - fs2 * .5 + len); X.stroke();
    }
  } else {
    face({ x: cx, y: cy, s, dir, rot: opt.rot ?? .03, rim: opt.rim || '#c98a4a',
      expr: { eye: blink(f, opt.seed || 2), pupil: opt.pupil ?? .5, brow: opt.brow ?? .6,
        mouth: (opt.mouth ?? .12) + Math.abs(Math.sin(f * 1.6)) * .12, sweat: !!opt.sweat, look: opt.look ?? .6 },
      light: { x: cx + dir * s * .75, y: cy + s * .25, r: s * 1.15, color: '255,170,85', a: .6 } });
    if (who === 'PAK DARMA') { // peci + jenggot abu
      X.fillStyle = '#0d0a08'; X.fillRect(cx - s * .30, cy - s * .62, s * .58, s * .20);
      X.strokeStyle = 'rgba(255,176,74,.4)'; X.lineWidth = 4; X.strokeRect(cx - s * .30, cy - s * .62, s * .58, s * .20);
      X.strokeStyle = 'rgba(200,200,195,.75)'; X.lineCap = 'round';
      for (let i = 0; i < 14; i++) { const hx = cx + dir * s * .16 + (i - 7) * s * .022;
        X.lineWidth = s * .012; X.beginPath(); X.moveTo(hx, cy + s * .30);
        X.quadraticCurveTo(hx + dir * s * .05, cy + s * .48, hx, cy + s * (.58 + (i % 4) * .05)); X.stroke(); }
    }
    if (who === 'SARI' || who === 'BU IMAS') { // sanggul
      X.fillStyle = who === 'BU IMAS' ? '#6a625a' : '#0d0a08';
      X.beginPath(); X.arc(cx - dir * s * .34, cy - s * .42, s * .17, 0, 7); X.fill();
      X.strokeStyle = 'rgba(255,176,74,.45)'; X.lineWidth = 4;
      X.beginPath(); X.arc(cx - dir * s * .34, cy - s * .42, s * .17, Math.PI * .9, Math.PI * 1.7); X.stroke();
    }
  }
  lampuGantung(cx + dir * s * .85, cy + s * .1, U * 1.15, f);
  mist(SH * .92, 80 * V, .10, '200,180,150', 10, f * 1.2);
}

function langitSenja(f, opt = {}) {
  const g = X.createLinearGradient(0, 0, 0, SH);
  if (opt.pagi) { g.addColorStop(0, '#7d94ad'); g.addColorStop(.55, '#c9b490'); g.addColorStop(1, '#e8c898'); }
  else if (opt.malam) { g.addColorStop(0, '#0d1420'); g.addColorStop(.6, '#263040'); g.addColorStop(1, '#3d2c1c'); }
  else { g.addColorStop(0, '#2c3a5c'); g.addColorStop(.5, '#8a5a4a'); g.addColorStop(.78, '#e08a4a'); g.addColorStop(1, '#f0b070'); }
  X.fillStyle = g; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4);
  if (opt.malam) moon(SW * .82, SH * .14, 40 * U, .9);
  else { glow(SW * .78, SH * .30, 340 * U, '255,170,90', .5);
    X.fillStyle = '#ffd9a0'; X.beginPath(); X.arc(SW * .78, SH * .30, 52 * U, 0, 7); X.fill(); }
  ridge(3, SH * .66, 60 * V, opt.pagi ? '#5a6a72' : '#232c3a',
    [{ x: SW * .15, h: 150 * V, w: 340 * U }, { x: SW * .9, h: 110 * V, w: 300 * U }]);
  forest(21, SH * .70, LONG ? 22 : 14, 150 * V, 280 * V, opt.pagi ? '#46545a' : '#161e2a');
}
function rumahKampung(x, baseY, w, h, f, opt = {}) {
  X.fillStyle = opt.wall || '#2e1c0e'; X.fillRect(x - w / 2, baseY - h, w, h);
  planks(x - w / 2, baseY - h, w, h, opt.wall || '#33200f', 5);
  X.fillStyle = '#120a05'; X.beginPath();
  X.moveTo(x - w * .62, baseY - h); X.lineTo(x, baseY - h * 1.42); X.lineTo(x + w * .62, baseY - h);
  X.lineTo(x + w * .48, baseY - h); X.lineTo(x, baseY - h * 1.26); X.lineTo(x - w * .48, baseY - h); X.closePath(); X.fill();
  X.strokeStyle = 'rgba(255,176,74,.3)'; X.lineWidth = 3;
  X.beginPath(); X.moveTo(x - w * .62, baseY - h); X.lineTo(x, baseY - h * 1.42); X.lineTo(x + w * .62, baseY - h); X.stroke();
  const fl = .85 + Math.sin(f * .5 + x) * .1;
  if (opt.jendela !== false) {
    glow(x - w * .18, baseY - h * .45, w * .5, '255,160,70', .35 * fl);
    X.fillStyle = '#ffca7a'; X.fillRect(x - w * .30, baseY - h * .62, w * .24, h * .34);
    X.strokeStyle = '#1c0f06'; X.lineWidth = 6; X.strokeRect(x - w * .30, baseY - h * .62, w * .24, h * .34);
    X.beginPath(); X.moveTo(x - w * .18, baseY - h * .62); X.lineTo(x - w * .18, baseY - h * .28); X.stroke();
  }
  X.fillStyle = '#160b04'; X.fillRect(x + w * .12, baseY - h * .58, w * .22, h * .58);
}
function warungLuar(f, opt = {}) {
  // tenda warung terang dari jalan, antrean wajah asing
  const cx = SW * .5, baseY = SH * .86, w = SW * (LONG ? .62 : .94), h = SH * .42;
  glow(cx, baseY - h * .5, w * .75, '255,160,70', opt.sepi ? .12 : .4);
  X.fillStyle = opt.sepi ? '#241708' : '#3d2210'; X.fillRect(cx - w / 2, baseY - h, w, h);
  planks(cx - w / 2, baseY - h, w, h, opt.sepi ? '#2a1a0a' : '#4a2a12', 6);
  for (let i = 0; i < 12; i++) { // tenda garis
    X.fillStyle = i % 2 ? '#7a3a1c' : '#c8b490';
    const x0 = cx - w * .58 + i * w * 1.16 / 12;
    X.beginPath(); X.moveTo(x0, baseY - h * 1.06); X.lineTo(x0 + w * 1.16 / 12, baseY - h * 1.06);
    X.lineTo(x0 + w * 1.16 / 12 - 16 * U, baseY - h * .88); X.lineTo(x0 + 16 * U, baseY - h * .88); X.closePath(); X.fill();
  }
  papanTeks(cx, baseY - h * .97, Math.min(w * .7, 720 * U), 66 * V + 16,
    opt.sepi ? 'WARUNG — TUTUP' : 'WARUNG MAKAN', Math.round(42 * U), opt.sepi ? '#9a8a70' : '#ffca7a');
  // bukaan terang + siluet pembeli di dalam
  const ow = w * .84, oh = h * .62, oy = baseY - oh;
  const g = X.createLinearGradient(0, oy, 0, baseY);
  g.addColorStop(0, opt.sepi ? '#2a1e12' : '#c97a28'); g.addColorStop(1, opt.sepi ? '#17100a' : '#8a4a16');
  X.fillStyle = g; X.fillRect(cx - ow / 2, oy, ow, oh);
  if (!opt.sepi) {
    for (let i = 0; i < (LONG ? 7 : 5); i++) {
      const px = cx - ow / 2 + ow * (i + .5) / (LONG ? 7 : 5);
      duduk(px, baseY - oh * .06, oh * .92, f + i * 43, { eat: !opt.diam, dir: i % 2 ? -1 : 1, head: opt.diam ? .1 : .32 });
    }
    lampuGantung(cx - ow * .28, oy + oh * .22, U * .8, f);
    lampuGantung(cx + ow * .28, oy + oh * .22, U * .8, f + 50);
  } else {
    mejaBangku(cx - ow * .22, baseY - oh * .34, U * .8, f, { plates: false });
    mejaBangku(cx + ow * .24, baseY - oh * .34, U * .8, f, { plates: false });
  }
  [-.5, .5].forEach(k => { X.fillStyle = '#160b04'; X.fillRect(cx + k * ow - 12 * U, oy - 10, 24 * U, oh + 10); });
  if (opt.antre && !opt.sepi) { // antrean sampai luar tenda, diam
    const n = LONG ? 6 : 4;
    for (let i = 0; i < n; i++) {
      const px = cx + ow * .62 + i * SW * .055, py = baseY + SH * .015 + i * SH * .008;
      bayangan(px, py + 4, 60 * U, .45);
      person({ x: px, y: py, h: SH * .34, dir: -1, walk: null, lean: .06, cap: i % 3 === 0 ? 'peci' : null,
        armF: .3, armF2: .4, armB: -.25, armB2: -.3, head: .24, rim: '#8a5a30' });
    }
  }
}
function dapur(f, opt = {}) {
  const g = X.createLinearGradient(0, 0, 0, SH);
  g.addColorStop(0, '#4a2a12'); g.addColorStop(1, '#201106');
  X.fillStyle = g; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4);
  planks(-SW * .1, SH * .05, SW * 1.2, SH * .75, '#452712', 6);
  X.fillStyle = '#1c0f06'; X.fillRect(-SW * .2, SH * .82, SW * 1.4, SH * .38);
  // rak bumbu + toples
  [0.24, 0.38].forEach((yy, ri) => {
    X.fillStyle = '#241205'; X.fillRect(SW * .06, SH * yy, SW * .34, 14 * V);
    for (let i = 0; i < 6; i++) {
      const jx = SW * .085 + i * SW * .052, jh = SH * (.07 + (i % 3) * .015);
      X.fillStyle = ['#8a5a2a', '#6b7a3a', '#a03a2a', '#c8a04a', '#5a6a7a', '#8a4a6a'][i];
      X.fillRect(jx, SH * yy - jh, SW * .036, jh);
      X.fillStyle = '#160b04'; X.fillRect(jx - 3, SH * yy - jh - 10 * V, SW * .036 + 6, 12 * V);
    }
  });
  // kompor + panci mengepul
  const kx = SW * (LONG ? .78 : .72), ky = SH * .82;
  X.fillStyle = '#1a120a'; X.fillRect(kx - 190 * U, ky - SH * .20, 380 * U, SH * .20);
  apiUnggun(kx - 80 * U, ky - SH * .20, U * .55, f, .8);
  apiUnggun(kx + 90 * U, ky - SH * .20, U * .45, f + 30, .7);
  [[-80, 120], [90, 95]].forEach(([dx, rr]) => {
    X.fillStyle = '#3a3f45'; X.beginPath(); X.ellipse(kx + dx * U, ky - SH * .235, rr * U, rr * .62 * U, 0, 0, 7); X.fill();
    X.fillStyle = '#22262b'; X.beginPath(); X.ellipse(kx + dx * U, ky - SH * .27, rr * .92 * U, rr * .2 * U, 0, 0, 7); X.fill();
    for (let i = 0; i < 3; i++) {
      const ph = (f * .8 + i * 27 + dx) % 64;
      X.strokeStyle = `rgba(240,240,235,${.3 * (1 - ph / 64)})`; X.lineWidth = 7 * U; X.lineCap = 'round';
      const sx = kx + (dx - 40 + i * 40) * U + Math.sin(f * .06 + i * 2) * 8 * U;
      X.beginPath(); X.moveTo(sx, ky - SH * .29 - ph * V);
      X.quadraticCurveTo(sx + 16 * U, ky - SH * .34 - ph * V, sx - 6 * U, ky - SH * .40 - ph * V); X.stroke();
    }
  });
  // pintu ruang belakang di tengah-belakang
  const px = SW * .5, pw = SW * (LONG ? .16 : .26), ph2 = SH * .56, py = SH * .82 - ph2;
  X.fillStyle = '#120a05'; X.fillRect(px - pw / 2 - 14, py - 14, pw + 28, ph2 + 14);
  planks(px - pw / 2, py, pw, ph2, '#2a1606', 4);
  X.strokeStyle = 'rgba(255,176,74,.35)'; X.lineWidth = 4; X.strokeRect(px - pw / 2, py, pw, ph2);
  X.fillStyle = '#c8a04a'; X.beginPath(); X.arc(px + pw * .34, py + ph2 * .52, 11 * U, 0, 7); X.fill();
  if (opt.celah) { // celah cahaya + bau kembang: garis terang di bawah pintu
    glow(px, SH * .82, pw * 1.1, '255,170,80', .35 + Math.sin(f * .07) * .08);
    X.fillStyle = 'rgba(255,190,100,.85)'; X.fillRect(px - pw / 2, SH * .82 - 7 * V, pw, 7 * V);
  }
  papanTeks(px, py - SH * .045, pw * 1.15, 52 * V + 12, 'RUANG BELAKANG', Math.round(30 * U));
  lampuGantung(SW * .24, SH * .20, U * .95, f);
  lampuGantung(SW * .76, SH * .20, U * .95, f + 60);
}
function posRonda(f) {
  langitSenja(f, { pagi: true });
  X.fillStyle = '#4a4238'; X.fillRect(-SW * .2, SH * .78, SW * 1.4, SH * .42);
  X.fillStyle = 'rgba(255,220,170,.18)'; X.beginPath(); X.ellipse(SW * .5, SH * .86, SW * .6, SH * .08, 0, 0, 7); X.fill();
  const cx = SW * .5, baseY = SH * .84, w = SW * (LONG ? .5 : .86), h = SH * .46;
  X.fillStyle = '#3a2c1c'; X.fillRect(cx - w / 2, baseY - h, w, h);
  planks(cx - w / 2, baseY - h, w, h, '#453322', 6);
  X.fillStyle = '#1c130a'; X.beginPath();
  X.moveTo(cx - w * .6, baseY - h); X.lineTo(cx, baseY - h * 1.38); X.lineTo(cx + w * .6, baseY - h);
  X.lineTo(cx + w * .46, baseY - h); X.lineTo(cx, baseY - h * 1.22); X.lineTo(cx - w * .46, baseY - h); X.closePath(); X.fill();
  papanTeks(cx, baseY - h * .92, w * .52, 60 * V + 14, 'POS RONDA', Math.round(40 * U), '#e8dcc2', '#241708');
  // bukaan + bangku panjang, tubuh tertutup kain
  const ow = w * .82, oh = h * .6, oy = baseY - oh;
  X.fillStyle = '#241a10'; X.fillRect(cx - ow / 2, oy, ow, oh);
  X.fillStyle = '#2e1c0e'; X.fillRect(cx - ow * .42, baseY - oh * .30, ow * .84, 22 * V);
  [-.36, .36].forEach(k => X.fillRect(cx + k * ow, baseY - oh * .28, 26 * U, oh * .28));
  X.fillStyle = '#b8b0a0'; X.beginPath();
  X.moveTo(cx - ow * .40, baseY - oh * .30);
  X.quadraticCurveTo(cx - ow * .30, baseY - oh * .52, cx - ow * .12, baseY - oh * .46);
  X.quadraticCurveTo(cx + ow * .12, baseY - oh * .40, cx + ow * .38, baseY - oh * .34);
  X.lineTo(cx + ow * .40, baseY - oh * .30); X.closePath(); X.fill();
  X.strokeStyle = 'rgba(60,50,40,.5)'; X.lineWidth = 3;
  X.beginPath(); X.moveTo(cx - ow * .12, baseY - oh * .46); X.quadraticCurveTo(cx, baseY - oh * .36, cx + ow * .1, baseY - oh * .38); X.stroke();
  // kentongan tergantung
  X.strokeStyle = '#160b04'; X.lineWidth = 4;
  X.beginPath(); X.moveTo(cx + ow * .44, oy); X.lineTo(cx + ow * .44, oy + oh * .3); X.stroke();
  X.fillStyle = '#6b4423'; X.beginPath(); X.ellipse(cx + ow * .44, oy + oh * .42, 26 * U, 62 * V, 0, 0, 7); X.fill();
  mist(SH * .80, 70 * V, .14, '220,210,190', 8, f * .7);
}
function ruangBelakang(f, opt = {}) {
  const g = X.createLinearGradient(0, 0, 0, SH);
  g.addColorStop(0, '#241106'); g.addColorStop(1, '#0d0603');
  X.fillStyle = g; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4);
  planks(-SW * .1, SH * .04, SW * 1.2, SH * .8, '#2a1606', 7);
  X.fillStyle = '#140a04'; X.fillRect(-SW * .2, SH * .84, SW * 1.4, SH * .36);
  // foto-foto karyawan di dinding
  const names = opt.fotoRian ? 4 : 3;
  for (let i = 0; i < names; i++) {
    const px = SW * (.5 + (i - (names - 1) / 2) * (LONG ? .17 : .24)), py = SH * .30;
    const isRian = opt.fotoRian && i === names - 1;
    fotoDinding(px, py, (LONG ? 250 : 215) * U, 285 * V, f, { n: 1, old: !isRian, pale: true, paleAt: 0, glow: isRian });
    if (isRian) papanTeks(px, py + SH * .17, 230 * U, 54 * V, 'BESOK', Math.round(36 * U), '#ff6a4a', '#200a06');
  }
  sesajen(SW * .5, SH * .72, U * (LONG ? 1.15 : 1), f, opt.api || 0);
  lampuGantung(SW * .18, SH * .22, U * .8, f);
  lampuGantung(SW * .82, SH * .22, U * .8, f + 70);
  mist(SH * .86, 90 * V, .16, '190,170,150', 12, f * 1.1);
}

// ---------- shot ----------
const ORIG = [];
const shot = (line, draw, opts = {}) => ORIG.push({ draw, ...opts });
function interior(f, opt = {}) {
  dindingWarung(f, { terang: true, menu: true, foto: true, ...opt });
  if (opt.ramai !== false) pembeliRamai(f, { diam: opt.diam, pale: opt.pale });
}
function mejaUjung(f, opt = {}) {
  // meja bangku paling ujung di foreground + bangku kosong berpiring mengepul
  const cx = SW * (LONG ? .60 : .58), topY = SH * .74, s = U * (LONG ? 1.05 : 1.12);
  bayangan(cx, SH * .97, SW * .34, .55);
  mejaBangku(cx, topY, s, f, { plates2: true });
  perempuanUjung(cx + 205 * s, topY + 132 * s, SH * .40, f,
    { dir: -1, tanpaBayangan: opt.tanpaBayangan, head: opt.kepala ?? .22 });
  if (opt.samar) { // sosok samar duduk di bangku kosong
    X.save(); X.globalAlpha = .38 + Math.sin(f * .06) * .08;
    duduk(cx - 185 * s, topY + 132 * s, SH * .38, f, { dir: 1, pale: true, eat: false, head: .3 });
    X.restore();
  }
  return { cx, topY, s };
}
// Scene 1 hook
shot(0, (f, t) => { cam(SW * .5, SH * .55, 1 + .12 * ss(t));
  interior(f); mejaUjung(f);
  rian(SW * (LONG ? .16 : .14), SH * .93, SH * .46, f, { dir: 1, armF: .85, armF2: .15, head: .05 });
  piring(SW * (LONG ? .16 : .14) + 120 * U, SH * .93 - SH * .46 * .62, U * .8, f); });
shot(1, (f, t) => { cam(SW * .5, SH * .5, 1.02 + .1 * ss(t)); closeUp(f, t, 'PEREMPUAN', { dir: -1 }); });
shot(2, (f, t) => { cam(SW * .52, SH * .58, 1.05 + .16 * ss(t));
  interior(f); const m = mejaUjung(f);
  rian(SW * (LONG ? .20 : .16), SH * .94, SH * .47, f, { dir: 1, lean: -.04, armF: .7, armF2: .3, head: -.08 });
  glow(m.cx - 180 * m.s, m.topY - 40, 260 * U, '255,200,140', .3); });
shot(3, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: .9, pupil: .45, sweat: true, seed: 3 }));
shot(4, (f, t) => closeUp(f, t, 'PEREMPUAN', { dir: -1, s: .68 }));
// Scene 2 jalan kampung senja ke malam
shot(5, (f, t) => { cam(SW * .5, SH * .55, 1 + .14 * ss(t), 0, -SW * .03 * t, 0);
  langitSenja(f, { malam: t > .55 });
  rumahKampung(SW * .10, SH * .84, SW * .30, SH * .34, f);
  rumahKampung(SW * .93, SH * .84, SW * .26, SH * .30, f + 20);
  X.fillStyle = '#1c1410'; X.fillRect(-SW * .2, SH * .84, SW * 1.4, SH * .36);
  X.fillStyle = 'rgba(255,190,120,.14)'; X.beginPath(); X.ellipse(SW * .5, SH * .90, SW * .55, SH * .06, 0, 0, 7); X.fill();
  warungLuar(f, { antre: true });
  mist(SH * .82, 70 * V, .12, '200,180,160', 9, f * 1.1); });
// Scene 3 syarat Pak Darma (dapur)
shot(6, (f, t) => { cam(SW * .5, SH * .55, 1 + .1 * ss(t)); dapur(f);
  pakDarma(SW * (LONG ? .30 : .26), SH * .93, SH * .47, f, { dir: 1, armF: 1.3, armF2: .12, finger: true, head: -.02 });
  rian(SW * (LONG ? .68 : .74), SH * .94, SH * .45, f, { dir: -1, head: .14 }); });
shot(7, (f, t) => closeUp(f, t, 'RIAN', { dir: -1, brow: .5, seed: 5 }));
shot(8, (f, t) => closeUp(f, t, 'PAK DARMA', { dir: 1, brow: .8, pupil: .55, look: .2, seed: 7 }));
shot(9, (f, t) => { cam(SW * .5, SH * .55, 1.04 + .12 * ss(t)); dapur(f, { celah: true });
  sari(SW * (LONG ? .62 : .66), SH * .94, SH * .44, f, { dir: -1, lean: .12, armF: .9, armF2: .2, head: .1 });
  rian(SW * (LONG ? .34 : .30), SH * .94, SH * .46, f, { dir: 1, head: .08 }); });
// Scene 4 tanpa bayangan
shot(10, (f, t) => { cam(SW * .54, SH * .58, 1.04 + .15 * ss(t));
  interior(f); mejaUjung(f, { tanpaBayangan: true });
  // bayangan pembeli lain terlihat, bawah perempuan kosong terang
  glow(SW * (LONG ? .80 : .82), SH * .95, 300 * U, '255,210,150', .28); });
shot(11, (f, t) => { cam(SW * .5, SH * .56, 1.05 + .1 * ss(t)); interior(f);
  rian(SW * (LONG ? .38 : .34), SH * .94, SH * .46, f, { dir: 1, lean: .12, armF: 1.15, armF2: .2, finger: true, head: -.05 });
  sari(SW * (LONG ? .60 : .68), SH * .94, SH * .44, f, { dir: -1, lean: .1, head: .2 }); });
shot(12, (f, t) => closeUp(f, t, 'SARI', { dir: -1, brow: 1, pupil: .4, sweat: true, seed: 11 }));
// Scene 5 suara piring ruang belakang
shot(13, (f, t) => { cam(SW * .5, SH * .55, 1 + .16 * ss(t)); dapur(f, { celah: true });
  const trem = Math.sin(f * 1.3) * .01;
  rian(SW * (LONG ? .30 : .24), SH * .94, SH * .46, f, { dir: 1, lean: .1 + trem, armF: .95, armF2: .25, finger: true, head: -.06 });
  // denting piring visual: kilatan kecil dari celah pintu
  if (f % 90 < 12) glow(SW * .5, SH * .80, 200 * U, '255,220,170', .5 * (1 - (f % 90) / 12)); });
shot(14, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: 1, pupil: .38, sweat: true, seed: 13, mouth: .2 }));
// Scene 6 Ujang mati (pos ronda pagi)
shot(15, (f, t) => { cam(SW * .5, SH * .55, 1 + .1 * ss(t)); posRonda(f);
  rian(SW * (LONG ? .14 : .13), SH * .94, SH * .44, f, { dir: 1, head: .3, lean: .08 });
  pakDarma(SW * (LONG ? .86 : .88), SH * .94, SH * .45, f, { dir: -1, head: .32 });
  person({ x: SW * (LONG ? .26 : .30), y: SH * .94, h: SH * .43, dir: 1, lean: .1, cap: 'peci', sarong: true, armF: .35, armF2: .5, armB: .3, armB2: .55, head: .34, rim: '#8a7a5a' });
  sari(SW * (LONG ? .74 : .70), SH * .94, SH * .42, f, { dir: -1, head: .3 }); });
shot(16, (f, t) => { cam(SW * .5, SH * .56, 1.05 + .1 * ss(t)); posRonda(f);
  rian(SW * (LONG ? .36 : .32), SH * .94, SH * .45, f, { dir: 1, head: .18 });
  pakDarma(SW * (LONG ? .64 : .70), SH * .94, SH * .46, f, { dir: -1, head: .2 }); });
shot(17, (f, t) => closeUp(f, t, 'PAK DARMA', { dir: -1, brow: .7, pupil: .6, look: .1, seed: 17, mouth: .06 }));
// Scene 7 bangku kosong piring baru
shot(18, (f, t) => { cam(SW * .52, SH * .58, 1.03 + .13 * ss(t)); interior(f); mejaUjung(f);
  rian(SW * (LONG ? .15 : .13), SH * .93, SH * .46, f, { dir: 1, armF: .85, armF2: .15, head: .02 }); });
shot(19, (f, t) => closeUp(f, t, 'PEREMPUAN', { dir: -1 }));
shot(20, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: .9, sweat: true, seed: 19 }));
shot(21, (f, t) => { cam(SW * .54, SH * .58, 1.06 + .14 * ss(t)); interior(f, { diam: true });
  mejaUjung(f, { samar: t > .35 }); });
// Scene 8 plot mengejutkan
shot(22, (f, t) => { const sh = t > .72 && t < .78 ? Math.sin(f * 3) * 6 : 0;
  cam(SW * .5, SH * .56, 1 + .13 * ss(t), 0, sh, 0);
  interior(f, { diam: t > .72, pale: t > .3 });
  // Dedi & Ujang pucat di bangku belakang tengah
  const cx = SW * .5, topY = SH * .66, s = U * .95;
  mejaBangku(cx, topY, s, f, { plates2: true });
  duduk(cx - 165 * s, topY + 128 * s, SH * .40, f, { dir: 1, pale: true, eat: t <= .72, head: t > .72 ? .05 : .34 });
  duduk(cx + 175 * s, topY + 128 * s, SH * .40, f + 30, { dir: -1, pale: true, eat: t <= .72, cap: 'peci', head: t > .72 ? .05 : .34 });
  papanTeks(cx - 165 * s, topY - SH * .30, 170 * U, 52 * V, 'DEDI', Math.round(32 * U), '#c8d4de', '#10161e');
  papanTeks(cx + 175 * s, topY - SH * .30, 170 * U, 52 * V, 'UJANG', Math.round(32 * U), '#c8d4de', '#10161e');
  rian(SW * (LONG ? .13 : .12), SH * .94, SH * .46, f, { dir: 1, lean: t > .72 ? -.1 : .05, armF: t > .72 ? 1.1 : .8, armF2: .2, finger: t > .72, head: -.08 });
  if (t > .72) { // piring jatuh pecah di lantai
    X.fillStyle = '#e8e2d4';
    for (let i = 0; i < 7; i++) { const r = rng(i * 7 + 2);
      X.beginPath(); X.ellipse(SW * .22 + (r() - .5) * 220 * U, SH * .955 + r() * 26 * V, (16 + r() * 26) * U, 7 * V, r() * 3, 0, 7); X.fill(); }
  } });
shot(23, (f, t) => { cam(SW * .5, SH * .56, 1.06 + .1 * ss(t)); interior(f, { diam: true, pale: true });
  rian(SW * (LONG ? .36 : .32), SH * .94, SH * .46, f, { dir: 1, lean: .14, armF: 1.25, armF2: .15, finger: true, head: -.04 });
  sari(SW * (LONG ? .62 : .70), SH * .94, SH * .44, f, { dir: -1, head: .24 }); });
shot(24, (f, t) => closeUp(f, t, 'SARI', { dir: -1, brow: .8, pupil: .55, look: .2, seed: 23, mouth: .08 }));
// Scene 9 foto lama Sari
shot(25, (f, t) => { cam(SW * .5, SH * .5, 1 + .2 * ss(t));
  dindingWarung(f, { terang: true, menu: false, foto: false });
  fotoDinding(SW * (LONG ? .38 : .42), SH * .42, (LONG ? 620 : 560) * U, 430 * V, f,
    { n: 4, old: true, bun: true, bunAt: 1, peci: true, peciAt: 3, pale: true, paleAt: 1, glow: true });
  sari(SW * (LONG ? .78 : .80), SH * .94, SH * .46, f, { dir: -1, head: .18 });
  glow(SW * (LONG ? .38 : .42) - 70 * U, SH * .40, 300 * U, '255,200,140', .22 + Math.sin(f * .06) * .05); });
shot(26, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: 1, pupil: .4, sweat: true, seed: 29 }));
shot(27, (f, t) => closeUp(f, t, 'SARI', { dir: -1, brow: .7, pupil: .6, look: .15, seed: 31, mouth: .07, s: .66 }));
// Scene 10 ruang belakang
shot(28, (f, t) => { cam(SW * .5, SH * .54, 1 + .15 * ss(t)); ruangBelakang(f, { fotoRian: t > .55 });
  rian(SW * (LONG ? .16 : .14), SH * .94, SH * .46, f, { dir: 1, lean: .08, armF: .95, armF2: .25, finger: true, head: -.02 });
  lampuGantung(SW * (LONG ? .16 : .14) + 130 * U, SH * .66, U * .85, f); });
shot(29, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: 1, pupil: .36, sweat: true, seed: 37, mouth: .22, s: .68 }));
// Scene 11 pengakuan Pak Darma
shot(30, (f, t) => { cam(SW * .5, SH * .55, 1 + .1 * ss(t)); dapur(f, { celah: true });
  pakDarma(SW * (LONG ? .34 : .30), SH * .93, SH * .46, f, { dir: 1, lean: .16, head: .3, armF: .35, armF2: .55 });
  rian(SW * (LONG ? .66 : .72), SH * .94, SH * .45, f, { dir: -1, head: .12 }); });
shot(31, (f, t) => closeUp(f, t, 'RIAN', { dir: -1, brow: 1, pupil: .45, seed: 41, mouth: .18 }));
shot(32, (f, t) => closeUp(f, t, 'PAK DARMA', { dir: 1, brow: .9, pupil: .55, look: .15, seed: 43, mouth: .08, s: .66 }));
// Scene 12 Bu Imas datang
shot(33, (f, t) => { cam(SW * .5, SH * .56, 1 + .12 * ss(t));
  langitSenja(f, { malam: true });
  X.fillStyle = '#1c1410'; X.fillRect(-SW * .2, SH * .84, SW * 1.4, SH * .36);
  warungLuar(f, {});
  buImas(SW * (LONG ? .14 : .13), SH * .95, SH * .44, f, { dir: 1, walk: f * .2, lean: .16, head: .1 }); });
shot(34, (f, t) => { cam(SW * .5, SH * .56, 1.05 + .1 * ss(t)); interior(f);
  pakDarma(SW * (LONG ? .60 : .66), SH * .94, SH * .46, f, { dir: -1, armF: 1.05, armF2: .2, head: .05 });
  buImas(SW * (LONG ? .30 : .26), SH * .94, SH * .43, f, { dir: 1, head: .16 }); });
shot(35, (f, t) => { cam(SW * .52, SH * .57, 1.03 + .13 * ss(t)); interior(f, { diam: true, pale: true });
  const m = mejaUjung(f, { kepala: .02 });
  // perempuan berdiri perlahan: sosok tinggi di belakang meja ujung
  const rise = ss(t * 1.4);
  person({ x: m.cx + 205 * m.s, y: SH * .97 - rise * SH * .05, h: SH * (.40 + .13 * rise), dir: -1,
    lean: .04, armF: .35, armF2: .4, armB: -.3, armB2: -.35, head: .02, rim: '#c8d4de' });
  buImas(SW * (LONG ? .13 : .12), SH * .94, SH * .43, f, { dir: 1, head: .05 });
  pakDarma(SW * (LONG ? .26 : .28), SH * .94, SH * .45, f, { dir: 1, head: .1 }); });
shot(36, (f, t) => closeUp(f, t, 'PEREMPUAN', { dir: -1, s: .72 }));
// Scene 13 bakar sesajen
shot(37, (f, t) => { const sh = Math.sin(f * 2.4) * 4 * ss(t);
  cam(SW * .5, SH * .55, 1.02 + .13 * ss(t), 0, sh, 0);
  ruangBelakang(f, { fotoRian: true, api: .4 + .6 * ss(t) });
  rian(SW * (LONG ? .17 : .15), SH * .94, SH * .46, f, { dir: 1, lean: .12, armF: 1.2, armF2: .2, finger: true, head: -.05 }); });
shot(38, (f, t) => { cam(SW * .5, SH * .55, 1.06 + .1 * ss(t));
  ruangBelakang(f, { fotoRian: true, api: 1 });
  rian(SW * (LONG ? .34 : .30), SH * .94, SH * .47, f, { dir: 1, lean: .1, armF: 1.45, armF2: .1, finger: true, head: -.12 });
  pakDarma(SW * (LONG ? .72 : .76), SH * .94, SH * .45, f, { dir: -1, lean: -.06, armF: 1.1, armF2: .2, head: -.05 }); });
shot(39, (f, t) => closeUp(f, t, 'PAK DARMA', { dir: -1, brow: 1, pupil: .38, sweat: true, seed: 47, mouth: .24, s: .68 }));
// Scene 14 warung tutup senja
shot(40, (f, t) => { cam(SW * .5, SH * .55, 1 + .1 * ss(t), 0, SW * .02 * t, 0);
  langitSenja(f, {});
  rumahKampung(SW * .08, SH * .84, SW * .26, SH * .30, f);
  X.fillStyle = '#241a12'; X.fillRect(-SW * .2, SH * .84, SW * 1.4, SH * .36);
  warungLuar(f, { sepi: true });
  pakDarma(SW * (LONG ? .30 : .24), SH * .95, SH * .42, f, { dir: 1, head: .22 });
  buImas(SW * (LONG ? .38 : .36), SH * .95, SH * .40, f, { dir: 1, head: .2 });
  rian(SW * (LONG ? .78 : .80), SH * .95, SH * .43, f, { dir: 1, walk: f * .22, head: .08 }); });
shot(41, (f, t) => closeUp(f, t, 'BU IMAS', { dir: 1, brow: .6, pupil: .6, look: .3, seed: 53, mouth: .08 }));
shot(42, (f, t) => closeUp(f, t, 'RIAN', { dir: -1, brow: .25, pupil: .6, look: .4, seed: 59, mouth: .1 }));
// Scene 15 twist warung kecil Rian
shot(43, (f, t) => { cam(SW * .5, SH * .56, 1 + .14 * ss(t));
  langitSenja(f, { malam: true });
  rumahKampung(SW * .10, SH * .84, SW * .30, SH * .36, f);
  X.fillStyle = '#16100c'; X.fillRect(-SW * .2, SH * .84, SW * 1.4, SH * .36);
  // warung kecil: gerobak + tenda + bangku ujung
  const cx = SW * (LONG ? .60 : .58), baseY = SH * .90;
  glow(cx, baseY - SH * .3, SW * .4, '255,160,70', .38);
  X.fillStyle = '#3d2210'; X.fillRect(cx - SW * .30, baseY - SH * .40, SW * .60, SH * .40);
  planks(cx - SW * .30, baseY - SH * .40, SW * .60, SH * .40, '#4a2a12', 6);
  for (let i = 0; i < 10; i++) { X.fillStyle = i % 2 ? '#7a3a1c' : '#c8b490';
    const x0 = cx - SW * .34 + i * SW * .068;
    X.beginPath(); X.moveTo(x0, baseY - SH * .46); X.lineTo(x0 + SW * .068, baseY - SH * .46);
    X.lineTo(x0 + SW * .068 - 12 * U, baseY - SH * .39); X.lineTo(x0 + 12 * U, baseY - SH * .39); X.closePath(); X.fill(); }
  papanTeks(cx, baseY - SH * .435, SW * .44, 58 * V + 14, 'WARUNG RIAN', Math.round(40 * U));
  lampuGantung(cx - SW * .18, baseY - SH * .30, U * .85, f);
  lampuGantung(cx + SW * .18, baseY - SH * .30, U * .85, f + 45);
  mejaBangku(cx + SW * .10, baseY - SH * .16, U * .95, f, { plates2: true });
  if (t > .55) perempuanUjung(cx + SW * .10 + 195 * U, baseY - SH * .16 + 125 * U, SH * .38, f, { dir: -1, tanpaBayangan: true });
  rian(cx - SW * .22, baseY + SH * .02, SH * .44, f, { dir: 1, lean: t > .55 ? -.08 : .06, armF: t > .55 ? 1.05 : .6, armF2: .25, finger: t > .55, head: t > .55 ? -.06 : .14 });
  mist(SH * .84, 70 * V, .14, '170,180,195', 11, f * 1.2); });
shot(44, (f, t) => closeUp(f, t, 'PEREMPUAN', { dir: -1, s: .70 }));
shot(45, (f, t) => closeUp(f, t, 'RIAN', { dir: 1, brow: 1, pupil: .36, sweat: true, seed: 61, mouth: .2, s: .68 }));
shot(46, (f, t) => { cam(SW * .5, SH * .56, 1.05 + .18 * ss(t));
  interior(f, { ramai: false });
  // meja kasir foreground, sesajen di bawahnya + foto ibu
  const cx = SW * .5, topY = SH * .68, s = U * 1.25;
  X.fillStyle = '#2a1606'; X.fillRect(cx - 340 * s, topY, 680 * s, 34 * s);
  X.fillStyle = '#57300f'; X.fillRect(cx - 340 * s, topY, 680 * s, 10 * s);
  [-300, 262].forEach(dx => { X.fillStyle = '#1c0f06'; X.fillRect(cx + dx * s, topY + 32 * s, 38 * s, SH * .30); });
  X.fillStyle = '#33383e'; X.fillRect(cx - 250 * s, topY - 120 * s, 190 * s, 120 * s); // mesin kasir
  X.fillStyle = '#c8e0c8'; X.fillRect(cx - 232 * s, topY - 104 * s, 120 * s, 44 * s);
  X.fillStyle = '#1c2a1c'; X.font = `700 ${Math.round(30 * s)}px monospace`; X.fillText('0', cx - 210 * s, topY - 70 * s);
  piring(cx + 190 * s, topY - 6 * s, s, f, true);
  sesajen(cx + 40 * s, topY + SH * .20, s * .92, f, 0);
  fotoDinding(cx + 300 * s, topY + SH * .13, 170 * s, 210 * V, f, { n: 1, old: false, bun: true, bunAt: 0, pale: true, paleAt: 0, glow: true });
  papanTeks(cx + 300 * s, topY + SH * .27, 190 * s, 50 * V, 'IBU', Math.round(34 * U), '#ff6a4a', '#200a06');
  perempuanUjung(SW * (LONG ? .86 : .88), SH * .96, SH * .42, f, { dir: -1, tanpaBayangan: true, head: .05 });
  const dark = after(f, window.TOTAL - 90, 90);
  if (dark > 0) { X.fillStyle = `rgba(0,0,0,${dark * .78})`; X.fillRect(-SW * .2, -SH * .2, SW * 1.4, SH * 1.4); } });

const SEQ = [5, 40, 7, 30, 11, 9, 42, 6, 7, 8, 12, 0, 18, 2, 1, 21, 3, 4, 10, 11, 24, 13, 14, 13, 15, 16, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
const SHOTS = SEQ.map((oi, i) => ({ line: i, draw: ORIG[oi].draw }));
SHOTS.forEach((s, i) => { s.s = i === 0 ? 0 : Math.max(0, L[s.line].s - 4); });
SHOTS.forEach((s, i) => { s.e = i + 1 < SHOTS.length ? SHOTS[i + 1].s : window.TOTAL; s.len = s.e - s.s; });
function shotAt(f) { for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].s) return SHOTS[i]; return SHOTS[0]; }
function lineAt(f) { let li = -1; for (let i = 0; i < L.length; i++) if (f >= L[i].s - 3) li = i; return li; }
function subtitleLong(ln, text, a) {
  // pita hitam bawah ala kit: narasi putih, dialog oranye + label nama pemeran
  X.save(); X.globalAlpha = a;
  const wrapW = SW * .86, fs = 46;
  X.font = `700 ${fs}px "Segoe UI", sans-serif`;
  const words = text.split(' '); const rows = []; let cur = '';
  for (const w of words) { const test = cur ? cur + ' ' + w : w;
    if (X.measureText(test).width > wrapW && cur) { rows.push(cur); cur = w; } else cur = test; }
  if (cur) rows.push(cur);
  const show = rows.slice(-2);
  X.textAlign = 'center';
  if (ln.who) {
    X.fillStyle = '#f0a050'; X.font = '700 26px Georgia, serif';
    X.fillText(ln.who.split('').join(' '), SW / 2, FH - 168);
  }
  X.font = `700 ${fs}px "Segoe UI", sans-serif`;
  X.fillStyle = ln.who ? '#f0a050' : '#f2efe9';
  show.forEach((r, i) => X.fillText(r, SW / 2, FH - 112 + i * 58));
  X.restore(); X.textAlign = 'left';
}
function headerLong() {
  X.save();
  X.fillStyle = 'rgba(230,220,205,.5)'; X.font = '700 27px Georgia, serif'; X.textAlign = 'center';
  X.fillText((window.SERIES_NAME || '').split('').join(' '), SW / 2, 58);
  X.restore(); X.textAlign = 'left';
}
window.renderFrame = function (f) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.filter = 'none'; X.globalCompositeOperation = 'source-over';
  X.fillStyle = '#000'; X.fillRect(0, 0, SW, FH);
  const sh = shotAt(f), lf = f - sh.s, t = lf / sh.len;
  X.save(); X.beginPath(); X.rect(0, 0, SW, SH); X.clip(); sh.draw(f, t, sh); X.restore();
  X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1;
  if (LONG) { // vignette sendiri (global kit untuk vertikal)
    const vg = X.createRadialGradient(SW / 2, SH / 2, SH * .42, SW / 2, SH / 2, SW * .62);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
    X.fillStyle = vg; X.fillRect(0, 0, SW, SH);
  } else vignette(.5);
  const fade = X.createLinearGradient(0, SH - 240 * V, 0, SH + 16);
  fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, '#000');
  X.fillStyle = fade; X.fillRect(0, SH - 240 * V, SW, 260 * V);
  X.fillStyle = '#000'; X.fillRect(0, SH + 16, SW, FH - SH);
  const top = X.createLinearGradient(0, 0, 0, 140 * V);
  top.addColorStop(0, 'rgba(0,0,0,.55)'); top.addColorStop(1, 'rgba(0,0,0,0)');
  X.fillStyle = top; X.fillRect(0, 0, SW, 140 * V);
  if (!window.CLEAN) { if (LONG) headerLong(); else header(); }
  const li = lineAt(f);
  if (li >= 0 && !window.CLEAN) {
    const ln = L[li], end = li + 1 < L.length ? L[li + 1].s - 3 : window.TOTAL;
    const a = clamp((f - ln.s + 3) / 5) * clamp((end - f) / 5);
    // subtitle per kata mengikuti narator, reset per frasa
    let ph = ln.ph[ln.ph.length - 1];
    for (const p of ln.ph) if (f >= p.s - 3) ph = p;
    const spoken = (ln.w || []).filter(w => f >= w[1] && w[1] >= ph.s - 2 && w[1] < ph.e + 14).map(w => w[0]);
    if (spoken.length) {
      if (LONG) subtitleLong(ln, spoken.join(' '), a);
      else subtitle({ t: spoken.join(' '), who: ln.who }, a);
    }
  }
  if (lf < 4 && f > 0) { X.fillStyle = `rgba(0,0,0,${(1 - lf / 4) * .85})`; X.fillRect(0, 0, SW, SH); }
  if (f < 8) { X.fillStyle = `rgba(0,0,0,${1 - f / 8})`; X.fillRect(0, 0, SW, FH); }
  if (LONG) { // grain sendiri
    const r = rng(f * 7 + 1); X.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 900; i++) X.fillRect(r() * SW, r() * FH, 2, 2);
    X.fillStyle = 'rgba(0,0,0,.07)';
    for (let i = 0; i < 700; i++) X.fillRect(r() * SW, r() * FH, 2, 2);
  } else grain(f, .07);
};
window.SHOTS_INFO = SHOTS.map((s, i) => ({ i, line: s.line, s: s.s, e: s.e }));
window.ready = true;
