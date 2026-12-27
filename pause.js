/* Duraklatma menüsü: bilgisayarda Esc, telefonda geri tuşuna art arda iki basış. */
const PAU = { d: document.createElement('div'), xT: 0 };
{ const st = document.createElement('style'); st.textContent = `#pau{position:absolute;inset:0;z-index:80;background:#0b1622b8;display:grid;place-items:center;pointer-events:auto;padding:10px}#pau[hidden]{display:none}
#pau>div{width:min(460px,100%);max-height:100%;overflow-y:auto;touch-action:pan-y;background:#fff;color:var(--ink);border-radius:16px;border-top:7px solid var(--blau);padding:14px 16px 16px;box-shadow:0 14px 44px #000a}
#pau header{position:sticky;top:-14px;background:#fff;z-index:1;padding:2px 0 8px}#pau h2{margin:0;font-size:25px;line-height:1.1}#pau .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#pau button{display:block;width:100%;min-height:50px;padding:8px 13px;border-radius:10px;background:#eaf1fa;border:2px solid #b9cfe9;color:var(--ink);font-size:18px;font-weight:700;line-height:1.2;text-align:left}
#pau .v{grid-column:1/-1}#pau .w{background:var(--blau);border-color:var(--blau);color:#fff;text-align:center;font-size:20px}#pau .x{background:#fdeaea;border-color:#e3a9a9}#pau button:disabled{opacity:.45}#pau small{display:block;font-weight:500;font-size:15px;color:#4b5563}#pau p{margin:4px 0 0;font-size:17px;font-weight:700;color:var(--blau)}#pau p:empty{display:none}
#pau button:focus-visible{outline:4px solid var(--gelb);outline-offset:1px}.flat #pau>div{width:min(760px,100%);padding:9px 14px 10px}.flat #pau .g2{grid-template-columns:1fr 1fr 1fr}.flat #pau header{display:flex;gap:14px;align-items:baseline;top:-9px;padding:0 0 6px}.flat #pau h2{font-size:21px;flex:none}.flat #pau p{margin:0;font-size:16px}.flat #pau .g2{gap:6px}.flat #pau .g2 .x{grid-column:auto/span 2}.flat #pau button{min-height:46px;padding:5px 12px}.wide #pau>div{width:560px;padding:22px 26px 24px}.wide #pau button{font-size:20px;min-height:56px}.wide #pau h2{font-size:30px}`; document.head.append(st);
  PAU.d.id = 'pau'; PAU.d.hidden = true; PAU.d.setAttribute('data-roh', ''); PAU.d.setAttribute('role', 'dialog'); PAU.d.setAttribute('aria-modal', 'true'); $('ui').append(PAU.d); }
