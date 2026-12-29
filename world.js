/* Şehir, insanlar, arabalar. Oyun mantığı game.js içinde. */
const V3 = THREE.Vector3, N = 9, SP = 64, HALF = (N - 1) / 2, NODE = i => (i - HALF) * SP, BC = i => (i - HALF + .5) * SP;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
let seed = 7; const sr = () => (seed = (seed * 16807) % 2147483647) / 2147483647, sp = a => a[Math.floor(sr() * a.length)];
const LIN = h => new THREE.Color(h).convertSRGBToLinear();
const HUE = { red: '#b3262a', blue: '#2b5fb0', green: '#2f7d46', yellow: '#e0b52c', white: '#e9e7e1', black: '#1d1f24', grey: '#7e858e', brown: '#6b4a33', purple: '#6d4a8c', orange: '#dd6a1f', navy: '#1c2f57', blond: '#d8b46a' };

/* --- Yerler: eski 6x6 blok ortada, çevresinde yeni mahalle; aşağıdaki b değerleri eski şehre göre --- */
const GRENZE = 476, MW = 480;
/* güneyde deniz: kum yüksekliği ve su düzeyi */
const WL = .35, meerY = z => { if (z <= 448) return 0; if (z < 458) { const t = (z - 448) / 10; return .9 * t * t * (3 - 2 * t); } return z < 475 ? .9 - (z - 458) / 17 * .62 : Math.max(-.75, .28 - (z - 475) * .06); };
const PLACES = {
  bahnhof: { b: [0, 2], de: 'der Bahnhof', tr: 'istasyon', sign: 'BAHNHOF', h: 12, col: '#d8b98f', tower: 1 },
  cafe: { b: [2, 1], de: 'das Café', tr: 'kafe', sign: 'CAFÉ MURAT', h: 9.6, col: '#efd9b4', aw: '#b3262a' },
  markt: { b: [2, 2], de: 'der Markt', tr: 'pazar', open: 'markt' },
  park: { b: [2, 3], de: 'der Park', tr: 'park', open: 'park' },
  rathaus: { b: [3, 2], de: 'das Rathaus', tr: 'belediye', sign: 'RATHAUS', h: 13, col: '#c9836a', tower: 2 },
  kirche: { b: [3, 3], de: 'die Kirche', tr: 'kilise', kirche: 1 },
  fabrik: { b: [5, 4], de: 'die Fabrik', tr: 'fabrika', sign: 'FABRIK NORD', h: 9.6, col: '#b9c0c4', mod: 1 },
  bank: { b: [4, 2], de: 'die Bank', tr: 'banka', sign: 'STADTBANK', h: 19.2, col: '#d9dde2', mod: 1 },
  supermarkt: { b: [4, 0], de: 'der Supermarkt', tr: 'süpermarket', sign: 'SUPERMARKT', h: 6.4, col: '#e8e4da', mod: 1 },
  wohnung: { b: [1, 3], de: 'die Wohnung', tr: 'ev (Lena)', sign: 'HAUSNUMMER 7', h: 16, col: '#e7c7bd' },
  werkstatt: { b: [0, 4], de: 'die Werkstatt', tr: 'tamirhane', sign: 'TAXI SCHMITT', h: 6.4, col: '#c8c2b4', mod: 1 },
  polizei: { b: [4, 4], de: 'die Polizei', tr: 'polis', sign: 'POLIZEI', h: 12.8, col: '#dfe5ea', mod: 1 },
  krankenhaus: { b: [5, 1], de: 'das Krankenhaus', tr: 'hastane', sign: 'KRANKENHAUS', h: 22.4, col: '#f1f1ee', mod: 1 },
  schule: { b: [1, 5], de: 'die Schule', tr: 'okul', sign: 'SCHULE', h: 12.8, col: '#b9674c' },
  kino: { b: [3, 5], de: 'das Kino', tr: 'sinema', sign: 'KINO', h: 12.8, col: '#7d3440', aw: '#e0b52c' },
  buero: { b: [5, 3], de: 'das Büro', tr: 'ofis (Falk)', sign: 'FALK IMMOBILIEN', h: 38.4, col: '#aeb9c4', mod: 1 },
  apotheke: { b: [1, 1], de: 'die Apotheke', tr: 'eczane', sign: 'APOTHEKE', h: 12.8, col: '#ece6d6', aw: '#b3262a' },
  zeitung: { b: [4, 5], de: 'die Zeitung', tr: 'gazete', sign: 'NEUSTÄDTER ZEITUNG', h: 16, col: '#cfc6b2' },
  hotel: { b: [2, 0], de: 'das Hotel', tr: 'otel', sign: 'HOTEL', h: 22.4, col: '#ead9b8', aw: '#1c2f57' }
};
for (const k in PLACES) { const b = PLACES[k].b; b[0]++; b[1]++; } for (const k in NEU_P) { const [b, de, tr, sign, h, col, mod] = NEU_P[k]; PLACES[k] = { b, de, tr, sign, h, col, mod }; }
const blockPlace = {}, SPIELB = { '3,5': 0, '4,2': 1, '1,4': 2, '6,3': 3, '2,5': 4, '4,5': 5, '5,2': 6, '6,6': 7 }; /* evlerin yerine çocuk parkı ve spor alanı yapılan adalar */
for (const k in PLACES) { const p = PLACES[k]; p.k = k; p.x = BC(p.b[0]); p.z = BC(p.b[1]); p.m = { x: p.x, z: p.z + (p.open ? 15 : 13) }; blockPlace[p.b] = p; }

/* --- Geometri biriktirici --- */
class Geo {
  constructor() { this.tg = []; this.p = []; this.n = []; this.u = []; this.c = []; }
  tag(n) { this.tg.push([this.p.length / 9, n]); return this; } // bundan sonraki üçgenlerin adı
  quad(a, b, c, d, u, col) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l);
    u = u || [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(...[a, b, c, d][i]); this.n.push(...n); this.u.push(...u[i]); this.c.push(col.r, col.g, col.b); }
  }
  /* cephe: kutunun dört yüzü; uv metre/ölçek */
  walls(x0, x1, z0, z1, y0, y1, su, sv, col, ou = 0) {
    const w = x1 - x0, d = z1 - z0, f = (a, b, len, o) => { const U = o + ou, v0 = y0 / sv, v1 = y1 / sv; this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[U, v0], [U + len / su, v0], [U + len / su, v1], [U, v1]], col); };
    f([x0, z1], [x1, z1], w, 0); f([x1, z1], [x1, z0], d, .25); f([x1, z0], [x0, z0], w, .5); f([x0, z0], [x0, z1], d, .75);
  }
  top(x0, x1, z0, z1, y, col, s = 8) { this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [[x0 / s, z1 / s], [x1 / s, z1 / s], [x1 / s, z0 / s], [x0 / s, z0 / s]], col); }
  box(x0, x1, z0, z1, y0, y1, col) { this.walls(x0, x1, z0, z1, y0, y1, 4, 4, col); this.top(x0, x1, z0, z1, y1, col, 4); }
  gable(x0, x1, z0, z1, y, h, col, wall, alongX) {
    const o = .5, s = 3, WG = this.wg || this, k = this.ws || 0, u0 = (k % 2) / 2 + .002, u1 = u0 + .496, v0 = k < 2 ? .502 : .002, v1 = v0 + .496, WU = [[u0, v0], [u1, v0], [(u0 + u1) / 2, v1], [(u0 + u1) / 2, v1]];
    if (alongX) { const m = (z0 + z1) / 2, sl = Math.hypot(h, (z1 - z0) / 2) / s, L = (x1 - x0) / s; this.quad([x0, y - .3, z1 + o], [x1, y - .3, z1 + o], [x1, y + h, m], [x0, y + h, m], [[0, 0], [L, 0], [L, sl], [0, sl]], col); this.quad([x1, y - .3, z0 - o], [x0, y - .3, z0 - o], [x0, y + h, m], [x1, y + h, m], [[0, 0], [L, 0], [L, sl], [0, sl]], col); WG.quad([x1, y, z1], [x1, y, z0], [x1, y + h, m], [x1, y + h, m], WU, wall); WG.quad([x0, y, z0], [x0, y, z1], [x0, y + h, m], [x0, y + h, m], WU, wall); }
    else { const m = (x0 + x1) / 2, sl = Math.hypot(h, (x1 - x0) / 2) / s, L = (z1 - z0) / s; this.quad([x1 + o, y - .3, z1], [x1 + o, y - .3, z0], [m, y + h, z0], [m, y + h, z1], [[0, 0], [L, 0], [L, sl], [0, sl]], col); this.quad([x0 - o, y - .3, z0], [x0 - o, y - .3, z1], [m, y + h, z1], [m, y + h, z0], [[0, 0], [L, 0], [L, sl], [0, sl]], col); WG.quad([x0, y, z1], [x1, y, z1], [m, y + h, z1], [m, y + h, z1], WU, wall); WG.quad([x1, y, z0], [x0, y, z0], [m, y + h, z0], [m, y + h, z0], WU, wall); }
  }
  add(g, col, m) { // three geometrisini kat; uv: damar yönü (0 x, 1 y, 2 z), 10+ kürk
    if (!g.boundingBox) g.computeBoundingBox(); const bs = g.boundingBox, d3 = [bs.max.x - bs.min.x, bs.max.y - bs.min.y, bs.max.z - bs.min.z]; let ax = 0; { const e = m ? m.elements : null, l = [0, 1, 2].map(i => d3[i] * (e ? Math.hypot(e[i * 4], e[i * 4 + 1], e[i * 4 + 2]) : 1)), i = l.indexOf(Math.max(...l)); if (e) { const v = [0, 1, 2].map(k => Math.abs(e[i * 4 + k])); ax = v.indexOf(Math.max(...v)); } else ax = i; } if (this.fell) ax += 10;
    g = g.index ? g.toNonIndexed() : g.clone(); if (m) g.applyMatrix4(m); const P = g.attributes.position.array, Q = g.attributes.normal.array, c = col.isColor ? col : LIN(col);
    for (let i = 0; i < P.length; i++) { this.p.push(P[i]); this.n.push(Q[i]); } for (let i = 0; i < P.length / 3; i++) { this.c.push(c.r, c.g, c.b); this.u.push(ax, -9); } return this;
  }
  build() { const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('color', F(this.c, 3)); return g; }
}
const M4 = (x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));

