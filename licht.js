/* Işık ve kamera: sahne önce geniş ışık aralığında çizilir; köşe gölgeleri, parıltı, güneş huzmesi, hava pusu ve renk ayarı sonra eklenir.
   Telefon yetişemezse etkiler tek tek kapanır, en sonda eski çizim yoluna dönülür. */
{
  const gl2 = R.capabilities.isWebGL2 && (R.extensions.get('EXT_color_buffer_float') || R.extensions.get('EXT_color_buffer_half_float'));
  const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), qs = new THREE.Scene(), qm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); qm.frustumCulled = false; qs.add(qm);
  const mat = (U, f, o = {}) => { const m = new THREE.ShaderMaterial(Object.assign({ uniforms: {}, vertexShader: VS, fragmentShader: 'varying vec2 u;' + f, depthTest: false, depthWrite: false, toneMapped: false }, o)); for (const k in U) m.uniforms[k] = { value: U[k] }; return m; }, V2 = THREE.Vector2;
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), Object.assign({ type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, o));
  const LIND = 'uniform sampler2D tD;uniform vec2 nf;float dz(vec2 p){float d=texture2D(tD,p).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}';
  /* köşe ve temas gölgesi */
  const ao = mat({ tD: null, nf: new V2(), px: new V2(), tn: new V2() }, LIND + `uniform vec2 px,tn;vec3 P(vec2 p){float z=dz(p);return vec3((p*2.-1.)*tn*z,-z);}
void main(){vec3 p=P(u);float z=-p.z;if(z>70.){gl_FragColor=vec4(1.,z,0.,1.);return;}vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
float ph=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2832,R=min(.75,.12+z*.09),a=0.;for(int i=0;i<TAPS;i++){float k=(float(i)+.5)/float(TAPS),q=ph+float(i)*2.39996;vec2 s=u+vec2(cos(q),sin(q))*k*R/(tn*z)*.5;vec3 v=P(s)-p;float d2=dot(v,v);a+=max(dot(v,n)-.009*z-.014,0.)/(d2+.004)*max(0.,1.-d2/(R*R));}
a=clamp(1.-a*R*2.1/float(TAPS),0.,1.);gl_FragColor=vec4(mix(a,1.,smoothstep(45.,70.,z)),z,0.,1.);}`, { defines: { TAPS: mobile ? 7 : 12 } });
  /* parıltı */
  const dn = mat({ t: null, px: new V2(), th: 0 }, 'uniform sampler2D t;uniform vec2 px;uniform float th;vec3 g(vec2 o){vec3 c=texture2D(t,u+o*px).rgb;c=c.r+c.g+c.b>=0.?min(c,vec3(12.)):vec3(0.);float m=max(c.r,max(c.g,c.b));return c*(th>0.?max(m-th,0.)/(m+.001):1.);}void main(){gl_FragColor=vec4((g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25,1.);}');
  const up = mat({ t: null, px: new V2() }, 'uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,u).rgb*2.;c+=texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb;gl_FragColor=vec4(c/6.,1.);}', { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
  /* güneş huzmesi: gökyüzünün açık kaldığı yerlerden güneşe doğru toplanır */
  const sh = mat({ tD: null, s: new V2(), as: 1 }, 'uniform sampler2D tD;uniform vec2 s;uniform float as;void main(){vec2 d=(s-u)/20.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;vec2 p=u+d*j;for(int i=0;i<20;i++){vec2 e=(p-s)*vec2(as,1.);a+=step(.99999,texture2D(tD,clamp(p,0.,1.)).r)*exp(-dot(e,e)*9.);p+=d;}gl_FragColor=vec4(a/20.);}');
  const fin = mat({ t: null, tD: null, nf: new V2(), tA: null, tB: null, tS: null, px: new V2(), pa: new V2(), k: new THREE.Vector4(), sc: new THREE.Color(), hz: new THREE.Color(), sp: new THREE.Vector3(), as: 1, zt: 0 }, LIND + `uniform sampler2D t,tA,tB,tS;uniform vec2 px,pa;uniform vec4 k;uniform vec3 sc,hz,sp;uniform float as,zt;
void main(){vec3 c=texture2D(t,u).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);
#ifdef SCHARF
vec3 w=texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb;vec3 q=c+(c-w*.25)*.22;c=clamp(q,c*.75,c*1.3);
#endif
float z=dz(u),fern=step(z,1350.);
#ifdef AO
float a=0.,g=0.;for(int i=0;i<9;i++){vec2 o=vec2(float(i-(i/3)*3)-1.,float(i/3)-1.);vec2 s=texture2D(tA,u+o*pa*1.25).rg;float e=1./(.02+abs(s.g-z)/z*12.);a+=s.r*e;g+=e;}a/=g;c*=mix(vec3(1.),mix(vec3(a*a),vec3(a),vec3(.35,.2,.15)),k.x*fern);
#endif
vec2 e=(u-sp.xy)*vec2(as,1.);float gl=exp(-dot(e,e)*2.2)*sp.z;float f=(1.-exp(-max(z-12.,0.)*.0016))*fern;c=mix(c,hz,f*k.w);c+=sc*gl*f*.22;
#ifdef STRAHL
c+=sc*texture2D(tS,u).r*k.z;
#endif
#ifdef BLOOM
c+=texture2D(tB,u).rgb*k.y;
#endif
gl_FragColor=vec4(max(c,0.),1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
vec3 o=gl_FragColor.rgb;float L=dot(o,vec3(.3,.59,.11));float gr=clamp((o.g-max(o.r,o.b))*3.5,0.,1.);o=mix(o,mix(vec3(L),o,.74)*vec3(1.05,.985,.95),gr);o=mix(vec3(dot(o,vec3(.3,.59,.11))),o,.95);o=mix(o,o*o*(3.-2.*o),.16);o*=mix(vec3(.985,1.,1.02),vec3(1.015,1.,.975),smoothstep(.15,.8,L));
vec2 v=u-.5;o*=1.-dot(v,v)*.34;float n=fract(sin(dot(gl_FragCoord.xy+zt,vec2(12.9898,78.233)))*43758.5453)-.5;o+=n*.014;gl_FragColor.rgb=o;}`, { toneMapped: true });

  const post = W.post = { an: 0, st: 0 }, sz = new V2(), sv = new THREE.Vector3(); let A, B = [], C, Sh, w0 = 0, h0 = 0;
  const weg = () => { [A, C, Sh, ...B].forEach(x => { if (x) { x.depthTexture && x.depthTexture.dispose(); x.dispose(); } }); A = C = Sh = null; B = []; w0 = 0; };
  const bau = (w, h) => { weg(); w0 = w; h0 = h; const o = { depthBuffer: true, stencilBuffer: false }; A = new THREE.WebGLMultisampleRenderTarget(w, h, Object.assign({ type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat }, o)); A.samples = Math.min(post.ms || 4, R.capabilities.maxSamples || 4); A.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); A.depthTexture.minFilter = A.depthTexture.magFilter = THREE.NearestFilter; C = rt(w / 2, h / 2, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); Sh = rt(w / 4, h / 4); for (let i = 0, d = 4; i < 4; i++, d *= 2) B.push(rt(w / d, h / d)); };
  const pass = (m, z, clear = true) => { qm.material = m; const ac = R.autoClear; R.autoClear = clear; R.setRenderTarget(z); R.render(qs, oc); R.autoClear = ac; };
  /* hazır mı: ekran kartı bu biçimi gerçekten çizebiliyor mu */
  const probe = () => { try { const gl = R.getContext(); while (gl.getError()); bau(16, 16); R.setRenderTarget(A); R.clear(); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; R.setRenderTarget(null); const e = gl.getError(); weg(); return ok && !e; } catch (e) { R.setRenderTarget(null); return false; } };
  const kann = !!gl2 && probe();
  const stufe2 = n => { post.st = n; post.an = n > 0; const D = {}; if (n > 1) D.BLOOM = ''; if (n > 2) D.AO = ''; if (n > 3) D.STRAHL = ''; if (n > 2) D.SCHARF = ''; fin.defines = D; fin.needsUpdate = true; if (!n) weg(); };
  /* kalite ayarı: Hızlı = eski yol, Otomatik = telefonda huzmesiz, Yüksek = hepsi */
  post.stufe = (n, ms) => { if (!kann) n = 0; if (ms !== (post.ms || 4)) { post.ms = ms; weg(); } if (n !== post.st) stufe2(n); }; post.wahl = () => { if (W.lei) { const s = LEI_S[W.lei.st]; return post.stufe(s[1], s[2]); } const q = S.set.q, n = !kann || q === 'low' ? 0 : q === 'high' || !mobile ? 4 : 3; if (n !== post.wn) { post.wn = n; stufe2(n); } };
  post.less = () => { if (post.st > 1) { stufe2(post.st - 1); return 1; } return 0; }; post.aus = () => { if (post.st) { stufe2(0); return 1; } return 0; };
  const q0 = quality; quality = function () { q0(); post.wahl(); }; post.wahl();

  zeichne = function () {
    if (!post.an) { R.toneMapping = THREE.ACESFilmicToneMapping; return R.render(scene, cam); }
    R.getDrawingBufferSize(sz); if (sz.x !== w0 || sz.y !== h0) bau(sz.x, sz.y); const w = w0, h = h0, n = post.st;
    R.toneMapping = THREE.NoToneMapping; R.setRenderTarget(A); R.render(scene, cam);
    const D = A.depthTexture, th = Math.tan(cam.fov * Math.PI / 360), U = fin.uniforms;
    if (n > 2) { const a = ao.uniforms; a.tD.value = D; a.nf.value.set(cam.near, cam.far); a.px.value.set(1 / w, 1 / h).multiplyScalar(1.5); a.tn.value.set(th * cam.aspect, th); pass(ao, C); }
    if (n > 1) { for (let i = 0; i < 4; i++) { const s = i ? B[i - 1] : A; dn.uniforms.t.value = s.texture; dn.uniforms.px.value.set(1 / s.width, 1 / s.height); dn.uniforms.th.value = i ? 0 : 1.1; pass(dn, B[i]); } for (let i = 3; i > 0; i--) { up.uniforms.t.value = B[i].texture; up.uniforms.px.value.set(1 / B[i].width, 1 / B[i].height); pass(up, B[i - 1], false); } }
    /* güneşin ekrandaki yeri */
    sv.copy(skyU.sunD.value).multiplyScalar(500).add(cam.position).project(cam); cam.getWorldDirection(tv); const vor = tv.dot(skyU.sunD.value), tag = W.in ? 0 : clamp((vor - .1) * 2, 0, 1) * (1 - W.night * .8) * (weather === 'sun' ? 1 : .15); const strahl = n > 3 && tag > .01; if (strahl) { sh.uniforms.tD.value = D; sh.uniforms.s.value.set(sv.x * .5 + .5, sv.y * .5 + .5); sh.uniforms.as.value = cam.aspect; pass(sh, Sh); }
    U.t.value = A.texture; U.tD.value = D; U.nf.value.set(cam.near, cam.far); U.tA.value = C.texture; U.tB.value = B[0].texture; U.tS.value = Sh.texture; U.px.value.set(1 / w, 1 / h); U.pa.value.set(1 / C.width, 1 / C.height); U.as.value = cam.aspect; U.zt.value = fr % 60; U.sp.value.set(sv.x * .5 + .5, sv.y * .5 + .5, tag); U.sc.value.copy(sun.color).multiplyScalar(Math.min(1.6, sun.intensity * .6)); U.hz.value.copy(scene.fog.color); U.k.value.set(W.in ? .62 : .8, lerp(.045, .11, W.night), strahl ? .5 * tag : 0, W.in ? 0 : weather === 'sun' ? .35 : .9);
    R.toneMapping = THREE.ACESFilmicToneMapping; pass(fin, null);
  };

  /* ---------- gökyüzü: hacimli, güneşten aydınlanan bulutlar ve ufuk pusu ---------- */
  sky.material.fragmentShader = `varying vec3 d;uniform vec3 top,hor,sunD,sunC;uniform float night,t;float h(vec2 p){uvec2 q=uvec2(ivec2(floor(p+.5)))*uvec2(1597334673u,3812015801u);uint k=(q.x^q.y)*1597334673u;k^=k>>15;return float(k>>8)/16777215.;}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,1.-exp(-y*3.4));c=mix(c,hor*1.06,exp(-y*14.)*.6);float s=max(dot(v,sunD),0.);c+=sunC*(smoothstep(.99955,.9998,s)*9.+pow(s,350.)*.7+pow(s,24.)*.16+pow(s,5.)*.05);
if(v.y>.01){vec2 q=v.xz/(v.y+.16)*1.25+vec2(t*.004,t*.0015);float w=fb(q*.45+7.)*.55,b=fb(q+w),k=smoothstep(.5,.8,b+w*.25-.04);vec2 l=normalize(sunD.xz+.0001)*.16;float b2=fb(q+w-l*-1.),lit=clamp(.62+(b-b2)*2.6,0.,1.);float dick=smoothstep(.55,1.,b+w*.25);vec3 hell=(vec3(1.02)+sunC*.35)*(1.-night*.9),dunk=mix(hor*.8,vec3(.52,.57,.65)*(1.-night*.93),.6);vec3 cl=mix(dunk,hell,lit*(1.-dick*.45));cl+=sunC*pow(s,10.)*(1.-dick)*.5;
float ci=smoothstep(.5,.95,fb(q*vec2(.5,2.1)+20.))*.35;c=mix(c,mix(hor,hell,.75),ci*smoothstep(.05,.3,v.y)*(1.-k));c=mix(c,cl,k*.93*smoothstep(.015,.16,v.y));
vec2 sp=v.xz/(v.y+.3)*170.;float st=h(floor(sp));c+=night*step(.9972,st)*smoothstep(.5,.1,length(fract(sp)-.5))*(1.-k)*1.3*fract(st*917.);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`; sky.material.needsUpdate = true;

  /* ---------- yapraklar ve otlar: doğal renk, rüzgâr, güneşi geçiren kenarlar ---------- */
  const wind = { value: 0 }, nass = W.nassU = { value: 0 }, weiss = W.weissU = { value: 0 }, sd = skyU.sunD, sC = { value: new THREE.Color() };
  const laub = (m, gras) => { const alt = m.onBeforeCompile; m.onBeforeCompile = s => { alt && alt(s); s.uniforms.wT = wind; s.uniforms.wS = sd; s.uniforms.wC = sC; s.uniforms.wN = weiss; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wT;varying vec3 lW;varying float lH;').replace('#include <begin_vertex>', `#include <begin_vertex>
{vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=instanceMatrix[3].xyz;
#endif
float a=${gras ? 'smoothstep(0.,.3,position.y)*.05' : '.045*smoothstep(1.5,4.,position.y)'};transformed.x+=a*(sin(wT*1.7+o.x*.35+o.z*.2+position.y)+.6*sin(wT*4.3+position.z*3.+o.z));transformed.z+=a*sin(wT*1.3+o.z*.4+position.x*2.);lH=position.y;lW=o+position;}`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 wS,wC;uniform float wN;varying vec3 lW;varying float lH;').replace('#include <map_fragment>', `#include <map_fragment>
{vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.59,.11));float v=fract(sin(dot(floor(lW.xz*${gras ? '1.3' : '.4'}),vec2(12.9,78.2)))*437.5);c=mix(vec3(l),c,.8);c*=mix(vec3(.9,.95,.8),vec3(1.08,1.,.72),v);${gras ? 'c*=mix(.5,1.02,smoothstep(0.,.22,lH));' : ''}float wq=fract(sin(dot(floor(lW*${gras ? '9.' : '5.'}),vec3(12.9,78.2,37.7)))*437.5);c=mix(c,vec3(.8,.84,.9),step(1.-wN*.62,wq)*.85);diffuseColor.rgb=c;${gras ? '' : 'if(length(vViewPosition)<6.&&smoothstep(1.5,6.,length(vViewPosition))<=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))))discard;'}}`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{vec3 ls=normalize((viewMatrix*vec4(wS,0.)).xyz);float ge=pow(clamp(dot(normalize(vViewPosition),-ls),0.,1.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.5)*wC*(.05+ge*.4);}`); }; m.customProgramCacheKey = () => 'laub' + gras; m.needsUpdate = true; };
  W.leafM.forEach(m => laub(m, 0)); laub(gras.material, 1); gras.material.color = LIN('#c3c79c');

  /* ---------- ıslak yol: yağmurda su birikintileri şehri yansıtır ---------- */
  const naesse = (m, f, w = '.85') => { const alt = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => { alt && alt.call(m, s); s.uniforms.nN = nass; s.uniforms.nS = weiss; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 nW;').replace('#include <project_vertex>', '#include <project_vertex>\n{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nnW=(modelMatrix*q).xyz;}'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 nW;uniform float nN,nS;float nSn=0.;float nh(vec2 p){uvec2 q=uvec2(ivec2(floor(p+.5)))*uvec2(1597334673u,3812015801u);uint k=(q.x^q.y)*1597334673u;k^=k>>15;return float(k>>8)/16777215.;}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(nh(i),nh(i+vec2(1.,0.)),f.x),mix(nh(i+vec2(0.,1.)),nh(i+vec2(1.,1.)),f.x),f.y);}float nP=0.;').replace('#include <color_fragment>', `#include <color_fragment>\nif(nN>.01){nP=smoothstep(.56,.68,nn(nW.xz*.23)*.65+nn(nW.xz*.9)*.35)*nN*${f};diffuseColor.rgb*=mix(1.,mix(.55,.3,nP),nN);}
if(nS>.01){float q=nn(nW.xz*.31)*.6+nn(nW.xz*1.7)*.3+nn(nW.xz*7.)*.1;nSn=smoothstep(1.-nS,1.25-nS,q+.12)*${w};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.84,.9)*(.93+.1*nn(nW.xz*11.)),nSn);}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,mix(.42,.03,nP),nN);roughnessFactor=mix(roughnessFactor,.85,nSn);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,geometryNormal,nP*.97));'); }; const k0 = key && key.call(m); m.customProgramCacheKey = () => 'nass' + f + w + k0; m.needsUpdate = true; };

  /* ---------- su: derin renk, gökyüzü yansıması, güneş pırıltısı ---------- */
  const wasser2 = (m, tief) => { m.color.set(0xffffff); m.roughness = .07; m.metalness = 0; m.envMapIntensity = 1; m.userData.w2 = 1; m.onBeforeCompile = s => { s.uniforms.wT = wind; s.uniforms.wH = skyU.hor; s.uniforms.wO = skyU.top; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 stW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nstW=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 stW;uniform float wT;uniform vec3 wH,wO;float wh(vec2 p){uvec2 q=uvec2(ivec2(floor(p+.5)))*uvec2(1597334673u,3812015801u);uint k=(q.x^q.y)*1597334673u;k^=k>>15;return float(k>>8)/16777215.;}float wn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+vec2(1.,1.)),f.x),f.y);}