/* arabayı oyuncunun yanına koy: şehirde yola, dışarıda en yakın boş ve kuru yere */
function autoHolen() {
  if (RIDE.on) aussteigen(); if (me.seat) standUp(); if (P.car) getOut(); if (W.in) leaveIn(); const E = HALF * SP + 6; if (Math.abs(me.x) < E && Math.abs(me.z) < E) { P.x = me.x; P.z = me.z; bring(); return Math.hypot(myCar.x - me.x, myCar.z - me.z) < 70; }
  const nass = (x, z) => [[0, 0], [2.6, 0], [-2.6, 0], [0, 2.6], [0, -2.6]].some(([a, b]) => UM.at(x + a, z + b) === 2) || z > 462;
  for (let r = 5; r < 90; r += r < 14 ? 1.5 : 5) for (let i = 0; i < 14; i++) { const a = me.h + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .449, x = me.x + Math.sin(a) * r, z = me.z + Math.cos(a) * r; if (nass(x, z) || collide({ x, z }, 2.5) || cars.some(c => c !== myCar && !c.gone && Math.hypot(c.x - x, c.z - z) < 5)) continue; myCar.x = x; myCar.z = z; myCar.h = a + Math.PI / 2; myCar.v = myCar.vx = myCar.vz = 0; myCar.ai = null; myCar.o.position.y = groundY(x, z); return true; }
  return false;
}
function retten() { if (RIDE.on) aussteigen(); if (me.seat) standUp(); if (P.car) { if (P.car.fly) landen(); if (P.car) getOut(); } if (W.in) leaveIn(); const p = Object.values(PLACES).filter(p => p.m).sort((a, b) => Math.hypot(a.m.x - me.x, a.m.z - me.z) - Math.hypot(b.m.x - me.x, b.m.z - me.z))[0]; me.x = P.x = p.m.x; me.z = P.z = p.m.z + 2; me.y = me.vy = me.v = 0; me.swm = 0; collide(me, .4); P.x = me.x; P.z = me.z; }
const stumm = () => !!S.set.stumm && !S.set.voice && !S.set.fx && !S.set.music;
function stummSchalten() { const s = S.set; if (stumm()) { [s.voice, s.fx, s.music] = s.stumm; s.stumm = 0; } else { s.stumm = [s.voice, s.fx, s.music]; s.voice = s.fx = s.music = 0; stopSay(); } save(); applySet(); }
function pauseZu() { pauseOn = 0; PAU.d.hidden = true; PAU.xT = 0; for (const k in keys) keys[k] = 0; }
function pauseAuf() {
  if (!started || pauseOn || sheetOn || !$('menu').hidden || !$('exam').hidden || zF) return false; pauseOn = 1; PAU.xT = 0; stick0(); for (const k in keys) keys[k] = 0; save(); const inJob = !!active, imAuto = P.car === myCar, fest = W.in && inJob || P.car && P.car.fly;
  const B = (k, t, s = '', c = '', o = 0) => `<button data-p="${k}" class="${c}"${o ? ' disabled' : ''}>${t}${s ? `<small>${s}</small>` : ''}</button>`, malen = () => { PAU.d.innerHTML = `<div><header><h2>${zDa() ? UT('Menü', 'Menu') : UT('Oyun duraklatıldı', 'Game paused')}</h2><p role="status"></p></header><div class="g2">` +
    B('weiter', UT('Devam et', 'Continue'), '', 'v w') +
    B('auto', UT('Arabamı getir', 'Bring my car'), imAuto ? UT('Zaten arabandasın', 'You are in it') : fest ? UT('Şu an olmaz', 'Not right now') : '', '', imAuto || fest) +
    B('roller', UT('Scooter getir', 'Bring a scooter'), fest ? UT('Şu an olmaz', 'Not right now') : '', '', fest) +
    B('heim', UT('Evime git', 'Go home'), W.in === 'heim' ? UT('Zaten evdesin', 'You are at home') : inJob ? UT('Önce işi bitir', 'Finish the mission first') : '', '', W.in === 'heim' || inJob) +
    B('karte', UT('Harita', 'Map')) + B('tel', UT('Telefon', 'Phone'), UT('Görevler, kelimeler', 'Missions, words')) +
    B('ton', stumm() ? UT('Sesi aç', 'Sound on') : UT('Sesi kapat', 'Mute')) + B('laut', UT('Ses düzeyi', 'Volume'), UT('Konuşma, araba, müzik', 'Speech, cars, music')) + B('set', UT('Ayarlar', 'Settings')) +
    B('save', UT('Kaydet', 'Save')) + B('frei', UT('Sıkıştım', 'I am stuck'), UT('Beni yola çıkar', 'Put me on the street'), '', W.in && inJob) +
    (inJob ? B('ab', UT('Şu anki işi bırak', 'Stop this mission'), '', 'v') : '') +
    B('aus', UT('Oyundan çık', 'Quit'), UT('Kaydeder, başlangıç ekranına döner', 'Saves and returns to the start screen'), 'v x') + '</div></div>'; };
  malen(); PAU.d.hidden = false; const sag = t => PAU.d.querySelector('p').textContent = t;
  const A = { weiter: pauseZu, karte: () => { pauseZu(); openMenu('karte'); }, tel: () => { pauseZu(); openMenu(); }, set: () => { pauseZu(); openMenu('set'); }, laut: () => { pauseZu(); MENU.setAuf = 'ton'; openMenu('set'); const g = document.querySelector('#menu [data-g="ton"]'); if (g) g.scrollIntoView({ block: 'start' }); },
    auto: () => { pauseZu(); if (autoHolen()) { const m = Math.round(Math.hypot(myCar.x - me.x, myCar.z - me.z)); m > 25 ? pop(UT(`Araban ${m} metre ötede`, `Your car is ${m} metres away`), UT('Daha yakına gelemedi', 'It could not get closer')) : pop(UT('Araban yanında', 'Your car is here'), ''); } else pop(UT('Buraya araba gelemiyor', 'A car cannot get here'), UT('Yola doğru yürüyüp yine dene', 'Walk towards a road and try again')); },
    roller: () => { pauseZu(); if (RIDE.on) aussteigen(); if (me.seat) standUp(); rollerRuf(0); pop(UT('Scooter önünde', 'Your scooter is here'), ''); },
    heim: () => { pauseZu(); heimGehen(); },
    ton: () => { stummSchalten(); malen(); sag(stumm() ? UT('Bütün sesler kapalı', 'All sound is off') : UT('Sesler açık', 'Sound is on')); },
    save: () => { S.pos = W.in ? [W.back.x, W.back.z] : [P.x, P.z]; save(); sag(UT('Kaydedildi. Oyun ayrıca kendisi de sürekli kaydeder.', 'Saved. The game also saves by itself all the time.')); },
    frei: () => { pauseZu(); retten(); }, ab: () => { pauseZu(); abort(); },
    aus: () => { if (Date.now() - PAU.xT > 4000) { PAU.xT = Date.now(); return sag(zDa() ? UT('Odadan da çıkarsın. Çıkmak için bir daha bas.', 'You will leave the room too. Press again to quit.') : UT('Çıkmak için bir daha bas', 'Press again to quit')); } S.pos = W.in ? [W.back.x, W.back.z] : [P.x, P.z]; save(); splSave(); location.reload(); } };
  PAU.d.onclick = e => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) A[b.dataset.p](); else if (e.target === PAU.d) pauseZu(); }; if (!mobile) PAU.d.querySelector('.w').focus(); return true;
}
/* menü açıkken oyun tuşları çalışmasın; ok tuşları düğmeler arasında gezer */
addEventListener('keydown', e => { if (!pauseOn || e.key === 'Escape' || e.key === 'Backspace') return; if (/^Arrow/.test(e.key)) { const L = [...PAU.d.querySelectorAll('button:not(:disabled)')], i = L.indexOf(document.activeElement); L[(i + (/Down|Right/.test(e.key) ? 1 : -1) + L.length) % L.length].focus(); e.preventDefault(); } e.stopImmediatePropagation(); }, true);
/* fotoğraf makinesinin yanındaki menü düğmesi: iki kez geri basınca açılan menünün aynısı */
{ $('tr').insertAdjacentHTML('beforeend', `<button class="rb" id="bMenu" style="order:4" aria-label="${UT('Menü', 'Menu')}"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>`); $('bMenu').onclick = () => { audio(); pauseAuf(); }; }