/* --- Dokular --- */
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d', { willReadFrequently: true }), w, h); return c; }; // yazılım tuvali: telefon ekran kartını boşaltsa da silinmez
const tex = (c, srgb = 1, rep = 1) => { const t = new THREE.CanvasTexture(c); if (srgb) t.encoding = THREE.sRGBEncoding; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
const noise = (g, w, h, n, a, c = ['#000', '#fff']) => { for (let i = 0; i < n; i++) { g.globalAlpha = Math.random() * a; g.fillStyle = pick(c); const s = 1 + Math.random() * 2; g.fillRect(Math.random() * w, Math.random() * h, s, s); } g.globalAlpha = 1; };
function facade(style) { // 4 pencere x 4 kat, 512x512; renk, pürüz/kabartma, gece ışığı
  const S = 512, B = 128, em = cv(S, S, g => { g.fillStyle = '#000'; g.fillRect(0, 0, S, S); }), ro = cv(S, S, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); }), E = em.getContext('2d', { willReadFrequently: true }), R = ro.getContext('2d', { willReadFrequently: true });
  const c = cv(S, S, g => {
    g.fillStyle = ['#f3efe6', '#e9e2d3', '#f4efe2', '#c9ced3', '#a9604a'][style]; g.fillRect(0, 0, S, S);
    if (style === 4) for (let y = 0; y < S; y += 8) for (let x = -(y / 8 % 2) * 8; x < S; x += 16) { g.fillStyle = `hsl(${12 + rnd(8)},${36 + rnd(12)}%,${38 + rnd(12)}%)`; g.fillRect(x + .7, y + .7, 14.6, 6.6); }
    noise(g, S, S, 9000, .07);
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) {
      const x = q * B, y = r * B, wx = style === 3 ? x + 6 : x + 38, ww = style === 3 ? 116 : 52, wy = style === 3 ? y + 18 : y + 24, wh = style === 3 ? 88 : 76;
      if (style < 2) { g.fillStyle = '#fffdf7'; g.fillRect(wx - 9, wy - 9, ww + 18, wh + 16); g.fillStyle = '#0002'; g.fillRect(wx - 12, wy + wh + 6, ww + 24, 5); g.fillStyle = '#fffdf7'; g.fillRect(wx - 13, wy - 14, ww + 26, 7); }
      if (style === 4) { g.fillStyle = '#d9cfbd'; g.fillRect(wx - 6, wy - 10, ww + 12, 9); g.fillRect(wx - 8, wy + wh, ww + 16, 7); }
      const G = g.createLinearGradient(wx, wy, wx + ww, wy + wh); G.addColorStop(0, '#6f8ba3'); G.addColorStop(.5, '#2c3b4a'); G.addColorStop(1, '#1c2733'); g.fillStyle = G; g.fillRect(wx, wy, ww, wh);
      if (Math.random() < .5 && style !== 3) { g.fillStyle = '#ffffff55'; g.fillRect(wx, wy, 11, wh); g.fillRect(wx + ww - 11, wy, 11, wh); }
      R.fillStyle = '#1c1c1c'; R.fillRect(wx, wy, ww, wh);
      if (Math.random() < .48) { E.fillStyle = pick(['#ffca74', '#ffdf9e', '#ffb655', '#e8edff']); E.globalAlpha = rnd(.45, 1); E.fillRect(wx, wy, ww, wh); E.globalAlpha = 1; }
      g.fillStyle = style === 3 ? '#4a525a' : style === 2 ? '#5a3a24' : '#f6f4ee'; g.fillRect(wx + ww / 2 - 2, wy, 4, wh); g.fillRect(wx, wy + wh * .32, ww, 3); g.strokeStyle = g.fillStyle; g.lineWidth = 4; g.strokeRect(wx, wy, ww, wh); R.fillStyle = R.strokeStyle = '#fff'; R.fillRect(wx + ww / 2 - 2, wy, 4, wh); R.fillRect(wx, wy + wh * .32, ww, 3); R.lineWidth = 4; R.strokeRect(wx, wy, ww, wh);
      if (style === 2) { g.fillStyle = '#4a2f1e'; g.fillRect(x, y, B, 13); g.fillRect(x - 5, y, 11, B); g.fillRect(x + B - 6, y, 11, B); g.fillRect(x, y + 108, B, 9); g.fillRect(x + 26, y, 8, B); g.fillRect(x + 94, y, 8, B); g.strokeStyle = '#4a2f1e'; g.lineWidth = 8; g.beginPath(); if ((q + r) % 2) { g.moveTo(x + 4, y + 108); g.lineTo(x + 28, y + 12); } else { g.moveTo(x + 124, y + 108); g.lineTo(x + 100, y + 12); } g.stroke(); g.fillStyle = pick(['#b8323a', '#c94f6d', '#d8862e']); for (let i = 0; i < 9; i++) g.fillRect(wx + i * 6, wy + wh + rnd(-5, 1), 5, 6); }
      if (style === 0 && r % 2 && q % 2) { g.fillStyle = '#3a4046'; for (let i = 0; i < 17; i++) g.fillRect(wx - 16 + i * 5, wy + 48, 1.6, 34); g.fillRect(wx - 18, wy + 46, 88, 4); }
    }
    if (style < 2) { g.fillStyle = '#0000001c'; for (let r = 0; r < 4; r++) g.fillRect(0, r * B + 122, S, 3); }
  });
  const m = new THREE.MeshStandardMaterial({ map: tex(c), roughnessMap: tex(ro, 0), bumpMap: tex(ro, 0), bumpScale: .06, emissiveMap: tex(em), emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true, metalness: 0, roughness: .92 }); if (typeof fensterTiefe === 'function') fensterTiefe(m, style); return m;
}
/* tabela rengi = artikel: der mavi, die pembe (çoğul da), das yeşil */
const ART = { der: '#0a4da2', die: '#c2186b', das: '#0c7a43' };
/* boş vitrin zemini: ürünler 3B olarak önüne konur */
const leer = (g, x, y, w, h) => { const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, '#f0d9a6'); G.addColorStop(1, '#b8945f'); g.fillStyle = G; g.fillRect(x, y, w, h); };
const SHOPN = ['baeckerei', 'buchladen', 'friseur', 'blumen', 'eis', 'metzgerei', 'schuh', 'optiker', ...NEU_S.map(s => s[2])];
function shops() {
  const names = [['BÄCKEREI', ART.die], ['BUCHLADEN', ART.der], ['FRISEUR', ART.der], ['BLUMEN', ART.die], ['EISCAFÉ', ART.das], ['METZGEREI', ART.die], ['SCHUHGESCHÄFT', ART.das], ['OPTIKER', ART.der], ...NEU_S.map(s => [s[0], ART[s[1]]])];
  const E = cv(1024, 1024, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.scale(.5, .5); }), e = E.getContext('2d', { willReadFrequently: true });
  const c = cv(2048, 2048, g => names.forEach(([t, col], i) => {
    const x = (i % 4) * 512, y = Math.floor(i / 4) * 256; { const G = g.createLinearGradient(0, y, 0, y + 256); G.addColorStop(0, '#d9d3c7'); G.addColorStop(.25, '#cfc8ba'); G.addColorStop(1, '#a9a194'); g.fillStyle = G; g.fillRect(x, y, 512, 256); noise(g, 0, 0, 0, 0); for (let i = 0; i < 2600; i++) { g.globalAlpha = Math.random() * .09; g.fillStyle = Math.random() < .5 ? '#000' : '#fff'; g.fillRect(x + Math.random() * 512, y + Math.random() * 256, 2, 2); } g.globalAlpha = 1; for (let i = 1; i < 6; i++) { g.fillStyle = '#0000001f'; g.fillRect(x, y + 60 + i * 34, 512, 1.5); } } g.fillStyle = '#0004'; g.fillRect(x + 8, y + 56, 496, 8); g.fillStyle = col; g.fillRect(x + 10, y + 8, 492, 50); { const G = g.createLinearGradient(0, y + 8, 0, y + 58); G.addColorStop(0, '#ffffff40'); G.addColorStop(.12, '#ffffff10'); G.addColorStop(.85, '#00000010'); G.addColorStop(1, '#00000058'); g.fillStyle = G; g.fillRect(x + 10, y + 8, 492, 50); } g.fillStyle = '#00000070'; g.font = '700 36px "Barlow Semi Condensed",Arial'; g.textAlign = 'center'; g.fillText(t, x + 258, y + 48.5); g.fillStyle = '#fff'; g.font = '700 36px "Barlow Semi Condensed",Arial'; g.textAlign = 'center'; g.fillText(t, x + 256, y + 46);
    [[24, 190], [298, 190]].forEach(([a, w], n) => { leer(g, x + a, y + 78, w, 142); g.strokeStyle = col; g.lineWidth = 7; g.strokeRect(x + a, y + 78, w, 142); e.drawImage(g.canvas, x + a, y + 78, w, 142, x + a, y + 78, w, 142); });
    g.fillStyle = col; g.fillRect(x + 224, y + 76, 64, 180); g.fillStyle = '#33424e'; g.fillRect(x + 233, y + 86, 46, 100); e.fillStyle = '#fff'; e.font = '700 36px "Barlow Semi Condensed",Arial'; e.textAlign = 'center'; e.globalAlpha = .85; e.fillText(t, x + 256, y + 46); e.globalAlpha = 1; g.fillStyle = '#857d70'; g.fillRect(x, y + 238, 224, 18); g.fillRect(x + 288, y + 238, 224, 18);
  }));
  return new THREE.MeshStandardMaterial({ map: tex(c, 1, 0), emissiveMap: tex(E, 1, 0), emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true, roughness: .6 });
}

