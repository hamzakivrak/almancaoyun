/* Gerçek insan modelleri: Microsoft Rocketbox (MIT). models/*.bin + *.webp, hareket yakalama: models/anim.* */
const HUMAN = { ok: 0, m: {}, want: {} };
HUMAN.ready = (async () => { try { const [j, b] = await Promise.all([fetch('models/anim.json').then(r => r.json()), fetch('models/anim.bin').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })]); HUMAN.J = j; HUMAN.B = new Int16Array(b); HUMAN.ok = 1; } catch (e) { HUMAN.bad = 1; } })();
function loadHuman(k) { // bir kez indirilir, sonra bütün kopyalar paylaşır
  return HUMAN.want[k] = HUMAN.want[k] || (async () => {
    await HUMAN.ready; if (HUMAN.bad) return null; try {
      const [buf, img] = await Promise.all([fetch(`models/${k}.bin`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `models/${k}.webp`; })]);
      const L = new DataView(buf).getUint32(0, true), M = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, L))); let o = 4 + L; const n = M.nv, A = (T, c, z) => { const a = new T(buf.slice(o, o + n * c * T.BYTES_PER_ELEMENT)); o += n * c * T.BYTES_PER_ELEMENT; return new THREE.BufferAttribute(a, c, z); };
      const g = new THREE.BufferGeometry(), p = A(Int16Array, 4, true), P = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = p.array[i * 4 + c] / 32767 * 2.2; g.setAttribute('position', new THREE.BufferAttribute(P, 3));
      const q = A(Int8Array, 4, true), Q = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) Q[i * 3 + c] = q.array[i * 4 + c] / 127; g.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); g.setAttribute('uv', A(Uint16Array, 2, true)); g.setAttribute('skinIndex', A(Uint8Array, 4, false)); const w = A(Uint8Array, 4, true), WF = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) WF[i] = w.array[i] / 255; g.setAttribute('skinWeight', new THREE.BufferAttribute(WF, 4)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf.slice(o, o + M.ni * 2)), 1)); g.boundingSphere = new THREE.Sphere(new V3(0, .9, 0), 1.4);
      const t = new THREE.Texture(img); t.flipY = false; t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.needsUpdate = true; const mat = new THREE.MeshStandardMaterial({ map: t, skinning: true, alphaTest: .42, roughness: .78, metalness: 0, side: THREE.DoubleSide }); W.envMats.push(mat);
      const R = M.r.map(r => ({ p: new V3(r[0], r[1], r[2]), q: new THREE.Quaternion(r[3], r[4], r[5], r[6]) })), local = R.map((r, i) => { const a = M.p[i]; if (a < 0) return { p: r.p.clone(), q: r.q.clone() }; const iq = R[a].q.clone().invert(); return { p: r.p.clone().sub(R[a].p).applyQuaternion(iq), q: iq.multiply(r.q) }; }), inv = R.map(r => new THREE.Matrix4().compose(r.p, r.q, new V3(1, 1, 1)).invert());
      return HUMAN.m[k] = { g, mat, local, inv, par: M.p, pel: R[0].p.y };
    } catch (e) { return null; }
  })();
}
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _qc = new THREE.Quaternion(), _e = new THREE.Euler();
class Human {
  constructor(k, a) { this.k = k; this.f = a.f ? 'f' : 'm'; const M = HUMAN.m[k]; this.M = M; this.bones = M.local.map(l => { const b = new THREE.Bone(); b.position.copy(l.p); b.quaternion.copy(l.q); return b; }); this.mesh = new THREE.SkinnedMesh(M.g, M.mat); this.bones.forEach((b, i) => (M.par[i] < 0 ? this.mesh : this.bones[M.par[i]]).add(b)); this.mesh.bind(new THREE.Skeleton(this.bones, M.inv), new THREE.Matrix4()); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.w = {}; this.tt = {}; this.idle = rnd(20); this.bl = rnd(4); }
  clip(n) { return HUMAN.J.clips[this.f + '_' + n]; }
  /* ağırlıklı klip karışımı; yürüyüş hızı ayak kaymasın diye gerçek adım hızına bağlı */
  update(dt, v, st) {
    const want = {}, wv = this.clip('walk').v, rv = this.clip('run').v; if (st.wave) want.wave = 1; else if (st.talk) want[st.alt ? 'talk2' : 'talk'] = 1; else if (st.listen) want.listen = 1; else want.idle = 1;
    if (v > .12) { const r = clamp((v - wv * 1.25) / (rv * .8 - wv * 1.25), 0, 1), m = clamp(v / .7, 0, 1); for (const k in want) want[k] = 1 - m; want.walk = m * (1 - r); want.run = m * r; }
    let cyc = this.cy || 0; if (v > .12) { const r = (want.run || 0) / ((want.run || 0) + (want.walk || 0) || 1), a = this.clip('walk'), b = this.clip('run'), la = (a.n - 1) / a.fps, lb = (b.n - 1) / b.fps; cyc = (cyc + dt * lerp(v / wv / la, v / rv / lb, r)) % 1; } this.cy = cyc; this.idle += dt;
    const k0 = Math.min(1, dt * 9); let sum = 0; for (const k of ['idle', 'talk', 'talk2', 'listen', 'wave', 'walk', 'run']) { const w = this.w[k] = lerp(this.w[k] || 0, want[k] || 0, this.first ? k0 : 1); sum += w; } this.first = 1;
    const SK = HUMAN.J.bones, B = HUMAN.B; let acc = 0, px = 0, py = 0, pz = 0; for (const k in this.w) { const w = this.w[k] / sum; if (w < .01) continue; const c = this.clip(k), N0 = c.n - 1; let f; if (k === 'walk' || k === 'run') f = cyc * N0; else { const T = this.idle * c.fps, q = Math.floor(T / N0) % 2; f = k === 'wave' ? T % N0 : T % N0; if (k !== 'wave' && q) f = N0 - f; } const i0 = Math.floor(f), i1 = Math.min(N0, i0 + 1), u = f - i0, t = w / (acc + w); acc += w;
      const p0 = c.pos[i0], p1 = c.pos[i1]; px += w * lerp(p0[0], p1[0], u); py += w * lerp(p0[1], p1[1], u); pz += w * lerp(p0[2], p1[2], u);
      let a = c.o / 2 + i0 * SK.length * 4, b = c.o / 2 + i1 * SK.length * 4; for (let j = 0; j < SK.length; j++, a += 4, b += 4) { _qa.set(B[a], B[a + 1], B[a + 2], B[a + 3]); _qb.set(B[b], B[b + 1], B[b + 2], B[b + 3]); if (_qa.dot(_qb) < 0) _qb.set(-_qb.x, -_qb.y, -_qb.z, -_qb.w); _qa.set(lerp(_qa.x, _qb.x, u), lerp(_qa.y, _qb.y, u), lerp(_qa.z, _qb.z, u), lerp(_qa.w, _qb.w, u)).normalize(); const o = this.bones[SK[j]].quaternion; t >= .999 ? o.copy(_qa) : o.slerp(_qa, t); } }
    const s = this.M.pel / (this.f === 'f' ? .92 : .9); this.bones[0].position.set(px * s, py * s, pz * s);
    /* konuşurken çene, arada göz kırpma */
    const J = this.bones[6], jr = this.M.local[6].q, open = st.talk ? Math.max(0, Math.sin(this.idle * 17) * .6 + Math.sin(this.idle * 11.3) * .5) * .085 : 0; J.quaternion.copy(jr).multiply(_qc.setFromEuler(_e.set(0, 0, open))); this.bl -= dt; if (this.bl < -.13) this.bl = rnd(2, 5); const c = this.bl < 0 ? .0095 : 0; for (const i of [7, 8]) { this.lid = this.lid || new V3(0, -1, .12).transformDirection(this.M.inv[this.M.par[7]]); this.bones[i].position.copy(this.M.local[i].p).addScaledVector(this.lid, c); }
    if (st.lean) this.bones[1].quaternion.multiply(_qc.setFromEuler(_e.set(st.lean, 0, 0)));
  }
}
/* Eski basit figür model inene kadar görünür; aynı arayüzü korur */
const PEDS = [['p_bluse', 1], ['p_pullover', 1], ['p_blazer', 1], ['p_rock', 1], ['p_lehrer', 0], ['p_sakko', 0], ['p_jeans', 0], ['p_weste', 0], ['p_bau', 1], ['p_kariert', 0], ['p_shirt', 0]];
{ const old = Person.prototype.sync; Person.prototype.sync = function (dt) { const k = this.a.model; if (k && !this.H && !HUMAN.bad) { if (HUMAN.m[k]) { this.H = new Human(k, this.a); while (this.o.children.length) this.o.remove(this.o.children[0]); this.o.add(this.H.mesh); this.o.scale.setScalar(1); this.o.rotation.x = 0; } else loadHuman(k); } if (!this.H) return old.call(this, dt); this.talk -= dt; this.wave -= dt; this.fall = 0; this.H.update(dt, this.v, { talk: this.talk > 0, wave: this.wave > 0, listen: this.listen, alt: this.alt }); this.o.position.set(this.x, (this.y || 0) + groundY(this.x, this.z), this.z); this.o.rotation.order = 'YXZ'; this.o.rotation.y = this.h; }; }
