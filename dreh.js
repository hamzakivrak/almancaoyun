/* Ekranı döndür: telefonun otomatik döndürmesi kapalıyken bile tek dokunuşla yatay/dikey. Basılı tutunca yön yeniden telefona bırakılır. */
const DRH = { geht: mobile && !!(screen.orientation && screen.orientation.lock), b: null, t: 0, lang: 0, lauf: 0 };
const drHoch = () => innerHeight > innerWidth;
async function drSperre(w, voll = 1) {
  const o = screen.orientation; try { await o.lock(w); return true; } catch (e) { }
  /* tarayıcı sekmesinde yön yalnız tam ekranda kilitlenir */
  if (!voll) return false; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await o.lock(w); return true; } catch (e) { return false; }
}
async function drStell(w, still) {
  if (!DRH.geht || DRH.lauf) return; DRH.lauf = 1; try {
    if (!w) { S.set.dreh = 0; save(); try { screen.orientation.unlock(); } catch (e) { } if (!still) pop(UT('Yön telefona bırakıldı', 'Your phone decides again'), UT('Telefonun kendi döndürme ayarı geçerli', 'The phone\'s own rotation setting applies')); return; }
    if (await drSperre(w)) { S.set.dreh = w; save(); } else if (!still) pop(UT('Ekran döndürülemedi', 'The screen could not be turned'), UT('Bu tarayıcı izin vermiyor. Oyunu ana ekrana ekleyip oradan aç.', 'This browser does not allow it. Add the game to your home screen and open it there.'));
  } finally { DRH.lauf = 0; }
}
const drUm = () => drStell(drHoch() ? 'landscape' : 'portrait');
if (DRH.geht) {
  MI.dreh = 'M9.800 5h4.400a1.800 1.800 0 0 1 1.800 1.800v10.400a1.800 1.800 0 0 1-1.800 1.800H9.800a1.800 1.800 0 0 1-1.800-1.800V6.800A1.800 1.800 0 0 1 9.800 5zM19.500 13a8 8 0 0 1-5 8.500M4.500 11a8 8 0 0 1 5-8.500M14 18.800l.300 2.900 2.900-.400M10 5.200l-.300-2.900-2.900.400';
  const st = document.createElement('style'); st.textContent = '#bDreh{order:5}#bDreh svg{pointer-events:none}html.hoch #hud:has(#bView:not([hidden])) #obj{right:70px}'; document.head.append(st);
  const b = DRH.b = document.createElement('button'); b.className = 'rb'; b.id = 'bDreh'; b.setAttribute('aria-label', UT('Ekranı döndür, basılı tut: telefona bırak', 'Turn the screen, hold: let the phone decide')); b.innerHTML = '<svg viewBox="0 0 24 24"><rect x="8" y="5" width="8" height="14" rx="1.800"/><path d="M19.500 13a8 8 0 0 1-5 8.500M4.500 11a8 8 0 0 1 5-8.500M14 18.800l.300 2.900 2.900-.400M10 5.200l-.300-2.900-2.900.400"/></svg>'; $('tr').append(b);
  b.addEventListener('pointerdown', () => { DRH.lang = 0; clearTimeout(DRH.t); DRH.t = setTimeout(() => { DRH.lang = 1; drStell(0); }, 650); });
  for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, () => clearTimeout(DRH.t)); b.addEventListener('contextmenu', e => e.preventDefault());
  b.onclick = () => { if (DRH.lang) { DRH.lang = 0; return; } drUm(); };
  /* son seçim oyuna girerken ve sinemanın tam ekranından dönünce geri gelir */
  document.querySelector('#title form').addEventListener('submit', () => { if (S.set.dreh) drStell(S.set.dreh, 1); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && S.set.dreh && started) setTimeout(() => drSperre(S.set.dreh, 0), 300); });
  const o = MENU.set; MENU.set = m => { o(m); const g = m.querySelector('[data-g="bild"]'); if (!g) return; const d = document.createElement('div'), w = S.set.dreh || 0; d.className = 'card'; d.innerHTML = `<div><b>${UT('Ekran yönü', 'Screen direction')}</b><small>${UT('Telefonda döndürme kapalıyken de çalışır. Oyunda sağ üstteki döndürme düğmesi de aynı işi yapar.', 'Works even when rotation is off on your phone. The turn button at the top right does the same.')}</small></div><select>${[[0, UT('Telefona bırak', 'Phone decides')], ['landscape', UT('Yatay', 'Landscape')], ['portrait', UT('Dikey', 'Portrait')]].map(([v, l]) => `<option value="${v}"${w === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`; d.querySelector('select').onchange = e => drStell(e.target.value === '0' ? 0 : e.target.value); g.append(d); if (typeof segs === 'function') segs(d); };
}