const W = { win: [], doors: [], in: null, scan: [], things: [], rects: {}, circs: {}, raum: [], night: 0, nightMats: [], envMats: [] };
function rectAdd(x0, x1, z0, z1, pod = 0) { if (rectAdd.aus) return; const c = v => Math.floor(v / SP + HALF), e = 1.5; for (let i = c(x0 - e); i <= c(x1 + e); i++) for (let j = c(z0 - e); j <= c(z1 + e); j++) (W.rects[i + ',' + j] = W.rects[i + ',' + j] || []).push([x0, x1, z0, z1, pod]); }
/* üstüne çıkılan yerler: [x0, x1, z0, z1, yükseklik fonksiyonu]; yaya merdivenden çıkar, kenarından düşer, araba içinse duvardır */
const PODEST = []; function podAdd(x0, x1, z0, z1, h) { PODEST.push([x0, x1, z0, z1, h]); rectAdd(x0, x1, z0, z1, 1); }
const podY = (x, z) => { let y = 0; for (const p of PODEST) if (x > p[0] && x < p[1] && z > p[2] && z < p[3]) y = Math.max(y, typeof p[4] === 'function' ? p[4](x, z) : p[4]); return y; };
/* yuvarlak engel: ağaç gövdesi, su; değdiği her hücreye yazılır */
function circAdd(x, z, r, w = 0) { /* w: 1 su, yaya geçer; 2 köprü ayağı, yüzen geçer */ const c = v => Math.floor(v / SP + HALF), e = r + 1.5; for (let i = c(x - e); i <= c(x + e); i++) for (let j = c(z - e); j <= c(z + e); j++) (W.circs[i + ',' + j] = W.circs[i + ',' + j] || []).push([x, z, r, w]); }
/* çember–dikdörtgen: köşelerde kayarak geçer, takılmaz */
function collide(o, r) {
  if (W.in) return inCollide(o, r);
  if (o.dk > .5 && r < .5) r = .22; /* eğilen dar aralıktan geçer */
  let hit = 0; const i = Math.floor(o.x / SP + HALF), j = Math.floor(o.z / SP + HALF), L = W.rects[i + ',' + j];
  if (L) for (let pass = 0; pass < 2; pass++) for (const [a, b, c, d, pod] of L) { if (pod && r < .5) continue;
    const px = clamp(o.x, a, b), pz = clamp(o.z, c, d); let dx = o.x - px, dz = o.z - pz; const q = dx * dx + dz * dz; if (q >= r * r) continue; hit = 1;
    if (q > 1e-6) { const l = Math.sqrt(q); o.x = px + dx / l * r; o.z = pz + dz / l * r; o.nx = dx / l; o.nz = dz / l; }
    else { const e = [o.x - a, b - o.x, o.z - c, d - o.z], m = e.indexOf(Math.min(...e)); if (m === 0) o.x = a - r; if (m === 1) o.x = b + r; if (m === 2) o.z = c - r; if (m === 3) o.z = d + r; o.nx = m === 0 ? -1 : m === 1 ? 1 : 0; o.nz = m === 2 ? -1 : m === 3 ? 1 : 0; }
  }
  { const Q = W.circs[i + ',' + j]; if (Q) for (const [a, b, c, w] of Q) { if (w === 1 && r < .5 || w === 2 && o.swm > .3) continue; const dx = o.x - a, dz = o.z - b, q = dx * dx + dz * dz, m = c + r; if (q >= m * m) continue; const l = Math.sqrt(q) || 1; hit = 1; o.x = a + dx / l * m; o.z = b + dz / l * m; o.nx = dx / l; o.nz = dz / l; } }
  const L2 = GRENZE; for (const k of ['x', 'z']) if (k === 'z' && o.z > 0 ? o.z > (r < 1 ? 660 : 468) : Math.abs(o[k]) > L2) { if (k === 'z' && o.z > 0) { o.z = r < 1 ? 660 : 468; hit = 1; o.nx = 0; o.nz = -1; continue; } o[k] = Math.sign(o[k]) * L2; hit = 1; o.nx = k === 'x' ? -Math.sign(o.x) : 0; o.nz = k === 'z' ? -Math.sign(o.z) : 0; }
  return hit;
}
let groundY = (x, z) => { if (W.in) return W.cur && W.cur.hy ? W.cur.hy(x - W.cur.ox, z) : 0; if (W.schw && z < -260 && Math.abs(x - W.schw[0]) < 2.5 && Math.abs(z - W.schw[1]) < 2.5) return 0; const f = v => { const m = ((v + HALF * SP) % SP + SP) % SP; return m > 7 && m < SP - 7; }; return Math.abs(x) < HALF * SP && Math.abs(z) < HALF * SP && f(x) && f(z) ? .16 : z < -270 ? Math.max(brY(x, z), podY(x, z)) : z > 448 ? podY(x, z) || meerY(z) : 0; };

function signMesh(text, w, h, bg = '#0a4da2', fg = '#fff') {
  const PX = matchMedia('(pointer:coarse)').matches ? 512 : 1024, c = cv(PX, Math.round(PX * h / w), (g, W1, H) => { g.fillStyle = bg; g.fillRect(0, 0, W1, H); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = H * .74; do { g.font = `800 ${s}px "Barlow Semi Condensed",Arial`; s *= .94; } while (g.measureText(text).width > W1 * .93); g.fillText(text, W1 / 2, H * .54); });
  const t = tex(c, 1, 0), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .12, roughness: .5 }); m.userData.sign = 1; W.nightMats.push(m); return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
}
/* yaprak kartlı ağaç: binlerce yaprak tek dokudan, normaller dışa bakar */
function leafTex(fir) { return tex(cv(256, 256, g => { g.clearRect(0, 0, 256, 256); for (let i = 0; i < (fir ? 420 : 190); i++) { const a = rnd(6.283), r = Math.sqrt(rnd()) * 104, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, l = rnd(26, 62); g.fillStyle = fir ? `hsl(${rnd(118, 150)},${rnd(22, 38)}%,${l * .62}%)` : `hsl(${rnd(78, 112)},${rnd(34, 55)}%,${l}%)`; g.save(); g.translate(x, y); g.rotate(rnd(6.283)); g.beginPath(); fir ? g.ellipse(0, 0, 13, 1.6, 0, 0, 7) : (g.moveTo(-12, 0), g.quadraticCurveTo(0, -8, 13, 0), g.quadraticCurveTo(0, 8, -12, 0)); g.fill(); g.restore(); } }), 1, 0); }
function leafMat(fir) { return new THREE.MeshStandardMaterial({ map: leafTex(fir), alphaTest: .4, side: THREE.DoubleSide, roughness: .9, vertexColors: true }); }
function crownGeo(kind, n, big = 1) {
  const g = new Geo(), q = new THREE.Quaternion(), blobs = [[0, 3.9, 0, 1.45], [1, 3.35, .3, 1.05], [-.9, 3.45, -.4, 1.1], [.1, 3.3, -1, 1], [-.2, 4.95, .3, .95], [.2, 3.4, 1, .95]];
  for (let i = 0; i < n; i++) { let c, d, s, ce; if (kind) { const t = i / n, h = 1.1 + t * 4.7, r = (1 - t) * 1.75 + .1, a = i * 2.4; d = new V3(Math.cos(a), .35, Math.sin(a)); c = new V3(Math.cos(a) * r * .72, h, Math.sin(a) * r * .72); s = .5 + (1 - t) * .75; ce = new V3(0, h - .5, 0); q.setFromEuler(new THREE.Euler(-Math.PI / 2 + .75 + rnd(.3), 0, 0)); q.premultiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.PI / 2 - a)); } else { const b = blobs[i % blobs.length], y = rnd(-1, 1), a = rnd(6.283), k = Math.sqrt(1 - y * y); d = new V3(Math.cos(a) * k, y, Math.sin(a) * k); c = new V3(b[0], b[1], b[2]).addScaledVector(d, b[3] * .72); s = rnd(.62, .95); ce = new V3(0, 3.7, 0); q.setFromEuler(new THREE.Euler(rnd(6), rnd(6), rnd(6))); }
    s *= big; const P = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]) => new V3(x, y, 0).applyQuaternion(q).add(c)), sh = kind ? .75 + .4 * i / n : clamp(.62 + (c.y - 2.5) * .2, .55, 1.12); g.quad(...P.map(p => [p.x, p.y, p.z]), null, new THREE.Color(sh, sh, sh)); const o = g.n.length - 18; [0, 1, 2, 0, 2, 3].forEach((v, j) => { const nn = P[v].clone().sub(ce).normalize(); g.n[o + j * 3] = nn.x; g.n[o + j * 3 + 1] = nn.y * .7 + .3; g.n[o + j * 3 + 2] = nn.z; }); }
  return g.build();
}
const trunkGeo = kind => { const g = new Geo(); g.add(new THREE.CylinderGeometry(.07, .19, kind ? 5 : 3.4, 8), '#55443a', M4(0, kind ? 2.5 : 1.7, 0)); if (!kind) for (const [a, t] of [[.4, .6], [2.5, .7], [4.6, .55]]) g.add(new THREE.CylinderGeometry(.03, .075, 1.7, 6).translate(0, .85, 0), '#55443a', M4(0, 2.2, 0, 1, 1, 1, t, a, 0)); return g.build(); };
function inst(scene, geo, mat, list, shadow = 1) { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((q, i) => m.setMatrixAt(i, q)); m.castShadow = !!shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; }