float wl(vec2 p,float fz){float s=0.,a=.5,k=1.;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<4;i++){s+=a*(1.-abs(wn(p*k+wT*(.35+.2*float(i))*vec2(.6,.8))*2.-1.));p=r*p;k*=2.1;a*=.46*fz;}return s;}`).replace('#include <normal_fragment_maps>', `float wf=length(vViewPosition),wz=1./(1.+wf*.02);{float e=.07+wf*.004;vec2 q=stW.xz*${tief ? '.42' : '.7'};float h=wl(q,wz);vec2 g=vec2(wl(q+vec2(e,0.),wz)-h,wl(q+vec2(0.,e),wz)-h)/e*${tief ? '.2' : '.11'}*mix(.35,1.,wz);normal=normalize((viewMatrix*vec4(-g.x,1.,-g.y,0.)).xyz);}`).replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb=${tief ? 'vec3(.012,.062,.078)' : 'vec3(.022,.06,.05)'};`).replace('#include <aomap_fragment>', `#include <aomap_fragment>\n{vec3 V=normalize(vViewPosition);float fr=.02+.98*pow(1.-clamp(dot(V,normal),0.,1.),5.);vec3 rf=(vec4(reflect(-V,normal),0.)*viewMatrix).xyz;vec3 hi=mix(wH,wO,1.-exp(-max(rf.y,0.)*3.4));reflectedLight.indirectSpecular=hi*fr*.95;}`); }; m.customProgramCacheKey = () => 'wasser2' + tief; m.needsUpdate = true; };
  (async () => { try { await W.stoffe; await W.texte; } catch (e) { } const k = n => W.scan.filter(o => o.userData && o.userData.kind === n).map(o => o.material); if (S.set.q !== 'low') { for (const m of new Set([...k('fluss'), ...k('badesee'), ...k('lake'), ...k('meer')])) if (m.isMeshStandardMaterial) { const i = W.envMats.indexOf(m); if (i >= 0) W.envMats.splice(i, 1); wasser2(m, k('meer').includes(m)); } naesse(k('road')[0], '1.', '.72'); naesse(k('pave')[0], '.55', '.95'); naesse(k('grass')[0], '0.', '.97'); const da = k('roof')[0]; da && naesse(da, '0.', '.95'); W.licht = 1; } })();

  /* ---------- yağmur: ince düşen çizgiler, kar: yumuşak taneler ---------- */
  const tr = tex(cv(32, 64, g => { g.clearRect(0, 0, 32, 64); const l = g.createLinearGradient(0, 0, 0, 64); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.7, 'rgba(255,255,255,.75)'); l.addColorStop(1, 'rgba(255,255,255,.1)'); g.fillStyle = l; g.fillRect(15, 0, 2, 64); }), 1, 0), tk = tex(cv(32, 32, g => { const l = g.createRadialGradient(16, 16, 0, 16, 16, 15); l.addColorStop(0, '#fff'); l.addColorStop(.4, 'rgba(255,255,255,.8)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 32, 32); }), 1, 0);
  const s0 = setWeather; setWeather = function (w) { s0(w); const m = drops.material, t = w === 'snow' ? tk : tr; if (m.map !== t) { m.map = t; m.depthWrite = false; m.needsUpdate = true; } m.size = w === 'snow' ? .15 : .85; m.opacity = w === 'snow' ? .9 : .55; };

  const saeule = mark.children[0].material;
  /* gün ışığı: alacakaranlıkta yer karanlıkta kalmasın, gölgeler gökyüzünün rengini alsın */
  const d0 = daylight; daylight = function (dt) { d0(dt); wind.value += dt * (weather === 'sun' ? 1 : 1.7); nass.value += ((weather === 'rain' ? 1 : 0) - nass.value) * Math.min(1, dt * .35); weiss.value += ((weather === 'snow' ? .95 : 0) - weiss.value) * Math.min(1, dt * (weather === 'snow' ? .05 : .09)); if (weather === 'rain') { const x = sun.intensity * .55; sun.intensity -= x; hemi.intensity += x * .22; } W.nassSo && (nass.value = W.nassSo); W.weissSo && (weiss.value = W.weissSo); for (const m of W.nightMats) if (!m.userData.sign) m.emissiveIntensity *= post.an ? 1.9 : 1; sC.value.copy(sun.color).multiplyScalar(sun.intensity * (1 - W.night * .7)); saeule.opacity = post.an ? lerp(.24, .15, W.night) : .45; if (W.in) return; W.road.roughness = .93; const dm = clamp(1 - Math.abs(W.night - .5) * 2, 0, 1); hemi.intensity += dm * .75; hemi.color.lerp(skyU.hor.value, dm * .45); R.toneMappingExposure += dm * .16; if (post.an) { R.toneMappingExposure += W.night * .3; hemi.intensity += W.night * .4; W.pool.opacity *= 1.8; beam.material.opacity = Math.min(1, beam.material.opacity * 1.25); } };
}
