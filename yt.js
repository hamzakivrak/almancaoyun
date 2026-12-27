/* YouTube oynatıcı: ek dosya yüklemeden doğrudan gömülü sayfayla konuşur. Cevap gelmezse ikinci adresi dener, engellenirse söyler. */
const YTP = { zu: 0, neu: null };
document.addEventListener('securitypolicyviolation', e => { if (/youtube/.test(e.blockedURI || '')) { YTP.zu = 1; YTP.neu && YTP.neu.gesperrt(); } });
class YTPlayer {
  /* o: { id, list, start, lang, ready, error(kod), state(n), zu() } */
  constructor(box, o) {
    this.o = o; this.box = box; this.t = 0; this.tt = 0; this.s = -1; this.da = 0; this.n = 0; box.innerHTML = ''; YTP.neu = this; this.hor = e => { if (!this.f || e.source !== this.f.contentWindow) return; let m; try { m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; } this.ein(m); }; addEventListener('message', this.hor); this.lad(0);
  }
  lad(n) {
    this.n = n; const o = this.o, L = o.lang || 'de', q = new URLSearchParams({ autoplay: 1, playsinline: 1, rel: 0, cc_load_policy: 1, cc_lang_pref: L, hl: L, enablejsapi: 1, fs: 1 }); if (/^https?:/.test(location.origin)) q.set('origin', location.origin); if (o.start > 1) q.set('start', Math.floor(o.start)); if (o.list) q.set('list', o.list); if (o.kanal) q.set('channel', o.kanal);
    const f = document.createElement('iframe'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'YouTube'; f.src = `https://www.youtube${n ? '' : '-nocookie'}.com/embed/${o.kanal ? 'live_stream' : o.list ? 'videoseries' : o.id}?${q}`; if (this.f) this.f.remove(); this.f = f; this.box.append(f); if (YTP.zu) return setTimeout(() => this.gesperrt(), 50); clearInterval(this.iv); const t0 = Date.now(); this.iv = setInterval(() => { if (this.da) { clearInterval(this.iv); return; } this.raus({ event: 'listening', id: 1, channel: 'widget' }); if (Date.now() - t0 > 9000) { clearInterval(this.iv); if (!n && !o.list) this.lad(1); else if (o.stumm) o.stumm(); } }, 300);
  }
  raus(m) { try { this.f.contentWindow.postMessage(JSON.stringify(m), '*'); } catch (e) { } }
  tu(func, ...args) { this.raus({ event: 'command', func, args, id: 1, channel: 'widget' }); }
  ein(m) {
    const i = m.info; if (!this.da && /onReady|initialDelivery|infoDelivery/.test(m.event)) { this.da = 1; clearInterval(this.iv); this.tu('addEventListener', 'onStateChange'); this.tu('addEventListener', 'onError'); this.tu('playVideo'); this.pegel(); if (this.o.ready) this.o.ready(this); this.kt = setTimeout(() => { if (this.weg || [1, 2, 3, 0].includes(this.s)) return; this.tu('mute'); this.tu('playVideo'); this.leise = 1; if (this.o.leise) this.o.leise(); }, 2600); }
    if (m.event === 'onError') return this.o.error && this.o.error(typeof i === 'number' ? i : 0); if (m.event === 'onStateChange') return this.st(typeof i === 'number' ? i : i && i.playerState); if (i && typeof i === 'object') { if (typeof i.currentTime === 'number') { this.t = i.currentTime; this.tt = Date.now(); } if (typeof i.playerState === 'number') this.st(i.playerState); if (i.videoData && i.videoData.title && this.o.titel) this.o.titel(i.videoData.title); }
  }
  st(n) { if (typeof n !== 'number' || n === this.s) return; this.s = n; if (this.o.state) this.o.state(n); }
  gesperrt() { if (this.weg || this.gs) return; this.gs = 1; clearInterval(this.iv); if (this.o.zu) this.o.zu(); }
  getCurrentTime() { return this.t + (this.s === 1 && this.tt ? (Date.now() - this.tt) / 1000 : 0); }
  seekTo(p) { this.t = p; this.tt = Date.now(); this.tu('seekTo', p, true); } playVideo() { this.tu('playVideo'); } pauseVideo() { this.tu('pauseVideo'); } laut() { this.leise = 0; this.tu('unMute'); this.pegel(); }
  /* düzey: Ayarlar > Ses > TV ve sinema */
  pegel() { this.tu('setVolume', Math.round(Math.min(1, ltStand('tv') * ltStand('all')) * 100)); }
  destroy() { this.weg = 1; clearInterval(this.iv); clearTimeout(this.kt); removeEventListener('message', this.hor); if (this.f) this.f.remove(); this.f = null; if (YTP.neu === this) YTP.neu = null; }
}
const ytWarum = () => UT('Bu ekranda YouTube engelli. Oyunu GitHub adresinden açarsan videolar televizyonda oynar. Aşağıdaki düğmeyle videoyu YouTube’da da izleyebilirsin.', 'YouTube is blocked on this screen. Open the game at its GitHub address to play videos on the TV. You can also watch on YouTube with the button below.');