function buildCity(scene) {
  const fac = [0, 1, 2, 3, 4].map(facade), F = fac.map(() => new Geo()), shopM = shops(), SH = new Geo(), roof = new Geo(), plain = new Geo(), glass = new Geo(), DISP = {}, pave = new Geo(), mark = new Geo(), wg = new Geo(), raum = new Geo(), glas = new Geo(), white = LIN('#fff'); roof.wg = wg;
  W.nightMats.push(...fac, shopM); W.envMats.push(...fac, shopM);
  const roofM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, map: tex(cv(256, 256, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = -1; x < 9; x++) { g.fillStyle = `hsl(0,0%,${72 + rnd(24)}%)`; g.beginPath(); g.ellipse(x * 32 + (y % 2) * 16 + 16, y * 32 + 12, 15, 19, 0, 0, 7); g.fill(); g.fillStyle = '#0003'; g.fillRect(x * 32, y * 32 + 28, 32, 3); } })) });
  const vm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }); W.vm = vm;
  const tint = ['#fff4e0', '#f7dcc4', '#e9efdc', '#f3d7d0', '#fff', '#dfe6ee', '#fbe7a9'], tiles = ['#a4492f', '#8d3d2a', '#7a4636', '#5d5f66'];
  const trees = [], firs = [], lamps = [], farT = [], farF = [];
  let deck = []; const mix16 = () => { const a = [...Array(16).keys()]; for (let i = 15; i > 0; i--) { const j = Math.floor(sr() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const shopFront = (x0, x1, z0, z1, side, neu) => { const i = neu ? s2Hint() : s2Art((deck.length ? deck : deck = mix16()).pop()), u0 = (i % 4) / 4 + .002, u1 = u0 + .246, v1 = 1 - Math.floor(i / 4) / 8 - .001, v0 = v1 - .123, U = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], o = .18, H = 3.5, q = (a, b) => { SH.quad([a[0], .16, a[1]], [b[0], .16, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], U, white); };
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2; W.doors.push(side === 's' ? { i, x: mx, z: z1 + .9, nx: 0, nz: .6 } : side === 'n' ? { i, x: mx, z: z0 - .9, nx: 0, nz: -.6 } : side === 'e' ? { i, x: x1 + .9, z: mz, nx: .6, nz: 0 } : { i, x: x0 - .9, z: mz, nx: -.6, nz: 0 });
    { const n = side === 's' ? [0, 1] : side === 'n' ? [0, -1] : side === 'e' ? [1, 0] : [-1, 0], r = Math.atan2(n[0], n[1]), X = side === 'e' ? x1 + o : side === 'w' ? x0 - o : mx, Z = side === 's' ? z1 + o : side === 'n' ? z0 - o : mz, L = (side === 's' || side === 'n' ? x1 - x0 : z1 - z0) / 13.8, B0 = (x, y, z, a, b, c, col) => plain.add(new THREE.BoxGeometry(a, b, c), col, M4(X, 0, Z, 1, 1, 1, 0, r).multiply(M4(x, y, z))); plain.tag('das Schaufenster'); for (const s of [-1, 1]) { const c = s * 3.69 * L, W1 = 5.12 * L, C = '#efe9dc'; B0(c, .36, .24, W1 + .14, .5, .48, '#8f877a'); B0(c, .63, .25, W1 + .16, .05, .52, C); B0(c, 1.55, .18, W1, .03, .34, '#c9a877'); B0(c, 2.5, .25, W1 + .16, .07, .52, C); for (const e of [-1, 1]) B0(c + e * (W1 / 2 + .04), 1.56, .25, .07, 1.86, .5, C); const x = X + Math.cos(r) * c, z = Z - Math.sin(r) * c; W.raum.push({ k: SHOPN[i], x: x + n[0] * .02, z: z + n[1] * .02, w: W1, y0: .65, y1: 2.47, n, o: c * .55, g: .47 }); W.win.push({ x, z, r, w: W1 - .12, st: SHOPS[i], lv: [[.656, .78, .34, .24], [1.566, .78, .26, .18]] }); const e = [Math.abs(n[1]) ? W1 / 2 + .1 : .27, Math.abs(n[0]) ? W1 / 2 + .1 : .27], xx = x + n[0] * .25, zz = z + n[1] * .25; rectAdd(xx - e[0], xx + e[0], zz - e[1], zz + e[1]); } plain.tag('*'); W.raum.push({ k: SHOPN[i], x: X + n[0] * .02, z: Z + n[1] * .02, w: 1.24 * L, y0: 1.07, y1: 2.38, n, o: 0, g: .02 }); }
    if (side === 's') q([x0, z1 + o], [x1, z1 + o]); if (side === 'n') q([x1, z0 - o], [x0, z0 - o]); if (side === 'e') q([x1 + o, z1], [x1 + o, z0]); if (side === 'w') q([x0 - o, z0], [x0 - o, z1]); };
  /* dachrinne, fallrohr, gesims */
  const traufe = (x0, x1, z0, z1, h, ax, st, c) => {
    plain.tag('das Dach'); const Z = LIN('#8f979c'), B = (a, b, e, f, g, i, k) => plain.box(Math.min(a, b), Math.max(a, b), Math.min(e, f), Math.max(e, f), g, i, k);
    for (const s of [-1, 1]) { if (ax) { const z = s > 0 ? z1 : z0; B(x0 - .02, x1 + .02, z + s * .5, z + s * .63, h - .36, h - .25, Z); B(x0 + .22, x0 + .31, z + s * .03, z + s * .12, .16, h - .3, Z); if (st !== 2) B(x0, x1, z, z + s * .16, h - .42, h - .2, c); } else { const x = s > 0 ? x1 : x0; B(x + s * .5, x + s * .63, z0 - .02, z1 + .02, h - .36, h - .25, Z); B(x + s * .03, x + s * .12, z1 - .31, z1 - .22, .16, h - .3, Z); if (st !== 2) B(x, x + s * .16, z0, z1, h - .42, h - .2, c); } }
  };
  const house = (x0, x1, z0, z1, old, h, col, st) => { st = st ?? (old ? (sr() < .65 ? 2 : 1) : sp([0, 1, 4, 0, 3])); h = h || (old ? 6.4 + 3.2 * Math.floor(sr() * 2) : st === 3 ? 12.8 + 3.2 * Math.floor(sr() * 6) : 9.6 + 3.2 * Math.floor(sr() * 4)); const c = LIN(col || (st === 4 || st === 3 ? '#fff' : sp(tint)));
    F[st].walls(x0, x1, z0, z1, .16, h, 13.6, 12.8, c, Math.floor(sr() * 4) / 4); rectAdd(x0, x1, z0, z1);
    if (st === 3) { plain.tag('das Dach'); plain.box(x0, x1, z0, z1, h, h + .7, LIN('#9aa2aa')); plain.box(x0 + 3, x0 + 6, z0 + 3, z0 + 6, h + .7, h + 2.6, LIN('#7f878f')); }
    else { const ax = sr() < .5, tr = LIN(sp(tiles)); roof.ws = st === 2 ? 0 : st === 4 ? 2 : Math.abs(x0 + z0 * 3 | 0) % 2 ? 1 : 3; roof.gable(x0, x1, z0, z1, h, old ? 5.2 : 3.6, tr, st === 2 || st === 4 ? white : c, ax); traufe(x0, x1, z0, z1, h, ax, st, c); plain.tag('der Schornstein'); plain.box(x0 + 3, x0 + 3.9, (z0 + z1) / 2 - 2, (z0 + z1) / 2 - 1.1, h + 1, h + 5.4, LIN('#7d4a38')); } return h; };
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < N - 1; j++) {
    const cx = BC(i), cz = BC(j), p = blockPlace[[i, j]], old = i >= 2 && i <= 4 && j >= 2 && j <= 4;
    const pc = LIN(p && p.open === 'park' ? '#6f9a4d' : old ? '#c9b9a2' : '#c4c2bd');
    for (const [a, b, c, d] of srPflaster(cx - 25, cx + 25, cz - 25, cz + 25)) pave.top(a, b, c, d, .16, LIN(old ? '#c9b9a2' : '#c4c2bd'), 4); plain.tag('der Gehweg'); plain.walls(cx - 25, cx + 25, cz - 25, cz + 25, 0, .16, 4, 4, LIN('#a9a7a2')); for (const s of [-1, 1]) { const a = cx + s * 25, b = cz + s * 25, K = LIN('#b4b2ad'), G = LIN('#4e4f50'); plain.top(Math.min(a, a - s * .2), Math.max(a, a - s * .2), cz - 25, cz + 25, .166, K); plain.top(cx - 25, cx + 25, Math.min(b, b - s * .2), Math.max(b, b - s * .2), .166, K); plain.tag('die Straße'); plain.top(Math.min(a, a + s * .32), Math.max(a, a + s * .32), cz - 25, cz + 25, .012, G); plain.top(cx - 25, cx + 25, Math.min(b, b + s * .32), Math.max(b, b + s * .32), .012, G); plain.tag('der Gehweg'); }
    for (const s of [-1, 1]) for (const t of [-13, 0, 13]) { (sr() < .85) && trees.push(M4(cx + t + 3, .16, cz + s * 24.2, .8 + sr() * .3, .8 + sr() * .35, .8, 0, sr() * 6)); (sr() < .85) && trees.push(M4(cx + s * 24.2, .16, cz + t + 3, .8 + sr() * .3, .8 + sr() * .35, .8, 0, sr() * 6)); }
    for (const [a, b, r] of [[-20, 24.4, 0], [20, -24.4, Math.PI], [24.4, 20, Math.PI / 2], [-24.4, -20, -Math.PI / 2]]) lamps.push(M4(cx + a, .16, cz + b, 1, 1, 1, 0, r));
    if (p && p.open === 'park') {
      plain.tag('die Wiese'); plain.top(cx - 21.5, cx + 21.5, cz - 21.5, cz + 21.5, .19, pc); for (let k = 0; k < 22; k++) { const a = sr() * 6.28, r = 11 + sr() * 9; const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (z < cz + 9) (sr() < .3 ? firs : trees).push(M4(x, .16, z, 1 + sr() * .5, 1 + sr() * .5, 1 + sr() * .4, 0, sr() * 6)); }
      const lake = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), new THREE.MeshStandardMaterial({ color: LIN('#2f6276'), roughness: .06, metalness: .4 })); lake.rotation.x = -Math.PI / 2; lake.position.set(cx, .22, cz - 5); lake.receiveShadow = true; scene.add(lake); W.lake = lake; W.envMats.push(lake.material);
      plain.tag('der See'); plain.add(new THREE.TorusGeometry(7.7, .3, 6, 40), '#a9a294', M4(cx, .2, cz - 5, 1, 1, 1, Math.PI / 2)); plain.tag('der Weg'); plain.top(cx - 2, cx + 2, cz + 3, cz + 25, .2, LIN('#cdbf9f'));
      plain.tag('die Bank'); for (const x of [-6, 6]) { plain.box(cx + x - 1, cx + x + 1, cz + 6, cz + 6.5, .55, .65, LIN('#7a5233')); plain.box(cx + x - 1, cx + x + 1, cz + 5.95, cz + 6.05, .7, 1.1, LIN('#7a5233')); plain.box(cx + x - .9, cx + x - .8, cz + 6, cz + 6.4, .16, .55, LIN('#333')); plain.box(cx + x + .8, cx + x + .9, cz + 6, cz + 6.4, .16, .55, LIN('#333')); }
      continue;
    }
    if (p && p.open === 'markt') {
      plain.tag('der Brunnen'); plain.add(new THREE.CylinderGeometry(3, 3.2, .8, 28), '#b9ae9b', M4(cx, .5, cz)); plain.add(new THREE.CylinderGeometry(2.7, 2.7, .1, 28), '#3f7f94', M4(cx, .9, cz)); plain.add(new THREE.CylinderGeometry(.25, .4, 2.6, 12), '#a99d88', M4(cx, 1.7, cz)); plain.add(new THREE.SphereGeometry(.5, 14, 10), '#a99d88', M4(cx, 3.2, cz)); circAdd(cx, cz, 3.3);
      ['#b3262a', '#2f7d46', '#e0b52c', '#2b5fb0', '#b3262a', '#2f7d46'].forEach((c, k) => { const x = cx - 14 + (k % 3) * 14, z = cz + (k < 3 ? -15 : -7.5) + (k % 3 === 1 && k > 2 ? -1 : 0); plain.tag('der Marktstand'); plain.box(x - 2, x + 2, z - 1, z + 1, .16, 1.1, LIN('#8a6240')); for (const [a, b] of [[-2, -1.2], [2, -1.2], [-2, 1.4], [2, 1.4]]) plain.box(x + a - .05, x + a + .05, z + b - .05, z + b + .05, .16, 2.6, LIN('#5d4430')); for (let s = 0; s < 8; s++) plain.quad([x - 2.4 + s * .6, 2.3, z + 1.8], [x - 1.8 + s * .6, 2.3, z + 1.8], [x - 1.8 + s * .6, 3, z - 1.3], [x - 2.4 + s * .6, 3, z - 1.3], null, LIN(s % 2 ? '#f3f0e8' : c)); for (let q = 0; q < 14; q++) sp([0, 1]); rectAdd(x - 2, x + 2, z - 1, z + 1); });
      continue;
    }
    if (p) {
      for (let k = -1; k <= 1; k++) { const a = cx + k * 14 - 6.8, b = cx + k * 14 + 6.8; house(a, b, cz - 21, cz - 8, old); shopFront(a, b, cz - 21, cz - 8, 'n', 1); if (k) shopFront(a, b, cz - 21, cz - 8, k < 0 ? 'w' : 'e', 1); }
      if (p.kirche) {
        const c = LIN('#d9ccb3'); F[4].walls(cx - 6, cx + 6, cz - 7, cz + 5, .16, 9, 40, 60, c); plain.tag('die Kirche'); plain.box(cx - 6, cx + 6, cz - 7, cz + 5, .16, 9.01, LIN('#d4c5aa')); roof.gable(cx - 6, cx + 6, cz - 7, cz + 5, 9, 6, LIN('#7a3b2c'), c, false); plain.tag('der Kirchturm'); plain.box(cx - 2.6, cx + 2.6, cz + 4, cz + 9, .16, 20, LIN('#dccfb6')); plain.add(new THREE.ConeGeometry(3.9, 13, 4), '#3f6b62', M4(cx, 26.5, cz + 6.5, 1, 1, 1, 0, Math.PI / 4)); plain.tag('das Kreuz'); plain.box(cx - .08, cx + .08, cz + 6.42, cz + 6.58, 33, 35.4, LIN('#d8b03c')); plain.box(cx - .6, cx + .6, cz + 6.42, cz + 6.58, 34.3, 34.5, LIN('#d8b03c'));
        plain.tag('die Tür'); plain.box(cx - 1, cx + 1, cz + 9, cz + 9.06, .16, 3.2, LIN('#4b2f1e')); plain.tag('das Fenster'); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) plain.box(cx + s * 6.02 - .05, cx + s * 6.02 + .05, cz - 5 + k * 3.4, cz - 3.6 + k * 3.4, 3, 7.4, LIN('#29435c')); const cl = clock(); cl.position.set(cx, 16, cz + 9.05); scene.add(cl); cl.userData.kind = 'clock'; W.scan.push(cl); rectAdd(cx - 6, cx + 6, cz - 7, cz + 5); rectAdd(cx - 2.6, cx + 2.6, cz + 4, cz + 9);
      } else {
        const z1 = cz + 6, st = p.mod ? 3 : p.k === 'schule' ? 4 : 0; house(cx - 15, cx + 15, cz - 7, z1, 0, p.h, p.k === 'schule' ? '#fff' : p.col, st);
        plain.tag('*'); plain.box(cx - 15.3, cx + 15.3, z1, z1 + .5, 3.5, 5.1, LIN('#cbc5b8')); const s = signMesh(p.sign, Math.min(14, 3 + p.sign.length * .95), 1.5, ART[p.de.slice(0, 3)], '#fff'); s.position.set(cx, 4.3, z1 + .56); scene.add(s); s.userData.kind = 'sign'; W.scan.push(s);
        plain.tag('die Tür'); plain.box(cx - 1.65, cx + 1.65, z1, z1 + .14, .16, 3.2, LIN('#3a2f28')); for (const s of [-1, 1]) W.raum.push({ k: p.k, x: cx + s * .755, z: z1 + .15, w: 1.39, y0: .3, y1: 3, n: [0, 1], o: s * .755, g: .03 }); plain.box(cx - .16, cx - .1, z1 + .17, z1 + .26, 1.1, 1.7, LIN('#c9a24a')); plain.box(cx + .1, cx + .16, z1 + .17, z1 + .26, 1.1, 1.7, LIN('#c9a24a')); plain.tag('die Stufe'); plain.box(cx - 1.9, cx + 1.9, z1, z1 + 1, .16, .24, LIN('#b5afa4')); for (const a of [-11, -7, 4, 8]) { plain.tag('das Fenster'); plain.box(cx + a - .12, cx + a + 3.12, z1, z1 + .1, .78, 3.12, LIN('#f4f1e9')); plain.box(cx + a - .2, cx + a + 3.2, z1, z1 + .28, .66, .8, LIN('#cfc8ba')); if (STOCK[p.k]) { plain.tag('das Schaufenster'); plain.box(cx + a - .1, cx + a + 3.1, z1 + .1, z1 + .56, .8, .87, LIN('#cfc8ba')); plain.box(cx + a, cx + a + 3, z1 + .14, z1 + .46, 1.88, 1.91, LIN('#c9a877')); W.win.push({ x: cx + a + 1.5, z: z1 + .14, r: 0, w: 2.9, st: p.k, lv: [[.872, .85, .32, .22], [1.912, .85, .28, .17]] }); } W.raum.push({ k: p.k, x: cx + a + 1.5, z: z1 + .11, w: 3, y0: .9, y1: 3, n: [0, 1], o: (a + 1.5) * .9, g: STOCK[p.k] ? .46 : .07 }); plain.tag('das Fenster'); if (STOCK[p.k]) { for (const u of [-.08, 3.02]) plain.box(cx + a + u, cx + a + u + .06, z1 + .1, z1 + .58, .87, 3.1, LIN('#e4dfd2')); plain.box(cx + a - .08, cx + a + 3.08, z1 + .1, z1 + .6, 3.02, 3.12, LIN('#e4dfd2')); } else plain.box(cx + a + 1.46, cx + a + 1.54, z1 + .1, z1 + .2, .9, 3, LIN('#f4f1e9')); }
        plain.tag('die Markise'); if (p.aw) for (let q = 0; q < 20; q++) plain.quad([cx - 12 + q * 1.2, 2.9, z1 + 2.2], [cx - 10.8 + q * 1.2, 2.9, z1 + 2.2], [cx - 10.8 + q * 1.2, 3.5, z1], [cx - 12 + q * 1.2, 3.5, z1], null, LIN(q % 2 ? '#f3f0e8' : p.aw));
        if (p.k === 'cafe') for (const a of [-9, -5, 6, 10]) { plain.tag('der Tisch'); plain.add(new THREE.CylinderGeometry(.45, .45, .06, 14), '#f0ece2', M4(cx + a, .95, z1 + 5)); plain.add(new THREE.CylinderGeometry(.05, .05, .8, 6), '#333', M4(cx + a, .55, z1 + 5)); plain.tag('der Sonnenschirm'); plain.add(new THREE.ConeGeometry(1.7, .7, 8), '#b3262a', M4(cx + a, 2.8, z1 + 5)); plain.add(new THREE.CylinderGeometry(.04, .04, 2.4, 6), '#ddd', M4(cx + a, 1.5, z1 + 5)); }
        if (p.tower) { plain.tag('der Turm'); plain.box(cx - 2.4, cx + 2.4, z1 - 4, z1 + .3, p.h, p.h + 9, LIN(p.tower === 2 ? '#c9836a' : '#d8b98f')); plain.add(new THREE.ConeGeometry(3.7, p.tower === 2 ? 8 : 4, 4), '#3f6b62', M4(cx, p.h + 9 + (p.tower === 2 ? 4 : 2), z1 - 1.85, 1, 1, 1, 0, Math.PI / 4)); const cl = clock(); cl.position.set(cx, p.h + 6, z1 + .36); scene.add(cl); cl.userData.kind = 'clock'; W.scan.push(cl); }
      }
      continue;
    }
    /* çocuk parkı: evler yine hesaplanır (şehrin geri kalanı aynı kalsın diye) ama çizilmez */
    const abB = AUTOB[i + ',' + j], spB = SPIELB[i + ',' + j] !== undefined || !!abB, spG = spB ? [...F, SH, roof, plain, glass, ...Object.values(DISP), pave, mark, wg, raum, glas].map(g => [g, g.p.length, g.u.length, g.tg.length]) : 0, spL = spB ? [W.doors, W.raum, W.win].map(l => [l, l.length]) : 0; rectAdd.aus = spB;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const x0 = cx + a * 14 - 7 + .1, z0 = cz + b * 14 - 7 + .1, x1 = x0 + 13.8, z1 = z0 + 13.8; house(x0, x1, z0, z1, old); if (b === 1) shopFront(x0, x1, z0, z1, 's'); if (b === -1) shopFront(x0, x1, z0, z1, 'n'); if (a === 1) shopFront(x0, x1, z0, z1, 'e'); if (a === -1) shopFront(x0, x1, z0, z1, 'w'); }
    if (spB) { rectAdd.aus = 0; for (const [g, n, u, t] of spG) { g.p.length = g.n.length = g.c.length = n; g.u.length = u; g.tg.length = t; } for (const [l, n] of spL) l.length = n; if (abB) continue; plain.tag('die Wiese'); plain.top(cx - 21.5, cx + 21.5, cz - 21.5, cz + 21.5, .19, LIN('#6f9a4d')); }
  }
  /* araba girişlerinin önünde ağaç ve lamba durmaz */ for (const L of [trees, lamps]) for (let i = L.length - 1; i >= 0; i--) if (s2Frei(L[i].elements[12], L[i].elements[14])) L.splice(i, 1);
  // yollar
  const E = HALF * SP + 11, asph = tex(cv(512, 512, g => { g.fillStyle = '#54585d'; g.fillRect(0, 0, 512, 512); noise(g, 512, 512, 26000, .22); g.strokeStyle = '#3b3e42'; g.lineWidth = 1.5; for (let i = 0; i < 9; i++) { g.beginPath(); let x = rnd(512), y = rnd(512); g.moveTo(x, y); for (let k = 0; k < 7; k++) g.lineTo(x += rnd(-40, 40), y += rnd(-40, 40)); g.stroke(); } })); asph.repeat.set(36, 36);
  const road = new THREE.Mesh(srBoden(0, E), new THREE.MeshStandardMaterial({ map: asph, roughness: .93 })); road.rotation.x = -Math.PI / 2; road.receiveShadow = true; scene.add(road); W.road = road.material; W.envMats.push(road.material);
  for (let i = 0; i < N; i++) for (let j = 0; j < N - 1; j++) { const a = NODE(i), c = BC(j); for (let k = -3; k <= 3; k++) { const s = c + k * 6; mark.top(a - .08, a + .08, s - 1.5, s + 1.5, .025, white); mark.top(s - 1.5, s + 1.5, a - .08, a + .08, .025, white); } for (const e of [-1, 1]) for (let k = 0; k < 7; k++) { const q = a - 6 + k * 2, z = c + e * 23; mark.top(q - .5, q + .5, z - 1.4, z + 1.4, .025, white); mark.top(z - 1.4, z + 1.4, q - .5, q + .5, .025, white); } }
  const paveM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, map: tex(cv(256, 256, g => { for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) { g.fillStyle = `hsl(35,4%,${80 + rnd(16)}%)`; g.fillRect(x * 32 + (y % 2) * 16 + 1, y * 32 + 1, 30, 30); } g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#8f8b84'; g.fillRect(0, 0, 256, 256); })) });
  const mm = new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: .8 });
  /* büyük parçalar 170 m'lik karelere bölünür: ekranda olmayan yer hiç çizilmez */
  const add = (g, m, cast = 1, kind = '') => { const C = {}, n = g.p.length / 9; let t = -1; for (let i = 0; i < n; i++) { while (t + 1 < g.tg.length && g.tg[t + 1][0] <= i) t++; const o = i * 9, k = Math.floor((g.p[o] + g.p[o + 3]) / 340) + ',' + Math.floor((g.p[o + 2] + g.p[o + 5]) / 340), c = C[k] = C[k] || Object.assign(new Geo(), { lt: -2 }); if (c.lt !== t) { c.lt = t; c.tag(t < 0 ? '' : g.tg[t][1]); } for (let j = 0; j < 9; j++) { c.p.push(g.p[o + j]); c.n.push(g.n[o + j]); c.c.push(g.c[o + j]); } for (let j = 0; j < 6; j++) c.u.push(g.u[i * 6 + j]); } for (const k in C) { const q = new THREE.Mesh(C[k].build(), m); q.castShadow = !!cast; q.receiveShadow = true; q.userData = { kind, tg: C[k].tg }; W.scan.push(q); scene.add(q); } };
  umland(scene, house, farT, farF, add, vm, plain, roof, lamps); srSchnitt(mark);
  F.forEach((g, i) => add(g, fac[i], 1, 'f' + i)); add(SH, shopM, 0, 'shop'); add(roof, roofM, 1, 'roof'); add(wg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), 1, 'giebel'); add(plain, vm, 1, 'plain'); const gm = new THREE.MeshStandardMaterial({ color: LIN('#2b3b47'), roughness: .06, metalness: .75, emissive: LIN('#ffcf87'), emissiveIntensity: 0 }); W.nightMats.push(gm); W.envMats.push(gm); add(glass, gm, 0, 'glass'); add(pave, paveM, 0, 'pave'); add(mark, mm, 0, 'mark');
  for (const k in DISP) { const t = tex(cv(384, 256, g => { leer(g, 0, 0, 384, 256); g.fillStyle = '#f4f1e9'; g.fillRect(186, 0, 12, 256); }), 1, 0), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0, roughness: .3 }); W.nightMats.push(m); W.envMats.push(m); add(DISP[k], m, 0, 'disp:' + k); }
  for (const [m, k] of [[road, 'road'], [W.lake, 'lake']]) { m.userData = { kind: k }; W.scan.push(m); }
  // çevre: çayır, orman, tepeler, TV kulesi
  const grass = tex(cv(256, 256, g => { g.fillStyle = '#718f49'; g.fillRect(0, 0, 256, 256); noise(g, 256, 256, 9000, .3, ['#4d6a30', '#93ab5e']); })); grass.repeat.set(90, 90); const gr = new THREE.Mesh(srBoden(1, 900), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.position.y = -.06; gr.receiveShadow = true; scene.add(gr); gr.userData.kind = 'grass'; W.scan.push(gr);
  berge(scene);
  const tw = new Geo(); tw.add(new THREE.CylinderGeometry(1.8, 5, 92, 16), '#c9ccd0', M4(0, 46, 0)); tw.add(new THREE.SphereGeometry(8, 20, 14), '#a8b3bd', M4(0, 88, 0, 1, .75, 1)); tw.add(new THREE.CylinderGeometry(.6, 1.2, 38, 8), '#d6473c', M4(0, 112, 0)); const tm = new THREE.Mesh(tw.build(), vm); tm.position.set(40, 0, -345); scene.add(tm); tm.userData.kind = 'tower'; W.scan.push(tm);
  W.trees = [[trees, 0], [firs, 1], [farT, 0], [farF, 1]]; W.lamps = lamps; treeInst(scene, vm);
  const lg = new Geo(); lg.add(new THREE.CylinderGeometry(.06, .1, 5, 8), '#2d3338', M4(0, 2.5, 0)); lg.add(new THREE.CylinderGeometry(.035, .045, 1.35, 8), '#2d3338', M4(0, 5, .62, 1, 1, 1, Math.PI / 2)); lg.add(new THREE.CylinderGeometry(.13, .17, .5, 12), '#2d3338', M4(0, .25, 0)); lg.add(new THREE.SphereGeometry(1, 16, 8, 0, 6.2832, 0, 1.5708), '#3b4248', M4(0, 4.96, 1.45, .17, .13, .42)); lg.add(new THREE.CylinderGeometry(.075, .075, .05, 12), '#4a5157', M4(0, 2.6, 0)); inst(scene, lg.build(), vm, lamps);
  W.bulb = new THREE.MeshBasicMaterial({ color: 0x777777 }); inst(scene, new THREE.SphereGeometry(1, 14, 8, 0, 6.2832, 1.5708, 1.5708).scale(.15, .06, .39).translate(0, 4.96, 1.45), W.bulb, lamps, 0);
  // lambaların yerdeki ışık havuzu
  W.pool = new THREE.MeshBasicMaterial({ map: tex(cv(128, 128, g => { const G = g.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, '#ffcf86'); G.addColorStop(1, '#000'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); }), 1, 0), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }); inst(scene, new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2).translate(0, .08, 1.6), W.pool, lamps, 0).receiveShadow = false;
}
/* ağaçlar 64 m'lik parçalar hâlinde; yakında ayrıntılı, uzakta sade, arkada hiç çizilmez */
function treeInst(scene, vm) {
  const lm = [leafMat(0), leafMat(1)], cell = {}, A = 64, near = [crownGeo(0, 84), crownGeo(1, 70)], far = [crownGeo(0, 26, 1.5), crownGeo(1, 24, 1.45)], tr = [trunkGeo(0), trunkGeo(1)], dep = lm.map(m => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: m.map, alphaTest: .4 })); W.leafM = lm; W.tch = [];
  for (const [L, k] of W.trees) for (const m of L) { const x = m.elements[12], z = m.elements[14], q = Math.floor(x / A) + ',' + Math.floor(z / A); (cell[q] = cell[q] || [[], []])[k].push(m); }
  for (const q in cell) { const [i, j] = q.split(',').map(Number), c = { x: (i + .5) * A, z: (j + .5) * A, n: [], f: [], t: [] }; for (const k of [0, 1]) if (cell[q][k].length) { const L = cell[q][k], a = inst(scene, near[k], lm[k], L, 1), t = inst(scene, tr[k], vm, L, 1), b = inst(scene, far[k], lm[k], L, 0); a.customDepthMaterial = dep[k]; c.n.push(a); c.f.push(b); c.t.push(t); [a, t, b].forEach(o => o.visible = false); } W.tch.push(c); }
}
const chF = new THREE.Frustum(), chM = new THREE.Matrix4(), chS = new THREE.Sphere(); function chunkTick(cam) {
  if (W.in) return; cam.updateMatrixWorld(); chF.setFromProjectionMatrix(chM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse.copy(cam.matrixWorld).invert())); const X = cam.position.x, Z = cam.position.z, lim = W.sicht || 420;
  for (const c of W.tch) { const d = Math.hypot(c.x - X, c.z - Z); chS.center.set(c.x, 5, c.z); chS.radius = 52; const v = d < lim && (d < 95 || chF.intersectsSphere(chS)), nr = d < (W.nah || 105); for (const o of c.n) o.visible = v && nr; for (const o of c.f) o.visible = v && !nr; for (const o of c.t) o.visible = v && d < 260; }
}
function clock() { const m = new THREE.MeshStandardMaterial({ map: tex(cv(128, 128, g => { g.fillStyle = '#fbfaf4'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 5; g.stroke(); for (let i = 0; i < 12; i++) { g.save(); g.translate(64, 64); g.rotate(i * Math.PI / 6); g.fillStyle = '#111'; g.fillRect(-3, -56, 6, 12); g.restore(); } g.lineCap = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(64, 64); g.lineTo(88, 50); g.moveTo(64, 64); g.lineTo(40, 26); g.stroke(); }), 1, 0), emissive: 0x333322 }); return new THREE.Mesh(new THREE.CircleGeometry(1.7, 30), m); }

