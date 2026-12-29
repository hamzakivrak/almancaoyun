/* Kısa kursları (kurs.js, kurs2.js) oyunun bölüm yapısına çevirir. game.js içinden çağrılır. */
const NT = Object.create(null), EMOJI = Object.create(null), GATE_E = []; for (const p of EMOJI_TXT.split(';')) { const [a, b] = p.split('='); EMOJI[a] = b; }
const NATT = o => ME ? o[1] : o[2], ZIEL = o => ZE ? o[1] : o[0];
/* "de = en = tr" → [öğrenilen dil, ana dil] */
const tri = s => { const o = s.split(' = ').map(x => x.trim()), r = [ZIEL(o), NATT(o)]; NT[r[0]] = r[1]; return r; };
function baueKurs() {
  const TRW = Object.create(null), reg = s => s.split(';').forEach(x => { const i = x.indexOf('='); if (i > 0) { const k = x.slice(0, i).trim(); TRW[k] = TRW[k] || x.slice(i + 1).trim(); } });
  for (const l of COURSE.split('\n')) if (/^w:/.test(l)) reg(l.slice(2)); for (const l in EXTRA) reg(EXTRA[l]); for (const l in THINGS) reg(THINGS[l]); VOCAB.forEach(reg); for (const k in ORTE) ORTE[k].w.forEach(x => reg(x[1])); for (const l in INNEN) reg(INNEN[l]); for (const [a, b] of NEU) TRW[a] = b;
  for (const k in ITEMS) TRW[ITEMS[k][1]] = TRW[ITEMS[k][1]] || ITEMS[k][2]; const W1 = (de, lv, m) => addItem(de, TRW[de] || '', 'w', lv, m);
  let c = null, last = null; for (const raw of (KID ? KID_TXT : ERW_TXT).split('\n')) {
    const l = raw.trim(); if (!l) continue; const cut = (s, d) => { const i = s.indexOf(d); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + d.length).trim()]; };
    if (l[0] === '#') { const p = l.slice(1).split('|').map(x => x.trim()); if (KID) p.unshift('A1'); const [lv, at, de, en, tr, v] = p; c = { i: MIS.length, lv, at, de: ZIEL([de, en]), tr: NATT([de, en, tr]), steps: [], w: [], s: [], q: [], x: [], d: [], les: '', g: ['', []] }; if (v) c.v = +v; MIS.push(c); continue; }
    if (l[0] === '>') { const [d, r] = tri(l.slice(1)); last.lines.push({ de: d, tr: r }); continue; }
    if (/^[+-] /.test(l)) { const [d] = tri(l.slice(2)), ln = last.lines[last.lines.length - 1]; if (l[0] === '+') ln.o = [d]; else { ln.o.push(d); ln.why = ''; c.q.push(addItem(ln.o[0], ln.tr, 'q', c.lv, c.i, { o: ln.o, why: '', npc: ln.de, who: last.who })); } continue; }
    if (/^[de] /.test(l)) { if (l[0] !== (ZE ? 'e' : 'd')) continue; const [o, why] = cut(l.slice(2), ' ~ '), op = o.split(' | ').map(x => x.trim()), ln = last.lines[last.lines.length - 1]; ln.o = op; ln.why = why; c.q.push(addItem(op[0], ln.tr, 'q', c.lv, c.i, { o: op, why, npc: ln.de, who: last.who })); continue; }
    const [k, v] = cut(l, ':');
    if (k === 'i') { const [t, e] = cut(v, ' = '); c.intro = ME ? e : t; } else if (k === (ZE ? 'ge' : 'gd')) { const [h, b] = cut(v, '::'); c.g = [h, b.split('//')]; }
    else if (k === (ZE ? 'be' : 'bd')) { const G = v.split(';').map(x => { const [q, ...o] = x.split('|').map(y => y.trim()); return { q, o }; }); if (ZE) GATE_E.push(...G); c.gl = G; c.d = G.map(d => addItem(d.q.includes('___') ? d.q.replace('___', d.o[0]) : d.q, '', 'q', c.lv, c.i, { o: d.o, why: '', npc: d.q, gap: 1 })); }
    else if (k === 'w') c.w = v.split(';').map(x => { const i = W1(x.trim(), c.lv, c.i); i.em = EMOJI[i.k]; return i; });
    else if (k === 's') { const [d, r] = tri(v); c.s.push(addItem(d, r, 's', c.lv, c.i)); }
    else if (k === 'talk') { const [who, at] = cut(v, '@'); c.steps.push(last = { k, who, at, lines: [] }); }
    else if (k === 'go') { const [at, x] = cut(v, '::'), [de, tr] = tri(x); c.steps.push({ k, at, de, tr }); }
    else if (k === 'fetch') { const [at, x, l3] = v.split('::').map(q => q.trim()), [de, tr] = tri(x); c.steps.push({ k, at, de, tr, list: Object.fromEntries(l3.split(',').map(q => { const [a, b] = q.split('*'); return [a.trim(), +b]; })) }); }
    else if (k === 'gates') c.steps.push({ k, get list() { return MIS[this.m].gl; }, m: c.i });
    else if (/^(hol|stell|trag|sitz)$/.test(k)) { const [who, r1] = cut(v, '@'), P = r1.split(':').map(x => x.trim()), m = /^(\S+)(?: < (\S+))?(?: > (\S+))?$/.exec(P[0]); c.steps.push(last = { k: 'bring', t: k, who, at0: m[1], from: m[2], at: m[3], kk: P[1], k0: P[1], on: P[2] && P[2].split(',') }); }
    else if (k === 'ask' || k === 'dank') last[k] = tri(v);
  }
  MIS.forEach((m, i) => { if (m.v !== undefined) m.x = VOCAB[m.v].split(';').map(x => x.split('=')[0].trim()).filter(d => !ITEM[d]).map(d => W1(d, m.lv, i)); if (!KID) m.steps.splice(m.steps.length - 1, 0, { k: 'drill' }); m.steps.splice(Math.ceil(m.steps.length / 2), 0, { k: 'say' }); m.steps.splice(1, 0, { k: 'match' }); });
  for (const d in TRW) W1(d, 'A1', -2);
  /* mekân konuşmaları */
  for (const raw of (ORT_TXT + ORT3_TXT + ORT4_TXT).split('\n')) { if (!raw.trim()) continue; const [k, who, q, a, wk, wd, we] = raw.split(' | ').map(x => x.trim()), O = ORTE[k], [qd, qt] = tri(q), [ad] = tri(a), [wr] = tri(wk), hi = tri('Hallo! Wie geht es dir? = Hello! How are you? = Merhaba! Nasılsın?'), gut = tri('Gut, danke! = Fine, thank you! = İyiyim, teşekkürler!'), bye = tri('Tschüss, Apfel! = Bye, apple! = Hoşça kal elma!'); O.sc = [{ lv: 'A1', who, i: 0, de: ZE ? deE(O.de) : O.de, tr: ME ? deE(O.de) : O.tr, intro: ME ? 'Have a short chat here.' : 'Burada kısa bir sohbet et.', lines: [{ de: hi[0], tr: hi[1], o: KID ? [gut[0], bye[0]] : ZE ? [gut[0], 'I fine, thank you!', 'Fine is me, thanks!'] : [gut[0], 'Gut, bitte sehr!', 'Ich gut, danke!'], why: '' }, { de: qd, tr: qt, o: KID ? [ad, wr] : [ad, ...(ZE ? we : wd).split(' ; ')], why: '' }] }]; }
}
/* kelimeler kaydolduktan sonra: gösterilen ad ve çeviri seçilen dillere geçer, anahtar (k) Almanca kalır */
function fertigKurs() {
  for (const k in ITEM) { const i = ITEM[k]; if (i.kind !== 'w') continue; i.src = i.de; const e = EN[i.de]; if (ME && e) i.tr = e; if (ZE && e) i.de = e; NT[i.de] = i.tr; }
  if (ME) { for (const k in ITEMS) ITEMS[k][2] = EN[ITEMS[k][1]] || ITEMS[k][2]; for (const k in PLACES) PLACES[k].tr = EN[PLACES[k].de] || PLACES[k].tr; for (const k in ORTE) ORTE[k].tr = deE(ORTE[k].de); }
  if (KID) SHOUTS.splice(0, SHOUTS.length, ['Vorsicht!', 'Dikkat!'], ['Langsamer, bitte!', 'Yavaş lütfen!'], ['Stopp, bitte!', 'Dur lütfen!']);
}
