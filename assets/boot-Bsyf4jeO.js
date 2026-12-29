import{A as nr,At as t,B as n,Ct as r,D as i,E as a,Et as o,F as s,G as c,H as l,I as u,J as d,L as f,Mt as p,N as m,O,Ot as g,P,R as v,St as y,T as D,U,V as S,W,Y,Z as T,_t as E,b,d as h,dt as k,ft as A,g as j,gt as ee,h as te,ht as ne,jt as M,k as re,kt as N,l as ie,lt as _,m as ae,mt as oe,nt as F,ot as se,pt as ce,tt as I,u as le,ut as L,v as ue,vt as de,w as R,wt as z,x as et,xt as tt,y as nt}from"./props-TVnI2UNa.js";import{a as B,c as V,f as H,i as x,l as C,n as rt,r as G,s as it,t as at}from"./index-JWN__Wxe.js";import{n as ot,r as st,t as ct}from"./snapshots-CwoDUUTj.js";import{a as lt,i as ut,n as dt,r as K,t as en}from"./slab-BKt1w1Y8.js";var q={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},J={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},w=class e extends l{constructor(e,n=1,r,i){super(),this.strength=n,this.radius=r,this.threshold=i,this.resolution=e===void 0?new N(256,256):new N(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new p(a,o,{type:F,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new p(a,o,{type:F,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new p(a,o,{type:F,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=J;this.highPassUniforms=g.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new z({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new N(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new t(1,1,1),new t(1,1,1),new t(1,1,1),new t(1,1,1),new t(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=g.clone(q.uniforms),this.blendMaterial=new z({uniforms:this.copyUniforms,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new ce,this._fsQuad=new S(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new N(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new z({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new N(.5,.5)},direction:{value:new N(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new z({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};w.BlurDirectionX=new N(1,0),w.BlurDirectionY=new N(0,1),U.shadowmap_pars_fragment=U.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\([\s\S]*?\) \* 0\.2;/,`shadow = 0.; for (int i = 0; i < SHADOW_TAPS; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, SHADOW_TAPS, phi) * radius, shadowCoord.z)) / float(SHADOW_TAPS);`);var tn=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,nn=`
  varying vec2 vUv; uniform sampler2D tColor, tDepth, tAir, tSoft; uniform highp sampler2DShadow tShadow; uniform mat4 P, Pi, C, S; uniform vec2 px;
  vec3 at(vec2 uv){ uv = (floor(clamp(uv, vec2(0.), 1. - px) / px) + .5) * px; vec4 p = Pi * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2. - 1., 1.); return p.xyz / p.w; }
  float grain4(){ ivec2 c = ivec2(gl_FragCoord.xy) & 3; return float((c.x * 4 + c.y) * 7 % 16) / 16.; }`,rn={exposure:1,white:new Y(1,1,1),focus:10,blur:0,ao:1,aoRadius:.6,haze:0,hazeBase:0,hazeFalloff:.12,hazeColor:new Y(.6,.65,.7),shafts:0,sun:null,mirror:null},an=class{constructor(e,{taps:n=16,bokeh:r=40,samples:i=4,mirror:a=.5}={}){this.renderer=e,this.mirrorScale=a;let o=e=>new p(2,2,{type:F,depthBuffer:!1,...e});this.full=o({depthBuffer:!0,samples:i,depthTexture:new T(2,2)}),this.air=o({minFilter:ne,magFilter:ne}),this.airSoft=this.air.clone(),this.one=o({}),this.half=o({}),this.pre=o({generateMipmaps:!0,minFilter:_}),this.reflection=o({depthBuffer:!0,generateMipmaps:!0,minFilter:_});let s=e=>({value:e}),c=()=>s(new k);this.u={tColor:s(null),tDepth:s(null),tAir:s(null),tShadow:s(null),tSoft:s(null),P:c(),Pi:c(),C:c(),S:c(),px:s(new N),aoRadius:s(.6),aoPower:s(1),haze:s(0),hazeBase:s(0),hazeFalloff:s(.1),hazeColor:s(new Y),shafts:s(0),sunDir:s(new t(0,1,0)),sunColor:s(new Y),spot:s(new M),spotDir:s(new M),exposure:s(new t(1,1,1)),focus:s(10),blur:s(0),aspect:s(1)};let l=(e,t={})=>new S(new z({uniforms:this.u,vertexShader:tn,fragmentShader:nn+e,depthTest:!1,depthWrite:!1,defines:t}));this.march=l(`
      uniform float aoRadius, aoPower, haze, hazeBase, hazeFalloff, shafts; uniform vec4 spot, spotDir;
      vec3 pick(vec3 a, vec3 b){ float x = dot(a, a), y = dot(b, b); return y == 0. || (x > 0. && x < y) ? a : b; }
      float lit(vec3 w){
        vec4 q = S * vec4(w, 1.); if (q.w <= 0.) return 0.; vec3 c = q.xyz / q.w; float cone = 1.;
        if (spot.w > 0.) { vec3 d = w - spot.xyz; float r = length(d); cone = smoothstep(spotDir.w, spotDir.w + .12, dot(d / r, spotDir.xyz)) * 30. / (r * r + 4.); }
        if (any(lessThan(c, vec3(0.))) || any(greaterThan(c, vec3(1.)))) return spot.w > 0. ? 0. : 1.;
        return cone * texture(tShadow, vec3(c.xy, c.z - .0015)); }
      void main(){
        vec2 uv = (floor(gl_FragCoord.xy) * 2. + .5) * px; vec3 p = at(uv); float g = grain4(), ao = 1.;
        if (texture2D(tDepth, uv).r < .99999) {
          vec2 X = vec2(px.x, 0.), Y = vec2(0., px.y);
          vec3 N = normalize(cross(pick(at(uv + X) - p, p - at(uv - X)), pick(at(uv + Y) - p, p - at(uv - Y))));
          vec2 r = aoRadius * .5 * vec2(P[0][0], P[1][1]) / max(-p.z, aoRadius * 2.); float sum = 0.;
          for (int i = 0; i < TAPS; i++) {
            float k = (float(i) + fract(g * 5.)) / float(TAPS), t = float(i) * 2.39996 + g * 6.2832;
            vec3 d = (at(uv + vec2(cos(t), sin(t)) * k * r) - p) / aoRadius; float dd = dot(d, d), f = max(1. - dd, 0.);
            sum += f * f * f * max((dot(d, N) - .05) / (.03 + dd), 0.);
          }
          ao = exp(-sum * aoPower * 9. / float(TAPS));
        }
        float all = 0., sunny = 0., clear = 1.;
        if (haze > 0.) {
          vec3 o = C[3].xyz, d = (C * vec4(p, 1.)).xyz - o; float L = length(d); d /= L; L = min(L, 220.);
          for (int i = 0; i < 20; i++) {
            float t0 = L * pow(float(i) / 20., 1.4), t1 = L * pow(float(i + 1) / 20., 1.4); vec3 w = o + d * mix(t0, t1, g);
            float a = 1. - exp(-haze * exp(-max(w.y - hazeBase, 0.) * hazeFalloff) * (t1 - t0));
            all += clear * a; if (shafts > 0.) sunny += clear * a * lit(w); clear *= 1. - a;
          }
        }
        gl_FragColor = vec4(all, sunny, ao, -p.z);
      }`,{TAPS:n}),this.smooth=l(`
      void main(){ ivec2 i = ivec2(gl_FragCoord.xy), n = textureSize(tAir, 0) - 1; float z = texelFetch(tAir, i, 0).a, ws = 0.; vec3 m = vec3(0.);
        for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) { vec4 k = texelFetch(tAir, n - abs(n - abs(i + ivec2(x, y))), 0); float w = (abs(x) == 2 ? .5 : 1.) * (abs(y) == 2 ? .5 : 1.) * (exp(-abs(k.a - z) / (abs(z) * .02)) + 1e-4); m += k.rgb * w; ws += w; }
        gl_FragColor = vec4(m / ws, z); }`),this.expose=l(`
      uniform vec3 hazeColor, sunDir, sunColor, exposure; uniform float shafts; uniform vec4 spot;
      void main(){
        vec3 p = at(vUv), m = vec3(0.); float z = -p.z, ws = 0.; vec2 q = (gl_FragCoord.xy - .5) * .5, f = fract(q); ivec2 i = ivec2(q), n = textureSize(tAir, 0) - 1;
        for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec4 k = texelFetch(tAir, min(i + ivec2(x, y), n), 0); float w = (x == 0 ? 1. - f.x : f.x) * (y == 0 ? 1. - f.y : f.y) * (exp(-abs(k.a - z) / (abs(z) * .02)) + 1e-4); m += k.rgb * w; ws += w; }
        m /= ws; bool sky = texture2D(tDepth, vUv).r > .99999; if (sky) m = vec3(m.xy * .45, 1.);
        vec3 c = texture2D(tColor, vUv).rgb; float l = dot(c, vec3(.3, .6, .1));
        // Occlusion keeps some colour (light bounces) and spares what is already brightly lit.
        float ao = mix(m.z, 1., .55 * smoothstep(.5, 2.2, l)); c *= mix(vec3(ao), vec3(1.), .28 * (1. - ao) * c / max(l, 1e-3));
        if (m.x > 0.) {
          vec3 d = normalize((C * vec4(p, 0.)).xyz); float g = .55, ph = spot.w > 0. ? 1. : (1. - g * g) / pow(1. + g * g - 2. * g * dot(d, sunDir), 1.5);
          c = c * (1. - m.x) + hazeColor * m.x + sunColor * shafts * ph * m.y * .05;
        }
        gl_FragColor = vec4(max(c, 0.) * exposure, sky ? 400. : z);
      }`);let u=`uniform float focus, blur, aspect; float coc(float z){ return clamp(blur * (1. - focus / max(z, .01)), -MAXR, MAXR); }`;this.gather=l(`${u}
      void main(){
        vec4 c = texture2D(tColor, vUv); float own = coc(c.a), n = 1., near = max(-own, 0.); vec3 s = min(c.rgb, 6.);
        for (int i = 1; i < BOKEH; i++) {
          float r = sqrt(float(i) / float(BOKEH)) * MAXR, t = float(i) * 2.39996;
          vec2 at2 = vUv + vec2(cos(t) / aspect, sin(t)) * r; vec4 k = vec4(textureLod(tSoft, at2, LODB).rgb, textureLod(tColor, at2, 0.).a); float b = coc(k.a), a = abs(b); if (k.a > c.a) a = min(a, abs(own) * 2.);
          float w = smoothstep(r - .0025, r + .0025, a); s += mix(s / n, min(k.rgb, 6.), w); n++; near = max(near, b < 0. ? -b * w : 0.);
        }
        gl_FragColor = vec4(s / n, near);
      }`,{BOKEH:r,MAXR:`0.02`,LODB:r>30?`1.2`:`1.8`}),this.shrink=l(`void main(){ gl_FragColor = vec4(min(texture2D(tColor, vUv).rgb, 6.), 1.); }`),this.focusPull=l(`${u}
      void main(){ vec4 c = texture2D(tColor, vUv), h = texture2D(tSoft, vUv); float k = smoothstep(.0008, .0034, max(abs(coc(c.a)), h.a)); gl_FragColor = vec4(mix(c.rgb, h.rgb, k), 1.); }`,{MAXR:`0.02`}),this.bloom=new w(new N(2,2),.22,.75,1.9),this.finish=new S(new z({depthTest:!1,depthWrite:!1,vertexShader:tn,uniforms:{a:s(null),aspect:this.u.aspect,seed:s(0),vignette:s(.2),grain:s(.022)},fragmentShader:`varying vec2 vUv; uniform sampler2D a; uniform float aspect, seed, vignette, grain;
        // Filmic curve (ACES fit). Mostly per channel, partly on luminance so brand colours keep their hue.
        vec3 film(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
        void main(){
          vec3 c = texture2D(a, vUv).rgb; vec2 e = (vUv - .5) * vec2(min(aspect, 1.6), 1.);
          c *= 1. - vignette * smoothstep(.12, 1.1, dot(e, e) * 1.6);
          c *= .82; float l = max(dot(c, vec3(.2126, .7152, .0722)), 1e-5); c = mix(film(c), clamp(c * film(vec3(l)).x / l, 0., 1.), .42);
          float q = dot(c, vec3(.3, .6, .1));
          c = mix(c, c * mix(vec3(.95, .995, 1.05), vec3(1.02, 1., .975), smoothstep(.08, .7, q)) , .75); // cool shade, warm light
          c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031, c));
          float n = fract(sin(dot(gl_FragCoord.xy + seed * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5;
          gl_FragColor = vec4(c + n * grain * (1. - .6 * q), 1.);
        }`})),this.eye=new ee,this.eye.matrixAutoUpdate=!1,this.mirrorMatrix={value:new k},this.mirrorTexture={value:this.reflection.texture},this.mirrorOn={value:0},e.toneMapping=0,e.shadowMap.autoUpdate=!1}setSize(e,t){let n=Math.ceil(e/2),r=Math.ceil(t/2);this.full.setSize(e,t),this.one.setSize(e,t),this.air.setSize(n,r),this.airSoft.setSize(n,r),this.half.setSize(n,r),this.pre.setSize(n,r),this.reflection.setSize(Math.max(2,Math.round(e*this.mirrorScale)),Math.max(2,Math.round(t*this.mirrorScale))),this.bloom.setSize(n,r),this.u.px.value.set(1/e,1/t),this.u.aspect.value=e/t}draw(e,t,n){this.u.tColor.value=n?.texture??null,this.renderer.setRenderTarget(t),e.render(this.renderer)}reflect(e,n,r){let i=this.renderer,a=this.eye,o=n.matrixWorld.elements,s=new t(o[12],o[13],o[14]);if(this.mirrorOn.value=+(s.y>r),s.y<=r)return;let c=new t(-o[8],-o[9],-o[10]),l=new t(o[4],o[5],o[6]);s.y=2*r-s.y,c.y*=-1,l.y*=-1,a.position.copy(s),a.up.copy(l),a.updateMatrix(),a.matrixWorld.copy(a.matrix),a.lookAt(s.clone().add(c)),a.updateMatrix(),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.projectionMatrix.copy(n.projectionMatrix);let u=a.projectionMatrix.elements;u[8]*=-1,this.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let d=new E(new t(0,1,0),-r).applyMatrix4(a.matrixWorldInverse),f=new M(d.normal.x,d.normal.y,d.normal.z,d.constant),p=new M((Math.sign(f.x)+u[8])/u[0],(Math.sign(f.y)+u[9])/u[5],-1,(1+u[10])/u[14]);f.multiplyScalar(2/f.dot(p)),u[2]=f.x,u[6]=f.y,u[10]=f.z+1-.003,u[14]=f.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let m=this.mirrorOn.value;this.mirrorOn.value=0,this.mirrorTexture.value=null,i.setRenderTarget(this.reflection),i.render(e,a),this.mirrorOn.value=m,this.mirrorTexture.value=this.reflection.texture}develop(e,t,n,r){let i=this.renderer,a=this.u,o={...rn,...n};i.shadowMap.needsUpdate=!0,o.mirror!==null&&this.mirrorScale>0?this.reflect(e,t,o.mirror):this.mirrorOn.value=0,i.setRenderTarget(this.full),i.render(e,t),a.tDepth.value=this.full.depthTexture,a.P.value.copy(t.projectionMatrix),a.Pi.value.copy(t.projectionMatrixInverse),a.C.value.copy(t.matrixWorld),a.aoRadius.value=o.aoRadius,a.aoPower.value=o.ao,a.haze.value=o.haze,a.hazeBase.value=o.hazeBase,a.hazeFalloff.value=o.hazeFalloff,a.hazeColor.value.copy(o.hazeColor),a.shafts.value=o.sun?.shadow.map?o.shafts:0,a.tShadow.value=o.sun?.shadow.map?.depthTexture??null,o.sun&&(a.S.value.copy(o.sun.shadow.matrix),a.sunDir.value.copy(o.sun.position).sub(o.sun.target.position).normalize(),a.sunColor.value.copy(o.sun.color).multiplyScalar(o.sun.isSpotLight?1:o.sun.intensity),a.spot.value.set(o.sun.position.x,o.sun.position.y,o.sun.position.z,+!!o.sun.isSpotLight),a.spotDir.value.set(-a.sunDir.value.x,-a.sunDir.value.y,-a.sunDir.value.z,o.sun.isSpotLight?Math.cos(o.sun.angle):0)),a.exposure.value.set(o.white.r,o.white.g,o.white.b).multiplyScalar(o.exposure),a.focus.value=o.focus,a.blur.value=o.blur,a.tAir.value=null,this.draw(this.march,this.air),a.tAir.value=this.air.texture,this.draw(this.smooth,this.airSoft),a.tAir.value=this.airSoft.texture,o.blur>0?(this.draw(this.expose,this.one,this.full),a.tSoft.value=null,this.draw(this.shrink,this.pre,this.one),a.tSoft.value=this.pre.texture,this.draw(this.gather,this.half,this.one),a.tSoft.value=this.half.texture,this.draw(this.focusPull,r,this.one)):this.draw(this.expose,r,this.full),i.setRenderTarget(null)}print(e,t=0){let n=this.renderer,r=this.finish.material.uniforms;this.bloom.render(n,null,e,0,!1),r.a.value=e.texture,r.seed.value=t,n.setRenderTarget(null),this.finish.render(n)}polish(e,t=1,n=2.5){let r=e.onBeforeCompile,i={mrT:this.mirrorTexture,mrM:this.mirrorMatrix,mrOn:this.mirrorOn,mrK:{value:t},mrB:{value:n}};e.userData.polish=i,e.onBeforeCompile=(t,n)=>{r.call(e,t,n),Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec4 vMr; uniform mat4 mrM;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vMr = mrM * (modelMatrix * vec4(transformed, 1.));`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vMr; uniform sampler2D mrT; uniform float mrK, mrB, mrOn;`).replace(`#include <opaque_fragment>`,`
          if (mrOn > 0.) {
            vec3 mrV = normalize(vViewPosition), up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz; vec3 mrD = normal - up * dot(normal, up);
            vec2 mrU = vMr.xy / vMr.w + vec2(-mrD.x, mrD.y) * .045; float mrF = .045 + .955 * pow(1. - clamp(dot(mrV, up), 0., 1.), 5.);
            float mrL = mrB * (.35 + 1.5 * roughnessFactor); vec3 mrC = vec3(0.);
            for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566; mrC += textureLod(mrT, mrU + vec2(cos(a), sin(a)) * .0016 * exp2(mrL * .6), mrL).rgb; }
            outgoingLight += mrC * .2 * mrK * mrF * (1.25 - roughnessFactor) * smoothstep(.93, .998, abs(dot(normalize(vNormal), up)));
          }
          #include <opaque_fragment>`)};let a=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`polish`+a(),e.needsUpdate=!0,e}};function on(e,t,{vertical:n=!1,color:r=`#ffffff`,bg:i=`#ffffff`,fg:a=`#1f3fe0`,size:o=.13}={}){let s=new I,l=new ce({color:r,transparent:!0}),u=new c(1,1,1),d=new A(u,l),f=new A(u,l),p=new A(u,l),m=.014,O=lt(t,{size:o,bg:i,fg:a,weight:700});return O.position.z=.03,s.add(d,f,p,O),s.set=(t,r=e)=>{s.visible=t>.01,l.opacity=Math.min(1,t*2);let i=r*t;n?(d.scale.set(m,i,m),f.scale.set(.13,m,m),p.scale.set(.13,m,m),f.position.y=i/2,p.position.y=-i/2):(d.scale.set(i,m,m),f.scale.set(m,.13,m),p.scale.set(m,.13,m),f.position.x=i/2,p.position.x=-i/2),O.setOpacity(Math.max(0,t*2-1))},s.set(0),s}var sn=.26,cn=.28,ln=(e,t,r,i,a,o,s,c)=>{n(e,``,0,0,a,c);let l=``;for(let n of t.split(` `))l&&e.measureText(l+` `+n).width>o?(e.fillText(l,r,i),i+=a*s,l=n):l=l?l+` `+n:n;e.fillText(l,r,i)},un={nav(e,t,r,i){e.fillStyle=`#fff`,e.fillRect(0,0,t,r);let a=t<500;n(e,i.name,a?6:14,r/2+1,a?24:28,{weight:800,base:`middle`,maxW:t*(a?.72:.3)}),a?(e.fillStyle=P,e.fillRect(t-34,r/2-6,26,3),e.fillRect(t-34,r/2+4,26,3)):([`Chairs`,`Leathers`,`Showroom`].forEach((i,a)=>n(e,i,t-500+a*112,r/2+1,18,{weight:500,base:`middle`})),f(e,t-140,r/2-22,130,44,22,P),n(e,`Visit us`,t-75,r/2+1,17,{color:`#fff`,align:`center`,base:`middle`}))},headline(e,t,r){e.fillStyle=`#fff`,e.fillRect(0,0,t,r);let i=[`Chairs you`,`will love.`],a=Math.min(r/2.15,t/5);i.forEach((t,r)=>n(e,t,8,a*(.92+r*.98),a,{weight:750,track:-.035}))},body(e,t,n){e.fillStyle=`#fff`,e.fillRect(0,0,t,n);let r=t>400?22:17;ln(e,`Soft leather and real wood. Made for your home.`,8,r*1.1,r,t-16,1.4,{weight:450,color:`#4b505c`})},cta(e,t,r,i){e.fillStyle=i.hex,e.fillRect(0,0,t,r),n(e,`See all chairs`,t/2,r/2+1,r*.36,{color:i.swatch.on,align:`center`,base:`middle`,weight:650})}},X=[`nav`,`image`,`headline`,`body`,`cta`,`card0`,`card1`,`card2`],dn={desktop:{px:[1440,900],w:6.4,r:.12,bezel:.12,rects:{nav:[40,24,1360,64],headline:[40,126,620,250],body:[40,408,470,92],cta:[48,536,230,68],image:[700,120,700,494],card0:[40,646,437,214],card1:[501,646,437,214],card2:[962,646,438,214]}},tablet:{px:[834,1112],w:2.5,r:.16,bezel:.1,rects:{nav:[28,22,778,60],image:[28,98,778,470],headline:[28,596,470,190],body:[520,606,286,110],cta:[528,728,200,58],card0:[28,822,246,256],card1:[294,822,246,256],card2:[560,822,246,256]}},phone:{px:[390,844],w:1.1,r:.16,bezel:.055,rects:{nav:[18,40,354,46],image:[18,100,354,330],headline:[18,446,354,138],body:[18,594,354,56],cta:[22,664,346,56],card0:[18,738,112,84],card1:[139,738,112,84],card2:[260,738,112,84]}}};function er(e,n,r,i){let a=new I,o=n.w/n.px[0],c=n.px[1]*o,l=e===`desktop`,u=D(new oe({color:`#050608`,roughness:.09,metalness:0,emissive:`#ffffff`,emissiveIntensity:dt}),{smudge:.08,grain:.1,wearSize:.8}),d=new K({w:n.w+n.bezel*2,h:c+n.bezel*2,d:l?.16:.12,r:n.r+n.bezel,bevel:.022,front:R.lens,side:l?R.alu:R.aluDark,seg:10});d.position.z=l?-.082:-.066;let f=new K({w:n.w,h:c,d:.05,r:n.r,bevel:.008,front:u,seg:8});a.add(d,f),l||(f.position.z=-.026,(e===`phone`?[[.62,.2],[.34,.2],[.5,.3,-1]]:[[.9,.3]]).forEach(([e,t,r=1])=>{let i=new A(new nt(.02,t,.045,2,.008),R.aluDark);i.position.set((n.w/2+n.bezel+.004)*-r,c*.5*e,-.066),i.castShadow=!0,a.add(i)}));let p={};for(let e of X){let[c,u,d,f]=n.rects[e],m=d*o,O=f*o,g,P;e===`image`?g=i(d/f):e.startsWith(`card`)?(g=ut(r,{rough:.34}),P=st([3,1,5][+e[4]],d/f)):g=ut(s(d,f,un[e],{scale:l?1.6:2,isLive:!0})),l||g.userData.light?.(1);let v=e===`cta`?O/2:e===`image`||e.startsWith(`card`)?.09*(n.w>3?1:.6):.03,y=new K({w:m,h:O,d:.05,r:v,bevel:.008,front:g,side:R.paper,uv:P,seg:5});y.home=new t((c+d/2-n.px[0]/2)*o,(n.px[1]/2-u-f/2)*o,l?.05:4e-4),y.home.w=m,y.home.h=O,y.position.copy(y.home),l||(y.flat(!0).scale.z=.02),y.castShadow=l,p[e]=y,a.add(y)}return Object.assign(a,{body:d,screen:f,screenMat:u,blocks:p,H:c,w:n.w,s:o})}function tr({env:e,shots:i,stills:a,lab:l}){let u=new r,p=te(u,{env:e,range:8,dir:[-6,8.5,6.5],key:3.3,fill:.1,ambient:.5,soft:8});p.key.color.set(`#fff4e6`);let m=new o(`#dfe9ff`,260,30,.6,.9,2);m.position.set(7,6.5,-7),u.add(m,m.target);let O=ae({color:`#cfd2d4`,radius:15,curve:6,height:20,scan:`wall`,size:6,bump:.35,rough:[.34,.6]});l.polish(O.material,1.25,3.8);let g=new A(new y(8.6,70,96).rotateX(-Math.PI/2),void 0);g.material=D(new oe({color:`#cfd2d4`}),{scan:`wall`,size:6,bump:.35,contrast:.7,rough:[.34,.6],world:!0,smudge:.1}),l.polish(g.material,1.25,3.8),g.material.color=O.material.color,g.receiveShadow=!0,g.position.y=-.004,O.add(g),u.add(O);let v=new I;u.add(v);let U=[R.resin,null,R.ceramic,R.brandMetal,R.aluDark],S=[0,1,2,3,4].map(e=>{let t=new I;return t.relief=new I,U[e]&&(t.base=new K({w:3,h:3,d:sn,r:.62,bevel:.035,seg:16,front:e===4?R.leatherette:U[e],side:U[e]}),t.add(t.base)),t.relief.position.z=sn/2,t.add(t.relief),v.add(t),t}),W=(e,t,n,r,i,a,o,s,c)=>{let l=new K({w:t,h:n,d:r,r:i,bevel:Math.min(.015,i*.5),front:a,uv:c,side:c?R.paper:void 0});return l.position.set(o,s,r/2),S[e].relief.add(l),l},T=it(11),E=new A(new de(2.5,2.5),new oe({transparent:!0,roughness:.5,map:s(500,500,e=>{f(e,0,0,500,500,86,`#c3d3c8`),e.save(),e.clip(),e.strokeStyle=`#5e9cc4`,e.lineWidth=54,e.beginPath(),e.moveTo(-20,390),e.bezierCurveTo(150,330,300,480,520,380),e.stroke(),e.strokeStyle=`#eceeec`,e.lineWidth=20;for(let t of[110,250,390])e.beginPath(),e.moveTo(t,0),e.lineTo(t,500),e.moveTo(0,t-40),e.lineTo(500,t-40),e.stroke();e.restore()})}));E.position.z=.004,E.receiveShadow=!0,S[0].relief.add(E);let b=new se(new nt(1,1,1,2,.06),R.ceramic,26),ee=new k;for(let e=0,t=0;t<26;e++){let n=[-.98,-.35,.35,.98][e%4],r=[.95,.42,-.28,-1.08][Math.floor(e/4)%4],i=.12+T()*.3,a=.16+T()*.12;ee.makeScale(a,a,i).setPosition(n+(T()-.5)*.28,r+(T()-.5)*.2,i/2),b.setMatrixAt(t++,ee)}b.castShadow=b.receiveShadow=!0;let ne=h();ne.rotation.x=Math.PI/2,ne.scale.setScalar(.62),S[0].relief.add(b,ne);let M=[],re=e=>{let t=j();return t.uniforms.shape.value=e,t.uniforms.tex.value=a.studio.texture,M.push(t),t},N=S[1],_=er(`desktop`,dn.desktop,i,re),F=er(`tablet`,dn.tablet,i,re),L=er(`phone`,dn.phone,i,re);N.add(_,F,L);let z=[[2.3,.2,-0,.98],[1.05,1.15,.62,.12],[.95,.3,-.67,.5],[.7,.14,-.8,.16],[.66,.5,-.82,-.92],[.66,.5,0,-.92],[.66,.5,.82,-.92]].map(([e,t,n,r],i)=>W(1,e,t,.06,.07,i===1?R.brand:R.ceramic,n,r));W(2,2.3,.5,.12,.25,R.ink,0,.9),W(2,.26,.26,.05,.13,R.chrome,.88,.9).position.z=.14,[.28,-.26,-.8].forEach((e,t)=>{W(2,2.3,.42,.08,.12,t?R.white:R.brandMetal,0,e);let n=W(2,[1.2,.9,1.05][t],.07,.02,.035,t?R.metal:R.ceramic,[-.38,-.53,-.45][t],e);n.position.z=.09}),[0,1,2,3,4,5,6,7,2].forEach((e,t)=>{t!==4&&W(3,.76,.76,.08,.1,ut(i,{rough:.22}),(t%3-1)*.86,(1-Math.floor(t/3))*.86,st(e))});let tt=new A(ie(),R.ceramic);tt.scale.setScalar(.52),tt.position.z=.16,tt.castShadow=!0,S[3].relief.add(tt);let C=le();C.scale.set(1.12,1.12,1.6),C.position.set(0,0,sn/2-.04),S[4].add(C);for(let e of[-1,1])for(let t of[-1,1]){if(e>0&&t>0)continue;let n=new A(new d(.062,6).rotateZ(e+t),R.ink),r=new A(new d(.1,32),R.metal);r.position.set(e*1.13,t*1.13,.134),n.position.set(e*1.13,t*1.13,.136),S[4].add(r,n)}let at=new A(new d(.05,24),R.rec);at.position.set(1.13,1.13,.134),S[4].add(at);let ot=j(),ct=new A(new d(.7,64),ot);ct.position.z=.345,C.add(ct);let lt=[`Google profile`,`Website`,`Search`,`Social`,`Film`].map((e,t)=>{let r=new I,i=e.length*.135+.36,a=new K({w:i,h:.58,d:.16,r:.14,bevel:.02,front:U[t]||R.cobalt}),o=t===0||t===2?P:`#ffffff`,c=new A(new de(i,.46),new oe({transparent:!0,roughness:.5,map:s(i*200,92,(t,r,i)=>n(t,e,r/2,i/2+3,50,{weight:700,align:`center`,base:`middle`,color:o}))}));return c.position.set(0,.06,.084),r.add(a,c),r.x=[.6,.5,.45,.4,.4][t],S[t].add(r),r}),q=new I;_.add(q);let J=_.s,w=new se(new de(1,1),new ce({color:`#ffffff`,transparent:!0,opacity:.12,depthWrite:!1}),12);w.position.z=.03,w.frustumCulled=!1,q.add(w);let tn=X.map(e=>{let t=_.blocks[e].home,n=new en({w:t.w,h:t.h,r:e===`cta`?t.h/2-.01:.06,t:.016});return n.position.set(t.x,t.y,.032),q.add(n),n}),nn=on(6.4,`1440`),rn=on(4,`900`,{vertical:!0}),an=on(24*J,`24`,{size:.1});nn.position.set(0,2.3,0),rn.position.set(-3.56,0,0),an.position.set(-231*J,-176*J,.1),q.add(nn,rn,an);let ln=new ce({color:et(`#ff2a12`,3.4),transparent:!0}),un=new A(new c(.011,9,.002),ln),tr=new A(new c(14,.011,.002),ln),Z=new en({w:1,h:1,r:.02,t:.02,color:`#ffffff`}),nr=[0,1,2,3].map(()=>new A(new nt(.085,.085,.03,2,.01),R.chrome));q.add(un,tr,Z,...nr);let rr=(e,t,n)=>{let r=new I,i=new A(new nt(e,1,.09,3,.03),R.alu),a=new A(new nt(t,.055,n,4,.026),R.alu);return[i,a].forEach(e=>{e.castShadow=e.receiveShadow=!0}),r.add(i,a),r.fit=(e,t,r)=>{let o=Math.max(.02,e-t);i.scale.y=o,i.position.set(0,(e+t)/2,-r),a.position.set(0,t+.03,-r+n*.3)},r},ir=rr(.9,2.1,1.25),ar=rr(.5,1.15,1),or=rr(.22,.62,.66);_.add(ir),F.add(ar),L.add(or);let sr=[[_,`1440`],[F,`834`],[L,`390`]].map(([e,t])=>{let n=on(e.w,t,{size:.17});return e.add(n),n}),Q=X.map((e,t)=>H.build+.05+t*.125),cr=X.map((e,n)=>{let r=it(40+n);return{p:new t((r()-.5)*7,(r()-.2)*4,4.2+r()*2.4),rx:(r()-.5)*1.6,ry:(r()-.5)*2,rz:(r()-.5)*.9}}),lr=new Y(`#bcbfc2`),ur=new Y(`#0c1f9c`),dr=R.cobalt.color,ei=new Y(`#050608`),$=new t,ti=new t,ni=new k,ri=0,ii=-1.5;function ai(e){return e.portrait?{floor:-4.05,desktop:[0,2,-.9,1],tablet:[-1.5,-1.85,.8,1.06],phone:[1.85,-2.35,1.5,1.2],fit:[7,8.4]}:{floor:-2.86,desktop:[-1.25,.1,-.5,1],tablet:[2.95,-.8,.7,1.02],phone:[4.85,-1.26,1.5,1.05],fit:[10.6,5.6]}}let oi=e=>{let t=e.portrait?L:_,n=e.portrait?1.9:1,r=t.blocks.image.home;return{at:[r.x*n,r.y*n,.2+.03*n],fit:[r.w*n,r.h*n]}},si=e=>({at:[e.portrait?0:.65,e.portrait?-.05:-.25,0],fit:ai(e).fit});return{name:`brand-web`,scene:u,track:new ue([{t:0,at:[0,0,0],az:33,el:9,fit:[4.5,4.2],region:`right`,fov:24,stop:!0,tall:{region:`up`}},{t:1.35,at:[0,.25,0],az:47,el:13,fit:[8.8,5.2],region:`low`,fov:28,tall:{az:34,el:38,fit:[5.9,7]}},{t:H.grid-.2,at:[0,.25,0],az:41,el:12,fit:[8.6,5.2],region:`low`,fov:28,tall:{az:28,el:38,fit:[5.9,7]}},{t:H.grid+.65,at:[0,.05,0],az:-24,el:9,fit:[7.6,5.1],region:`right`,fov:28,tall:{fit:[7.4,5.2]}},{t:H.build+.1,at:[0,0,.4],az:-34,el:12,fit:[7.9,5.2],region:`right`,fov:28,tall:{fit:[7.4,5.2]}},{t:H.build+1.15,at:[0,0,0],az:-5,el:3,fit:[7.1,4.7],region:`right`,fov:28,tall:{fit:[6.8,4.6]}},e=>({t:H.devices+.55,...si(e),az:14,el:6,region:`low`,fov:28,tall:{az:10,el:6}}),e=>({t:H.devices+.82,...si(e),az:9,el:5,region:`low`,fov:28}),e=>({t:H.intoPhoto,at:[0,0,0],az:0,el:0,fit:e.portrait?[2.6,4.9]:[7,4.9],region:`center`}),e=>({t:H.set,...oi(e),az:0,el:0,cover:!0,region:`full`,stop:!0})]),finaleTrack:new ue([{t:H.outOfLens,at:[0,0,1.202],az:0,el:0,fit:[1.02,1.02],cover:!0,region:`full`,stop:!0},{t:H.outOfLens+.55,at:[0,0,.3],az:-14,el:4,fit:[3.9,3.9],region:`left`},{t:H.end,at:[0,0,0],az:-36,el:9,fit:[4.7,4.5],region:`left`,fov:24,stop:!0}]),update:function(e,{vp:t}){let n=e>H.outOfLens-.5,r=t.portrait,i=ai(t),a=n?0:V(e,.45,1.5),o=n?0:V(e,H.grid-.15,H.grid+.45);ri=a,S.forEach((t,r)=>{let i=r-2,a=n?1-V(e,H.outOfLens+.28+(4-r)*.09,H.outOfLens+.72+(4-r)*.09,G.inOut):0,s=n?0:V(e,.45+(4-r)*.035,1.35+(4-r)*.035),c=i*cn+i*s*1.42+a*(i-2)*2.2,l=0;if(r!==1){let i=n?0:V(e,H.grid-.2+(r?(4-r)*.03:0),H.grid+.42,G.in);l+=i*(r?11+r*1.6:-13),t.visible=i<1&&(n||e<H.build)}else c*=1-o;t.position.set(l,0,c);let u=n?0:V(e,.7+(4-r)*.05,1.35+(4-r)*.05,G.out);t.relief.scale.set(1,1,Math.max(.001,u)),t.relief.visible=u>.01;let d=n?0:x(e,.98+r*.05,1.24+r*.05,H.grid-.3,H.grid-.12,G.inOut),f=lt[r];f.visible=d>.01,f.position.set(f.x,1.16+.62*d,0)}),ne.position.z=n?0:1.1*(1-V(e,1.05,1.45,G.in));let s=n?0:V(e,H.grid-.15,H.grid+.5);O.material.color.copy(lr).lerp(ur,s),p.key.intensity=B(3.3,2.4,s),u.environmentIntensity=B(.5,.4,s),m.intensity=B(260,420,s);let{screen:c,screenMat:l,body:d,blocks:f}=_;c.setSize(B(3,6.4,o),B(3,4,o),B(sn,.05,o),B(.62,.12,o));let g=n?0:V(e,H.build+1,H.build+1.22);l.color.copy(dr).lerp(ei,g),l.metalness=B(.78,0,g),l.roughness=B(.4,.12,g),l.emissiveIntensity=dt*g,c.castShadow=!0,z.forEach((t,r)=>{let i=n?0:1-V(e,H.grid-.12+r*.02,H.grid+.12+r*.02,G.in);t.visible=i>.01,t.scale.set(1,1,Math.max(.001,i))});let P=!n&&e>H.grid-.1;if(q.visible=P&&e<H.devices+.3,q.visible){let t=H.grid+.35;for(let n=0;n<12;n++){let r=(85.66666666666666+n*115.33333333333333-720)*J,i=V(e,t+n*.025,t+.35+n*.025,G.out);ni.makeScale(91.33333333333333*J,Math.max(1e-4,4*i),1).setPosition(r,-2*(1-i),0),w.setMatrixAt(n,ni)}w.instanceMatrix.needsUpdate=!0,w.material.opacity=.1*(1-g),w.visible=g<1,tn.forEach((t,n)=>{t.trim(V(e,H.grid+.62+n*.045,H.grid+1+n*.045)),t.material.opacity=1-V(e,Q[n]+.322,Q[n]+.46+.15),t.material.opacity<=0&&(t.visible=!1)});let n=[H.build+.95,H.build+1.15];nn.set(x(e,H.grid+.42,H.grid+.75,...n)),rn.set(x(e,H.grid+.5,H.grid+.85,...n)),an.set(x(e,H.grid+.95,H.grid+1.1,H.build+.5,H.build+.7))}X.forEach((t,r)=>{let i=f[t],a=cr[r],o=n?0:V(e,Q[r],Q[r]+.46,G.expo);i.visible=P&&e>Q[r],i.visible&&(i.position.lerpVectors($.copy(i.home).add(a.p),i.home,o),i.position.z-=g*.0243,i.scale.z=B(1,.02,g),i.rotation.set(a.rx*(1-o),a.ry*(1-o),a.rz*(1-o)),i.castShadow=g<.9,i.flat(g>.5),(Array.isArray(i.material)?i.material[0]:i.material).userData.light?.(g))});let v=rt((e-Q[0])/.125,0,X.length-1),y=Math.min(X.length-2,Math.floor(v)),D=G.soft(v-y),U=f[X[y]],W=f[X[y+1]],Y=n?0:x(e,Q[0],Q[0]+.1,H.build+1,H.build+1.12);if(Y>.01){$.copy(Q[y]<e?U.position:U.home),ti.copy(Q[y+1]<e?W.position:W.home),$.lerp(ti,D);let t=B(U.home.w,W.home.w,D),n=B(U.home.h,W.home.h,D);Z.setSize(t+.05,n+.05),Z.position.copy($),Z.position.z+=.05,Z.material.opacity=Y,nr.forEach((e,r)=>e.position.set($.x+(r%2?1:-1)*(t/2+.025),$.y+(r>1?1:-1)*(n/2+.025),$.z+.05)),un.position.set(B(U.home.x-U.home.w/2,W.home.x-W.home.w/2,D),0,.034),tr.position.set(0,B(U.home.y+U.home.h/2,W.home.y+W.home.h/2,D),.034),ln.opacity=Y}Z.visible=un.visible=tr.visible=Y>.01,nr.forEach(e=>{e.visible=Y>.5});let T=n?0:V(e,H.devices,H.devices+.5),E=n?0:V(e,H.devices+.82,H.devices+1.08),b=n?0:V(e,H.devices+1.12,H.devices+1.36),h=n?0:V(e,H.build+.86,H.build+1.06,G.out);ii=n||e<H.build?-B(1.5,2.02,o):B(-2.02-.12*h,i.floor,V(e,H.devices-.22,H.devices+.3)),O.position.y=ii,d.visible=h>.01,d.scale.set(B(.975,1,h),B(.96,1,h),1);let k=r?L:_;for(let[t,a,o]of[[_,`desktop`,ir],[F,`tablet`,ar],[L,`phone`,or]]){let[s,c,l,u]=i[a],d=t===_,p={desktop:r?-1:0,tablet:r?-.3:.55,phone:r?.4:1.05}[a],m=t===k?.2:-.55,O=t===k?r?1.9:1:r?.45:.8;t.position.set(B(s*T,0,E),B(c*T,0,E),B(B(d?0:-.7,l,T)*(d?T:1),p,E)),t.position.z=B(t.position.z,m,b),t.scale.setScalar(B(B(d?1:.7,u,T),O,b)),t.rotation.x=d?0:-.1*T*(1-E),t.visible=d||T>.01&&(t===k||b<.98),d&&!n&&b>.98&&t!==k&&(t.visible=!1);let g=(ii-t.position.y)/t.scale.x,P=d?V(e,H.devices-.22,H.devices):T;o.visible=!n&&P>.02&&(d?b<.99:E<.6),o.scale.x=r&&d?.5:1,o.visible&&o.fit(d?-1.2:-t.H*.28,g,d?.22:.17),d||X.forEach((n,r)=>{let i=t.blocks[n],a=f[n].home,o=V(e,H.devices+.1+r*.03,H.devices+.52+r*.03),s=1/Math.max(.2,t.scale.x);$.set((a.x+_.position.x-t.position.x)*s,(a.y+_.position.y-t.position.y)*s,.4),i.position.lerpVectors($,i.home,o),i.position.z=i.home.z+Math.sin(o*Math.PI)*.7,i.setSize(B(a.w*s,i.home.w,o),B(a.h*s,i.home.h,o))})}sr.forEach((t,r)=>{let i=[_,F,L][r];t.position.set(0,i.H/2+.32,0),t.set(n?0:x(e,H.devices+.42+r*.06,H.devices+.68+r*.06,H.devices+.84,H.devices+.98))}),_.visible=!(r&&b>.98&&!n);let A=n?0:V(e,H.intoPhoto+.05,H.set-.03,G.soft);M.forEach(e=>{e.uniforms.k.value=A,e.uniforms.gain.value=B(.62,1,g)});let j=n?V(e,H.outOfLens+.1,H.outOfLens+.62,G.soft):1;ct.visible=n&&j<1,ot.uniforms.k.value=1,ot.uniforms.fade.value=1-j,C.glass.visible=!ct.visible||j>.4,p.aim(0,-.4,0,n?3.6:B(3.6,8.5,V(e,.3,1.1)))},look:function(e,t){let n=e>H.outOfLens-.5,r=!n&&e>H.grid,i=n||e<.5?.9:0;return{sun:p.key,mirror:ii,ao:1.15,aoRadius:.7,exposure:1,focus:Math.max(.05,t.dist-i*(1-(n?1-V(e,H.outOfLens,H.outOfLens+.5):0))),blur:r?B(.016,.006,V(e,H.build+1,H.devices))*(1-V(e,H.intoPhoto-.1,H.intoPhoto+.2)):n?.05*V(e,H.outOfLens+.3,H.end):B(.045,.01,ri)}},portals:[...M,ot],shadows:p.key.shadow}}var Z=new Set([`day`,`gold`]);async function e(e){let t=document.querySelector(`#stage canvas`),n=null;try{n=new W({canvas:t,antialias:!1,powerPreference:`high-performance`,depth:!1,stencil:!1})}catch{}if(!n)return null;let r=matchMedia(`(pointer: coarse)`).matches;(function(e){U.shadowmap_pars_fragment=U.shadowmap_pars_fragment.replaceAll(`SHADOW_TAPS`,String(e))})(r?8:16),n.outputColorSpace=L,n.shadowMap.enabled=!0,n.shadowMap.type=1,v(n.capabilities.getMaxAnisotropy());let o=new an(n,r?{taps:8,bokeh:20,samples:2,mirror:0}:{taps:16,bokeh:44,samples:4,mirror:.5}),s={w:1,h:1,aspect:1,portrait:!1,dpr:1},c=e=>new p(2,2,{type:F,depthBuffer:!1,...e}),l=c(),d=c(),f={generateMipmaps:!0,minFilter:_},g={studio:c(f),site:c(f)};await Promise.race([Promise.all([500,650,700].map(e=>document.fonts.load(`${e} 40px ${m}`,`Aa`))),new Promise(e=>setTimeout(e,2500))]),b();let P=e=>Promise.all([...e.scans.map(nr),...e.props.map(re),...e.lights.map(e=>i(e,n,Z.has(e)))]);await P(at.web),e(.85);let y=a.studio.env,D={env:y,lights:a,shots:ct(n),stills:g,vp:s,coarse:r,lab:o,mask:null},S=``,Y=()=>{D.mask&&S!==C.key&&(S=C.key,ot(n,y,D.mask))},T={web:tr(D),search:null,studio:null,factory:null,social:null,custom:null},E=new tt,h={vp:s,time:0,intro:0},k={x:0,y:0};function A(e,t,n){e.update(t,h);let r=e.finaleTrack&&t>H.outOfLens-.5?e.finaleTrack:e.track,i=r.apply(t,s,k);e.late?.(i,t,h);for(let t of e.billboards||[])t.visible&&(t.parent.getWorldQuaternion(E).invert(),t.quaternion.copy(E.multiply(i.quaternion)));let a={...rn,...e.look(t,r,h)};for(let t of e.portals||[])t.uniforms.undo.value.set(1/(a.exposure*a.white.r),1/(a.exposure*a.white.g),1/(a.exposure*a.white.b));o.develop(e.scene,i,a,n)}function j(e){for(let t of Object.values(T))for(let n of t?.portals||[])n.uniforms.tex.value=e||n.poster||g.studio.texture,n.uniforms.res.value.set(s.pw,s.ph),n.uniforms.view.value=e?s.aspect:s.posterAspect||s.aspect}return{renderer:n,canvas:t,lab:o,vp:s,coarse:r,sets:T,frame:h,look:k,pointer:{x:0,y:0},stills:g,main:l,live:d,render:function(e){let{set:t,through:n}=e<H.map-.2?{set:T.web}:e<H.fill+.3?{set:T.search}:e<H.set?{set:T.web,through:e>H.intoPhoto-.05?T.studio:null}:e<H.factory?{set:T.studio,through:e>H.intoLens+.15?T.factory:null}:e<H.social-.3?{set:T.factory}:e<H.land?{set:T.social,through:e>H.intoPhone-.05?T.custom:null}:e<H.outOfLens?{set:T.custom}:{set:T.web,through:e<H.outOfLens+.64?T.custom:null};t&&(n&&A(n,e,d),j(n?d.texture:null),A(t,e,l),o.print(l,h.held?0:Math.floor(h.time*24)%97))},posters:function(){s.posterAspect=s.aspect,j(null),h.poster=!0;let e={...k};k.x=k.y=0,T.studio&&A(T.studio,H.set,g.studio),T.custom&&A(T.custom,H.land+.45,g.site),Object.assign(k,e),h.poster=!1},aim:j,shoot:A,target:c,gather:P,ctx:D,stock:async function(){let[e]=await Promise.all([O(`chair-leather`),re(`chair`),nr(`plaster`)]);return()=>{D.mask=e,Y()}},repaint:()=>{u(),Y()}}}export{e as boot};