/* --- İnsanlar --- */
let pMat; const limb = (r0, r1, L, col, extra) => { const g = new Geo(); g.add(new THREE.CylinderGeometry(r0, r1, L, 10), col, M4(0, -L / 2, 0)); g.add(new THREE.SphereGeometry(r0 * 1.02, 10, 7), col); g.add(new THREE.SphereGeometry(r1, 10, 7), col, M4(0, -L, 0)); extra && extra(g); return g.build(); };
class Person {
  constructor(a = {}) {
    a = this.a = Object.assign({ f: 0, top: 'blue', hair: 'brown', skin: pick(['#e3b592', '#d29e78', '#f0c7a6', '#a87350']), leg: pick(['#2b3548', '#3c3f46', '#5b5140', '#22252b']) }, a);
    pMat = pMat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82 });
    const top = HUE[a.top] || a.top, hair = HUE[a.hair] || a.hair, sk = a.skin, S = new THREE.SphereGeometry(1, 18, 13), w = a.f ? .165 : .195, g = new Geo(), root = this.o = new THREE.Group(), mk = (geo, x, y, z, par) => { const j = new THREE.Group(); j.position.set(x, y, z); const m = new THREE.Mesh(geo, pMat); m.castShadow = true; j.add(m); par.add(j); return j; };
    g.add(new THREE.CylinderGeometry(w, w * .86, .5, 16), top, M4(0, .3, 0, 1, 1, .62)); g.add(S, top, M4(0, .54, 0, w * 1.04, .085, w * .62)); g.add(S, a.leg, M4(0, .04, 0, w * .92, .12, w * .68)); g.add(new THREE.CylinderGeometry(w * .885, w * .885, .04, 16), '#2a1d14', M4(0, .09, 0, 1, 1, .66));
    if (a.f) g.add(S, top, M4(0, .42, .035, w * .84, .12, .098)); else g.add(S, top, M4(0, .44, .03, w * .92, .13, .11));
    g.add(new THREE.CylinderGeometry(.05, .058, .14, 10), sk, M4(0, .67, 0)); g.add(new THREE.TorusGeometry(.056, .014, 6, 16), top, M4(0, .628, 0, 1, 1, 1, Math.PI / 2 + .12)); 
    g.add(S, sk, M4(0, .83, 0, .098, .13, .112)); g.add(S, sk, M4(0, .765, .025, .07, .062, .08)); g.add(S, sk, M4(0, .815, .115, .016, .028, .022)); for (const s of [-1, 1]) { g.add(S, sk, M4(s * .098, .82, 0, .014, .032, .022)); g.add(S, '#f7f5f0', M4(s * .038, .85, .094, .018, .011, .012)); g.add(S, '#22190f', M4(s * .038, .85, .104, .0085, .0095, .006)); g.add(S, hair, M4(s * .038, .876, .1, .024, .005, .01)); }
    g.add(S, a.f ? '#a8443f' : '#a3685a', M4(0, .763, .098, .026, .0075, .01));
    g.add(S, hair, M4(0, .885, -.022, .108, .1, .115)); g.add(S, hair, M4(0, .83, -.05, .103, .11, .085)); if (a.f) { g.add(S, hair, M4(0, .73, -.075, .1, .17, .05)); for (const s of [-1, 1]) g.add(S, hair, M4(s * .088, .78, -.005, .026, .13, .05)); }
    if (a.beard) g.add(S, hair, M4(0, .745, .03, .074, .055, .08));
    if (a.glasses) for (const s of [-1, 1]) { g.add(new THREE.TorusGeometry(.027, .005, 6, 16), '#111', M4(s * .038, .85, .114)); g.add(new THREE.BoxGeometry(.006, .006, .12), '#111', M4(s * .085, .855, .06)); }
    if (a.hat) { g.add(new THREE.CylinderGeometry(.105, .115, .12, 18), HUE[a.hat], M4(0, .985, -.01)); g.add(new THREE.CylinderGeometry(a.cap ? .13 : .185, a.cap ? .13 : .185, .014, 22), HUE[a.hat], M4(0, .93, a.cap ? .04 : -.01)); }
    if (a.bag) { g.add(new THREE.BoxGeometry(.1, .24, .28), HUE[a.bag], M4(w + .1, .06, 0)); g.add(new THREE.BoxGeometry(.02, .62, .03), HUE[a.bag], M4(.05, .36, .13, 1, 1, 1, 0, 0, -.62)); }
    this.b = mk(g.build(), 0, .92, 0, root); this.b.scale.y = 1;
    const th = limb(.082, .06, .43, a.leg), shn = limb(.06, .045, .42, a.leg, q => { q.add(S, a.f ? '#4a2f28' : '#1c1b1a', M4(0, -.445, .05, .05, .042, .125)); }), ua = limb(.054, .044, .27, top), fa = limb(.043, .034, .25, top, q => { q.add(S, sk, M4(0, -.3, .005, .032, .058, .024)); });
    this.L = [-1, 1].map(s => { const t = mk(th, s * .085, .92, 0, root), k = mk(shn, 0, -.43, 0, t); return [t, k]; });
    this.A = [-1, 1].map(s => { const t = mk(ua, s * (w + .035), .53, 0, this.b), k = mk(fa, 0, -.27, 0, t); t.rotation.z = s * .09; return [t, k]; });
    this.x = this.z = this.h = 0; this.v = 0; this.ph = rnd(6); this.t = rnd(9); this.talk = 0;
    this.o.scale.setScalar(a.f ? .96 : 1.02);
  }
  sync(dt) {
    const v = this.v, run = clamp((v - 2.2) / 3, 0, 1), amp = Math.min(1, v / 1.4) * lerp(.48, .95, run); this.ph += dt * (v > .05 ? lerp(5.6, 10.5, run) * clamp(v / 1.6, .5, 1.25) : 0); this.t += dt; const s = Math.sin(this.ph), sitting = this.sit;
    this.L.forEach(([t, k], i) => { const q = i ? s : -s, c = Math.cos(this.ph) * (i ? 1 : -1); t.rotation.x = sitting ? -1.45 : -q * amp - run * .15 * (amp > 0); k.rotation.x = sitting ? 1.4 : (.08 + Math.max(0, c) * lerp(.75, 1.5, run)) * Math.min(1, v); });
    this.A.forEach(([t, k], i) => { const q = i ? -s : s; let a = -q * amp * .8, e = -lerp(.18, 1.45, run) - Math.max(0, q) * .3 * amp; if (this.talk > 0 && i) { a = -.55 + Math.sin(this.t * 5) * .16; e = -1.15 + Math.sin(this.t * 7) * .3; } if (this.wave > 0 && i) { a = -2.7; e = -.4 + Math.sin(this.t * 11) * .45; } if (sitting) { a = -.95; e = -.6; } t.rotation.x = a + Math.sin(this.t * 1.6) * .015; k.rotation.x = e; });
    this.talk -= dt; this.wave -= dt; this.b.rotation.x = run * .17; this.b.rotation.y = s * .07 * amp; this.b.position.y = .92 + Math.abs(Math.cos(this.ph)) * .035 * amp + Math.sin(this.t * 1.7) * .004;
    if (this.fall > 0) { this.fall -= dt; this.o.rotation.x = -Math.min(1.45, (1.6 - Math.abs(this.fall - .8) * 1) * 1.1) * (this.fall > .1 ? 1 : 0); } else this.o.rotation.x = 0;
    this.o.position.set(this.x, (this.y || 0) + groundY(this.x, this.z), this.z); this.o.rotation.order = 'YXZ'; this.o.rotation.y = this.h;
  }
}
const randLook = () => ({ f: Math.random() < .5 ? 1 : 0, top: pick(['red', 'blue', 'green', 'yellow', 'white', 'black', 'grey', 'brown', 'purple', 'navy']), hair: pick(['black', 'brown', 'blond', 'grey', 'red']), hat: Math.random() < .18 ? pick(['black', 'red', 'blue']) : 0, glasses: Math.random() < .25 ? 1 : 0, bag: Math.random() < .25 ? 'brown' : 0 });

