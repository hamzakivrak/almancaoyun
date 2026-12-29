/* Saydam camlar: arkada gerçekten odanın içi görünür (derinlikli görüntü), önde gökyüzünü yansıtan cam. */
const RAUM = Object.keys(PLAN).filter(k => k !== 'kirche' && !['stahlwerk', 'lager', 'bergwerk'].includes(k)), RC5 = 5, RR10 = 13;
const raumD = k => { const r = PLAN[k].rooms[0]; return { w: r[1] - r[0], h: r[7] || 3.1, d: r[3] - r[2] }; }, raumC = d => d * .75;
W.raumBau = tx => {
  const p = [], n = [], a = [], b = [], gp = [], gn = [], quad = (P, N0, A, L) => { for (const i of [0, 1, 2, 0, 2, 3]) { P.push(...L[i]); N0.push(...A); } };
  for (const q of W.raum) {
    const i = RAUM.indexOf(q.k), [nx, nz] = q.n, tx1 = nz, tz1 = -nx, at = (u, y, o) => [q.x + tx1 * u + nx * o, y, q.z + tz1 * u + nz * o], c = o => [at(-q.w / 2, q.y0, o), at(q.w / 2, q.y0, o), at(q.w / 2, q.y1, o), at(-q.w / 2, q.y1, o)]; if (q.g !== undefined) quad(gp, gn, [nx, 0, nz], c(q.g)); if (i < 0) continue; const D = raumD(q.k), m = Math.max(0, D.w / 2 - q.w / 2 - .1), cx = clamp(q.o, -m, m);
    quad(p, n, [nx, 0, nz], c(0)); for (const k of [0, 1, 2, 0, 2, 3]) { a.push(cx + (k === 1 || k === 2 ? 1 : -1) * q.w / 2, k > 1 ? q.y1 - .1 : q.y0 - .1, i); b.push(D.w, D.h, D.d); }
  }
  const F = (x, k) => new THREE.Float32BufferAttribute(x, k), g = new THREE.BufferGeometry(); g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(n, 3)); g.setAttribute('aR', F(a, 3)); g.setAttribute('aD', F(b, 3));
  const fogU = () => THREE.UniformsUtils.clone(THREE.UniformsLib.fog), V = `varying vec3 vR,vD,vE;attribute vec3 aR,aD;
#include <fog_pars_vertex>
void main(){vR=aR;vD=aD;vec3 q=position-cameraPosition,t=vec3(normal.z,0.,-normal.x);vE=vec3(dot(q,t),q.y,-dot(q,normal));vec4 mvPosition=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`;
  const rm = new THREE.ShaderMaterial({ fog: true, uniforms: Object.assign(fogU(), { t: { value: tx }, k: { value: 1 } }), vertexShader: V, fragmentShader: `uniform sampler2D t;uniform float k;varying vec3 vR,vD,vE;
#include <common>
#include <fog_pars_fragment>
void main(){vec3 d=normalize(vE);d.z=max(d.z,.02);vec3 s=sign(d)+step(abs(d),vec3(1e-5));d=s*max(abs(d),vec3(1e-5));float a=(s.x*vD.x*.5-vR.x)/d.x,b=((s.y>0.?vD.y:0.)-vR.y)/d.y,c=vD.z/d.z;vec3 h=vec3(vR.xy,0.)+d*max(0.,min(a,min(b,c)));float C=vD.z*.75,q=C/(C+h.z);vec2 u=vec2(.5+h.x*q/vD.x,.5+(h.y-vD.y*.5)*q/vD.y);u=clamp(u,.02,.98);float i=floor(vR.z+.5);vec2 cell=vec2(mod(i,5.),floor(i/5.));vec3 col=texture2D(t,vec2((cell.x+u.x)/5.,1.-(cell.y+1.-u.y)/13.)).rgb;col=pow(col,vec3(2.2))*k;gl_FragColor=vec4(col,1.);
#include <encodings_fragment>
#include <fog_fragment>
}` });
  const m = new THREE.Mesh(g, rm); m.userData = { kind: 'raum' }; W.scan.push(m); scene.add(m); W.raumM = m;
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', F(gp, 3)); gg.setAttribute('normal', F(gn, 3));
  const gm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { top: skyU.top, hor: skyU.hor, sunD: skyU.sunD, sunC: skyU.sunC, night: skyU.night }, vertexShader: 'varying vec3 w,n;void main(){w=position-cameraPosition;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 w,n;uniform vec3 top,hor,sunD,sunC;uniform float night;float h(float x){return fract(sin(x*127.1)*43758.5);}
void main(){vec3 d=normalize(w);if(dot(d,n)>0.)discard;float c=-dot(d,n);vec3 r=reflect(d,n);float az=atan(r.x,r.z)*9.,id=floor(az),sk=.16+.3*h(id),e=length(r.xz);vec3 s=mix(hor,top,pow(max(r.y,0.),.55));vec3 b=mix(vec3(.34,.3,.26),vec3(.5,.45,.38),h(id+7.))*(1.-night*.85);float wi=step(.35,fract(az*4.))*step(.4,fract(r.y/e*22.));b=mix(b,b*.45+hor*.12+night*vec3(.5,.35,.14)*step(.6,h(id+floor(r.y/e*22.)*3.1)),wi);s=mix(s,b,step(r.y/e,sk));s=mix(s,vec3(.12)*(1.-night*.7),step(r.y,-.02));float f=.045+.955*pow(1.-c,5.);vec3 g=sunC*pow(max(dot(r,sunD),0.),700.)*4.;float a=clamp(f+.055*(1.-night*.6),0.,.94);gl_FragColor=vec4(s+g/a,a);
#include <tonemapping_fragment>
#include <encodings_fragment>
}` }); const G = new THREE.Mesh(gg, gm); G.renderOrder = 5; scene.add(G); W.glasM = G;
};
W.glasTick = () => { if (W.raumM) W.raumM.material.uniforms.k.value = lerp(.72, 1.35, W.night); };
{ const i = new Image(); i.onload = () => { const t = new THREE.Texture(i); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; W.raumBau(t); }; i.onerror = () => W.raumBau(new THREE.DataTexture(new Uint8Array([200, 170, 120, 255]), 1, 1, THREE.RGBAFormat)); i.src = 'tex/raum2.webp'; }
