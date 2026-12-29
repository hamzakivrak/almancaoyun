/* Geri tuşu: telefonda geri, bilgisayarda Backspace ya da Esc. En üstte ne açıksa yalnız onu kapatır; hiçbir şey açık değilse duraklatma menüsü gelir. */
const ZUR = { i: 0, N: 8, exT: 0, d: document.createElement('div') }; ZUR.d.hidden = true; ZUR.d.setAttribute('data-roh', ''); ZUR.d.style.cssText = 'position:fixed;left:50%;bottom:26%;transform:translateX(-50%);z-index:95;background:#111d;color:#fff;border-radius:12px;padding:10px 18px;font-size:18px;font-weight:700;text-align:center;max-width:86%;pointer-events:none'; $('ui').append(ZUR.d);
const zurSag = t => { ZUR.d.textContent = t; ZUR.d.hidden = false; clearTimeout(ZUR.t); ZUR.t = setTimeout(() => ZUR.d.hidden = true, 2600); };
/* bir katman kapandıysa true */
function zurueck() {
  if (!uvD.hidden) { uvZu(); return true; }
  if (pauseOn) { pauseZu(); return true; } if (zurueck0()) return true;
  if (!gB.hidden) { hideG(); return true; } if (!fotoE.hidden) { fotoE.hidden = true; return true; }
  const c = $('zch'); if (!c.hidden) { if (c.classList.contains('s')) zUnten(); else { const x = c.querySelector('[data-x]'); x ? x.click() : c.hidden = true; } return true; }
  if (zF) { zFilmZu(); return true; }
  if (!$('exam').hidden) { if (Date.now() - ZUR.exT < 2600) { ZUR.exT = 0; ZUR.d.hidden = true; exClose(); } else { ZUR.exT = Date.now(); zurSag(UT('Sınavdan çıkmak için bir daha bas', 'Press again to leave the exam')); } return true; }
  if (!shQ.hidden) { shQ.hidden = true; return true; }
  if (!sheet.hidden) { const x = SB.querySelector('.shx'); if (x) x.click(); return true; }
  if (!$('menu').hidden) { const z = $('mb').querySelector('[data-z]'); z ? z.click() : closeMenu(); return true; }
  return false;
}
/* telefon: dokundukça geçmişe birkaç basamak eklenir, geri tuşu sayfadan çıkmak yerine bu basamakları iner */
{ const voll = e => { if (!e.isTrusted || !started || ZUR.weg || ZUR.i >= ZUR.N) return; try { while (ZUR.i < ZUR.N) history.pushState({ zur: ++ZUR.i }, ''); } catch (e) { } };
  for (const e of ['pointerup', 'click', 'keyup']) addEventListener(e, voll, true);
  addEventListener('popstate', e => { const n = e.state && e.state.zur || 0, runter = n < ZUR.i; ZUR.i = n; if (ZUR.weg) { ZUR.weg = 0; return; } if (!runter || !started) return; if (zurueck()) return; save(); if (Date.now() - (ZUR.pT || 0) < 2600) { ZUR.pT = 0; ZUR.d.hidden = true; pauseAuf(); return; } ZUR.pT = Date.now(); zurSag(n ? UT('Menü için bir daha bas', 'Press back again for the menu') : UT('Bir daha basarsan oyundan çıkarsın', 'Press back again to leave the game')); }); }
addEventListener('keydown', e => { if (e.key !== 'Backspace' && e.key !== 'Escape' || !started) return; const t = e.target, tipp = /INPUT|TEXTAREA|SELECT/.test(t.tagName); if (e.key === 'Backspace') { if (tipp && !/^(button|checkbox|radio|range)$/.test(t.type)) return; e.preventDefault(); } if (e.key === 'Escape' && document.fullscreenElement) return; if (e.repeat) return; if (zurueck() || e.key === 'Escape' && pauseAuf()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