/* --- Arabalar --- */
let cMat, wheelG; const carG = {};
const CARS = {
  kompakt: { n: 'Kompaktwagen', tr: 'küçük araba', L: 3.9, H: 1.45, hood: .95, back: .28, vmax: 22, ac: 11, price: 0 },
  kombi: { n: 'Kombi', tr: 'station vagon', L: 4.6, H: 1.48, hood: 1.15, back: .18, vmax: 25, ac: 11, price: 600 },
  bulli: { n: 'Kleinbus', tr: 'minibüs', L: 4.5, H: 1.95, hood: .35, back: .08, vmax: 21, ac: 9, price: 900 },
  limo: { n: 'Limousine', tr: 'sedan', L: 4.8, H: 1.42, hood: 1.3, back: .95, vmax: 29, ac: 14, price: 1500 },
  suv: { n: 'Geländewagen', tr: 'arazi aracı', L: 4.6, H: 1.82, hood: 1.15, back: .1, vmax: 26, ac: 13, price: 1900, belt: 1.02 },
  van: { n: 'Lieferwagen', tr: 'panelvan', L: 5.3, H: 2.25, hood: .55, back: .06, vmax: 21, ac: 9, price: 1100, belt: 1.12 },
  elektro: { n: 'Elektroauto', tr: 'elektrikli araba', L: 4.2, H: 1.52, hood: .8, back: .3, vmax: 30, ac: 19, price: 2600 },
  sport: { n: 'Sportwagen', tr: 'spor araba', L: 4.4, H: 1.22, hood: 1.35, back: .6, vmax: 37, ac: 20, price: 3500 },
  /* lüks sınıf: yalnız galeride, basamak basamak (luxus.js) */
  coupe: { n: 'Luxus-Coupé', tr: 'lüks coupé', art: 'das', L: 4.75, H: 1.35, hood: 1.5, back: .3, vmax: 40, ac: 21, price: 5000, lux: 1 },
  lsuv: { n: 'Luxus-Geländewagen', tr: 'lüks arazi aracı', L: 5.0, H: 1.82, hood: 1.35, back: .08, vmax: 38, ac: 20, price: 9000, lux: 2 },
  lux: { n: 'Luxuslimousine', tr: 'makam sınıfı lüks sedan', art: 'die', L: 5.3, H: 1.47, hood: 1.4, back: .85, vmax: 41, ac: 21, price: 15000, lux: 3 },
  egt: { n: 'Elektro-Gran-Turismo', tr: 'elektrikli lüks gran turismo', L: 4.95, H: 1.36, hood: 1.15, back: .22, vmax: 44, ac: 29, price: 24000, lux: 4 },
  super: { n: 'Supersportwagen', tr: 'süper spor araba', L: 4.6, H: 1.15, hood: 1.0, back: .3, vmax: 50, ac: 30, price: 40000, lux: 5 },
  hyper: { n: 'Hypercar', tr: 'hiper spor araba, dünyanın en hızlıları', art: 'das', L: 4.75, H: 1.12, hood: .95, back: .25, vmax: 58, ac: 35, price: 70000, lux: 6 }
};
function carGeo(type, col, sp1) {
  const key = type + col + (sp1 || ''); if (carG[key]) return carG[key];
  const c = CARS[type], L = c.L / 2, W1 = .82, wh = .32, ax = L - .78, belt = c.belt ? c.belt : type === 'bulli' ? 1.05 : type === 'sport' ? .74 : .86, g = new Geo(), paint = LIN(col), glass = LIN('#11181f'), dark = LIN('#16181b');
  const s = new THREE.Shape(); s.moveTo(-L + .06, .26); s.lineTo(-ax - .39, .26); s.absarc(-ax, .3, .39, Math.PI, 0, true); s.lineTo(ax - .39, .26); s.absarc(ax, .3, .39, Math.PI, 0, true); s.lineTo(L - .05, .26); s.quadraticCurveTo(L + .04, .45, L - .03, .6); s.quadraticCurveTo(L - .12, belt - .1, L - c.hood * .55, belt - .03); s.lineTo(L - c.hood, belt); s.lineTo(-L + .1, belt + .02); s.quadraticCurveTo(-L - .04, belt - .1, -L + .02, .5);
  const ex = (sh, w, b) => { const e = new THREE.ExtrudeGeometry(sh, { depth: w * 2 - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10 }); e.translate(0, 0, -(w - b)); e.rotateY(-Math.PI / 2); return e; };
  g.add(ex(s, W1 + .06, .07), paint);
  const f0 = L - c.hood - .02, b0 = -L + c.back + .02, sl = type === 'bulli' ? .35 : .62, cab = new THREE.Shape(); cab.moveTo(b0, belt - .05); cab.lineTo(b0 + (type === 'limo' || type === 'sport' ? .55 : .16), c.H - .1); cab.lineTo(f0 - sl, c.H - .1); cab.lineTo(f0, belt - .05); g.add(ex(cab, W1 - .08, .08), glass);
  const r = new THREE.Shape(), rb = b0 + (type === 'limo' || type === 'sport' ? .5 : .1), rf = f0 - sl + .06; r.moveTo(rb, c.H - .1); r.lineTo(rb + .12, c.H - .02); r.lineTo(rf - .15, c.H - .02); r.lineTo(rf, c.H - .1); g.add(ex(r, W1 - .1, .05), paint);
  const B = (x, y, z, w, h, d, k) => g.add(new THREE.BoxGeometry(w, h, d), k, M4(x, y, z));
  for (const q of [-1, 1]) { const m = (rb + rf) / 2 - .05; B(q * (W1 - .055), (belt + c.H) / 2 - .06, m, .06, c.H - belt - .02, .08, paint); B(q * (W1 + .14), belt + .06, f0 - .3, .16, .11, .09, paint); B(q * .6, .64, L - .06, .34, .14, .1, LIN('#fffbe8')); B(q * .64, .68, -L + .02, .28, .16, .08, LIN('#c01018')); B(q * (W1 + .065), .72, m + .3, .02, .03, .16, LIN('#aeb4ba')); B(q * (W1 + .055), .32, 0, .05, .08, c.L - 2.4, dark); }
  B(0, .5, L + .01, .8, .15, .06, dark); B(0, .36, L, 1.5, .1, .1, dark); B(0, .36, -L + .01, 1.5, .12, .1, dark); for (const q of [-1, 1]) B(0, .47, q * (L + .05), .5, .11, .02, LIN('#f4f4f4'));
  if (sp1 === 'polizei') { for (const q of [-1, 1]) B(q * (W1 + .07), .62, 0, .015, .2, c.L - 1.1, LIN('#1456a8')); B(0, c.H + .06, .1, 1, .12, .24, LIN('#1d6be0')); }
  if (sp1 === 'taxi') B(0, c.H + .08, .1, .6, .18, .2, LIN('#ffd200'));
  const b = g.build(); g.p = g.p.slice(); for (const z of [-ax, ax]) for (const x of [-1, 1]) wheel(g, x * (W1 - .02), .32, z);
  return carG[key] = { body: b, full: g.build(), ax, W1 };
}
function wheel(g, x, y, z) { const m = M4(x, y, z, 1, 1, 1, 0, 0, Math.PI / 2); g.add(new THREE.CylinderGeometry(.32, .32, .22, 18), '#141516', m); g.add(new THREE.CylinderGeometry(.2, .2, .235, 10), '#b9bec4', m); g.add(new THREE.CylinderGeometry(.06, .06, .245, 6), '#333', m); for (let i = 0; i < 5; i++) g.add(new THREE.BoxGeometry(.24, .05, .09), '#4a4e53', M4(x, y + Math.cos(i * 1.2566) * .13, z + Math.sin(i * 1.2566) * .13, 1, 1, 1, i * 1.2566)); return g; }
class Car {
  constructor(type, col, sp1) {
    cMat = cMat || new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .34, metalness: .25, clearcoat: 1, clearcoatRoughness: .06 }); if (!W.envMats.includes(cMat)) W.envMats.push(cMat);
    this.type = type; this.col = col; this.sp = sp1; this.c = CARS[type]; this.g = carGeo(type, col, sp1); this.o = new THREE.Group(); this.m = new THREE.Mesh(this.g.lo, cMat); this.m.castShadow = true; this.o.add(this.m); this.x = this.z = this.h = this.v = 0; this.vx = this.vz = 0; this.roll = 0; this.w = null; this.o.rotation.order = 'YXZ';
  }
  own(on) { if (on && !this.w) { wheelG = wheelG || wheel(new Geo(), 0, 0, 0).build(); this.m.geometry = this.g.body; this.w = []; for (const z of [1, -1]) for (const x of [-1, 1]) { const q = new THREE.Group(), m = new THREE.Mesh(wheelG, cMat); m.castShadow = true; q.add(m); q.position.set(x * (this.g.W1 - .02), .32, z * this.g.ax); this.o.add(q); this.w.push(q); } } }
  sync(dt, steer = 0) { this.o.position.set(this.x, lerp(this.o.position.y, groundY(this.x, this.z), Math.min(1, dt * 14)), this.z); this.o.rotation.y = this.h; this.m.rotation.z = lerp(this.m.rotation.z, this.roll, Math.min(1, dt * 7)); this.m.rotation.x = lerp(this.m.rotation.x, this.pit || 0, Math.min(1, dt * 6)); if (this.w) { this.spin = (this.spin || 0) + this.v * dt / .32; this.w.forEach((q, i) => { q.rotation.y = i < 2 ? -steer * .5 : 0; q.children[0].rotation.x = this.spin; }); } }
}
