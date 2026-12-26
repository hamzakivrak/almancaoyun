/* Zayıf ekran kartları için sade ışık: aynı dokular ve renkler, piksel başına hesabın onda biri. three.js'ten hemen sonra yüklenir. */
const FLOTT = { an: 0, u: null };
{
  const P1 = `uniform vec3 diffuse,emissive;uniform float opacity,metalness;varying vec3 vViewPosition;
#ifndef FLAT_SHADED
varying vec3 vNormal;
#endif
uniform vec3 fH,fO,fS;uniform float fT;
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
`, HAUPT = (vor, nach, ende) => `void main(){vec4 diffuseColor=vec4(diffuse,opacity);
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#ifdef FLAT_SHADED
vec3 n=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
#else
vec3 n=normalize(vNormal);
#ifdef DOUBLE_SIDED
n*=gl_FrontFacing?1.:-1.;
#endif
#endif
vec3 totalEmissiveRadiance=emissive;vec3 plus=vec3(0.);float gl=0.;
#include <emissivemap_fragment>
${vor}
float wy=dot(n,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 li=ambientLightColor;
#if NUM_HEMI_LIGHTS > 0
li+=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,wy*.5+.5);
#endif
#ifdef USE_ENVMAP
li+=envMapIntensity*mix(vec3(.30,.29,.28),vec3(.66,.74,.84),wy*.5+.5);
#endif
#if NUM_DIR_LIGHTS > 0
DirectionalLight dl;float sw;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow ds;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
dl=directionalLights[ i ];sw=max(dot(n,dl.direction),0.);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
ds=directionalLightShadows[ i ];if(receiveShadow&&sw>0.)sw*=getShadow(directionalShadowMap[ i ],ds.shadowMapSize,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[ i ]);
#endif
li+=dl.color*sw;
}
#pragma unroll_loop_end
#endif
${nach}
gl_FragColor=vec4(diffuseColor.rgb*li+totalEmissiveRadiance+plus,diffuseColor.a);
#include <tonemapping_fragment>
#include <encodings_fragment>
${ende}
#include <premultiplied_alpha_fragment>
}`, NEB = '#include <fog_fragment>', SPI = 'vec3 V=normalize(vViewPosition),r=reflect(-V,n);float ry=dot(r,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 hi=mix(fH*mix(.35,1.,smoothstep(-.12,.05,ry)),fO,clamp(ry*1.4,0.,1.));float fr=.05+.95*pow(1.-clamp(dot(V,n),0.,1.),5.);';
  const FR = {
    n: P1 + HAUPT('', '', NEB),
    /* parlak metal ve cam */ g: P1 + HAUPT('', SPI + 'diffuseColor.rgb*=1.-metalness*.6;plus+=hi*mix(fr,.5,metalness*.8);', NEB),
    /* araba: köşe başına pürüz, metal, far */ a: P1 + 'varying vec3 vRm;uniform float uN,uB;\n' + HAUPT('if(vRm.z>.5){if(vRm.z<1.5)totalEmissiveRadiance+=vec3(1.,.93,.78)*(.12+uN*1.5);else if(vRm.z<2.5)totalEmissiveRadiance+=vec3(1.,.03,.02)*(.06+uN*.75);else totalEmissiveRadiance+=vec3(.05,.25,1.)*(.15+uB*2.2);}', SPI + 'float gz=1.-smoothstep(.2,.5,vRm.x);diffuseColor.rgb*=1.-vRm.y*.55;plus+=hi*gz*mix(fr*.8+.05,.55,vRm.y*vRm.y);', NEB),
    /* yaprak */ l: P1 + HAUPT('{vec3 c=diffuseColor.rgb;float q=dot(c,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(q),c,.8)*vec3(1.,.98,.78);}', 'li+=fS*vec3(.13,.135,.06);', NEB),
    /* dağ: uzaklık pusu */ h: P1 + HAUPT('', '', '{float d=length(vViewPosition),f=(1.-exp(-d*.00078))*.88;gl_FragColor.rgb=mix(gl_FragColor.rgb,fHs(),clamp(f,0.,.9));}').replace('void main(){', 'uniform vec3 fN;vec3 fHs(){return fN;}\nvoid main(){'),
    /* su */ w: P1 + HAUPT('', '', NEB).replace(/vec4 diffuseColor=[\s\S]*#include <tonemapping_fragment>/, `vec3 q=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;float we=length(vViewPosition),kl=1./(1.+we*.05);vec2 p=q.xz;vec2 g=vec2(cos(p.x*1.1+p.y*.6+fT*1.3)+.7*cos(p.x*2.7-p.y*1.9+fT*1.9)+.5*cos(p.x*5.3+p.y*4.1-fT*2.7),cos(p.y*1.3-p.x*.5+fT*1.1)+.7*cos(p.y*2.9+p.x*2.1-fT*1.7)+.5*cos(p.y*5.9-p.x*3.7+fT*2.3))*.07*mix(.3,1.,kl);vec3 n=normalize(vec3(-g.x,1.,-g.y)),V=normalize(cameraPosition-q);vec3 r=reflect(-V,n);float fr=.03+.97*pow(1.-clamp(dot(V,n),0.,1.),5.);vec3 c=mix(vec3(.02,.075,.085),mix(fH,fO,clamp(r.y*1.6,0.,1.)),fr*.9);vec4 diffuseColor=vec4(1.);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>`) };
  const art = m => m.userData.fw ? 'w' : m.userData.laub ? 'l' : m.userData.berg ? 'h' : m.clearcoat > 0 && m.userData.auto ? 'a' : m.metalness > .3 && !m.metalnessMap || m.transparent && m.roughness < .12 ? 'g' : 'n', ok = m => FLOTT.an && !m.userData.voll;
  const nichts = () => { }, Q = THREE.MeshStandardMaterial.prototype;
  const huelle = (m, f) => function (s, r) { f(s, r); if (!ok(m)) return; const a = art(m); s.fragmentShader = FR[a]; const U = FLOTT.u; for (const k in U) s.uniforms[k] = U[k]; if (a === 'h') s.uniforms.fN = U.fN; };
  Object.defineProperty(Q, 'onBeforeCompile', { configurable: true, get() { return this._oh || (this._oh = huelle(this, nichts)); }, set(f) { this._of = f; this._oh = huelle(this, f); } });
  Object.defineProperty(Q, 'customProgramCacheKey', { configurable: true, get() { const m = this; return this._ok || (this._ok = () => (ok(m) ? 'F' + art(m) : '') + (m._of ? m._of.toString() : '')); }, set(f) { const m = this; this._ok = () => (ok(m) ? 'F' + art(m) : '') + f.call(m); } });
}
