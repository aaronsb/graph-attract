var Zu=Object.defineProperty;var v0=t=>e=>{var a=t[e];if(a)return a();throw new Error("Module not found in bundle: "+e)};var Y=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(o){throw a=[o],o}};var Jt=(t,e)=>{for(var a in e)Zu(t,a,{get:e[a],enumerable:!0})};var ds,pi=Y(()=>{ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});import{BufferGeometry as Ju,Float32BufferAttribute as g0,OrthographicCamera as ep,Mesh as tp}from"./vendor/three-0.187.0/three.module.js";var Nt,ap,mi,op,Ut,Na=Y(()=>{Nt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ap=new ep(-1,1,1,-1,0,1),mi=class extends Ju{constructor(){super(),this.setAttribute("position",new g0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new g0([0,2,0,0,2,0],2))}},op=new mi,Ut=class{constructor(e){this._mesh=new tp(op,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ap)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});import{ShaderMaterial as x0,UniformsUtils as sp}from"./vendor/three-0.187.0/three.module.js";var fs,vi=Y(()=>{Na();fs=class extends Nt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof x0?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sp.clone(e.uniforms),this.material=new x0({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ut(this.material)}render(e,a,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Ks,Hr,w0=Y(()=>{Na();Ks=class extends Nt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,o){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let n,i;this.inverse?(n=0,i=1):(n=1,i=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),r.buffers.stencil.setClear(i),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hr=class extends Nt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});import{HalfFloatType as rp,NoBlending as np,Timer as ip,Vector2 as b0,WebGLRenderTarget as lp}from"./vendor/three-0.187.0/three.module.js";var Dr,y0=Y(()=>{pi();vi();w0();Dr=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let o=e.getSize(new b0);this._width=o.width,this._height=o.height,a=new lp(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rp}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fs(ds),this.copyPass.material.blending=np,this.timer=new ip}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),o=!1;for(let s=0,r=this.passes.length;s<r;s++){let n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let i=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}Ks!==void 0&&(n instanceof Ks?o=!0:n instanceof Hr&&(o=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new b0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});import{Color as cp}from"./vendor/three-0.187.0/three.module.js";var S0,E0=Y(()=>{S0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new cp(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});import{AdditiveBlending as hp,Color as _0,HalfFloatType as gi,MeshBasicMaterial as dp,ShaderMaterial as zr,UniformsUtils as T0,Vector2 as go,Vector3 as Xs,WebGLRenderTarget as xi}from"./vendor/three-0.187.0/three.module.js";var us,R0=Y(()=>{Na();pi();E0();us=class t extends Nt{constructor(e,a=1,o,s){super(),this.strength=a,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new go(e.x,e.y):new go(256,256),this.clearColor=new _0(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(r,n,{type:gi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new xi(r,n,{type:gi,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new xi(r,n,{type:gi,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),n=Math.round(n/2)}let i=S0;this.highPassUniforms=T0.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zr({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new go(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Xs(1,1,1),new Xs(1,1,1),new Xs(1,1,1),new Xs(1,1,1),new Xs(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=T0.clone(ds.uniforms),this.blendMaterial=new zr({uniforms:this.copyUniforms,vertexShader:ds.vertexShader,fragmentShader:ds.fragmentShader,premultipliedAlpha:!0,blending:hp,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _0,this._oldClearAlpha=1,this._basic=new dp,this._fsQuad=new Ut(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let o=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new go(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,a,o,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let i=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),i=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let a=[],o=e/3;for(let n=0;n<e;n++)a.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let s=[],r=[];for(let n=1;n<e;n+=2){let i=a[n],l=n+1<e?a[n+1]:0,h=i+l;s.push((n*i+(n+1)*l)/h),r.push(h)}return new zr({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new go(.5,.5)},direction:{value:new go(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new zr({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};us.BlurDirectionX=new go(1,0);us.BlurDirectionY=new go(0,1)});var Ys,A0=Y(()=>{Ys={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});import{ColorManagement as fp,RawShaderMaterial as up,UniformsUtils as pp,LinearToneMapping as mp,ReinhardToneMapping as vp,CineonToneMapping as gp,AgXToneMapping as xp,ACESFilmicToneMapping as wp,NeutralToneMapping as bp,CustomToneMapping as yp,SRGBTransfer as Sp}from"./vendor/three-0.187.0/three.module.js";var Pr,M0=Y(()=>{Na();A0();Pr=class extends Nt{constructor(){super(),this.isOutputPass=!0,this.uniforms=pp.clone(Ys.uniforms),this.material=new up({name:Ys.name,uniforms:this.uniforms,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader}),this._fsQuad=new Ut(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},fp.getTransfer(this._outputColorSpace)===Sp&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});import*as fa from"./vendor/three-0.187.0/three.module.js";var Qs,Wa,Ja,N,C0,Zs,Mt=Y(()=>{Qs=20,Wa={lat:36.42,lon:-121.915},Ja=new Date("2026-12-22T00:21:00Z"),N={uTime:{value:0},uSunDir:{value:new fa.Vector3(-.82,.096,.56).normalize()},uSunColor:{value:new fa.Color(Qs*.5,Qs*.32,Qs*.16)},uPreExposure:{value:1},uSkyCube:{value:null},uCloudShadowMap:{value:null},uCloudShadowMatrix:{value:new fa.Matrix4},uHeightMap:{value:null},uHeightBounds:{value:new fa.Vector4(0,0,1,1)},uMoonDir:{value:new fa.Vector3(.29,.32,-.9).normalize()},uMoonSunDir:{value:new fa.Vector3(-.82,.096,.56).normalize()},uMoonPhase:{value:new fa.Vector4(.94,.5,.0048,0)},uMoonFrame:{value:new fa.Matrix3},uMoonRadiance:{value:0},uMoonMean:{value:0}},C0=6e4,Zs=.3});import*as ea from"./vendor/three-0.187.0/three.module.js";var eo,xo,F0,H0,Ep,_p,Tp,Rp,k0,L0,Ap,Mp,Cp,kp,Nr,D0=Y(()=>{Na();Mt();eo=64,xo=36,F0=-16,H0=32,Ep=6400,_p=.3,Tp=-2.5,Rp=1,k0=[3,5.5],L0=[.04,.12],Ap=.75,Mp=.25,Cp=2.5,kp={uniforms:{tDiffuse:{value:null},uTexel:{value:new ea.Vector2}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform vec2 uTexel;   // size of one grid cell in uv
    varying vec2 vUv;
    void main() {
      // Average log luminance over a 4x4 pattern inside this grid cell.
      float acc = 0.0;
      for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
        vec2 o = (vec2(float(i), float(j)) + 0.5) / 4.0 - 0.5;
        vec3 c = texture2D(tDiffuse, vUv + o * uTexel).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        acc += log2(clamp(l, 1e-5, 6e4));
      }
      float v = clamp((acc / 16.0 - ${F0.toFixed(1)}) / ${H0.toFixed(1)}, 0.0, 1.0);
      // Two-byte fixed point in R (high) and G (low).
      float hi = floor(v * 255.0) / 255.0;
      float lo = fract(v * 255.0);
      gl_FragColor = vec4(hi, lo, 0.0, 1.0);
    }`},Nr=class extends Nt{constructor(e,a={}){super(),this.needsSwap=!1,this.renderer=e,this.enabled=!0,this.key=a.key??.11,this.compensation=a.compensation??0,this.tauUp=a.tauUp??1.2,this.tauDown=a.tauDown??.6,this.minExposure=.02,this.maxExposure=1e7,this.absExposure=null,this.follower=null,this.glare=0,this.adaptLuminance=1e3,this._readPre=1,this._lastSet=null,this.target=new ea.WebGLRenderTarget(eo,xo,{type:ea.UnsignedByteType,depthBuffer:!1}),this.quad=new Ut(new ea.ShaderMaterial(kp)),this.pixels=new Uint8Array(eo*xo*4),this.weights=this._meterWeights(),this.average=null,this.pending=!1,this.frame=0,this.lastTime=performance.now()}_meterWeights(){let e=new Float32Array(eo*xo);for(let a=0;a<xo;a++)for(let o=0;o<eo;o++){let s=(o+.5)/eo-.5,r=(a+.5)/xo,n=Math.exp(-(s*s)/.18),i=r<.66?1:1-.7*(r-.66)/.34;e[a*eo+o]=n*i}return e}reset(){this.average=null,this.absExposure=null,this.follower=null}render(e,a,o){let s=performance.now(),r=Math.min(.25,(s-this.lastTime)/1e3);if(this.lastTime=s,!this.pending&&this.frame++%3===0){let n=this.quad.material;n.uniforms.tDiffuse.value=o.texture,n.uniforms.uTexel.value.set(1/eo,1/xo),e.setRenderTarget(this.target),this.quad.render(e),this.pending=!0;let i=N.uPreExposure.value;e.readRenderTargetPixelsAsync(this.target,0,0,eo,xo,this.pixels).then(()=>{this._readPre=i,this._ingest()}).catch(()=>{}).finally(()=>{this.pending=!1})}if(this.average!=null){let n=N.uPreExposure.value;(this.absExposure==null||e.toneMappingExposure!==this._lastSet)&&(this.absExposure=this.follower=e.toneMappingExposure*n);let i=this.average/this._readPre;this.adaptLuminance=i*Ep;let l=ea.MathUtils.smoothstep(Math.log10(Math.max(this.adaptLuminance,1e-9)),Tp,Rp),h=this.key*ea.MathUtils.lerp(_p,1,l),c=2**(-Ap*ea.MathUtils.smoothstep(this.glare,L0[0],L0[1])),d=ea.MathUtils.clamp(h*2**this.compensation*c/i,this.minExposure,this.maxExposure),f=this.absExposure,u=d>f?this.tauUp:this.tauDown,p=this._snap,m=p?1:1-Math.exp(-r/u);this._snap=!1,this.absExposure=Math.exp(Math.log(f)+(Math.log(d)-Math.log(f))*m);let v=p?1:1-Math.exp(-r/Cp);this.follower=Math.exp(Math.log(this.follower)+(Math.log(this.absExposure)-Math.log(this.follower))*v);let x=Mp*Math.min(0,Math.log(this.absExposure)-Math.log(this.follower)),g=ea.MathUtils.clamp(this.absExposure*Math.exp(x),this.minExposure,this.maxExposure);e.toneMappingExposure=this._lastSet=g/n}}_ingest(){let e=this.pixels,a=this.weights,o=new Float32Array(eo*xo);for(let d=0;d<o.length;d++)o[d]=(e[4*d]+e[4*d+1]/255)/255*H0+F0;let s=Float32Array.from(o).sort(),r=s[Math.floor(s.length*.97)],n=0,i=0;for(let d=0;d<o.length;d++){let f=Math.min(o[d],r);n+=f*a[d],i+=a[d]}let l=this.average==null,h=n/i;this.average=2**h;let c=0;for(let d=0;d<o.length;d++)c+=a[d]*ea.MathUtils.smoothstep(o[d]-h,k0[0],k0[1]);this.glare=c/i,l&&(this._snap=!0)}setSize(){}dispose(){this.target.dispose(),this.quad.dispose()}}});import*as Gr from"./vendor/three-0.187.0/three.module.js";var Lp,Fp,Hp,Dp,Wr,z0=Y(()=>{Na();Lp=.65,Fp=.5,Hp=-2.5,Dp={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // Scotopic luminance, normalised so white keeps its luminance.
      float rod = dot(c, vec3(0.02, 0.45, 0.53));
      // A cool cast of luminance 1.
      vec3 tint = vec3(0.86, 0.98, 1.22) / dot(vec3(0.86, 0.98, 1.22), vec3(0.2126, 0.7152, 0.0722));
      gl_FragColor = vec4(mix(c, rod * tint, uStrength), 1.0);
    }`},Wr=class extends Nt{constructor(e){super(),this.autoExposure=e,this.quad=new Ut(new Gr.ShaderMaterial(Dp)),this.enabled=!1}update(){let e=Math.max(this.autoExposure.enabled?this.autoExposure.adaptLuminance:1e3,1e-9),a=Lp*(1-Gr.MathUtils.smoothstep(Math.log10(e),Hp,Fp));this.quad.material.uniforms.uStrength.value=a,this.enabled=a>.003}render(e,a,o){this.quad.material.uniforms.tDiffuse.value=o.texture,e.setRenderTarget(this.renderToScreen?null:a),this.quad.render(e)}dispose(){this.quad.dispose(),this.quad.material.dispose()}}});import{Vector2 as zp}from"./vendor/three-0.187.0/three.module.js";var wi,P0=Y(()=>{wi={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new zp(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`}});import*as N0 from"./vendor/three-0.187.0/three.module.js";function Np(){let t=wi.fragmentShader,e=(a,o,s)=>{a.test(t)?t=t.replace(a,o):console.warn(`fxaa: FXAAShader changed; ${s} stays at three's default`)};return e(/float\s+_SubpixelBlending\s*=\s*[0-9.]+\s*;/,"uniform float _SubpixelBlending;","subpixel blending"),e(/#define EDGE_STEP_COUNT 6\s*#define EDGE_GUESS 8\.0\s*#define EDGE_STEPS [^\n]*/,`#define EDGE_STEP_COUNT 10
#define EDGE_GUESS 12.0
#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0`,"the edge search"),{name:"FXAA",uniforms:{tDiffuse:{value:null},resolution:{value:new N0.Vector2(1/1024,1/512)},_SubpixelBlending:{value:.5}},vertexShader:wi.vertexShader,fragmentShader:Pp+t}}var Pp,Br,W0=Y(()=>{P0();vi();Pp=`
precision highp float;
precision highp int;
precision highp sampler2D;
`;Br=class extends fs{constructor({subpixel:e=.5}={}){super(Np()),this.material.name="fxaa",this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}get subpixel(){return this.uniforms._SubpixelBlending?.value??1}set subpixel(e){this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}setSize(e,a){this.uniforms.resolution.value.set(1/e,1/a)}}});function G0(t){let e=Gp(t),a=new Map,o=(u,p)=>{a.has(u)||a.set(u,[]),a.get(u).push(p)},s=e.replace(/\\\r?\n/g," ").split(`
`),r=[];for(let u of s){let p=/^\s*#\s*define\s+([A-Za-z_]\w*)(\([^)]*\))?\s*(.*)$/.exec(u);p&&o(p[1],p[3]),/^\s*#/.test(u)||r.push(u)}let n=r.join(`
`),i=0,l=-1,h=null;for(let u=0;u<n.length;u++){let p=n[u];if(p==="{"){if(i===0){let m=n.slice(Math.max(0,u-400),u),v=/([A-Za-z_]\w*)\s*\([^(){};]*\)\s*$/.exec(m);h=v?v[1]:null,l=u}i++}else p==="}"&&(i--,i===0&&h&&(o(h,n.slice(l,u+1)),h=null))}let c=new Set(["main"]),d=["main"],f="";for(;d.length;)for(let u of a.get(d.pop())||[]){f+=`${u}
`;for(let p of u.match(/[A-Za-z_]\w*/g)||[])a.has(p)&&!c.has(p)&&(c.add(p),d.push(p))}return f}function Bp(t,e,a,o){let s=a.program,r=t.getProgramParameter(s,t.ACTIVE_UNIFORMS),n=G0(t.getShaderSource(a.vertexShader)||""),i=G0(t.getShaderSource(a.fragmentShader)||""),l=[],h=0,c=0,d=0;for(let f=0;f<r;f++){let u=t.getActiveUniform(s,f),p=e.get(u.type);if(!p)continue;let m=u.name.replace(/\[0\]$/,""),v=m.split(".").pop().replace(/\[\d+\]/g,""),x=new RegExp(`\\b${v}\\b`),g=[];x.test(n)&&g.push("vertex"),(x.test(i)||!g.length)&&g.push("fragment"),l.push({name:m,type:p,size:u.size,stages:g}),d+=u.size,g.includes("vertex")&&(h+=u.size),g.includes("fragment")&&(c+=u.size)}return l.sort((f,u)=>f.name.localeCompare(u.name)),{name:o||a.name||"(unnamed)",id:a.id,total:d,vertex:h,fragment:c,samplers:l}}function B0(t,e=new Map,a=[]){let o=t.getContext(),s=new Map;for(let[l,h]of a){let c=h&&t.properties.get(h).programs;if(!c)continue;let d=`${l.name||l.type} / ${h.name||h.type}`;for(let f of c.values())s.has(f)||s.set(f,d)}let r=new Map;for(let l of Wp)o[l]!==void 0&&r.set(o[l],l);for(let l of t.info.programs)!l.program||e.has(l.cacheKey)||o.getProgramParameter(l.program,o.LINK_STATUS)&&e.set(l.cacheKey,Bp(o,r,l,s.get(l)));let n=[...e.values()].sort((l,h)=>h.total-l.total||h.fragment-l.fragment||l.name.localeCompare(h.name)),i={total:0,vertex:0,fragment:0};for(let l of n)for(let h in i)i[h]=Math.max(i[h],l[h]);return{programs:n,max:i,limits:{fragment:o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),vertex:o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),combined:o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS)}}}var Wp,Gp,O0=Y(()=>{Wp=["SAMPLER_2D","SAMPLER_3D","SAMPLER_CUBE","SAMPLER_2D_SHADOW","SAMPLER_2D_ARRAY","SAMPLER_2D_ARRAY_SHADOW","SAMPLER_CUBE_SHADOW","INT_SAMPLER_2D","INT_SAMPLER_3D","INT_SAMPLER_CUBE","INT_SAMPLER_2D_ARRAY","UNSIGNED_INT_SAMPLER_2D","UNSIGNED_INT_SAMPLER_3D","UNSIGNED_INT_SAMPLER_CUBE","UNSIGNED_INT_SAMPLER_2D_ARRAY"],Gp=t=>t.replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g,"")});import*as Je from"./vendor/three-0.187.0/three.module.js";var Op,wo,U0,bi,Ct,Ga=Y(()=>{Op=1024,wo=`
#ifndef BEACH_DATA_ATLAS
#define BEACH_DATA_ATLAS
uniform highp sampler2D uDataAtlas;   // RGBA32F, texelFetch only (src/lib/dataAtlas.js)
// The row is exact: the width is a power of two and i < 2^24.
vec4 da_texel(int i) {
  int w = textureSize(uDataAtlas, 0).x, y = int(float(i) / float(w));
  return texelFetch(uDataAtlas, ivec2(i - y * w, y), 0);
}
vec4 da_block(ivec4 region, ivec2 ij) { return texelFetch(uDataAtlas, region.xy + ij, 0); }
#endif
`,U0=new Je.DataTexture(new Float32Array(4),1,1,Je.RGBAFormat,Je.FloatType);U0.needsUpdate=!0;bi=class{constructor(){this.uniform={value:U0},this.tables=[],this.texels=0,this.blocks=new Map,this.rt=null,this.width=0,this.height=0,this.layoutDirty=!0,this.staticDirty=!0}addTable(e){if(!(e instanceof Float32Array)||e.length%4)throw new Error("dataAtlas.addTable: RGBA Float32Array expected");let a=this.texels,o=e.length/4;return this.tables.push({data:e,base:a,texels:o}),this.texels+=o,this.layoutDirty=this.staticDirty=!0,a}block(e,a,o){let s=this.blocks.get(e);return s||(s={w:0,h:0,region:new Je.Vector4},this.blocks.set(e,s)),(s.w!==a||s.h!==o)&&(s.w=a,s.h=o,this.layoutDirty=!0),s.region}_layout(e){let a=Math.ceil(this.texels/e),o=0,s=0;for(let r of this.blocks.values())o+r.w>e&&(a+=s,o=0,s=0),r.region.set(o,a,r.w,r.h),o+=r.w,s=Math.max(s,r.h);return Math.max(1,a+s)}update(e){if(this.layoutDirty){let a=Op;for(let s of this.blocks.values())for(;a<s.w;)a*=2;a=Math.max(a,this.width);let o=this._layout(a);if(this.layoutDirty=!1,o>this.height||a!==this.width){let s=this.width===a?this.rt:null,r=this.height;s||this.rt?.dispose(),this.width=a,this.height=o+64,this.rt=new Je.WebGLRenderTarget(a,this.height,{type:Je.FloatType,format:Je.RGBAFormat,depthBuffer:!1,generateMipmaps:!1,minFilter:Je.NearestFilter,magFilter:Je.NearestFilter,wrapS:Je.ClampToEdgeWrapping,wrapT:Je.ClampToEdgeWrapping}),this.rt.texture.name="data-atlas",e.initRenderTarget(this.rt),s?(e.copyTextureToTexture(s.texture,this.rt.texture,new Je.Box2(new Je.Vector2(0,0),new Je.Vector2(a,r)),new Je.Vector2(0,0)),s.dispose()):this.staticDirty=!0,this.uniform.value=this.rt.texture}}if(this.staticDirty&&this.rt){let a=this.width,o=Math.ceil(this.texels/a);if(o){let s=new Float32Array(a*o*4);for(let n of this.tables)s.set(n.data,n.base*4);let r=new Je.DataTexture(s,a,o,Je.RGBAFormat,Je.FloatType);e.copyTextureToTexture(r,this.rt.texture,null,new Je.Vector2(0,0))}this.staticDirty=!1}}copy(e,a,o){this.update(e),e.copyTextureToTexture(a,this.rt.texture,new Je.Box2(new Je.Vector2(0,0),new Je.Vector2(o.z,o.w)),new Je.Vector2(o.x,o.y))}draw(e,a,o,s){this.update(e);let r=e.getRenderTarget();this.rt.viewport.set(s.x,s.y,s.z,s.w),this.rt.scissor.set(s.x,s.y,s.z,s.w),this.rt.scissorTest=!0,e.setRenderTarget(this.rt),e.render(a,o),e.setRenderTarget(r)}},Ct=new bi});function Js(t,e,a){let s=(t.getTime()/864e5+24405875e-1-2451545)/36525,r=(280.46646+s*(36000.76983+3032e-7*s))%360,n=357.52911+s*(35999.05029-1537e-7*s),i=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(n*je)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*n*je)*(.019993-101e-6*s)+Math.sin(3*n*je)*289e-6,h=r+l,c=125.04-1934.136*s,d=h-.00569-.00478*Math.sin(c*je),u=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(c*je),p=Math.asin(Math.sin(u*je)*Math.sin(d*je))/je,m=Math.tan(u/2*je)**2,v=4/je*(m*Math.sin(2*r*je)-2*i*Math.sin(n*je)+4*i*m*Math.sin(n*je)*Math.cos(2*r*je)-.5*m*m*Math.sin(4*r*je)-1.25*i*i*Math.sin(2*n*je)),g=(t.getUTCHours()*60+t.getUTCMinutes()+t.getUTCSeconds()/60+v+4*a+1440)%1440,b=g/4<0?g/4+180:g/4-180,S=Math.sin(e*je)*Math.sin(p*je)+Math.cos(e*je)*Math.cos(p*je)*Math.cos(b*je),w=Math.acos(Math.min(1,Math.max(-1,S)))/je,y=Math.acos(Math.min(1,Math.max(-1,(Math.sin(e*je)*S-Math.sin(p*je))/(Math.cos(e*je)*Math.sin(w*je)))))/je;return y=b>0?(y+180)%360:(540-y)%360,{elevation:90-w,azimuth:y}}function $0(t,e,a){let o=t*je,s=e*je;return a.set(Math.cos(o)*Math.sin(s),Math.sin(o),-Math.cos(o)*Math.cos(s)),a}function qp(t){let e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1855835023689734e-21-t/65194e3))),a=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),o=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),s=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),r=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),n=119.75+131.849*t,i=53.09+479264.29*t,l=313.45+481266.484*t,h=1-t*(.002516+74e-7*t),c=[1,h,h*h],d=0,f=0,u=0;for(let[p,m,v,x,g,b]of Up){let S=ze(p*a+m*o+v*s+x*r),w=c[Math.abs(m)];d+=g*w*Math.sin(S),f+=b*w*Math.cos(S)}for(let[p,m,v,x,g]of Ip)u+=g*c[Math.abs(m)]*Math.sin(ze(p*a+m*o+v*s+x*r));return d+=3958*Math.sin(ze(n))+1962*Math.sin(ze(e-r))+318*Math.sin(ze(i)),u+=-2235*Math.sin(ze(e))+382*Math.sin(ze(l))+175*Math.sin(ze(n-r))+175*Math.sin(ze(n+r))+127*Math.sin(ze(e-s))-115*Math.sin(ze(e+s)),{lambda:e+d/1e6,beta:u/1e6,dist:385000.56+f/1e3}}function $p(t){let e=280.46646+t*(36000.76983+3032e-7*t),a=357.52911+t*(35999.05029-1537e-7*t),o=.016708634-t*(42037e-9+1267e-10*t),s=Math.sin(ze(a))*(1.914602-t*(.004817+14e-6*t))+Math.sin(ze(2*a))*(.019993-101e-6*t)+Math.sin(ze(3*a))*289e-6,r=a+s,n=1.000001018*(1-o*o)/(1+o*Math.cos(ze(r)));return{lambda:e+s,beta:0,dist:n}}function q0(t,e,a){let o=ze(t),s=ze(e),r=ze(a),n=Math.cos(s)*Math.cos(o),i=Math.cos(s)*Math.sin(o),l=Math.sin(s);return[n,i*Math.cos(r)-l*Math.sin(r),i*Math.sin(r)+l*Math.cos(r)]}function j0(t,e,a){let o=t.getTime()/864e5+24405875e-1,s=(o+I0/86400-2451545)/36525,r=125.04452-1934.136261*s,n=280.4665+36000.7698*s,i=218.3165+481267.8813*s,l=(-17.2*Math.sin(ze(r))-1.32*Math.sin(ze(2*n))-.23*Math.sin(ze(2*i))+.21*Math.sin(ze(2*r)))/3600,h=(9.2*Math.cos(ze(r))+.57*Math.cos(ze(2*n))+.1*Math.cos(ze(2*i))-.09*Math.cos(ze(2*r)))/3600,d=23+26/60+(21.448-s*(46.815+s*(59e-5-.001813*s)))/3600+h,f=qp(s),u=to(q0(f.lambda+l,f.beta,d),f.dist),p=$p(s),m=to(q0(p.lambda+l-20.4898/3600/p.dist,0,d),p.dist*V0),x=280.46061837+360.98564736629*(o-2451545)+(387933e-9-s/3871e4)*s*s,g=ze(yi(x+l*Math.cos(ze(d))+a)),b=ze(e),S=Math.atan(.99664719*Math.tan(b)),w=.99664719*Math.sin(S),y=Math.cos(S),T=[Si*y*Math.cos(g),Si*y*Math.sin(g),Si*w],E=yo(u,T),_=Math.hypot(...E),R=yo(m,T),L=Math.sin(g),H=Math.cos(g),W=Math.sin(b),U=Math.cos(b),P=Le=>{let Ye=-L*Le[0]+H*Le[1],Qe=-W*H*Le[0]-W*L*Le[1]+U*Le[2],mt=U*H*Le[0]+U*L*Le[1]+W*Le[2];return[Ye,mt,-Qe]},Z=Bo(P(E)),B=Math.asin(Z[1])/je,j=yi(Math.atan2(Z[0],-Z[2])/je),se=Math.max(B,-1.5),ye=1.02/Math.tan(ze(se+10.3/(se+5.11)))/60,ve=B+(B>-1.5?ye:0),M=Bo(yo(R,E)),z=Bo(to(E,-1)),C=Math.max(-1,Math.min(1,bo(M,z))),V=Math.acos(C)/je,I=Bo(E),O=Bo(yo([0,0,1],to(I,I[2]))),F=Ei(O,I),A=Le=>yi(Math.atan2(bo(Le,F),bo(Le,O))/je),k=A(yo(M,to(I,bo(M,I)))),K=o+I0/86400-2451545,X=[125.045-.0529921*K,250.089-.1059842*K,260.008+13.0120009*K,176.625+13.3407154*K,357.529+.9856003*K,311.589+26.4057084*K,134.963+13.064993*K,276.617+.3287146*K,34.226+1.7484877*K,15.134-.1589763*K,119.743+.0036096*K,239.961+.1643573*K,25.053+12.9590088*K].map(Le=>ze(Le)),[ne,ae,ce,we,ue,Te,ge,be,q,J,Re,Ie,Me]=X,de=Math.sin,Se=Math.cos,it=269.9949+.0031*s-3.8787*de(ne)-.1204*de(ae)+.07*de(ce)-.0172*de(we)+.0072*de(Te)-.0052*de(J)+.0043*de(Me),zt=66.5392+.013*s+1.5419*Se(ne)+.0239*Se(ae)-.0278*Se(ce)+.0068*Se(we)-.0029*Se(Te)+9e-4*Se(ge)+8e-4*Se(J)-9e-4*Se(Me),ia=38.3213+13.17635815*K-14e-13*K*K+3.561*de(ne)+.1208*de(ae)-.0642*de(ce)+.0158*de(we)+.0252*de(ue)-.0066*de(Te)-.0047*de(ge)-.0046*de(be)+.0028*de(q)+.0052*de(J)+.004*de(Re)+.0019*de(Ie)-.0044*de(Me),Qt=[Se(ze(zt))*Se(ze(it)),Se(ze(zt))*de(ze(it)),de(ze(zt))],la=[-de(ze(it)),Se(ze(it)),0],D=ze(ia),$=yo(to(la,Se(D)),to(Ei(la,Qt),de(D))),te=ze((2306.2181*s+.30188*s*s+.017998*s**3)/3600),re=ze((2306.2181*s+1.09468*s*s+.018203*s**3)/3600),pe=ze((2004.3109*s-.42665*s*s-.041833*s**3)/3600),ke=Le=>{let Ye=Se(te)*Le[0]-de(te)*Le[1],Qe=de(te)*Le[0]+Se(te)*Le[1],mt=Le[2],Gt=Se(pe)*Ye-de(pe)*mt,Xa=de(pe)*Ye+Se(pe)*mt;return Ye=Gt,mt=Xa,[Se(re)*Ye-de(re)*Qe,de(re)*Ye+Se(re)*Qe,mt]},Fe=Bo(ke(Qt)),fe=Bo(ke($)),Q=Ei(Fe,fe),ee=Math.asin(bo(z,Fe))/je,xe=Math.atan2(bo(z,Q),bo(z,fe))/je,Ee=A(yo(Fe,to(I,bo(Fe,I)))),me=ze(ve),$e=ze(j);return{elevation:ve,azimuth:j,distanceKm:_,illumination:(1+C)/2,phaseAngle:V,brightLimbAngle:k,poleAngle:Ee,subObserverLon:xe,subObserverLat:ee,angularRadius:Math.asin(Vp/_),sunDistanceAu:Math.hypot(...yo(m,u))/V0,dir:[Math.cos(me)*Math.sin($e),Math.sin(me),-Math.cos(me)*Math.cos($e)],sunDir:P(M),frame:[P(fe),P(Q),P(Fe)]}}var je,I0,ze,yi,Up,Ip,Vp,Si,V0,bo,Ei,to,yo,Bo,Or=Y(()=>{je=Math.PI/180;I0=69.2,ze=t=>t*je,yi=t=>(t%360+360)%360,Up=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]],Ip=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]],Vp=1737.4,Si=6378.14,V0=1495978707e-1;bo=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Ei=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],to=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],yo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Bo=t=>to(t,1/Math.hypot(t[0],t[1],t[2]))});function Kt(t,e,a){let o=Math.imul(t+65536,2376512323)^Math.imul(e+65536,3625334849)^Math.imul(a+65536,3407524639);return o=Math.imul(o^o>>>13,2246822507),o^=o>>>16,(o>>>0)/4294967296}function Ur(t,e){return Kt(t,e,0)}function Be(t,e){let a=Math.floor(t),o=Math.floor(e),s=t-a,r=e-o,n=er(s),i=er(r),l=Ur(a,o),h=Ur(a+1,o),c=Ur(a,o+1),d=Ur(a+1,o+1);return l+(h-l)*n+(c-l)*i+(l-h-c+d)*n*i}function ua(t,e,a){let o=Math.floor(t),s=Math.floor(e),r=Math.floor(a),n=t-o,i=e-s,l=a-r,h=er(n),c=er(i),d=er(l),f=Kt(o,s,r),u=Kt(o+1,s,r),p=Kt(o,s+1,r),m=Kt(o+1,s+1,r),v=Kt(o,s,r+1),x=Kt(o+1,s,r+1),g=Kt(o,s+1,r+1),b=Kt(o+1,s+1,r+1),S=f+(u-f)*h,w=p+(m-p)*h,y=v+(x-v)*h,T=g+(b-g)*h,E=S+(w-S)*c,_=y+(T-y)*c;return E+(_-E)*d}function It(t,e,a=5,o=2.03,s=.5){let r=0,n=.5,i=0;for(let l=0;l<a;l++){r+=n*Be(t,e),i+=n;let h=.8*t-.6*e,c=.6*t+.8*e;t=h*o+17.3,e=c*o+9.1,n*=s}return r/i}function _i(t,e,a=5,o=2.07,s=.5){let r=0,n=.5,i=0,l=1;for(let h=0;h<a;h++){let c=1-Math.abs(Be(t,e)*2-1);c*=c,c*=l,l=Math.min(1,Math.max(0,c*1.6)),r+=n*c,i+=n;let d=.8*t-.6*e,f=.6*t+.8*e;t=d*o+31.7,e=f*o+3.3,n*=s}return r/i}function Ke(t){let e=t>>>0;return function(){e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}var er,Xt=Y(()=>{er=t=>t*t*t*(t*(t*6-15)+10)});function X0(t){let a=(t/864e5+24405875e-1-2415020)/36525,o=(t/36e5%24+24)%24;return{T:Oo(180+15*o),s:Oo(270.434164+481267.8831*a-.001133*a*a+19e-7*a*a*a),h:Oo(279.696678+36000.768925*a+303e-6*a*a),p:Oo(334.329556+4069.0340329*a-.010325*a*a-12e-6*a*a*a),N:Oo(259.183275-1934.142008*a+.002078*a*a+2e-6*a*a*a),p1:Oo(281.220833+1.719175*a+453e-6*a*a+3e-6*a*a*a),omega:23.452294-.0130125*a}}function Kp(t){let e=5.145*Uo,a=t.omega*Uo,o=t.N*Uo,s=Math.acos(Math.cos(e)*Math.cos(a)-Math.sin(e)*Math.sin(a)*Math.cos(o)),r=Math.atan(Math.cos(.5*(a-e))/Math.cos(.5*(a+e))*Math.tan(.5*o)),n=Math.atan(Math.sin(.5*(a-e))/Math.sin(.5*(a+e))*Math.tan(.5*o));r-=.5*o,n-=.5*o;let i=-(r+n),l=r-n,h=Math.atan2(Math.sin(2*s)*Math.sin(l),Math.sin(2*s)*Math.cos(l)+.3347),c=Math.atan2(Math.sin(s)**2*Math.sin(2*l),Math.sin(s)**2*Math.cos(2*l)+.0727),d=t.p*Uo-i,f=Math.tan(.5*s)**2,u=Math.atan2(Math.sin(2*d),1/(6*f)-Math.cos(2*d)),p=Math.sqrt(1-12*f*Math.cos(2*d)+36*f*f),m=Math.atan2((5*Math.cos(s)-1)*Math.sin(d),(7*Math.cos(s)+1)*Math.cos(d)),v=Math.sqrt(.25+1.5*Math.cos(s)*Math.cos(2*d)/Math.cos(.5*s)**2+2.25*Math.cos(s)**2/Math.cos(.5*s)**4);return{I:s,xi:i,nu:l,nup:h,nupp2:c,R:u,invRa:p,Q:m,invQa:v}}function Xp(t){let{I:e,nu:a}=t,o=Math.sin(e),s=Math.cos(.5*e),r=Math.sin(.5*e);return{Mf:o*o/.1578,O1:o*s*s/.38,J1:Math.sin(2*e)/.7214,OO1:o*r*r/.0164,M2:s**4/.9154,K1:Math.sqrt(.8965*Math.sin(2*e)**2+.6001*Math.sin(2*e)*Math.cos(a)+.1006),K2:Math.sqrt(19.0444*o**4+2.7702*o*o*Math.cos(2*a)+.0981)}}function Qp(t){let e=Y0.get(t);if(e)return e;let a=Date.UTC(t,0,1),o=Date.UTC(t,6,2),s=X0(a),r=X0(o),n=Kp(r),i=Xp(n),l=[],h=[],c=[];for(let[d,f,u,p]of jp){let m=Yp[d],v=m.v[0]*s.T+m.v[1]*s.s+m.v[2]*s.h+m.v[3]*s.p+m.v[4]*s.p1+m.v[5];l.push(f*m.f(i,n)),h.push(Oo(v+m.u(n)/Uo-u)*Uo),c.push(p*Uo/3600)}return e={t0:a,amp:Float64Array.from(l),phase:Float64Array.from(h),speed:Float64Array.from(c)},Y0.set(t,e),e}function Vr(t){let e=typeof t=="number"?t:t.getTime(),a=Qp(new Date(e).getUTCFullYear()),o=(e-a.t0)/1e3,s=0;for(let r=0;r<a.amp.length;r++)s+=a.amp[r]*Math.cos(a.speed[r]*o+a.phase[r]);return s}var K0,bw,jp,Uo,Oo,tt,pa,Ir,Yp,Y0,Ti=Y(()=>{K0={MHHW:2.657,MHW:2.443,MSL:1.893,MTL:1.904,MLW:1.364,MLLW:1.031},bw=K0.MSL-K0.MLLW,jp=[["M2",.491,181.3,28.984104],["S2",.13,180.1,30],["N2",.112,155,28.43973],["K1",.366,219.6,15.041069],["M4",.001,272.7,57.96821],["O1",.229,203.5,13.943035],["S4",.001,343.5,60],["MN4",.001,233.4,57.423832],["NU2",.022,160.9,28.512583],["MU2",.013,114.7,27.968208],["2N2",.014,125.4,27.895355],["OO1",.011,246.4,16.139101],["LAM2",.003,213.6,29.455626],["S1",.008,317.1,15],["M1",.013,224.9,14.496694],["J1",.022,232.3,15.5854435],["SSA",.02,264.6,.0821373],["SA",.062,198.5,.0410686],["MF",.011,138.1,1.0980331],["RHO",.007,197,13.471515],["Q1",.041,194.8,13.398661],["T2",.007,165.3,29.958933],["R2",.001,163.2,30.041067],["2Q1",.005,191.7,12.854286],["P1",.115,215.8,14.958931],["2SM2",.001,348.1,31.015896],["M3",.003,7,43.47616],["L2",.011,213.4,29.528479],["2MK3",.001,126.8,42.92714],["K2",.037,170.6,30.082138],["MS4",.001,264,58.984104]],Uo=Math.PI/180,Oo=t=>(t%360+360)%360;tt=(t,e,a,o,s,r,n,i)=>({v:[t,e,a,o,s,r],u:n,f:i}),pa=t=>2*t.xi-2*t.nu,Ir=t=>2*t.xi-t.nu,Yp={M2:tt(2,-2,2,0,0,0,pa,t=>t.M2),S2:tt(2,0,0,0,0,0,()=>0,()=>1),N2:tt(2,-3,2,1,0,0,pa,t=>t.M2),K1:tt(1,0,1,0,0,-90,t=>-t.nup,t=>t.K1),M4:tt(4,-4,4,0,0,0,t=>2*pa(t),t=>t.M2**2),O1:tt(1,-2,1,0,0,90,Ir,t=>t.O1),S4:tt(4,0,0,0,0,0,()=>0,()=>1),MN4:tt(4,-5,4,1,0,0,t=>2*pa(t),t=>t.M2**2),NU2:tt(2,-3,4,-1,0,0,pa,t=>t.M2),MU2:tt(2,-4,4,0,0,0,pa,t=>t.M2),"2N2":tt(2,-4,2,2,0,0,pa,t=>t.M2),OO1:tt(1,2,1,0,0,-90,t=>-2*t.xi-t.nu,t=>t.OO1),LAM2:tt(2,-1,0,1,0,180,pa,t=>t.M2),S1:tt(1,0,0,0,0,0,()=>0,()=>1),M1:tt(1,-1,1,1,0,-90,t=>t.xi-t.nu+t.Q,(t,e)=>t.O1*e.invQa),J1:tt(1,1,1,-1,0,-90,t=>-t.nu,t=>t.J1),SSA:tt(0,0,2,0,0,0,()=>0,()=>1),SA:tt(0,0,1,0,0,0,()=>0,()=>1),MF:tt(0,2,0,0,0,0,t=>-2*t.xi,t=>t.Mf),RHO:tt(1,-3,3,-1,0,90,Ir,t=>t.O1),Q1:tt(1,-3,1,1,0,90,Ir,t=>t.O1),T2:tt(2,0,-1,0,1,0,()=>0,()=>1),R2:tt(2,0,1,0,-1,180,()=>0,()=>1),"2Q1":tt(1,-4,1,2,0,90,Ir,t=>t.O1),P1:tt(1,0,-1,0,0,90,()=>0,()=>1),"2SM2":tt(2,2,-2,0,0,0,t=>-pa(t),t=>t.M2),M3:tt(3,-3,3,0,0,0,t=>1.5*pa(t),t=>t.M2**1.5),L2:tt(2,-1,2,-1,0,180,t=>pa(t)-t.R,(t,e)=>t.M2*e.invRa),"2MK3":tt(3,-4,3,0,0,90,t=>2*pa(t)+t.nup,t=>t.M2**2*t.K1),K2:tt(2,0,2,0,0,0,t=>-t.nupp2,t=>t.K2),MS4:tt(4,-2,2,0,0,0,pa,t=>t.M2)},Y0=new Map});function fm(t){return t===ao.s||(ao.s=t,ao.fade=at(-1250,-950,t)*at(760,560,t),ao.c1=58+12*Math.sin(t/260*2*Math.PI+.7)+(Be(t/90,1.7)-.5)*12,ao.a1=cm*(.85+.3*Be(t/150,3.3)),ao.c2=115+18*Math.sin(t/520*2*Math.PI+2.1)+(Be(t/160,6.1)-.5)*16,ao.a2=hm*(.85+.3*Be(t/230,8.9))),ao}function oc(t){Io.on=!!t}function um(t,e){if(!Io.on)return 0;let a=Math.exp(-(((e-Io.z)/Io.width)**2));return a<.001?0:a*Io.depth*at(Io.head-40,Io.head+120,t)*at(650,380,t)}function pm(t,e=0){let a=f=>ac*(Math.pow(f+Z0,.6666666666666666)-Math.pow(Z0,.6666666666666666))+lm*f,o=um(t,e),s=a(t)+o;if(t>400)return-s;let r=fm(e),n=Math.exp(-(((t-r.c1)/14)**2)),i=Math.exp(-(((t-r.c2)/24)**2)),l=s-(Math.max(a(r.c1)-r.a1,0)*n+Math.max(a(r.c2)-r.a2,0)*i*(1-Math.min(o/4,1)))*r.fade,h=s+(im-s)*r.fade,c=r.fade>0?r.c1:60,d=dm(tc*t,h,.4)*(1-at(c-26,c-6,t)*r.fade);return-Mi(l,d,.3)}function J0(t,e){let a=at(-1050,-900,t)*at(720,600,t);if(a<=0||e<-3.4||e>2.8)return 0;let o=t/190+.45*(Be(t/420,12.7)-.5),s=mm*(.55+.45*Be(t/300,14.1))*Math.sin(2*Math.PI*o),r=at(-3.4,-1.8,e)*at(2.8,1.2,e),n=t/sc+1.3*(Be(t/55,16.3)-.5)+.6*(Be(t/21,18.9)-.5),i=n-Math.floor(n),l=2*(gm-rc(i)),h=Ri[0]+(Ri[1]-Ri[0])*Be(t/80,20.5),c=at(-1.5,-.6,e)*at(2.3,1.4,e);return a*(s*r+.5*h*l*c)}function ec(t){let e=at(Q0[0],Q0[1],t);return tc*t*(1-e)+nm*e}function xm(t){return 250*(1-Math.exp(-t/600))+.09*t}function wm(t,e,a,o){let s=om.at(e),r=xm(a),n=e+340*(It(a/800+3.1,e/800-1.7,3)-.5)+.12*a,i=It(n/430+11.3,a/2600+.4,3),l=1-Math.min(1,Math.abs(i-.5)*2),h=l*l*(3-2*l),c=n+60*(Be(a/150+7.7,e/150)-.5),d=Be(c/95+5.5,a/600+2.2),f=1-Math.min(1,Math.abs(d-.5)*3.2),u=f*Math.sqrt(f),p=at(10,400,a),m=at(0,60,a),v=r*(1.08-.36*h*p)-(8+.1*r)*u*m;return v+=(It(t/1500+2,e/1500,3)-.5)*260*at(300,2500,a),v+=(It(t/120,e/120,3)-.5)*14*at(20,200,a),o.canyon=Math.max(h*p,.55*u*m),v*s}function bm(t,e,a,o,s,r){let n=s-a,i=r-o,l=Ai(((t-a)*n+(e-o)*i)/(n*n+i*i),0,1),h=t-(a+n*l),c=e-(o+i*l);return[Math.sqrt(h*h+c*c),l]}function ym(t,e,a,o){let[s,r]=bm(e,a,t.a[0],t.a[1],t.b[0],t.b[1]),n=Math.max(t.r0,t.r1);if(s>n*1.6+60)return-1/0;let i=Math.min(Math.max(t.r0,60),400),l=(Be(e/(.45*i),a/(.45*i))-.5)*.5+(Be(e/(.15*i)+5,a/(.15*i))-.5)*.12,h=(t.r0+(t.r1-t.r0)*r)*(1+l*t.rough),c=t.h0+(t.h1-t.h0)*Math.pow(r,1.3),d=s/h,f;if(d<1){let u=Math.max(t.r0,120),p=It(e/(.7*u)+3.3,a/(.7*u),3),m=c*Math.pow(1-d*d,.8)*(.7+.55*p),v=(_i(e/(.3*u),a/(.3*u),3)-.45)*.1*c*t.rough;f=m+v*(1-d);let x=at(.62,1,d+.12*(Be(e/(.2*u),a/(.2*u))-.5));f=f*(1-x)+-7*x+x*(1-x)*c*.35}else f=-7-(d-1)*30;return o&&(o.headland=Math.max(o.headland,at(1.05,.7,d)),o.headlandQ=Math.min(o.headlandQ,d)),f}function Sm(t,e,a){let o=e-t.x,s=a-t.z,r=(o*o+s*s)/(t.r*t.r);if(r>=1.4)return-1/0;let n=.75+.5*Be(e/(t.r*.45)+t.x,a/(t.r*.45));return-3+(t.h+3)*Math.pow(Math.max(0,1-r),.45)*n}function bt(t,e,a={}){let o=wt.at(e),s=wt.d(e),r=1/Math.sqrt(1+s*s),n=(t-o)*r;a.n=n,a.s=e,a.headland=0,a.headlandQ=99,a.rock=0,a.canyon=0;let i=Zp.at(e)+(Be(e/90,3.1)-.5)*8,l=Jp.at(e)*(.9+.2*Be(e/60,7.7)),h=Math.exp(-(((e+165)/22)**2));l*=1-.75*h;let c=((Be(e/2.1,5.1)-.5)*.9+(Be(e/.8,9.3)-.5)*.35)*Math.min(1,l/4),d=Math.max(0,Be(e/23,2.2)*2-1),f=d*d*(1-h),u=i+(It(e/11,1.3,2)-.5)*3+c-1.5*f,p=Math.max(3.2,l/1.5)+7*f,m=u+p,v=ec(u),x=v+l+am.at(e)*(1-.6*h),g=em.at(e),b=i+Math.max(3.2,l/1.5)+g,S=tm.at(e),w;if(n<0)w=pm(-n,e),w+=J0(e,w);else{let L=Math.min(n,u);w=ec(L),w+=J0(e,w);let H=(It(t/6,e/6,3)-.5)*.35*at(1.6,2.4,w);if(w+=H,n>u){let W=(n-u)/p,U=at(0,1,W),P=.18*at(0,.35,W);if(w=v+l*Math.max(U,Math.min(P,U+.1))+H*(1-U),w+=(It(t/3,e/3,3)-.5)*.6*U*(1-U)*4,n>m){let Z=at(0,g+S,n-m);w=v+l+(x-v-l)*Z,w+=(It(t/9,e/9,3)-.5)*.7*at(0,3,n-m);let B=n-b-S-8;if(B>0){let j=(wm(t,e,B,a)-h*25*at(0,120,B))*at(0,30,B);w+=Math.max(j,-.5*j)}}}}for(let L of sm){let H=ym(L,t,e,a);H>-1/0&&(w=Mi(w,H,10))}for(let L of rm){let H=Sm(L,t,e);H>w&&(a.rock=Math.max(a.rock,at(w-.5,w+.5,H)),w=H)}if(w<0){let L=at(450,700,e)+at(-950,-1150,e)*at(-1700,-1400,e);L>0&&(w+=(_i(t/40,e/40,3)-.35)*3*L*at(0,-6,w)),w=Math.max(w,-60)}let E=-((o+b/r+S/r-t)*r),_=4.2,R=Math.abs(E);if(R<_+14&&n>0){let L=1-at(_,_+14,R);w=w*(1-L)+x*L}return a.y=w,a.beachW=i,a.toeN=u,a.crestN=m,a.bluffH=l,a.roadDist=E,a.roadY=x,a.zone=n<0?"sea":n<u?"beach":n<m?"bluff":"land",a}function Ve(t,e){return bt(t,e,Em).y}function tr(t){let e=wt.at(t),a=wt.d(t),o=Math.sqrt(1+a*a);return{x:e,z:t,nx:1/o,nz:-a/o}}function nc(t,e){let a=tr(t),o=l=>Ve(a.x+a.nx*l,a.z+a.nz*l),s=-40,r=28;for(let l=0;l<40;l++){let h=(s+r)/2;o(h)<e?s=h:r=h}let n=(s+r)/2,i=l=>Math.round(l*100)/100;return{x:i(a.x+a.nx*n),z:i(a.z+a.nz*n)}}var oo,wt,Zp,Jp,em,tm,am,om,sm,rm,Ai,at,Mi,nm,tc,Q0,im,lm,cm,hm,ac,Z0,dm,ao,Io,mm,Ri,sc,vm,ps,rc,gm,Em,Vt,ms,ic,_m,$t,Tw,kt=Y(()=>{Xt();Ti();Mt();oo=class{constructor(e){this.z=e.map(o=>o[0]),this.v=e.map(o=>o[1]);let a=this.z.length;this.m=new Float64Array(a);for(let o=1;o<a-1;o++){let s=this.z[o]-this.z[o-1],r=this.z[o+1]-this.z[o],n=(this.v[o]-this.v[o-1])/s,i=(this.v[o+1]-this.v[o])/r;this.m[o]=n*i>0?3*(s+r)/((2*r+s)/n+(r+2*s)/i):0}}seg(e){let a=this.z,o=0,s=a.length-1;for(;s-o>1;){let r=o+s>>1;a[r]<=e?o=r:s=r}return o}at(e){let a=this.z;if(e<=a[0])return this.v[0];if(e>=a[a.length-1])return this.v[a.length-1];let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r,i=n*r;return(2*i-3*n+1)*this.v[o]+(i-2*n+r)*s*this.m[o]+(-2*i+3*n)*this.v[o+1]+(i-n)*s*this.m[o+1]}d(e){let a=this.z;if(e<=a[0]||e>=a[a.length-1])return 0;let o=this.seg(e),s=a[o+1]-a[o],r=(e-a[o])/s,n=r*r;return((6*n-6*r)*this.v[o]+(3*n-4*r+1)*s*this.m[o]+(-6*n+6*r)*this.v[o+1]+(3*n-2*r)*s*this.m[o+1])/s}},wt=new oo([[-7e3,1900],[-4800,900],[-3200,380],[-2200,90],[-1500,-110],[-1150,-185],[-900,-150],[-600,-72],[-300,-18],[0,0],[260,-18],[460,-64],[610,-125],[740,-195],[900,-240],[1200,-215],[1700,-260],[2600,-420],[4200,-620],[6e3,-820],[8500,-1050],[11e3,-1300],[14e3,-1500]]),Zp=new oo([[-3e3,6],[-1350,8],[-1120,10],[-1e3,24],[-850,36],[-600,48],[-300,46],[0,43],[250,38],[450,30],[600,19],[700,8],[800,2],[1500,3],[6e3,3]]),Jp=new oo([[-3e3,9],[-1300,6],[-1060,3.5],[-900,3.4],[-700,4.4],[-400,5.2],[0,5.6],[300,6.1],[450,8],[600,14],[720,26],[860,38],[1500,30],[6e3,40]]),em=new oo([[-3e3,30],[-1e3,30],[-500,24],[0,22],[400,18],[700,14],[1500,14]]),tm=new oo([[-7e3,0],[440,0],[650,45],[850,170],[1100,200],[2e3,140],[6e3,90]]),am=new oo([[-3e3,4],[-1100,3],[-900,2],[0,1.5],[400,2],[650,6],[850,24],[1100,30],[2e3,12]]),om=new oo([[-7e3,.8],[-2200,.7],[-1400,.42],[-1e3,.4],[-650,.72],[0,1],[700,1.1],[3e3,1.2]]),sm=[{name:"south",a:[-175,900],b:[-600,905],r0:135,r1:95,h0:165,h1:95,rough:1},{name:"north-horn",a:[-110,-1110],b:[-300,-1135],r0:80,r1:45,h0:12,h1:5,rough:1},{name:"south-1",a:[650,2900],b:[-980,3420],r0:430,r1:170,h0:390,h1:120,rough:1},{name:"south-2",a:[950,5600],b:[-1750,6550],r0:620,r1:240,h0:570,h1:170,rough:1},{name:"south-3",a:[1300,9200],b:[-2650,10650],r0:920,r1:360,h0:760,h1:230,rough:1},{name:"north-far",a:[900,-4600],b:[-420,-5250],r0:320,r1:130,h0:70,h1:22,rough:.7}],rm=(()=>{let t=[],e=(a,o,s,r)=>t.push({x:a,z:o,r:s,h:r});return e(-640,880,22,9),e(-610,840,12,4),e(-560,812,9,2.5),e(-680,930,30,16),e(-500,820,7,1.6),e(-450,800,6,1.2),e(-720,860,10,3),e(-395,790,8,.8),e(-330,760,5,.9),e(-290,742,4,.5),e(-330,-1120,14,4),e(-350,-1150,8,2),e(-300,-1090,7,1.5),e(-255,-1065,6,.8),e(-370,-1100,5,1),e(-220,-1040,4,.5),t})(),Ai=(t,e,a)=>t<e?e:t>a?a:t,at=(t,e,a)=>{let o=Ai((a-t)/(e-t),0,1);return o*o*(3-2*o)},Mi=(t,e,a)=>{let o=Ai(.5+.5*(e-t)/a,0,1);return t*(1-o)+e*o+a*o*(1-o)},nm=2.8,tc=.09,Q0=[14,40],im=3,lm=.03,cm=1.8,hm=3,ac=.12,Z0=Math.pow(2/3*ac*31,3),dm=(t,e,a)=>-Mi(-t,-e,a),ao={s:NaN,fade:0,c1:0,a1:0,c2:0,a2:0};Io={on:!1,z:325,head:170,width:55,depth:12};mm=.6,Ri=[.15,.45],sc=17,vm=1,ps=Math.PI*vm/sc,rc=t=>{let e=Math.sin(Math.PI*t);return(Math.sqrt(e*e+ps*ps)-ps)/(Math.sqrt(1+ps*ps)-ps)},gm=(()=>{let t=0;for(let e=0;e<1e3;e++)t+=rc((e+.5)/1e3);return t/1e3})();Em={};Vt=[-1e3,690],ms=[-1060,735];ic=Vr(Ja.getTime()),_m=2.55,$t={...nc(0,ic+_m),eye:1.7},Tw=nc(-10,ic+.35)});var yt,qa=Y(()=>{yt=`
#ifndef BEACH_NOISE
#define BEACH_NOISE
float hash3i(ivec3 p) {
  uvec3 q = uvec3(p + 65536);
  uint h = (q.x * 0x8da6b343u) ^ (q.y * 0xd8163841u) ^ (q.z * 0xcb1ab31fu);
  h = (h ^ (h >> 13u)) * 0x85ebca6bu;
  h ^= h >> 16u;
  return float(h) * (1.0 / 4294967296.0);
}
float hash2i(ivec2 p) { return hash3i(ivec3(p, 0)); }

vec3 quintic3(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic2(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float vnoise2(vec2 x) {
  vec2 fl = floor(x);
  ivec2 i = ivec2(fl);
  vec2 f = x - fl;
  vec2 u = quintic2(f);
  float a = hash2i(i), b = hash2i(i + ivec2(1, 0));
  float c = hash2i(i + ivec2(0, 1)), d = hash2i(i + ivec2(1, 1));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}

float vnoise3(vec3 x) {
  vec3 fl = floor(x);
  ivec3 i = ivec3(fl);
  vec3 f = x - fl;
  vec3 u = quintic3(f);
  float n000 = hash3i(i), n100 = hash3i(i + ivec3(1, 0, 0));
  float n010 = hash3i(i + ivec3(0, 1, 0)), n110 = hash3i(i + ivec3(1, 1, 0));
  float n001 = hash3i(i + ivec3(0, 0, 1)), n101 = hash3i(i + ivec3(1, 0, 1));
  float n011 = hash3i(i + ivec3(0, 1, 1)), n111 = hash3i(i + ivec3(1, 1, 1));
  float x00 = mix(n000, n100, u.x), x10 = mix(n010, n110, u.x);
  float x01 = mix(n001, n101, u.x), x11 = mix(n011, n111, u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}

float fbm2(vec2 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise2(p);
    norm += amp;
    p = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y) * 2.03 + vec2(17.3, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}

float fbm3(vec3 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise3(p);
    norm += amp;
    p = vec3(0.8 * p.x - 0.6 * p.z, p.y, 0.6 * p.x + 0.8 * p.z) * 2.03 + vec3(17.3, 5.7, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}
#endif
`});function cc(t){let e=Tm;if(t<=e[0][0])return e[0][1];for(let a=1;a<e.length;a++){let[o,s]=e[a],[r,n]=e[a-1];if(t<=o)return n+(s-n)*(t-r)/(o-r)}return e[e.length-1][1]}function Rm(t,e,a){if(t<=0)return 0;let o=1/e,s=t<=o?.07:.09,r=Math.exp(-((t-o)**2)/(2*s*s*o*o));return lc*lc*Math.pow(2*Math.PI,-4)*Math.pow(t,-5)*Math.exp(-1.25*Math.pow(o/t,4))*Math.pow(a,r)}function Am(t=ca){let e=t.SAMPLES,a=t.DURATION,o=1/a,s=new Float64Array(e/2);for(let r of t.TRAINS){let n=new Float64Array(e/2),i=0;for(let h=1;h<e/2;h++)n[h]=Rm(h*o,r.Tp,r.gamma),i+=n[h]*o;let l=r.Hs*r.Hs/16/i;for(let h=1;h<e/2;h++)s[h]+=n[h]*l}return{S:s,df:o}}function Ci(t,e,a){let o=t.length;for(let s=1,r=0;s<o;s++){let n=o>>1;for(;r&n;n>>=1)r^=n;if(r^=n,s<r){let i=t[s];t[s]=t[r],t[r]=i,i=e[s],e[s]=e[r],e[r]=i}}for(let s=2;s<=o;s<<=1){let r=a*2*Math.PI/s,n=Math.cos(r),i=Math.sin(r);for(let l=0;l<o;l+=s){let h=1,c=0;for(let d=0;d<s/2;d++){let f=l+d,u=f+s/2,p=t[u]*h-e[u]*c,m=t[u]*c+e[u]*h;t[u]=t[f]-p,e[u]=e[f]-m,t[f]+=p,e[f]+=m;let v=h*n-c*i;c=h*i+c*n,h=v}}}}function Mm(t=ca){let e=t.SAMPLES,a=t.DURATION,{S:o,df:s}=Am(t),r=Ke(t.SEED),n=()=>{let h=Math.max(r(),1e-12),c=r();return Math.sqrt(-2*Math.log(h))*Math.cos(2*Math.PI*c)},i=new Float64Array(e),l=new Float64Array(e);for(let h=1;h<e/2;h++){let c=Math.sqrt(o[h]*s);i[h]=c*n(),l[h]=c*n()}return Ci(i,l,1),{re:i,im:l,dt:a/e}}function Cm(t,e){let a=t.length,o=[];for(let l=0;l<a;l++){let h=t[l],c=t[(l+1)%a];h<0&&c>=0&&o.push(l+h/(h-c))}let s=[],r=[],n=[];for(let l=0;l<o.length;l++){let h=o[l],c=l+1<o.length?o[l+1]:o[0]+a,d=-1,f=-1/0,u=1/0;for(let b=Math.ceil(h);b<=Math.floor(c);b++){let S=t[b%a];S>f&&(f=S,d=b),S<u&&(u=S)}let p=t[(d-1+a)%a],m=f,v=t[(d+1)%a],x=p-2*m+v,g=x<0?Math.max(-.5,Math.min(.5,.5*(p-v)/x)):0;s.push(((d+g)*e+a*e)%(a*e)),r.push(f-u),n.push((c-h)*e)}let i=s.map((l,h)=>h).sort((l,h)=>s[l]-s[h]);return{t:i.map(l=>s[l]),H:i.map(l=>r[l]),Tz:i.map(l=>n[l])}}function km(t,e=ca){let a=t.re.length,o=t.dt,s=new Float64Array(a),r=new Float64Array(a);for(let g=0;g<a;g++)s[g]=t.re[g]*t.re[g]+t.im[g]*t.im[g];Ci(s,r,-1);let[n,i]=e.IG_BAND,l=1/(a*o);for(let g=0;g<a;g++){let b=Math.min(g,a-g)*l,S=b<n?0:b>i?Math.max(0,Math.cos(Math.min(1,(b-i)/i)*Math.PI*.5))**2:1;s[g]*=S/a,r[g]*=S/a}Ci(s,r,1);let h=1-Math.exp(-o/e.IG_RESPONSE),c=0,d=new Float64Array(a);for(let g=0;g<2;g++)for(let b=0;b<a;b++)c+=(s[b]-c)*h,d[b]=c;let f=0;for(let g=0;g<a;g++)f+=d[g];f/=a;let u=0;for(let g=0;g<a;g++)d[g]-=f,u+=d[g]*d[g];let p=Math.sqrt(u/a)||1,m=Math.round(e.BIN/o),v=Math.round(a*o/e.BIN),x=new Float32Array(v);for(let g=0;g<v;g++)x[g]=d[g*m]/p;return x}function hc(t=ca){let e=Mm(t),a=Cm(e.re,e.dt),o=km(e,t),s=t.DURATION,r=a.t.length,n=o.length,i=Math.max(r+1,n),l=new Float32Array(i*2*4),h=i*4,c=Math.round(t.BEAT_MEMORY/t.BIN),d=-1;for(let f=0;f<n;f++){let u=f*t.BIN;for(;d+1<r&&a.t[d+1]<=u;)d++;let p=-1/0;for(let m=0;m<=c;m++)p=Math.max(p,o[(f-m+n)%n]);l[h+f*4]=d,l[h+f*4+1]=o[f],l[h+f*4+2]=p}for(let f=0;f<r;f++){let u=Math.fround(a.t[f]),p=f+1<r?a.t[f+1]:a.t[0]+s,m=u/t.BIN,v=Math.floor(m),x=m-v;l[f*4]=u,l[f*4+1]=a.H[f],l[f*4+2]=p-a.t[f],l[f*4+3]=o[v%n]*(1-x)+o[(v+1)%n]*x}return{duration:s,count:r,bins:n,bin:t.BIN,width:i,table:l,waves:a,beat:o}}var ca,So,Tm,lc,ki=Y(()=>{Xt();ca={DURATION:4096,SAMPLES:65536,TRAINS:[{Hs:2.25,Tp:13,gamma:3.3},{Hs:.9,Tp:17,gamma:7}],TP:13,SEED:20261211,IG_BAND:[1/400,1/25],IG_RESPONSE:20,BEAT_MEMORY:150,BIN:1},So=Math.sqrt(ca.TRAINS.reduce((t,e)=>t+e.Hs*e.Hs,0)),Tm=[[1,9],[So,ca.TP],[4.6,15]];lc=9.81});function fc(t,e,a){let o=Ze.ENTRAIN[0]+(Ze.ENTRAIN[1]-Ze.ENTRAIN[0])*a,s=.5*Math.max(Math.min((Ze.PLUME[0]+(Ze.PLUME[1]-Ze.PLUME[0])*a)*t,e),.01);return{V:o*t*t*t/(4*Math.max(e,.02)*s),tau:s/Ze.RISE}}function uc(t){let e=Math.min(Math.max(t,0),.999);return 2*e/(1-e)*Ze.BUBBLE/((1-Ze.ASYM)*1.5)}function gs(t,e,a){let o=vs((a-t)/(e-t),0,1);return o*o*(3-2*o)}function xs(t,e,a){let o=t.data,s=t.n-1;for(;s>0&&e<o[4*s+a];)s--;return 4*s}function _o(t,e){let a=t.clock;if(!a)return e;let o=xs(a,e,0),s=a.data;return s[o+1]+(e-s[o])*s[o+3]}function pc(t,e){let a=t.clock;if(!a)return e;let o=xs(a,e,1),s=a.data;return s[o]+(e-s[o+1])*s[o+2]}function ws(t,e){let a=t.clock;if(!a)return 1;let o=ie.PERIOD_MEMORY,s=xs(a,e,0);return s===xs(a,e-o,0)?a.data[s+2]:o/(_o(t,e)-_o(t,e-o))}function qr(t,e,a){let o=Math.floor((e+.5)/t.count),s=(e-o*t.count)*4,r=t.table;return a[0]=r[s]+o*t.duration,a[1]=r[s+1],a[2]=r[s+2],a[3]=r[s+3],a}function ar(t,e,a=[0,0,0,0]){qr(t,e,a),a[1]*=t.energy??1;let o=t.clock;if(o){let s=a[0],r=xs(o,s,1),n=o.data;a[0]=n[r]+(s-n[r+1])*n[r+2],a[2]=r===xs(o,s+a[2],1)?a[2]*n[r+2]:pc(t,s+a[2])-a[0]}return a}function Ro(t,e){return pc(t,qr(t,e,Hi)[0])}function Fi(t,e){let a=Math.floor((e+.5)/t.count);return t.table[(e-a*t.count)*4]+a*t.duration}function Ao(t,e){return vc(t,_o(t,e))}function mc(t,e,a){let o=t.clock?.lo??-1/0;if(e>=o)return Ao(t,a-e);let s=a-o,r=ie.PERIOD_MEMORY,n=_o(t,s);return vc(t,n+(o-e)*(n-_o(t,s-r))/r)}function vc(t,e){let a=t.duration,o=Math.floor(e/a),s=e-o*a,r=Math.min(Math.floor(s/t.bin),t.bins-1),n=t.table[t.width*4+r*4],i=Fi(t,n),l=Fi(t,n+1);for(let h=0;h<2&&l<=s;h++)n++,i=l,l=Fi(t,n+1);return o*t.count+n+(s-i)/(l-i)}function gc(t,e){let a=_o(t,e),o=t.duration,r=(a-Math.floor(a/o)*o)/t.bin,n=Math.floor(r),i=r-n,l=t.table,h=t.width*4,c=h+n%t.bins*4,d=h+(n+1)%t.bins*4;return[l[c+1]*(1-i)+l[d+1]*i,l[c+2]*(1-i)+l[d+2]*i]}function jr(t,e,a){let o=Math.floor(a),s=a-o,r=qr(t,o,Hi)[1],n=qr(t,o+1,Hi)[1];return(r+(n-r)*s)*(t.energy??1)*(.88+.24*ua(e/85,a,3.7))}function or(t,e,a,o=1,s=1){return t+Math.sqrt(e*o)*s*(Eo.setup+Eo.beat*a)}function xc(t){return 1-gs(0,ie.SURF_DEPTH,t)}function dc(t){let e=t*Math.pow(1-Math.exp(-Math.pow(t,1.25)),-.4);return Math.tanh(e)*(1+2*e/Math.sinh(2*e))}function Fm(t,e){if(e===1)return 1;let a=Lm*t;return Math.sqrt(dc(a)/dc(a/(e*e)))}function Pi(t,e,a,o,s,r=1){let n=Math.max(-o,.15),i=Math.max(s-o,.02);a*=Fm(i,r);let l=a*n/i,h=ie.LEVELS,c=vs(l,h[0],h[h.length-1]),d=Gm(c),f=0,u=0;for(let p=0;p<h.length;p++)d[p]&&(f+=d[p]*t[p],u+=d[p]*e[p]);return{H:a*f*(1+(c/l-1)*vs(u,0,1)),beta:u}}function Hm(t,e=1){return .5*ie.R2_C*ie.INC_C*ie.BEACH_SLOPE*Math.sqrt(Math.max(t,0)*$r)*e}function Dm(t){let e=ie.SWASH_DUR*Math.max(t,ie.SWASH_MIN_T);return{tUp:ie.SWASH_PEAK*e,dur:e}}function zm(t,e){return 1+.6*(.65*ua(t/2.7,e,51.3)+.35*ua(t/.9,e,57.9)-.5)}function wc(t,e,a,o,s){let r=ar(t,s),n=ar(t,s+1)[3],i=jr(t,e,s),l=t.energy??1,h=ws(t,r[0]),c=ws(t,r[0]+r[2]),{tUp:d,dur:f}=Dm(r[2]),u=-ie.SWASH_LOW*Eo.swash*Math.sqrt(a*l);return{m:s,t:r[0],H0:i,I:r[2],B0:or(o,a,r[3],l,h),B1:or(o,a,n,l,c),R:Hm(i*a,h)*zm(e,s),lo:u*h,lo1:u*c,tUp:d,dur:f}}function Ni(t,e){return t.B0+(t.B1-t.B0)*vs(e/t.I,0,1)}function bc(t,e){return t.lo+(t.lo1-t.lo)*vs(e/t.I,0,1)}function Kr(t,e){let a=Ni(t,e),o=bc(t,e);if(e<0||e>=t.dur)return a+o;if(e<t.tUp){let r=1-e/t.tUp;return a+o+(t.R-o)*(1-r*r)}let s=(e-t.tUp)/(t.dur-t.tUp);return a+t.R-(t.R-o)*Math.pow(s,1.6)}function Xr(t){return Ni(t,t.tUp)+t.R}function yc(t,e){let a=t.tUp;for(let o=0;o<2;o++){let s=Math.pow(vs((t.R-(e-Ni(t,a)))/Math.max(t.R-bc(t,a),.001),0,1),.625);a=t.tUp+s*(t.dur-t.tUp)}return a}function Wi(t,e,a,o,s,r=1){let n=Math.min(Math.max(a/(ie.H0_MEAN*o),.5),1.6),i=ua(t/30,e,21.7),l=gs(.34-.12*(n-1),.6,i)*Math.min(Math.max(.3+.6*n,0),1),h=10+24*ua(t/80,e,33.1)+8*(n-1),c=(.02+.05*ua(t/50,e,41.3))*Math.min(Math.max(a/ie.H0_MEAN,.5),1.6);return{amount:Math.min(l*s,1),lifetime:Math.max(h,8)*r,bandWidth:c}}function Sc(t,e,a,o){let[s,r,n,i,l]=ie.SECTION,h=gs(sr[0],sr[1],o);if(h<=0)return 0;let c=t/s,d=Math.floor(c),f=nr,u=Pm;for(let x=-2;x<=2;x++){let g=d+x;if(Kt(g,e,431)<Gi)continue;let b=(g+.1+.8*Kt(g,e,401))*s,S=r+(n-r)*Kt(g,e,409),w=t-b;u=Math.min(u,i*Kt(g,e,419)+(Math.sqrt(w*w+f*f)-f)/S)}let p=u/l,m=p*p,v=u/Math.sqrt(Math.sqrt(1+m*m))-ie.SECTION[5];return h*(v>0?v*gs(ie.SECTION_DEPTH[0],ie.SECTION_DEPTH[1],a):v)}function Jr(t,e,a=1){let o=t*a/Math.sqrt(Math.max(e,.03)/$r),[s,r]=ie.PLUNGE_XI;return gs(.75*s,1.25*s,o)*(1-gs(.75*r,1.25*r,o))}function Gm(t,e=Wm){let a=ie.LEVELS.length,o=Math.min(Math.max(Math.log(Math.max(t,1e-6)/ie.LEVEL_MIN)/Nm,0),a-1);e.fill(0);let s=Math.min(Math.floor(o),a-2),r=o-s;return e[s]=1-r,e[s+1]=r,e}var ie,Ze,Di,_a,rr,zi,$r,Li,Eo,vs,To,Hi,Lm,Yr,Qr,Zr,Pm,sr,Gi,nr,Nm,Wm,Vo=Y(()=>{Xt();ki();ie={G:9.81,HS:So,H0_MEAN:.627*So,TP:ca.TP,GAMMA_B:.62,GAMMA_S:.35,DISS_K:.12,LEVEL_MIN:.4,LEVEL_RATIO:Math.pow(20,1/7),BEACH_SLOPE:.09,SETUP_C:.35,INC_C:.75,IG_C:.06,R2_C:1.1,SURF_DEPTH:2.5,SWASH_LOW:.35,SWASH_PEAK:.36,SWASH_DUR:.92,SWASH_MIN_T:6,PLUNGE_XI:[.4,2],PLUNGE_FACE:1.8,SECTION:[16,1.2,3,.8,4,1.6],SECTION_DEPTH:[.04,.18],SECTION_HAND:.1,CURL:[1,2],SQUASH:[.12,.9,.38],PERIOD_MEMORY:ca.IG_RESPONSE};ie.LEVELS=Array.from({length:8},(t,e)=>ie.LEVEL_MIN*Math.pow(ie.LEVEL_RATIO,e));Ze={ENTRAIN:[.12,.4],ROLLER_AREA:.9,VOID:[.3,.45],PLUME:[.5,1],RISE:.25,BUBBLE:.0017,ASYM:.85,YIELD:.015,LIFE:30,SURF_C:.78},Di=[.482,.94,1.511],_a=24,rr=70,zi=Array.from({length:_a},(t,e)=>rr*(e/(_a-1))**2);$r=ie.G*ie.TP*ie.TP/(2*Math.PI),Li=Math.sqrt(ie.HS*$r),Eo={setup:ie.SETUP_C*ie.BEACH_SLOPE*Li,beat:ie.IG_C*Li/4,swash:ie.INC_C*ie.BEACH_SLOPE*Li,L0:$r},vs=(t,e,a)=>t<e?e:t>a?a:t;To=24;Hi=[0,0,0,0];Lm=(2*Math.PI/ca.TP)**2/ie.G;Yr=6,Qr=12,Zr=38.8,Pm=9,sr=[.15,.4],Gi=.3,nr=3;Nm=Math.log(ie.LEVEL_RATIO),Wm=new Float64Array(8)});var Pe,Bi,ma,qo=Y(()=>{qa();Ga();Vo();Pe=t=>Number.isInteger(t)?t.toFixed(1):String(t),Bi=yt+wo+`
#ifndef BEACH_WAVE_CREST
#define BEACH_WAVE_CREST
uniform float uWaveTime;
// The tables live in the data atlas (WaveField.gpu): base texel and row width of
// x the far ground, y the shore table, z the sea table, w the beach table.
uniform ivec4 uWaveTableBase;
uniform ivec4 uWaveTableWidth;
// Shore table: row 0 per along-shore sample: (Tshore, Q, Kr, x of waterline) at mean sea level;
// row 1 + k: (T, x) of the waterline at water level z0 + k dz.
vec4 wv_shoreTexel(ivec2 ij) { return da_texel(uWaveTableBase.y + ij.y * uWaveTableWidth.y + ij.x); }
// Sea table (seaState.js): row 0 crests, row 1 time bins.
vec4 wv_seaTexel(ivec2 ij) { return da_texel(uWaveTableBase.z + ij.y * uWaveTableWidth.z + ij.x); }
uniform vec3 uWaveShoreGrid;      // s0, ds, count
uniform vec3 uWaveShoreLevels;    // z0, dz, count
uniform vec4 uWaveSeaGrid;        // duration (s), crest count, bin (s), bins
uniform vec4 uWaveTide;           // tide now, seepage line of the beach face (m above MSL), the sea's height scale E (WaveField.setSwell),
                                  // the beach foam supply S (WaveField.beachFoamSupply; 1 at the default sea)
uniform vec4 uWaveClock[${To}];  // the sea clock's breakpoints (u_k, tau_k, s_k, 1 / s_k), oldest first (crest.js seaClock)
uniform vec4 uWaveFoamWater;      // the water's foam (waterCondition.js waterFoam): residual yield, residual lifetime (s), foam persistence over the default water's
uniform float uWaveFoamCarry[${_a}];   // residual foam flux the bores carry in (m^3 of air / s / m of beach) at travel times ${rr} (k / ${_a-1})^2 s from the waterline (WaveField.carriedFoam)
uniform vec2 uWaveClockN;         // breakpoints in use (>= 1), the travel time seaward of which the far rule applies (crestCountAt)

const float WV_PI = 3.14159265;
const float WV_G = ${Pe(ie.G)};
const float WV_HS = ${Pe(ie.HS)};
const float WV_H0_MEAN = ${Pe(ie.H0_MEAN)};
const float WV_L0 = ${Pe(Eo.L0)};
const float WV_GAMMA_B = ${Pe(ie.GAMMA_B)};
const float WV_GAMMA_S = ${Pe(ie.GAMMA_S)};
// Breaking levels: WV_LEVEL_MIN x ratio^i, i = 0..7 (crest.js WAVE.LEVELS).
const float WV_LEVEL_MIN = ${Pe(ie.LEVEL_MIN)};
const float WV_LEVEL_MAX = ${Pe(ie.LEVELS[7])};
const float WV_LEVEL_LOGR = ${Pe(Math.log(ie.LEVEL_RATIO))};
const float WV_PERIOD_MEMORY = ${Pe(ie.PERIOD_MEMORY)};
const float WV_SETUP = ${Pe(Eo.setup)};
const float WV_BEAT = ${Pe(Eo.beat)};
const float WV_RUNUP_INC = ${Pe(.5*ie.R2_C*ie.INC_C*ie.BEACH_SLOPE)};
const float WV_SWASH_LO = ${Pe(ie.SWASH_LOW*Eo.swash)};
const float WV_SURF_DEPTH = ${Pe(ie.SURF_DEPTH)};
const float WV_PEAK = ${Pe(ie.SWASH_PEAK)};
const float WV_DUR = ${Pe(ie.SWASH_DUR)};
const float WV_MIN_T = ${Pe(ie.SWASH_MIN_T)};
const vec2 WV_PLUNGE_XI = vec2(${ie.PLUNGE_XI.map(Pe).join(", ")});
const float WV_PLUNGE_FACE = ${Pe(ie.PLUNGE_FACE)};
const float WV_SEC_L = ${Pe(ie.SECTION[0])};
const vec4 WV_SEC = vec4(${ie.SECTION.slice(1,5).map(Pe).join(", ")});   // peel speeds, peak delay, longest delay
const vec2 WV_SEC_DEPTH = vec2(${ie.SECTION_DEPTH.map(Pe).join(", ")});
const float WV_SEC_EARLY = ${Pe(ie.SECTION[5])};
const float WV_SEC_HAND = ${Pe(ie.SECTION_HAND)};
const vec3 WV_SQUASH = vec3(${ie.SQUASH.map(Pe).join(", ")});
const float WV_BEACH_SLOPE = ${Pe(ie.BEACH_SLOPE)};
// Foam from breaking (crest.js FOAM): entrainment share and plume depth over
// H (spilling, plunging), bubble rise speed (m/s), reduced optical depth per
// m of air, residual-foam yield and lifetime (s; the water's condition's,
// uWaveFoamWater), surf water's beam attenuation (/m).
const vec2 WV_FOAM_ENTRAIN = vec2(${Ze.ENTRAIN.map(Pe).join(", ")});
const vec2 WV_FOAM_PLUME = vec2(${Ze.PLUME.map(Pe).join(", ")});
const float WV_FOAM_RISE = ${Pe(Ze.RISE)};
const float WV_FOAM_OPT = ${Pe((1-Ze.ASYM)*1.5/Ze.BUBBLE)};
#define WV_FOAM_YIELD uWaveFoamWater.x
#define WV_FOAM_LIFE uWaveFoamWater.y
// The stranded foam's crest window (crest.js STRAND_CRESTS).
const int WV_STRAND_CRESTS = ${Yr};
const int WV_STRAND_CRESTS_MAX = ${Qr};
const float WV_STRAND_LIFE_MAX = ${Pe(Zr)};
const float WV_SURF_C = ${Pe(Ze.SURF_C)};
const vec2 WV_FOAM_VOID = vec2(${Ze.VOID.map(Pe).join(", ")}) * ${Pe(Ze.ROLLER_AREA)};   // roller void fraction x its area over H^2

// --- Sea table and sea clock (seaClock, crestRecord, crestTime, crestCount, beatAt, crestH0) ---

// The sea clock's segment holding v: a retarded time (byTau false) or a record time.
int wv_clockSeg(float v, bool byTau) {
  int k = int(uWaveClockN.x) - 1;
  for (; k > 0; k--) if (v >= (byTau ? uWaveClock[k].y : uWaveClock[k].x)) break;
  return k;
}
// Record time at retarded time u (seaClock).
float wv_seaClock(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  return c.y + (u - c.x) * c.w;
}
// Retarded time at record time tau (seaClockInv).
float wv_seaClockInv(float tau) {
  vec4 c = uWaveClock[wv_clockSeg(tau, true)];
  return c.x + (tau - c.y) * c.z;
}
// The sea's period at retarded time u over the record's: the mean over the
// last WV_PERIOD_MEMORY s of crests (seaScale).
float wv_seaScale(float u) {
  int k = wv_clockSeg(u, false);
  if (k == wv_clockSeg(u - WV_PERIOD_MEMORY, false)) return uWaveClock[k].z;
  return WV_PERIOD_MEMORY / (wv_seaClock(u) - wv_seaClock(u - WV_PERIOD_MEMORY));
}

// Crest m's record entry: (record time, height at E = 1, record interval, surf beat).
vec4 wv_crestRaw(float m) {
  float n = floor((m + 0.5) / uWaveSeaGrid.y);   // m is whole; + 0.5 keeps the lap exact
  vec4 r = wv_seaTexel(ivec2(int(m - n * uWaveSeaGrid.y), 0));
  r.x += n * uWaveSeaGrid.x;
  return r;
}

// Crest m's record: (retarded time u_m, height H_m, interval to the next, surf beat at u_m).
vec4 wv_crestRec(float m) {
  vec4 r = wv_crestRaw(m);
  r.y *= uWaveTide.z;
  int k = wv_clockSeg(r.x, true);
  vec4 c = uWaveClock[k];
  float tau = r.x;
  r.x = c.x + (tau - c.y) * c.z;
  r.z = k == wv_clockSeg(tau + r.z, true) ? r.z * c.z : wv_seaClockInv(tau + r.z) - r.x;
  return r;
}

// Retarded time at which crest m passes (crest m reaches p at T(p) + this).
float wv_crestTime(float m) { return wv_seaClockInv(wv_crestRaw(m).x); }

// Continuous crest count at record time tau, and d count / d tau.
vec2 wv_recordCount(float tau) {
  float D = uWaveSeaGrid.x, n = floor(tau / D), r = tau - n * D;
  int b = int(min(floor(r / uWaveSeaGrid.z), uWaveSeaGrid.w - 1.0));
  float i = wv_seaTexel(ivec2(b, 1)).x;
  float ta = wv_crestRaw(i).x, tb = wv_crestRaw(i + 1.0).x;
  for (int k = 0; k < 2; k++) if (tb <= r) { i += 1.0; ta = tb; tb = wv_crestRaw(i + 1.0).x; }
  return vec2(n * uWaveSeaGrid.y + i + (r - ta) / (tb - ta), 1.0 / (tb - ta));
}

// Continuous crest count at retarded time u = t - T(p), and d count / du.
vec2 wv_crestCount(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  vec2 r = wv_recordCount(c.y + (u - c.x) * c.w);
  return vec2(r.x, r.y * c.w);
}

// The same at time t at a point of travel time T, seaward of the field too (crestCountAt).
vec2 wv_crestCountAt(float T, float t) {
  float lo = uWaveClockN.y;
  if (T >= lo) return wv_crestCount(t - T);
  float uB = t - lo, tauB = wv_seaClock(uB);
  float rate = (tauB - wv_seaClock(uB - WV_PERIOD_MEMORY)) / WV_PERIOD_MEMORY;
  vec2 r = wv_recordCount(tauB + (lo - T) * rate);
  return vec2(r.x, r.y * rate);
}

// Surf beat (unit std) at retarded time u, and its highest value over the memory window.
vec2 wv_beat(float u) {
  float tau = wv_seaClock(u);
  float D = uWaveSeaGrid.x, r = tau - floor(tau / D) * D;
  float f = r / uWaveSeaGrid.z, b0 = floor(f), w = f - b0;
  float nb = uWaveSeaGrid.w;
  vec4 a = wv_seaTexel(ivec2(int(mod(b0, nb)), 1));
  vec4 b = wv_seaTexel(ivec2(int(mod(b0 + 1.0, nb)), 1));
  return a.yz * (1.0 - w) + b.yz * w;
}

// Short-crestedness: a crest's height varies along its length (+-12 %, ~85 m).
float wv_alongCrest(float Q, float w) { return 0.88 + 0.24 * vnoise3(vec3(Q / 85.0, w, 3.7)); }

// Deep-water height (m) at continuous crest count w on ray Q.
float wv_crestH0(float Q, float w) {
  float m = floor(w), a = wv_crestRaw(m).y, b = wv_crestRaw(m + 1.0).y;
  return (a + (b - a) * (w - m)) * uWaveTide.z * wv_alongCrest(Q, w);
}

// Seconds that breaking starts late (early if negative) on ray Q for crest m in water h deep:
// crests break in sections that peel away from their peaks (breakDelay in crest.js).
float wv_breakDelay(float Q, float m, float h, float P) {
  // No sections where breakers spill; cells two either side, some without
  // a peak, delays clamped at 9 s, each peak's start rounded (breakDelay).
  float sec = smoothstep(${Pe(sr[0])}, ${Pe(sr[1])}, P);
  if (sec <= 0.0) return 0.0;
  float f = Q / WV_SEC_L, i = floor(f), d = 9.0;
  for (int k = -2; k <= 2; k++) {
    int c = int(i) + k;
    if (hash3i(ivec3(c, int(m), 431)) < ${Pe(Gi)}) continue;
    float peak = (float(c) + 0.1 + 0.8 * hash3i(ivec3(c, int(m), 401))) * WV_SEC_L;
    float v = mix(WV_SEC.x, WV_SEC.y, hash3i(ivec3(c, int(m), 409)));
    float dq = Q - peak;
    d = min(d, WV_SEC.z * hash3i(ivec3(c, int(m), 419)) + (sqrt(dq * dq + ${Pe(nr*nr)}) - ${Pe(nr)}) / v);
  }
  float r = d / WV_SEC.w, r2 = r * r;
  float late = d * inversesqrt(sqrt(1.0 + r2 * r2)) - WV_SEC_EARLY;
  return sec * (late > 0.0 ? late * smoothstep(WV_SEC_DEPTH.x, WV_SEC_DEPTH.y, h) : late);
}

// Plunging (1) against spilling or surging (0) for a crest of height H (m)
// with mean bed slope S to the shoreline, in a sea of period scale ps
// (wv_seaScale) (plungeFactor in crest.js).
float wv_plunge(float S, float H, float ps) {
  float xi = S * ps * inversesqrt(max(H, 0.03) / WV_L0);
  return smoothstep(0.75 * WV_PLUNGE_XI.x, 1.25 * WV_PLUNGE_XI.x, xi) * (1.0 - smoothstep(0.75 * WV_PLUNGE_XI.y, 1.25 * WV_PLUNGE_XI.y, xi));
}

// Interpolation weights of deep-water height H0 over the eight breaking
// levels, linear in log H0 (levelWeights in crest.js): levels 0-3 in w0, 4-7 in w1.
void wv_levelW(float H0, out vec4 w0, out vec4 w1) {
  float f = clamp(log(max(H0, 1e-6) / WV_LEVEL_MIN) / WV_LEVEL_LOGR, 0.0, 7.0);
  w0 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(0.0, 1.0, 2.0, 3.0)));
  w1 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(4.0, 5.0, 6.0, 7.0)));
}

// --- Water level ---

// Mean level at the shoreline: tide, setup and surf beat b for factor Kr and period scale ps.
float wv_shoreLevel(float Kr, float b, float ps) { return uWaveTide.x + sqrt(Kr * uWaveTide.z) * ps * (WV_SETUP + WV_BEAT * b); }

// Setup and surf beat fade out across the surf zone (hT: depth below the tide).
float wv_surfWeight(float hT) { return 1.0 - smoothstep(0.0, WV_SURF_DEPTH, hT); }

// Along the shore the sea's edge is not a ruled line: lobes a few metres
// across (a slowly changing pattern, wv_edgeLobes in 0..1) pull it back by
// up to 10 cm of elevation in the last 40 cm of depth h. The ocean draws its
// edge there, fading its water in over the first WV_EDGE_FADE of depth, and
// sandWetness keeps the sand the sea covers beyond that out of the wet-sand
// gloss, so both read the same pattern.
const float WV_EDGE_FADE = 0.01;
float wv_edgeLobes(vec2 p, float t) {
  return 0.6 * vnoise3(vec3(p.y / 3.1, p.x / 6.0, t * 0.05)) + 0.4 * vnoise3(vec3(p.y / 1.2, p.x / 2.5, t * 0.11 + 3.0));
}
float wv_seaLobe(float lobes, float h) { return 0.1 * smoothstep(0.3, 0.8, lobes) * (1.0 - smoothstep(0.0, 0.4, h)); }

// A crest of deep-water height H0 at ground g under water level z, from the
// Ks(ps TP, h) / Ks(TP, h): shoalRatio in crest.js.
const float WV_X0_TP = ${Pe((2*Math.PI/ie.TP)**2/ie.G)};
float wv_shoalD(float x0) {
  float kh = x0 * pow(1.0 - exp(-pow(x0, 1.25)), -0.4);
  return tanh(kh) * (1.0 + 2.0 * kh / sinh(min(2.0 * kh, 80.0)));
}
float wv_shoalRatio(float h, float ps) {
  if (ps == 1.0) return 1.0;
  float x0 = WV_X0_TP * h;
  return sqrt(wv_shoalD(x0) / wv_shoalD(x0 / (ps * ps)));
}

// fields transported at mean sea level (K and broken flag of levels 0-3 and
// 4-7), in a sea of period scale ps: (height, broken flag). See crestAtDepth.
vec2 wv_crestAtDepth(vec4 KL0, vec4 KL1, vec4 BL0, vec4 BL1, float H0, float g, float z, float ps) {
  float hM = max(-g, 0.15), h = max(z - g, 0.02);
  H0 *= wv_shoalRatio(h, ps);
  float He = H0 * hM / h;
  float Hc = clamp(He, WV_LEVEL_MIN, WV_LEVEL_MAX);
  vec4 w0, w1;
  wv_levelW(Hc, w0, w1);
  float beta = dot(BL0, w0) + dot(BL1, w1);
  return vec2(H0 * (dot(KL0, w0) + dot(KL1, w1)) * (1.0 + (Hc / He - 1.0) * clamp(beta, 0.0, 1.0)), beta);
}

// --- Shore table ---

// Shore table at along-shore position s (= z). inside = 1 within the table.
vec4 wv_shore(float s, out float inside) {
  float f = (s - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  float n = uWaveShoreGrid.z;
  inside = step(0.0, f) * step(f, n - 1.0);
  f = clamp(f, 0.0, n - 1.001);
  float i = floor(f);
  vec4 a = wv_shoreTexel(ivec2(int(i), 0));
  vec4 b = wv_shoreTexel(ivec2(int(i) + 1, 0));
  return mix(a, b, f - i);
}

// (T, x) of the waterline at along-shore s for mean water level z.
vec2 wv_shoreAtLevel(float s, float z) {
  float f = clamp((s - uWaveShoreGrid.x) / uWaveShoreGrid.y, 0.0, uWaveShoreGrid.z - 1.001);
  float g = clamp((z - uWaveShoreLevels.x) / uWaveShoreLevels.y, 0.0, uWaveShoreLevels.z - 1.001);
  ivec2 i = ivec2(int(f), int(g) + 1);
  float u = fract(f);
  vec2 a = mix(wv_shoreTexel(i).xy, wv_shoreTexel(i + ivec2(1, 0)).xy, u);
  vec2 b = mix(wv_shoreTexel(i + ivec2(0, 1)).xy, wv_shoreTexel(i + ivec2(1, 1)).xy, u);
  return mix(a, b, fract(g));
}

// Fades setup and surf beat out at the ends of the shore table (20 m).
float wv_shoreTaper(float s) {
  float a = uWaveShoreGrid.x, b = a + (uWaveShoreGrid.z - 1.0) * uWaveShoreGrid.y;
  return smoothstep(a, a + 20.0, s) * (1.0 - smoothstep(b - 20.0, b, s));
}

// Mean water level (m above MSL) over ground g at along-shore s at time t,
// where the waves' travel time is T: the tide, and in the surf zone setup
// and the surf beat arriving with the waves. sh, inside: wv_shore(s).
float wv_level(vec4 sh, float inside, float s, float g, float T, float t) {
  float surfK = inside * wv_shoreTaper(s) * sqrt(sh.z * uWaveTide.z) * wv_seaScale(t - T);
  return uWaveTide.x + surfK * wv_surfWeight(uWaveTide.x - g) * (WV_SETUP + WV_BEAT * wv_beat(t - T).x);
}

// Time since crest 0 reached the waterline of the moment at s (shore sample sh):
// crest m is there when this equals wv_crestTime(m).
float wv_shoreSince(vec4 sh, float s, float t) {
  return t - wv_shoreAtLevel(s, wv_shoreLevel(sh.z, wv_beat(t - sh.x).x, wv_seaScale(t - sh.x))).x;
}

// --- Swash (crestSwash, swashEdge, swashPeak, swashUncover) ---

struct WvSwash {
  float m, t;      // crest index, its retarded arrival time (wv_crestTime)
  float H0, I;     // deep-water height (m), interval to the next crest (s)
  float B0, B1;    // mean level at its arrival and at the next crest's (m)
  float R, lo;     // run-up above the mean level, backwash low relative to it (m)
  float lo1;       // the backwash low at the next crest's arrival (m)
  float tUp, dur;  // rise time and swash duration (s)
};

// Along the beach a crest's run-up comes in tongues: lobes about 3 m and
// 1 m across reach up to 30% further or shorter, a pattern of their own for
// each crest (without them every swash edge is a contour, a ruled line on
// this straight beach). Q: the ray label (m along the beach). Same as
// swashLobes() in crest.js.
float wv_swashLobes(float Q, float m) {
  return 1.0 + 0.6 * (0.65 * vnoise3(vec3(Q / 2.7, m, 51.3)) + 0.35 * vnoise3(vec3(Q / 0.9, m, 57.9)) - 0.5);
}

WvSwash wv_crestSwash(vec4 sh, float m) {
  vec4 a = wv_crestRec(m);
  WvSwash c;
  c.m = m; c.t = a.x; c.I = a.z;
  c.H0 = a.y * wv_alongCrest(sh.y, m);
  float s0 = wv_seaScale(a.x), s1 = wv_seaScale(a.x + a.z);
  c.B0 = wv_shoreLevel(sh.z, a.w, s0);
  c.B1 = wv_shoreLevel(sh.z, wv_crestRaw(m + 1.0).w, s1);
  c.R = WV_RUNUP_INC * sqrt(max(c.H0 * sh.z, 0.0) * WV_L0) * s0 * wv_swashLobes(sh.y, m);
  // (Not lobed per crest: a drained crest's water stands at this low until
  // the next crest's front reaches it, and the two must agree.)
  float lo = -WV_SWASH_LO * sqrt(sh.z * uWaveTide.z);
  c.lo = lo * s0; c.lo1 = lo * s1;
  c.dur = WV_DUR * max(c.I, WV_MIN_T);
  c.tUp = WV_PEAK * c.dur;
  return c;
}

float wv_swashBase(WvSwash c, float tau) { return mix(c.B0, c.B1, clamp(tau / c.I, 0.0, 1.0)); }
float wv_swashLow(WvSwash c, float tau) { return mix(c.lo, c.lo1, clamp(tau / c.I, 0.0, 1.0)); }

// Swash edge elevation (m above MSL) tau s after the crest reached the waterline.
float wv_swashEdge(WvSwash c, float tau) {
  float b = wv_swashBase(c, tau), lo = wv_swashLow(c, tau);
  if (tau < 0.0 || tau >= c.dur) return b + lo;
  if (tau < c.tUp) { float x = 1.0 - tau / c.tUp; return b + lo + (c.R - lo) * (1.0 - x * x); }
  float x = (tau - c.tUp) / (c.dur - c.tUp);
  return b + c.R - (c.R - lo) * pow(x, 1.6);
}

float wv_swashPeak(WvSwash c) { return wv_swashBase(c, c.tUp) + c.R; }

// Time after arrival at which the draining edge uncovers elevation y (below the peak).
float wv_swashUncover(WvSwash c, float y) {
  float tau = c.tUp;
  for (int i = 0; i < 2; i++) {
    float x = pow(clamp((c.R - (y - wv_swashBase(c, tau))) / max(c.R - wv_swashLow(c, tau), 1e-3), 0.0, 1.0), 1.0 / 1.6);
    tau = c.tUp + x * (c.dur - c.tUp);
  }
  return tau;
}

// Cellular lace: a foam network around rounded holes (0 in the holes).
float wv_lace(vec2 p, int seed) {
  vec2 i = floor(p), fr = p - i;
  float d1 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 c = ivec3(ivec2(i) + ivec2(x, y), seed);
    vec2 o = 0.15 + 0.7 * vec2(hash3i(c), hash3i(c + ivec3(0, 0, 101)));
    vec2 d = vec2(x, y) + o - fr;
    float r = 0.75 + 0.5 * hash3i(c + ivec3(0, 0, 211));   // hole size varies
    d1 = min(d1, dot(d, d) / (r * r));
  }
  return smoothstep(0.18, 0.42, sqrt(d1));
}

// Bubble lace pattern at world point p (0 in hole centres, 1 on the network).
float wv_lacePat(vec2 p) {
  vec2 wq = p * 2.2 + 0.6 * vec2(vnoise3(vec3(p * 0.9, 1.0)), vnoise3(vec3(p * 0.9, 5.0)));
  return 0.65 * wv_lace(wq, 17) + 0.35 * wv_lace(wq * 2.7 + 9.0, 23);
}

// Edge softness of the lace threshold for pixel footprint fw (m).
float wv_laceSoft(float fw) { return 0.06 + clamp(fw * 2.5, 0.0, 0.5); }

// Bubble lace coverage for foam density dens (0..1) at world point p: as dens
// falls the holes grow, the network opens up and breaks into dots. fw is the
// pixel footprint (m); unresolved lace fades to its mean coverage.
float wv_bubbleLace(vec2 p, float dens, float fw) {
  if (dens <= 0.0) return 0.0;
  // Threshold chosen so coverage is exactly 0 at zero density (pat <= 1).
  float soft = wv_laceSoft(fw), thr = 1.0 + soft - dens * (1.0 + 2.0 * soft);
  float c = smoothstep(thr - soft, thr + soft, wv_lacePat(p));
  return mix(c, 0.9 * dens * dens, smoothstep(0.04, 0.25, fw));
}

// Inverse of smoothstep(0, 1, x) on [0, 1].
float wv_invSmooth(float y) { return 0.5 - sin(asin(1.0 - 2.0 * clamp(y, 0.0, 1.0)) / 3.0); }

// Swash film thickness (m) at elevation e below the edge, tau s after the
// bore's arrival (timing tm = rise, duration): thick sheet in the uprush,
// thin draining film after.
float wv_filmThick(float e, float tau, vec2 tm) {
  if (e <= 0.0) return 0.0;
  float drain = clamp((tau - tm.x) / (tm.y - tm.x), 0.0, 1.0);
  return min(e * mix(0.35, 0.2, drain), mix(0.07, 0.02, drain));
}

// --- Foam from breaking (crest.js FOAM: entrainedAir, foamWhite) ---

// Plume of a broken crest of height H in water h deep with plunging factor
// P: (air, m^3 per m^2 of surface; s for it to degas). The share of the
// dissipation rho g H^3 / (4 h) that pulls air down to the plume's mean depth.
vec2 wv_entrainedAir(float H, float h, float P) {
  float a = mix(WV_FOAM_ENTRAIN.x, WV_FOAM_ENTRAIN.y, P);
  float zbar = 0.5 * max(min(mix(WV_FOAM_PLUME.x, WV_FOAM_PLUME.y, P) * H, h), 0.01);
  return vec2(a * H * H * H / (4.0 * max(h, 0.02) * zbar), zbar / WV_FOAM_RISE);
}

// Air (m^3 per m^2) in the roller of a broken crest of height H, plunging
// factor P, len x H long: its void fraction over its cross-section.
float wv_rollerAir(float H, float P, float len) {
  return mix(WV_FOAM_VOID.x, WV_FOAM_VOID.y, P) * H / len;
}

// Whiteness (coverage 0..1) of V m^3 of air per m^2 in bubbles: the
// two-stream reflectance t / (2 + t) of its reduced optical depth.
float wv_foamWhite(float V) {
  float t = WV_FOAM_OPT * max(V, 0.0);
  return t / (2.0 + t);
}

// Residual foam flux (m^3 of air per s per m of beach) the bores carry in
// at tau s of travel time before the mean-sea-level waterline: the table of
// WaveField.carriedFoam, at travel times ${rr} (k / ${_a-1})^2 s.
float wv_carriedFoam(float tau) {
  float x = min(sqrt(max(tau, 0.0) / ${Pe(rr)}), 1.0) * ${Pe(_a-1)};
  int i = int(min(floor(x), ${Pe(_a-2)}));
  return mix(uWaveFoamCarry[i], uWaveFoamCarry[i + 1], x - float(i));
}

// Stranded foam that crest m (deep-water height H0) leaves on the sand at
// along-shore s: (amount 0..1, lifetime s, band width m of elevation). About
// 70 % of crests leave some, patchy along the beach; the sea's bigger crests
// leave more. The amount follows the beach foam supply (uWaveTide.w), the
// lifetime the water's foam persistence (uWaveFoamWater.z), the band's
// width the crest's height. strandParams in crest.js.
vec3 wv_strandParams(float s, float m, float H0) {
  float big = clamp(H0 / (WV_H0_MEAN * uWaveTide.z), 0.5, 1.6);
  float n = vnoise3(vec3(s / 30.0, m, 21.7));
  float amt = smoothstep(0.34 - 0.12 * (big - 1.0), 0.6, n) * clamp(0.3 + 0.6 * big, 0.0, 1.0);
  float life = 10.0 + 24.0 * vnoise3(vec3(s / 80.0, m, 33.1)) + 8.0 * (big - 1.0);
  float bw = (0.02 + 0.05 * vnoise3(vec3(s / 50.0, m, 41.3))) * clamp(H0 / WV_H0_MEAN, 0.5, 1.6);
  return vec3(min(amt * uWaveTide.w, 1.0), max(life, 8.0) * uWaveFoamWater.z, bw);
}

// Fresh stranded-foam density of a crest at ground elevation y (world p):
// a lacy band along its run-up line and streaks down the uncovered slope.
float wv_strandDensity(vec3 sp, float R, float y, vec2 p, float m) {
  // The foam line meanders (up to ~3 cm of elevation over 0.5-6 m along the
  // beach), so its limits don't follow the straight elevation contours.
  y += 0.04 * (vnoise3(vec3(p * 0.17, m + 0.9)) - 0.5) + 0.03 * (vnoise3(vec3(p * 0.45, m + 0.7)) - 0.5)
     + 0.012 * (vnoise3(vec3(p * 1.7, m + 0.3)) - 0.5);
  float band = exp(-pow((R - y) / sp.z, 2.0));
  // Streaks down the slope, from domain-warped noise (unwarped value noise
  // thresholded this sharply shows its axis-aligned lattice).
  vec2 q = p + 2.5 * vec2(vnoise3(vec3(p * 0.21, m + 0.15)), vnoise3(vec3(p * 0.21, m + 0.55))) - 1.25;
  float streak = smoothstep(0.45, 0.9, vnoise3(vec3(q.y / 1.4, q.x / 5.0, m + 0.5)));
  // Ragged upper edge: the foam line wanders just below the run-up limit.
  float rag = vnoise3(vec3(p.y / 0.6, p.x / 0.6, m + 0.25));
  float below = smoothstep(R + 0.01, R - 0.05, y) * smoothstep(R - 0.3, R - 0.1, y);
  return sp.x * max(band, 0.5 * streak * below) * smoothstep(R, R - 0.004 - 0.02 * rag, y);
}
#endif
`,ma=Bi+`
#ifndef BEACH_WAVE_FIELD
#define BEACH_WAVE_FIELD
uniform highp sampler2DArray uWaveField;    // layer 0: T, dT/dx, dT/dz, ground; layer 1: K, Q, bed slope along the ray
uniform highp sampler2DArray uWaveLevels;   // layer 0: K per height level, levels 0-3 in rows 0..nz-1, 4-7 in rows nz..2nz-1;
                                            // layer 1: broken flag per height level, the same layout (half float)
// Far ground (50 m cells) and accurate ground over the beach face (rows: s, columns: n), in the data atlas.
vec4 wv_farTexel(ivec2 ij) { return da_texel(uWaveTableBase.x + ij.y * uWaveTableWidth.x + ij.x); }
vec4 wv_beachTexel(ivec2 ij) { return da_texel(uWaveTableBase.w + ij.y * uWaveTableWidth.w + ij.x); }
uniform vec4 uWaveGrid;       // x0, z0, cell
uniform vec2 uWaveGridN;
uniform vec4 uWaveFarGrid;
uniform vec2 uWaveFarN;
uniform vec4 uWaveDir;        // deep-water direction (x, z), 1/c0, period
uniform vec3 uWaveBeachGrid;  // n0, dn, columns (rows follow uWaveShoreGrid)

struct WvField { float T; vec2 gT; float g; float K; float Q; float S; vec4 KL0; vec4 KL1; vec4 BL0; vec4 BL1; };

// In the inner surf the bores' fronts are not the crests' ruled lines: they
// run ahead in tongues and lag in bays a metre or so along the beach. A
// travel-time offset (s) over ground shallower than 2.5 m, a pattern a few
// metres and about one metre across. Same as boreJitter() in waveField.js.
float wv_boreJitter(vec2 p, float g) {
  float w = smoothstep(-2.5, -1.2, g);
  if (w <= 0.0) return 0.0;
  return w * 0.8 * (0.65 * vnoise3(vec3(p.y / 2.6, p.x / 5.0, 71.3)) + 0.35 * vnoise3(vec3(p.y / 0.9, p.x / 1.7, 77.9)) - 0.5);
}

vec4 wv_tex4(sampler2DArray tx, int layer, ivec2 ii, vec2 t) {
  ivec3 i = ivec3(ii, layer);
  vec4 a = texelFetch(tx, i, 0), b = texelFetch(tx, i + ivec3(1, 0, 0), 0);
  vec4 c = texelFetch(tx, i + ivec3(0, 1, 0), 0), d = texelFetch(tx, i + ivec3(1, 1, 0), 0);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

void wv_bilin(vec2 f, inout WvField r, bool withGround) {
  f = clamp(f, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  vec4 A = wv_tex4(uWaveField, 0, ii, t), B = wv_tex4(uWaveField, 1, ii, t);
  r.T = A.x; r.gT = A.yz; if (withGround) r.g = A.w;
  r.K = B.x; r.Q = B.y; r.S = B.z;
  ivec2 hi = ii + ivec2(0, int(uWaveGridN.y));
  r.KL0 = wv_tex4(uWaveLevels, 0, ii, t); r.KL1 = wv_tex4(uWaveLevels, 0, hi, t);
  r.BL0 = wv_tex4(uWaveLevels, 1, ii, t); r.BL1 = wv_tex4(uWaveLevels, 1, hi, t);
}

float wv_groundFar(vec2 p) {
  vec2 f = (p - uWaveFarGrid.xy) / uWaveFarGrid.z;
  if (any(lessThan(f, vec2(0.0))) || any(greaterThan(f, uWaveFarN - 1.0))) return -60.0;
  f = min(f, uWaveFarN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  float a = wv_farTexel(ii).x, b = wv_farTexel(ii + ivec2(1, 0)).x;
  float c = wv_farTexel(ii + ivec2(0, 1)).x, d = wv_farTexel(ii + ivec2(1, 1)).x;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

// Accurate ground from the beach table at p (x, z). ok: its weight, 1
// inside, falling to 0 over the table's last 3 m (and two rows) so the ground
// hands over to the 3 m grid without a step (a step of a few centimetres
// showed as a straight seam in the thin swash film).
float wv_beachGround(vec2 p, out float ok) {
  ok = 0.0;
  float fr = (p.y - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  if (fr < 0.0 || fr > uWaveShoreGrid.z - 1.0) return 0.0;
  float r = min(floor(fr), uWaveShoreGrid.z - 2.0), u = fr - r;
  int ri = int(r);
  float xa = wv_shoreTexel(ivec2(ri, 0)).w, xb = wv_shoreTexel(ivec2(ri + 1, 0)).w;
  float xs = mix(xa, xb, u), d = (xb - xa) / uWaveShoreGrid.y;
  float fc = ((p.x - xs) * inversesqrt(1.0 + d * d) - uWaveBeachGrid.x) / uWaveBeachGrid.y;
  if (fc < 0.0 || fc > uWaveBeachGrid.z - 1.0) return 0.0;
  float c = min(floor(fc), uWaveBeachGrid.z - 2.0), v = fc - c;
  ivec2 ii = ivec2(int(c), ri);
  float a = wv_beachTexel(ii).x, b = wv_beachTexel(ii + ivec2(1, 0)).x;
  float e = wv_beachTexel(ii + ivec2(0, 1)).x, g = wv_beachTexel(ii + ivec2(1, 1)).x;
  ok = smoothstep(0.0, 12.0, fc) * smoothstep(0.0, 12.0, uWaveBeachGrid.z - 1.0 - fc)
     * smoothstep(0.0, 2.0, fr) * smoothstep(0.0, 2.0, uWaveShoreGrid.z - 1.0 - fr);
  return mix(mix(a, b, v), mix(e, g, v), u);
}

// Ground height only: the beach table where it covers, else the 3 m grid.
float wv_ground(vec2 p) {
  float ok;
  float bg = wv_beachGround(p, ok);
  if (ok >= 1.0) return bg;
  vec2 f = clamp((p - uWaveGrid.xy) / uWaveGrid.z, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  ivec3 i3 = ivec3(ii, 0);
  float a = texelFetch(uWaveField, i3, 0).w, b = texelFetch(uWaveField, i3 + ivec3(1, 0, 0), 0).w;
  float c = texelFetch(uWaveField, i3 + ivec3(0, 1, 0), 0).w, d = texelFetch(uWaveField, i3 + ivec3(1, 1, 0), 0).w;
  return mix(mix(mix(a, b, t.x), mix(c, d, t.x), t.y), bg, ok);
}

// Same rule as WaveField.sample(): grid inside, else the plane wave, except
// beyond the outflow edge (the south edge for a swell travelling south, the
// north for one travelling north), continued along straight rays.
WvField wv_field(vec2 p) {
  WvField r;
  vec2 gmax = uWaveGrid.xy + (uWaveGridN - 1.0) * uWaveGrid.z;
  vec2 d = uWaveDir.xy;
  if (all(greaterThanEqual(p, uWaveGrid.xy)) && all(lessThanEqual(p, gmax))) {
    wv_bilin((p - uWaveGrid.xy) / uWaveGrid.z, r, true);
    float ok;
    float bg = wv_beachGround(p, ok);
    r.g = mix(r.g, bg, ok);
    r.T += wv_boreJitter(p, r.g);
    return r;
  }
  r.g = wv_groundFar(p);
  // Beyond the outflow edge: back-trace along the deep-water direction to the
  // edge and continue its T at deep-water speed (WaveField._outflowEdge).
  bool south = d.y > 0.0;
  float ze = south ? gmax.y : uWaveGrid.y;
  float s = (p.y - ze) / d.y;
  if (abs(d.y) > 1e-6 && s > 0.0) {
    float xe = p.x - d.x * s;
    if (xe >= uWaveGrid.x && xe <= gmax.x) {
      wv_bilin(vec2((xe - uWaveGrid.x) / uWaveGrid.z, south ? uWaveGridN.y - 1.001 : 0.0), r, false);
      r.T += s * uWaveDir.z;
      return r;
    }
  }
  r.T = dot(p, d) * uWaveDir.z;
  r.gT = d * uWaveDir.z;
  r.K = 1.0;
  r.Q = dot(p, vec2(-d.y, d.x));
  r.S = 0.0;
  r.KL0 = r.KL1 = vec4(1.0);
  r.BL0 = r.BL1 = vec4(0.0);
  return r;
}

struct WvWave {
  float level;    // mean water level (m above MSL): tide, and setup and surf beat in the surf zone
  float eta;      // elevation above the mean level (m)
  vec2 grad;      // d eta / d(x, z)
  float H;        // local height, crest to trough (m)
  float h;        // water depth below the mean level (m)
  float b;        // steepening index of this crest, H / (GAMMA_B h); breaks near 1
  float surf;     // 0..1 fraction of a mean crest's energy already lost (surf zone)
  float w;        // continuous crest count
  float v;        // phase in (-0.5, 0.5]: 0 crest, < 0 front face, > 0 back
  float delta;    // front-face fraction of the wavelength
  float brk;      // 0..1 crest is broken (spilling bore)
  float fresh;    // 0..1 crest has just broken (heavy whitewater)
  float collapse; // 0..1 broken and settled into a bore
  float top;      // 0..1 height within the wave (1 = crest)
  vec2 k;         // propagation direction
  float L;        // local wavelength (m)
  float sharp;    // profile exponent (wv_shape)
  float plunge;   // 0..1 a plunging crest's face stands up while its lip is thrown (breakers.js)
  float ps;       // the sea's period here over the record's (wv_seaScale)
  float passed;   // 0..1 the crest that last passed p was broken here (the foam trail's source)
  float Hw;       // height (m) of the crest that last passed p, as it passed (the trail's plume)
};

// Asymmetric peaked profile: back face u in [0, 1-delta], front face
// [1-delta, 1], crest at u = 0. Returns (shape in [0,1], d shape / du).
vec2 wv_shape(float u, float delta, float p) {
  float th, dth;
  if (u < 1.0 - delta) { dth = WV_PI / (1.0 - delta); th = u * dth; }
  else { dth = WV_PI / delta; th = WV_PI + (u - (1.0 - delta)) * dth; }
  float c = max(0.5 + 0.5 * cos(th), 1e-5);
  float s = pow(c, p);
  return vec2(s, p * s / c * (-0.5 * sin(th)) * dth);
}

// Wave state at p. The crest's height and broken flag come from the
// breaking transport, interpolated by its deep-water height and the water
// level (wv_crestAtDepth). The breaking stage is a property of each crest,
// so it is evaluated where this crest is, not at p, with the setup and surf
// beat that crest carries; near the trough it blends back to the local
// value to keep eta continuous.
WvWave wv_wave(WvField f, vec2 p, float t) {
  WvWave r;
  vec2 cc = wv_crestCountAt(f.T, t);
  r.w = cc.x;
  float u = fract(r.w);
  r.v = u > 0.5 ? u - 1.0 : u;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  r.ps = wv_seaScale(t - max(f.T, uWaveClockN.y));   // seaward of the field, the edge's (wv_crestCountAt)
  float surfK = inside * wv_shoreTaper(p.y) * sqrt(sh.z * uWaveTide.z) * r.ps;
  float tide = uWaveTide.x;
  r.level = wv_level(sh, inside, p.y, f.g, f.T, t);
  r.h = r.level - f.g;
  float gl = max(length(f.gT), 1e-5);
  r.k = f.gT / gl;
  r.L = 1.0 / (gl * cc.y);   // crest spacing here (m)
  r.eta = 0.0; r.grad = vec2(0.0); r.H = 0.0; r.b = 0.0; r.surf = 0.0;
  r.delta = 0.5; r.brk = 0.0; r.fresh = 0.0; r.collapse = 0.0; r.top = 0.0; r.sharp = 1.0; r.plunge = 0.0; r.passed = 0.0; r.Hw = 0.0;
  if (r.h <= 0.0) return r;
  float hh = max(r.h, 0.01);
  vec2 cd = wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, r.w), f.g, r.level, r.ps);
  r.H = cd.x;
  float beta = cd.y;
  float b = r.H / (WV_GAMMA_B * hh);
  float rs = r.H / (WV_GAMMA_S * hh);
  vec4 mw0, mw1;
  wv_levelW(WV_H0_MEAN * uWaveTide.z, mw0, mw1);
  r.surf = clamp(1.0 - (dot(f.KL0, mw0) + dot(f.KL1, mw1)) / max(f.K, 1e-3), 0.0, 1.0);
  float wt = smoothstep(0.3, 0.5, abs(r.v));
  float Sc = f.S, Hc = r.H;   // mean bed slope to the shore and height at the crest
  float betaHere = beta;      // the broken flag here, without sections
  if (wt < 1.0 && (b > 0.3 || beta > 0.02)) {
    // The crest's breaking state at its own place (pass 0), and where it
    // was wv_breakDelay s ago (pass 1). On the front face that is the crest
    // now; behind it, the crest as it passed this point, so the whitewater
    // it leaves starts where it broke and widens as the break peels along
    // it (a wedge from the peak), instead of the whole trail behind a
    // section turning white the moment its crest breaks. The delay only moves the onset of
    // breaking: a late section takes the delayed state only while it is
    // less broken than its own (an early one only while it is more), so
    // where the crest re-forms, and once its bore is established, every
    // section reads the same state. (Delaying the whole state shifted every
    // zone of the surf, each re-forming and breaking line, by a different
    // distance per section, and their edges showed as ruled stripes.)
    float mc = floor(r.w + 0.5);
    vec4 rc = wv_crestRaw(mc);   // its height (times E below) and surf beat
    rc.y *= uWaveTide.z;
    float dly = wv_breakDelay(f.Q, mc, hh, wv_plunge(f.S, r.H, r.ps));
    vec4 st = vec4(0.0); vec2 sh = vec2(0.0);   // (b, rs, beta, S), (H, h)
    for (int i = 0; i < 2; i++) {
      vec2 pc = p + r.k * (min(r.v, 0.0) * r.L - (i == 0 ? 0.0 : dly) / gl);
      WvField fc = wv_field(pc);
      float zc = tide + surfK * wv_surfWeight(tide - fc.g) * (WV_SETUP + WV_BEAT * rc.w);
      float hc = max(zc - fc.g, 0.01);
      vec2 cdc = wv_crestAtDepth(fc.KL0, fc.KL1, fc.BL0, fc.BL1, rc.y * wv_alongCrest(fc.Q, mc), fc.g, zc, r.ps);
      vec4 s4 = vec4(cdc.x / (WV_GAMMA_B * hc), cdc.x / (WV_GAMMA_S * hc), cdc.y, fc.S);
      if (i == 0) {
        st = s4; sh = vec2(cdc.x, hc);
        if (abs(dly) < 0.01) break;
      } else {
        float use = smoothstep(0.0, WV_SEC_HAND, sign(dly) * (st.z - s4.z));
        st = mix(st, s4, use); sh = mix(sh, vec2(cdc.x, hc), use);
      }
    }
    b = mix(st.x, b, wt);
    rs = mix(st.y, rs, wt);
    beta = mix(st.z, beta, wt);
    Sc = mix(st.w, Sc, wt);
    Hc = mix(sh.x, Hc, wt);
  }
  r.b = b;
  float shallow = smoothstep(0.2, 0.03, hh / r.L);
  r.brk = smoothstep(0.3, 0.7, beta);
  r.fresh = r.brk * smoothstep(1.3, 1.8, rs);
  r.collapse = r.brk * (1.0 - r.fresh);
  float pre = smoothstep(0.55, 1.0, b) * (1.0 - r.brk);
  // Spilling breakers: a moderately steep front carrying the roller.
  r.delta = mix(0.5 - 0.1 * shallow - 0.3 * pre * pre, mix(0.12, 0.18, r.collapse), r.brk);
  float sharp = mix(1.0 + 1.0 * shallow + 1.3 * pre * pre, mix(1.9, 1.5, r.collapse), r.brk);
  // Plunging: the front face stands up as the crest breaks, while its
  // broken flag is switching on (0.25-0.72, the crest's first metre or two
  // of travel after the break) and it is still at the breaking limit (b >
  // 0.8; a bore further in has relaxed to ~0.6, and near the waterline,
  // where b rises again, its flag is past 0.85). It collapses into the
  // roller as the lip (breakers.js's sheet) lands.
  r.plunge = wv_plunge(Sc, Hc, r.ps) * smoothstep(0.25, 0.45, beta) * (1.0 - smoothstep(0.55, 0.72, beta)) * smoothstep(0.75, 0.9, b);
  r.delta = mix(r.delta, max(min(r.delta, WV_PLUNGE_FACE * r.H / r.L), 0.008), r.plunge);
  // It stays glassy until the lip lands: the whitewater (the roller and its
  // foam) starts as the plunge ends.
  float glassy = 1.0 - r.plunge;
  r.brk *= glassy; r.fresh *= glassy; r.collapse *= glassy;
  // Ahead of this crest the water was last passed by the one before it:
  // its trail follows that crest's state here, not this crest's (which,
  // broken in sections, drew each section's footprint ahead of it). Past
  // half a wavelength behind a crest its state is the local one too.
  r.passed = r.v >= 0.0 ? r.brk : smoothstep(0.3, 0.7, betaHere);
  // Its height as it passed: behind a crest, the crest's own here; ahead of
  // one, the crest before it (floor of the count).
  r.Hw = r.v >= 0.0 ? Hc : wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, floor(r.w)), f.g, r.level, r.ps).x;
  // A broken crest squashes flat as the water shallows: its front lengthens
  // and its profile rounds (its height already follows GAMMA_S h), so the
  // roller, which spans the front, thins and spreads.
  float squash = r.brk * (1.0 - smoothstep(WV_SQUASH.x, WV_SQUASH.y, hh));
  r.delta = mix(r.delta, max(r.delta, WV_SQUASH.z), squash);
  sharp = mix(sharp, 1.1, squash);
  r.sharp = sharp;
  vec2 s = wv_shape(u, r.delta, sharp);
  float mean = inversesqrt(WV_PI * (sharp + 0.25));
  r.top = s.x;
  r.eta = r.H * (s.x - mean);
  r.grad = -r.H * s.y * f.gT * cc.y;
  return r;
}
#endif
`});function Rc(t,e=Bm){let a=42844e-9+1/(.157*(t+64.993)**2-91.296),o=1.541+.01998*t-952e-7*t*t,s=7.974-.07561*t+4724e-7*t*t;return a*(1+o*e+s*e*e)}function Om(t,e){let a=o=>(846e-7+163e-8*o-335e-10*o*o)*(Math.max(t,0)+3.354-.062*o)**2;return a(e)/a(en)}function Mc(){return Ta.t}function Cc(){return Ta.c}function kc(t){let e=Ac(Number.isFinite(Number(t))?Number(t):en,Ec.min,Ec.max);e!==Ta.t&&(Ta.t=e,Hc())}function Lc(t){let e=Ac(Number.isFinite(Number(t))?Number(t):Ii,_c.min,_c.max);e!==Ta.c&&(Ta.c=e,Hc())}function Fc(t){return Ui.add(t),()=>Ui.delete(t)}function Hc(){Ta.foam=null;for(let t of Ui)t()}function so(){if(!Ta.foam){let t=Ta.c,e=Ii,a=Ta.t,o=Tc(t)/Tc(e),s=o*(Rc(a)/Rc(en));Ta.foam={yield:Ze.YIELD*(t/(t+Oi)/(e/(e+Oi))),life:Ze.LIFE*s,persist:s,whitecapLife:s,whitecapCover:r=>o*Om(r,a)}}return Ta.foam}var en,Ec,Ii,_c,Oi,Bm,Tc,Ta,Ui,Ac,ir=Y(()=>{Vo();en=12.3,Ec={min:9,max:18,step:.1},Ii=.4,_c={min:.1,max:1.5,step:.05},Oi=.16,Bm=.0335,Tc=t=>1+Math.max(t,0)/Oi;Ta={t:en,c:Ii,foam:null},Ui=new Set,Ac=(t,e,a)=>Math.min(a,Math.max(e,t))});import*as ro from"./vendor/three-0.187.0/three.module.js";function Im(t){let e=Math.max(t,.05),a=Ba*qi/(e*e),o=3.5*(Ba/e)*Math.pow(a,-.33),s=.877*Ba/(2*Math.PI*e),r=Math.max(o,s),n=.0016*Math.sqrt(Ba*qi)*e/Ba,i=.21*e*e/Ba,l=Math.max(.076*Math.pow(Math.min(a,14300*1e3),-.22),.0081);return{lp:Ba/(2*Math.PI*r*r),hs:Math.min(n,i),wp:2*Math.PI*r,alpha:l}}function qm(t){let e=Math.max(t,.2),a=Ba/(e*e),o=.84*Math.pow(Math.tanh(Math.pow(a*qi/22e3,.4)),-.75),s=a*o*o,r=Vi(s),n=Math.sqrt((.8+.065*e)*.001)*e,i=Math.max(0,.01*(1+(n<=lr?1:3)*Math.log(n/lr))),l=.006*Math.sqrt(o),h=o<1?1.7:1.7+6*Math.log(o),c=.08*(1+4*Math.pow(o,-3)),d=p=>{let m=Vi(p),v=Math.exp(-1.25*(s/p)**2),x=Math.pow(h,Math.exp(-((Math.sqrt(p/s)-1)**2)/(2*c*c))),g=v*x*Math.exp(-o/Math.sqrt(10)*(Math.sqrt(p/s)-1)),b=Math.exp(-.25*(p/Nc-1)**2);return .5*l*(r/m)*g+.5*i*(lr/m)*b};return{mss:(p,m,v=()=>1)=>{let g=Math.log(p),b=(Math.log(m)-g)/48,S=0;for(let w=0;w<48;w++){let y=Math.exp(g+(w+.5)*b);S+=d(y)*v(y)*b}return S},spread:p=>{let m=Vi(p);return Math.tanh(Math.log(2)/4+4*Math.pow(m/r,2.5)+.13*(n/lr)*Math.pow(lr/m,2.5))},kp:s}}function zc(t,e){let a=Math.PI*(t-.5);for(let o=0;o<6;o++)a-=((a+Math.PI/2+.5*e*Math.sin(2*a))/Math.PI-t)*Math.PI/(1+e*Math.cos(2*a));return a}function Ra(){return ta.u10}function Xi(t){ta.u10=Math.max(0,Math.min(Number(t)||0,30)),rn()}function Wc(t){if(!ta.sea){let e=Ke(4711),a=t*Math.PI/180,o=[];for(let r=0;r<dr;r++){let n=bs*Math.pow(on/bs,r/(dr-1)),i=e();for(let l=0;l<cr;l++){let h=r*cr+l;o.push({band:r,lam:n*Math.pow(hr,.5*(e()-.5)),q:(l+i)/cr%1,back:h%8===5})}}o.sort((r,n)=>n.lam-r.lam);let s=o.map(r=>{let n=2*Math.PI/r.lam;return new ro.Vector4(n,0,Math.sqrt(Ba*n+.074/1e3*n*n*n),0)});ta.sea={parts:o,base:a,uniforms:{uWindSea:{value:s},uWindSeaTail:{value:Array.from({length:no+2>>1},()=>new ro.Vector4)},uWindDir:{value:new ro.Vector2(Math.sin(a),-Math.cos(a))},uWindParams:{value:new ro.Vector4},uWhitecap:{value:new ro.Vector4}}},rn()}return ta.sea.uniforms}function sn(t){if(!ta.wave){let e=Ke(1234),a=t*Math.PI/180,o=[];for(let r=0;r<$i;r++){let n=e();for(let i=0;i<an;i++)o.push({band:r,at:e(),q:(i+n)/an%1})}let s=o.map(()=>new ro.Vector4(1,0,0,0));ta.wave={parts:o,base:a,uniform:{value:s},chop:{value:new ro.Vector4(2.5,0,0,0)}},rn()}return{uWaveWind:ta.wave.uniform,uWindChop:ta.wave.chop}}function rn(){let t=ta.u10,e=io,a=qm(t),o=Um(t)/a.mss(.05,2e4);if(ta.sea){let{parts:s,base:r,uniforms:n}=ta.sea,i=n.uWindSea.value,l=new Array(no),h=new Array(no);s.forEach((x,g)=>{let b=bs*Math.pow(on/bs,x.band/(dr-1)),S=2*Math.PI/b,w=Math.hypot(i[g].x,i[g].y),y=o*a.mss(S/Math.sqrt(hr),S*Math.sqrt(hr))/cr*Vm(x.lam,t),T=zc(x.q,a.spread(w)),E=r+T+(x.back?Math.PI:0);i[g].set(w*Math.sin(E),-w*Math.cos(E),i[g].z,Math.sqrt(2*y)),l[g]=y,h[g]=y*Math.cos(2*T)});let c=tn(1,2.2,t),d=Math.max(o*a.mss(Dc,2e4)*c,4e-4),f=o*a.mss(Dc,2e4,x=>.5*a.spread(x))*c,u=n.uWindSeaTail.value,p=x=>{let g=u[x>>1];x&1?(g.z=d,g.w=f):(g.x=d,g.y=f)};p(no);for(let x=no-1;x>=0;x--)d+=l[x],f+=h[x],p(x);let m=t<e?.3+.25*tn(.5,e,t):.55+.45*tn(4,7,t);n.uWindParams.value.set(.8,m,0,t);let v=.5*ct.BREAKER*Im(t).lp/(2*ct.AXES[1]);n.uWhitecap.value.set(Math.min(Pc(t),ct.MEAN_AREA),v,ct.LIFE*so().whitecapLife/ct.SHAPE,ct.DRIFT*t)}if(ta.wave){let{parts:s,base:r,uniform:n,chop:i}=ta.wave,l=bs*Math.sqrt(hr),h=2*Math.PI/a.kp,c=Math.max(1.15,Math.pow(1.5*h/l,1/$i));s.forEach((f,u)=>{let p=l*Math.pow(c,f.band),m=p*c,v=p*Math.pow(c,.25+.5*f.at),x=2*Math.PI/v,g=r+zc(f.q,a.spread(x)),b=o*a.mss(2*Math.PI/m,2*Math.PI/p)/an;n.value[u].set(x*Math.sin(g),-x*Math.cos(g),Math.sqrt(Ba*x),Math.min(Math.sqrt(2*b),.1)/x)});let d=4*Math.sqrt(n.value.reduce((f,u)=>f+.5*u.w*u.w,0));i.value.set(Math.max(.4/Math.max(d,.001),1),0,0,0)}}var dr,cr,no,$i,an,ji,io,bs,on,hr,Dc,qi,Ba,Um,Ki,Pc,ct,tn,Vm,Nc,lr,Vi,ta,Mo=Y(()=>{Xt();ir();dr=16,cr=3,no=dr*cr,$i=8,an=3,ji=$i*an,io=3,bs=2.4,on=.017,hr=Math.pow(bs/on,1/(dr-1)),Dc=2*Math.PI/(on/Math.sqrt(hr)),qi=1e5,Ba=9.81,Um=t=>.003+.00512*t,Ki=t=>384e-8*Math.pow(Math.max(t,0),3.41),Pc=(t=ta.u10)=>Ki(t)*so().whitecapCover(t),ct={AXES:[.2,.4],GROW:.1,FADE:.7,LIFE:3.5,BREAKER:.25,DRIFT:.03};{let t=ct.GROW,e=ct.FADE,a=o=>o-(1+e)*o*o/2+e*o*o*o/3;ct.SHAPE=t/2-(1+e)*t*t/3+e*t*t*t/4+a(1)-a(t)}ct.MEAN_AREA=Math.PI*ct.AXES[0]*ct.AXES[1]*ct.SHAPE;tn=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};Vm=(t,e)=>t<.3?tn(1,2.2,e):1,Nc=370,lr=.23,Vi=t=>Math.sqrt(Ba/t*(1+(t/Nc)**2));ta={u10:io,sea:null,wave:null,params:null};Fc(()=>rn())});import*as et from"./vendor/three-0.187.0/three.module.js";function $m(t,e,a){let o=Co(-2.5,-1.2,a);return o<=0?0:o*.8*(.65*ua(e/2.6,t/5,71.3)+.35*ua(e/.9,t/1.7,77.9)-.5)}function Xm(t,e){let o=t*t/ys*e,s=o*Math.pow(1-Math.exp(-Math.pow(o,1.25)),-.4)/e;for(let r=0;r<3;r++){let n=Math.tanh(s*e),i=ys*s*n-t*t,l=ys*n+ys*s*e*(1-n*n);s-=i/l}return s}function Yi(t,e=-1/0){let a=new Float32Array(4*To);return a.set([0,0,t,1/t]),{n:1,data:a,v:0,lo:e}}function Ss(){return fr||(fr=new Qi),fr}var ys,jm,Km,ut,Ym,Qm,Zm,Jm,ev,tv,Oa,Gc,Co,Bc,av,ov,fr,Qi,ur=Y(()=>{kt();Mt();Vo();Mo();ir();ki();Ti();Xt();Ga();ys=ie.G,jm={wsw:65,wnw:110},Km={period:13,dirDeg:jm.wnw,cell:3,bounds:[-1500,-2400,300,1300],far:{cell:50,bounds:[-5e3,-16e3,6e3,16e3]},shoreStep:1,levels:[-2.4,.2,25],sampleStep:5,iterations:2,transportIterations:2};ut=20,Ym=.5,Qm=1,Zm=7,Jm=17,ev=8*3600,tv=.15/3600,Oa=(t,e,a)=>t<e?e:t>a?a:t,Gc=t=>{let e=new Uint16Array(t.length);for(let a=0;a<t.length;a++)e[a]=et.DataUtils.toHalfFloat(t[a]);return e},Co=(t,e,a)=>{let o=Oa((a-t)/(e-t),0,1);return o*o*(3-2*o)},Bc=100,av=.5,ov=.25;fr=null;Qi=class t{constructor(e={}){let a=performance.now(),o={...Km,...e};this.period=o.period;let s=hc();this.sea={duration:s.duration,count:s.count,bins:s.bins,bin:s.bin,width:s.width,table:s.table,energy:1,clock:Yi(1)},this.epoch=o.epoch??Ja.getTime(),this.tideMode="real",this.tideOffset=0,this.dirDeg=o.dirDeg,this.omega=2*Math.PI/o.period;let r=o.dirDeg*Math.PI/180;this.dir={x:Math.sin(r),z:-Math.cos(r)},this.c0=ys/this.omega,this.cg0=this.c0/2,this.cell=o.cell;let[n,i,l,h]=o.bounds;this.x0=n,this.z0=i,this.nx=Math.floor((l-n)/o.cell)+1,this.nz=Math.floor((h-i)/o.cell)+1,this.x1=n+(this.nx-1)*o.cell,this.z1=i+(this.nz-1)*o.cell;let c=1e-6;this.inflow={west:this.dir.x>c,east:this.dir.x<-c,north:this.dir.z>c,south:this.dir.z<-c},this.outflowZ=this.dir.z<-c?this.z0:this.dir.z>c?this.z1:null,this._solve(o);let d=performance.now();this._buildFar(o.far);let f=performance.now();this._buildShore(o),this._buildBeach(),this._buildShoreLevels(o.levels),this.timings={solve:d-a,far:f-d,shoreAndBeach:performance.now()-f},this.sea.clock.lo=this._seaWindow().lo,this.buildMs=performance.now()-a,fr||(fr=this)}_solve(e){let{nx:a,nz:o,cell:s,x0:r,z0:n,x1:i,z1:l,inflow:h}=this,c=a*o,d=new Float32Array(c),f=new Float32Array(c),u=new Float32Array(c),p=new Float32Array(c),m=new Uint8Array(c),v=new Float64Array(c).fill(1/0),x=this.dir,g=this.c0,b=this.cg0,S=this.omega,w=512,y=.05,T=200,E=new Float32Array(w),_=new Float32Array(w);for(let D=0;D<w;D++){let $=y*Math.pow(T/y,D/(w-1)),te=Xm(S,$),re=S/te,pe=2*te*$,ke=.5*(1+(pe>50?0:pe/Math.sinh(pe)));E[D]=re,_[D]=ke*re}let R=Math.log(T/y),L=(D,$)=>{let te=Oa(Math.log(Math.max($,y)/y)/R*(w-1),0,w-1.001),re=Math.floor(te),pe=te-re;return D[re]+(D[re+1]-D[re])*pe};this.ks6=Math.sqrt(b/L(_,6));let H={},W=.15;for(let D=0;D<o;D++){let $=n+D*s,te=wt.at($);for(let re=0;re<a;re++){let pe=r+re*s,ke=D*a+re;if(pe-te>70){d[ke]=10;continue}bt(pe,$,H);let Fe=H.y;d[ke]=Fe;let fe;if(Fe<-W)fe=-Fe;else if(Fe<=.2&&H.rock<.5)fe=W;else if(H.zone==="beach"&&H.rock<.3&&H.headland<.3&&Fe<3.5)fe=W;else continue;let Q=L(E,fe)*Math.sqrt(1+.7*Math.exp(-fe/1.5)),ee=L(_,fe),xe=Math.min(h.west?pe-r:1/0,h.east?i-pe:1/0,h.north?$-n:1/0,h.south?l-$:1/0),Ee=Co(0,400,xe);Q=g+(Q-g)*Ee,ee=b+(ee-b)*Ee,f[ke]=1/Q,u[ke]=ee,p[ke]=fe}}for(let D=0;D<o;D++)for(let $=0;$<a;$++){if(!(h.west&&$===0||h.east&&$===a-1||h.north&&D===0||h.south&&D===o-1))continue;let te=D*a+$;if(f[te]===0)continue;let re=r+$*s,pe=n+D*s;v[te]=(re*x.x+pe*x.z)/g,m[te]=1}let U=[[1,1],[-1,1],[1,-1],[-1,-1]];for(let D=0;D<e.iterations;D++)for(let[$,te]of U){let re=te>0?0:o-1,pe=te>0?o:-1,ke=$>0?0:a-1,Fe=$>0?a:-1;for(let fe=re;fe!==pe;fe+=te){let Q=fe*a;for(let ee=ke;ee!==Fe;ee+=$){let xe=Q+ee,Ee=f[xe];if(Ee===0||m[xe])continue;let me=Math.min(ee>0?v[xe-1]:1/0,ee<a-1?v[xe+1]:1/0),$e=Math.min(fe>0?v[xe-a]:1/0,fe<o-1?v[xe+a]:1/0),Le=Ee*s,Ye,Qe=me-$e;Qe>=Le||Qe<=-Le?Ye=Math.min(me,$e)+Le:Ye=.5*(me+$e+Math.sqrt(2*Le*Le-Qe*Qe)),Ye<v[xe]&&(v[xe]=Ye)}}}let P=new Float32Array(c),Z=new Float32Array(c),B=D=>f[D]!==0&&v[D]<1/0;for(let D=0;D<o;D++)for(let $=0;$<a;$++){let te=D*a+$;if(!B(te))continue;let re=$>0&&B(te-1),pe=$<a-1&&B(te+1),ke=D>0&&B(te-a),Fe=D<o-1&&B(te+a);P[te]=re&&pe?(v[te+1]-v[te-1])/(2*s):pe?(v[te+1]-v[te])/s:re?(v[te]-v[te-1])/s:x.x/g,Z[te]=ke&&Fe?(v[te+a]-v[te-a])/(2*s):Fe?(v[te+a]-v[te])/s:ke?(v[te]-v[te-a])/s:x.z/g}let j=ie.LEVELS.length,se=new Float32Array(c),ye=new Float32Array(c),ve=new Float32Array(c*j),M=new Float32Array(c*j),z=new Float32Array(c),C=new Float32Array(c),V=-x.z,I=x.x;for(let D=0;D<c;D++){if(!B(D))continue;let $=Math.hypot(P[D],Z[D])||1;if(z[D]=u[D]*P[D]/$,C[D]=u[D]*Z[D]/$,m[D]){let te=D%a,re=(D-te)/a;se[D]=1;for(let pe=0;pe<j;pe++)ve[D*j+pe]=1;ye[D]=(r+te*s)*V+(n+re*s)*I}}let O=9,F=new Int32Array(4),A=new Float64Array(4),k=new Float64Array(j),K=new Float64Array(j),X=ie.DISS_K*s,ne=ie.GAMMA_B,ae=ie.GAMMA_S,ce=Float64Array.from(ie.LEVELS,D=>1/(D*D)),we=new Int32Array(c*4).fill(-1),ue=new Float32Array(c*2);for(let D=0;D<c;D++){if(!B(D)||m[D]||!u[D])continue;let $=D%a,te=(D-$)/a,re=z[D]/u[D],pe=C[D]/u[D];if(!re&&!pe)continue;let ke=Math.min(Math.sqrt(ys*ae*p[D])/u[D],1);for(let Fe=0;Fe<2;Fe++){let fe=Fe?-1:1,Q=re-fe*ke*pe,ee=pe+fe*ke*re,xe,Ee,me;if(Math.abs(Q)>=Math.abs(ee)){let Ye=$-Math.sign(Q),Qe=-ee/Math.abs(Q),mt=te+Math.sign(Qe);if(Ye<0||Ye>=a)continue;xe=te*a+Ye,Ee=mt>=0&&mt<o?mt*a+Ye:-1,me=Math.abs(Qe)}else{let Ye=te-Math.sign(ee),Qe=-Q/Math.abs(ee),mt=$+Math.sign(Qe);if(Ye<0||Ye>=o)continue;xe=Ye*a+$,Ee=mt>=0&&mt<a?Ye*a+mt:-1,me=Math.abs(Qe)}let $e=B(xe),Le=Ee>=0&&B(Ee);!$e&&!Le||(Le?$e||(xe=Ee,me=1):(Ee=xe,me=0),we[D*4+Fe*2]=xe,we[D*4+Fe*2+1]=Ee,ue[D*2+Fe]=me)}}let Te=new Uint8Array(c);for(let D=0;D<e.transportIterations;D++)for(let[$,te]of U){let re=te>0?0:o-1,pe=te>0?o:-1,ke=$>0?0:a-1,Fe=$>0?a:-1;for(let fe=re;fe!==pe;fe+=te)for(let Q=ke;Q!==Fe;Q+=$){let ee=fe*a+Q;if(m[ee]||f[ee]===0)continue;let xe=0,Ee=0,me=0;for(let rt=0;rt<4;rt++){let ft,Tt,Zt;if(rt===0){if(Q===0){xe+=Math.max(0,-z[ee]);continue}ft=ee-1,Tt=-1,Zt=0}else if(rt===1){if(Q===a-1){xe+=Math.max(0,z[ee]);continue}ft=ee+1,Tt=1,Zt=0}else if(rt===2){if(fe===0){xe+=Math.max(0,-C[ee]);continue}ft=ee-a,Tt=-1,Zt=1}else{if(fe===o-1){xe+=Math.max(0,C[ee]);continue}ft=ee+a,Tt=1,Zt=1}let Ot=Zt===0?z[ee]:C[ee];if(f[ft]===0){let Ht=Tt*Ot;Ht>0&&(xe+=Ht);continue}let Za=Tt*.5*(Ot+(Zt===0?z[ft]:C[ft]));Za>0?xe+=Za:(F[me]=ft,A[me]=-Za,me++,Ee+=-Za)}let $e=ee*j;if(Ee<=0){se[ee]=0,ve.fill(0,$e,$e+j);continue}let Le=0,Ye=0;k.fill(0),K.fill(0);for(let rt=0;rt<me;rt++){let ft=F[rt],Tt=A[rt],Zt=ft*j;Le+=se[ft]*Tt,Ye+=ye[ft]*Tt;for(let Ot=0;Ot<j;Ot++)k[Ot]+=ve[Zt+Ot]*Tt,K[Ot]+=M[Zt+Ot]*Tt}ye[ee]=Ye/Ee;let Qe=xe>1e-9?1/xe:0;se[ee]=Qe?Math.min(O,Le*Qe):O;let mt=p[ee],Gt=Math.exp(-X/mt),Xa=1/Ee,Wo=(ne*mt)**2,Go=(ae*mt)**2,_e=ee*4,Pt=ee*2,Bt=we[_e],Ya=we[_e+1],Ea=we[_e+2],qs=we[_e+3],$s=Bt>=0&&Te[Bt]|Te[Ya]||Ea>=0&&Te[Ea]|Te[qs],js=ue[Pt],Fr=ue[Pt+1],Qa=0;for(let rt=0;rt<j;rt++){let ft=Qe?Math.min(O,k[rt]*Qe):O,Tt=K[rt]*Xa;if($s){let Ot=Bt>=0?M[Bt*j+rt]+(M[Ya*j+rt]-M[Bt*j+rt])*js:0,Za=Ea>=0?M[Ea*j+rt]+(M[qs*j+rt]-M[Ea*j+rt])*Fr:0,Ht=Math.max(Ot,Za);Ht>.5&&Ht>Tt&&(Tt=Ht)}let Zt=Wo*ce[rt];if(ft>Zt&&(ft=Zt,Tt=1),Tt>.5){let Ot=Go*ce[rt];ft>Ot?ft=Ot+(ft-Ot)*Gt:Tt=0}ve[$e+rt]=ft,M[$e+rt]=Tt,Tt>0&&(Qa=1)}Te[ee]=Qa}}let ge=(D,$,te)=>{let re=D;for(let pe=0;pe<te;pe++){let ke=new Float32Array(re.length);for(let Fe=0;Fe<o;Fe++)for(let fe=0;fe<a;fe++){let Q=Fe*a+fe;if(B(Q))for(let ee=0;ee<$;ee++){let xe=0,Ee=0;for(let me=-1;me<=1;me++)for(let $e=-1;$e<=1;$e++){let Le=fe+$e,Ye=Fe+me;if(Le<0||Ye<0||Le>=a||Ye>=o)continue;let Qe=Ye*a+Le;if(!B(Qe))continue;let mt=($e===0?2:1)*(me===0?2:1);xe+=re[Qe*$+ee]*mt,Ee+=mt}ke[Q*$+ee]=xe/Ee}}re=ke}return re};for(let D=0;D<c;D++)se[D]=Math.sqrt(se[D]);for(let D=0;D<ve.length;D++)ve[D]=Math.sqrt(ve[D]);let be=ge(se,1,2),q=ge(ve,j,1),J=ge(M,j,1),Re=new Float32Array(c),Ie=new Uint8Array(c);for(let D=0;D<c;D++)B(D)&&(Re[D]=v[D],Ie[D]=1);let Me=6+2*j,de=[[-1,0],[1,0],[0,-1],[0,1]],Se=new Float64Array(Me*4096);for(let D=0;D<4;D++){let $=0;for(let te=0;te<o;te++)for(let re=0;re<a;re++){let pe=te*a+re;if(Ie[pe])continue;let ke=0;for(let[fe,Q]of de){let ee=re+fe,xe=te+Q;ee>=0&&xe>=0&&ee<a&&xe<o&&Ie[xe*a+ee]&&ke++}if(!ke)continue;if(($+1)*Me>Se.length){let fe=new Float64Array(Se.length*2);fe.set(Se),Se=fe}let Fe=$++*Me;Se.fill(0,Fe,Fe+Me),Se[Fe]=pe;for(let[fe,Q]of de){let ee=re+fe,xe=te+Q;if(ee<0||xe<0||ee>=a||xe>=o)continue;let Ee=xe*a+ee;if(Ie[Ee]){Se[Fe+1]+=(Re[Ee]-(P[Ee]*fe+Z[Ee]*Q)*s)/ke,Se[Fe+2]+=P[Ee]/ke,Se[Fe+3]+=Z[Ee]/ke,Se[Fe+4]+=be[Ee]/ke,Se[Fe+5]+=ye[Ee]/ke;for(let me=0;me<j;me++)Se[Fe+6+me]+=q[Ee*j+me]/ke,Se[Fe+6+j+me]+=J[Ee*j+me]/ke}}}for(let te=0;te<$;te++){let re=te*Me,pe=Se[re];Re[pe]=Se[re+1],P[pe]=Se[re+2],Z[pe]=Se[re+3],be[pe]=Se[re+4],ye[pe]=Se[re+5];for(let ke=0;ke<j;ke++)q[pe*j+ke]=Se[re+6+ke],J[pe*j+ke]=Se[re+6+j+ke];Ie[pe]=1}}for(let D=0;D<o;D++)for(let $=0;$<a;$++){let te=D*a+$;if(Ie[te])continue;let re=r+$*s,pe=n+D*s;Re[te]=(re*x.x+pe*x.z)/g,P[te]=x.x/g,Z[te]=x.z/g,be[te]=0,ye[te]=re*V+pe*I}let it=new Float32Array(c);for(let D=0;D<o;D++){let $=n+D*s,te=wt.at($);for(let re=0;re<a;re++){let pe=D*a+re;B(pe)&&(it[pe]=Oa(Math.max(-d[pe],0)/Math.max(te-(r+re*s),2),0,.3))}}let zt=new Float32Array(c*4),ia=new Float32Array(c*4),Qt=new Float32Array(c*j),la=new Float32Array(c*j);for(let D=0;D<c;D++){zt[D*4]=Re[D],zt[D*4+1]=P[D],zt[D*4+2]=Z[D],zt[D*4+3]=d[D],ia[D*4]=be[D],ia[D*4+1]=ye[D],ia[D*4+2]=it[D];for(let $=0;$<j;$++){let te=($<4?D*4:(c+D)*4)+($&3);Qt[te]=q[D*j+$],la[te]=J[D*j+$]}}this.dataA=zt,this.dataB=ia;for(let D=0;D<Qt.length;D++)Qt[D]=et.DataUtils.fromHalfFloat(et.DataUtils.toHalfFloat(Qt[D])),la[D]=et.DataUtils.fromHalfFloat(et.DataUtils.toHalfFloat(la[D]));this.dataC=Qt,this.dataD=la}_buildFar(e){let[a,o,s,r]=e.bounds,n=e.cell,i=Math.floor((s-a)/n)+1,l=Math.floor((r-o)/n)+1,h=new Float32Array(i*l*4),c={};for(let d=0;d<l;d++){let f=o+d*n,u=wt.at(f);for(let p=0;p<i;p++){let m=a+p*n,v;m-u>200?v=50:v=bt(m,f,c).y,h[(d*i+p)*4]=v}}this.far={x0:a,z0:o,cell:n,nx:i,nz:l,data:h}}sample(e,a,o={}){let{x0:s,z0:r,x1:n,z1:i,dir:l,c0:h}=this;if(o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8)),e>=s&&e<=n&&a>=r&&a<=i){this._bilin(e,a,o);let d=this.beach?this.beachGround(e,a):null;return d!==null&&(o.g+=(d-o.g)*this._beachW),o.T+=$m(e,a,o.g),o}let c=this.groundFar(e,a);return this._outflowEdge(e,a,o)?(o.g=c,o):(o.g=c,o.T=(e*l.x+a*l.z)/h,o.gx=l.x/h,o.gz=l.z/h,o.K=1,o.Q=e*-l.z+a*l.x,o.S=0,o.KL.fill(1),o.BL.fill(0),o)}_outflowEdge(e,a,o){let{x0:s,x1:r,z0:n,nz:i,cell:l,dir:h,c0:c,outflowZ:d}=this;if(d===null)return!1;let f=(a-d)/h.z;if(!(f>0))return!1;let u=e-h.x*f;return u<s||u>r?!1:(this._bilin(u,d===n?n:n+(i-1.001)*l,o),o.T+=f/c,!0)}_bilin(e,a,o){let{x0:s,z0:r,cell:n,nx:i,nz:l}=this;o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8));let h=Oa((e-s)/n,0,i-1.0001),c=Oa((a-r)/n,0,l-1.0001),d=Math.floor(h),f=Math.floor(c),u=h-d,p=c-f,m=(f*i+d)*4,v=m+4,x=m+i*4,g=x+4,b=(1-u)*(1-p),S=u*(1-p),w=(1-u)*p,y=u*p,T=(L,H)=>L[m+H]*b+L[v+H]*S+L[x+H]*w+L[g+H]*y,E=this.dataA,_=this.dataB;o.T=T(E,0),o.gx=T(E,1),o.gz=T(E,2),o.g=T(E,3),o.K=T(_,0),o.Q=T(_,1),o.S=T(_,2);let R=i*l*4;for(let L=0;L<4;L++)o.KL[L]=T(this.dataC,L),o.BL[L]=T(this.dataD,L),o.KL[L+4]=T(this.dataC,R+L),o.BL[L+4]=T(this.dataD,R+L);return o}groundFar(e,a){let o=this.far,s=(e-o.x0)/o.cell,r=(a-o.z0)/o.cell;if(s<0||r<0||s>o.nx-1||r>o.nz-1)return-60;let n=Math.min(Math.floor(s),o.nx-2),i=Math.min(Math.floor(r),o.nz-2),l=s-n,h=r-i,c=o.data,d=o.nx,f=c[(i*d+n)*4],u=c[(i*d+n+1)*4],p=c[((i+1)*d+n)*4],m=c[((i+1)*d+n+1)*4];return(f*(1-l)+u*l)*(1-h)+(p*(1-l)+m*l)*h}_buildShore(e){let[a,o]=ms,s=a-20,r=o+20,n={},i=[],l=new Float32Array(ut*131072),h=0;for(let f=s;f<=r+1e-6;f+=e.sampleStep){let u=wt.at(f);this.sample(u,f,n);let p=n.T,m=n.Q,v=h,x=u,g=f,b=null;for(let S=0;S<1500;S++){this.sample(x,g,n);let w=-n.g;if((h+1)*ut>l.length){let _=new Float32Array(l.length*2);_.set(l),l=_}let y=h++*ut;l[y]=x,l[y+1]=g,l[y+2]=w,l[y+3]=n.T;for(let _=0;_<8;_++)l[y+4+_]=n.KL[_],l[y+12+_]=n.BL[_];if(b===null&&w>=6&&(b=n.K/this.ks6),w>Jm&&S>40)break;let T=Math.hypot(n.gx,n.gz)||1,E=w>Zm?Qm:Ym;x-=n.gx/T*E,g-=n.gz/T*E}i.push({s:f,xs:u,Tshore:p,Q:m,Kr:Math.min(b??1,1.3),o:v,n:h-v})}this.profiles={s0:s,ds:e.sampleStep,rows:i,pk:l.slice(0,h*ut)};let c=Math.floor((r-s)/e.shoreStep)+1,d=new Float32Array(c*4);for(let f=0;f<c;f++){let u=s+f*e.shoreStep,p=wt.at(u);this.sample(p,u,n);let m=Oa((u-s)/e.sampleStep,0,i.length-1.0001),v=Math.floor(m),x=m-v;d[f*4]=n.T,d[f*4+1]=n.Q,d[f*4+2]=i[v].Kr*(1-x)+i[v+1].Kr*x,d[f*4+3]=p}this.shoreTable={s0:s,ds:e.shoreStep,n:c,data:d},this.shoreSamples=[];for(let f=a;f<=o+1e-6;f+=e.sampleStep){let u=this._row(f),p=this._breaks(u,ie.H0_MEAN,0,0,0),m=p[0]||{brk:{x:u.xs,z:f},tBreak:u.Tshore};this.shoreSamples.push({s:f,shore:{x:u.xs,z:f},brk:m.brk,Tshore:u.Tshore,Tbreak:m.tBreak,Kr:u.Kr,Q:u.Q,breaks:p})}}_buildBeach(){let e=this.shoreTable,a=-60,o=.25,s=Math.round((44-a)/o)+1,r=e.n,n=new Float32Array(s*r*4);for(let i=0;i<r;i++){let l=e.s0+i*e.ds,h=wt.at(l),c=wt.d(l),d=Math.sqrt(1+c*c);for(let f=0;f<s;f++)n[(i*s+f)*4]=Ve(h+(a+f*o)*d,l)}this.beach={n0:a,dn:o,nn:s,rows:r,data:n}}beachGround(e,a){let o=this.shoreTable,s=this.beach,r=(a-o.s0)/o.ds;if(r<0||r>s.rows-1)return null;let n=wt.at(a),i=wt.d(a),l=((e-n)/Math.sqrt(1+i*i)-s.n0)/s.dn;if(l<0||l>s.nn-1)return null;let h=Math.min(Math.floor(r),s.rows-2),c=Math.min(Math.floor(l),s.nn-2),d=r-h,f=l-c,u=s.data,p=s.nn;this._beachW=Co(0,12,l)*Co(0,12,p-1-l)*Co(0,2,r)*Co(0,2,s.rows-1-r);let m=u[(h*p+c)*4],v=u[(h*p+c+1)*4],x=u[((h+1)*p+c)*4],g=u[((h+1)*p+c+1)*4];return(m*(1-f)+v*f)*(1-d)+(x*(1-f)+g*f)*d}_buildShoreLevels([e,a,o]){let s=this.shoreTable,r=this.beach,n=new Float32Array(s.n*(1+o)*4);n.set(s.data);let i={},l=-220;for(let h=0;h<s.n;h++){let c=s.s0+h*s.ds,d=wt.at(c),f=wt.d(c),u=Math.sqrt(1+f*f),p=b=>{if(b>=r.n0){let S=Math.min((b-r.n0)/r.dn,r.nn-1.0001),w=Math.floor(S),y=S-w;return r.data[(h*r.nn+w)*4]*(1-y)+r.data[(h*r.nn+w+1)*4]*y}return this._bilin(d+b*u,c,i).g},m=o-1,v=(r.nn-1)*r.dn+r.n0,x=p(v),g=(b,S)=>{let w=d+S*u,y=((1+b)*s.n+h)*4;n[y]=this.sample(w,c,i).T,n[y+1]=w};for(;m>=0&&x<e+m*a;)g(m--,v);for(let b=v;m>=0&&b>l;){let S=b>r.n0?r.dn:1;b-=S;let w=p(b);for(;m>=0&&w<e+m*a;){let y=e+m*a;g(m--,b+S*((y-w)/Math.max(x-w,1e-6)))}x=w}for(;m>=0;)g(m--,l)}s.data=n,s.levels={z0:e,dz:a,count:o}}_row(e){let a=this.profiles;return a.rows[Oa(Math.round((e-a.s0)/a.ds),0,a.rows.length-1)]}shoreAt(e){let a=this.shoreTable,o=Oa((e-a.s0)/a.ds,0,a.n-1.0001),s=Math.floor(o),r=o-s,n=a.data,i=l=>n[s*4+l]*(1-r)+n[s*4+4+l]*r;return[i(0),i(1),i(2),i(3)]}shoreAtLevel(e,a){let o=this.shoreTable,s=o.levels,r=o.data,n=Oa((e-o.s0)/o.ds,0,o.n-1.001),i=Oa((a-s.z0)/s.dz,0,s.count-1.001),l=Math.floor(n),h=Math.floor(i)+1,c=n-l,d=i-Math.floor(i),f=(u,p)=>r[(u*o.n+l)*4+p]*(1-c)+r[(u*o.n+l+1)*4+p]*c;return[f(h,0)*(1-d)+f(h+1,0)*d,f(h,1)*(1-d)+f(h+1,1)*d]}_taper(e){let a=this.shoreTable,o=a.s0,s=a.s0+(a.n-1)*a.ds,r=(n,i,l)=>{let h=Oa((l-n)/(i-n),0,1);return h*h*(3-2*h)};return r(o,o+20,e)*(1-r(s-20,s,e))}_breaks(e,a,o,s,r){let n=this.profiles.pk,i=e.n,l=[],h=this._brkKL||(this._brkKL=new Float64Array(8)),c=this._brkBL||(this._brkBL=new Float64Array(8)),d=this.sea,f=Ro(d,o),u=ws(d,f),p=this._brkScratch&&this._brkScratch.B.length>=i?this._brkScratch:this._brkScratch={B:new Float64Array(i*2),H:new Float64Array(i*2),h:new Float64Array(i*2)};for(let g=i-1;g>=0;g--){let b=(e.o+g)*ut,S=-n[b+2],w=n[b+1],y=s+this._taper(w)*Math.sqrt(this.shoreAt(w)[2])*xc(s-S)*or(0,1,r,d.energy,u);for(let E=0;E<8;E++)h[E]=n[b+4+E],c[E]=n[b+12+E];let T=Pi(h,c,a,S,y,u);p.B[g]=T.beta,p.H[g]=T.H,p.h[g]=y-S}let m=g=>n[(e.o+g)*ut+3],v=!0,x=i-1;for(let g=i-1;g>=0;g--){let b=(e.o+g)*ut,S=Math.max(n[b+2],0)/Math.max(Math.hypot(n[b]-n[e.o*ut],n[b+1]-n[e.o*ut+1]),2),w=m(g)-Sc(e.Q,o,p.h[g],Jr(S,p.H[g],u));for(;x>0&&m(x-1)<=w;)x--;let y=p.B[x],T=p.H[x];if(x>0&&m(x)<w){let _=(w-m(x))/Math.max(m(x-1)-m(x),1e-9);y+=(p.B[x-1]-y)*_,T+=(p.H[x-1]-T)*_}let E=w-m(g);if(Math.abs(E)>=.01){let _=Co(0,ie.SECTION_HAND,Math.sign(-E)*(p.B[g]-y));y=p.B[g]+(y-p.B[g])*_,T=p.H[g]+(T-p.H[g])*_}else y=p.B[g],T=p.H[g];if(v&&y>.5&&p.h[g]>.05){let _=(e.o+g)*ut,R=(e.o+x)*ut,L=Math.max(n[R+2],0)/Math.max(Math.hypot(n[R]-n[e.o*ut],n[R+1]-n[e.o*ut+1]),2);l.push({tBreak:n[_+3]+f,brk:{x:n[_],z:n[_+1]},Hb:T,depth:p.h[g],P:Jr(L,T,u),from:{x:n[R],z:n[R+1],depth:p.h[x]}}),v=!1}else!v&&y<.3&&(v=!0)}return l}setClock(e,a=0){this.epoch=(typeof e=="number"?e:e.getTime())-1e3*a}setSwell(e,{immediate:a=!1}={}){let o=Math.max(Number(e)||So,.1);this.sea.energy=o/So,this._seaTarget=cc(o)/ca.TP,(a||this._seaTick===void 0&&!this.deserialized)&&this._setSeaClock(Yi(this._seaTarget,this.sea.clock.lo))}get swell(){return So*(this.sea.energy??1)}get seaPeriod(){return ca.TP*(this._seaTarget??1)}periodAt(e){return ca.TP*ws(this.sea,e)}tickSea(e){let a=this._seaTick,o=Math.fround(this._seaTarget??1);this._seaTick=e;let s=this.sea.clock,r=s.data,n=this._seaWindow();if(a!==void 0&&e<a-1){(s.n>1||r[2]!==o)&&this._setSeaClock(Yi(o,s.lo));return}let i=!1;for(;s.n>1&&r[4]<e-n.hi-Bc;)r.copyWithin(0,4,4*s.n),s.n--,i=!0;let l=4*(s.n-1),h=e-n.lo;if(r[l+2]!==o){if(s.n>1&&r[l]>h+ov)r[l-2]===o?s.n--:(r[l+2]=o,r[l+3]=Math.fround(1/o)),i=!0;else if(s.n<To){let c=Math.fround(Math.max(h+av,s.n>1?r[l]+n.spacing:-1/0)),d=Math.fround(_o(this.sea,c));r.set([c,d,o,Math.fround(1/o)],4*s.n),s.n++,i=!0}}i&&s.v++}_seaWindow(){if(this._seaWin)return this._seaWin;let e=1/0,a=-1/0;for(let o=0;o<this.dataA.length;o+=4){let s=this.dataA[o];s<e&&(e=s),s>a&&(a=s)}return this._seaWin={lo:e,hi:a,spacing:(a-e+Bc)/(To-2)}}getSeaClock(){let e=this.sea.clock;return{n:e.n,data:e.data.slice(),v:e.v,lo:e.lo}}setSeaClock(e){this._setSeaClock(e)}_setSeaClock(e){let a=this.sea.clock;a.data.set(e.data),a.n=e.n,a.lo=e.lo??a.lo,a.v=Math.max(a.v,e.v??0)+1}setTide(e=this.tideMode,a=this.tideOffset){this.tideMode=e==="fixed"?"fixed":"real",this.tideOffset=Number(a)||0}tide(e){return(this.tideMode==="fixed"?0:Vr(this.epoch+1e3*e))+this.tideOffset}seepLevel(e){let a=-1/0;for(let o=0;o<=ev;o+=600)a=Math.max(a,this.tide(e-o)-tv*o);return a}levelAt(e,a){let[o,,s]=this.shoreAt(e);return or(this.tide(a),s,gc(this.sea,a-o)[0],this.sea.energy,ws(this.sea,a-o))}_since(e,a){return a-this.shoreAtLevel(e,this.levelAt(e,a))[0]}_arrival(e,a){let o=Ro(this.sea,a),s=this.shoreAt(e)[0]+o;for(let r=0;r<4;r++)s=this.shoreAtLevel(e,this.levelAt(e,s))[0]+o;return s}_swash(e,a,o){let[,s,r]=this.shoreAt(e);return wc(this.sea,s,r,this.tide(o),a)}crestInfo(e,a){let o=this._arrival(e,a),s=this._swash(e,a,o),r=this._row(e),n=r.s===e?s.H0:jr(this.sea,this.shoreAt(r.s)[1],a),i=r.s===e?o:this._arrival(r.s,a),l=this._breaks(r,n,a,this.tide(i),ar(this.sea,a)[3]),h=l[0]||{tBreak:o,brk:{x:this.shoreAtLevel(e,s.B0)[1],z:e},Hb:0,depth:0};return{s:e,m:a,H0:s.H0,Hb:h.Hb,breakDepth:h.depth,brk:h.brk,tBreak:h.tBreak,tShore:o,level:s.B0,runup:Xr(s),backwash:s.B0+s.lo,swashUp:s.tUp,swashDur:s.dur,breaks:l,strandedFoam:Wi(e,a,s.H0,this.sea.energy??1,this.beachFoamSupply(),so().persist)}}crestOnRay(e,a,o,s={}){let r=this._row(e),n=this.profiles.pk,i=y=>n[(r.o+y)*ut+3],l=o-Ro(this.sea,a),h=0,c=r.n-1;if(r.n<2||l>i(0)||l<i(c))return null;for(;c-h>1;){let y=h+c>>1;i(y)>=l?h=y:c=y}let d=(r.o+h)*ut,f=(r.o+c)*ut,u=n[d+3]-n[f+3],p=u>0?(n[d+3]-l)/u:0;s.x=n[d]+(n[f]-n[d])*p,s.z=n[d+1]+(n[f+1]-n[d+1])*p;let m=Math.max(h-2,0),v=Math.min(c+2,r.n-1),x=(r.o+m)*ut,g=(r.o+v)*ut,b=n[x]-n[g],S=n[x+1]-n[g+1],w=Math.hypot(b,S)||1;return s.kx=b/w,s.kz=S/w,s.c=w/Math.max(n[x+3]-n[g+3],.001),s}crestAmplitude(e,a){let o=this._breaks(this._row(e),jr(this.sea,this.shoreAt(e)[1],a),a,this.tide(this._arrival(e,a)),ar(this.sea,a)[3]);return o.length?o[0].Hb:0}runup(e,a){return Xr(this._swash(e,a,this._arrival(e,a)))}crestTime(e){return Ro(this.sea,e)}crestCountAt(e,a){return mc(this.sea,e,a)}crestIndexAt(e,a){return Math.floor(Ao(this.sea,this._since(e,a)))}swashEdgeAt(e,a){let o=this._since(e,a),s=Math.floor(Ao(this.sea,o)),r=this._swash(e,s,a),n=this._swash(e,s-1,a),i=Kr(r,o-Ro(this.sea,s)),l=o-Ro(this.sea,s-1);return l<n.dur?Math.max(i,Kr(n,l)):i}foamPopRate(e,a){let o=this._since(e,a),s=Math.floor(Ao(this.sea,o)),r=-1/0,n=0,i=this.sea.energy??1,l=this.beachFoamSupply(),h=so().persist;for(let c=0;c<Qr;c++){let d=s-c,f=o-Ro(this.sea,d),u=this._swash(e,d,a);if(c>=Yr&&(h<=1||f-u.tUp>Zr*h))break;let p=Xr(u),m=Kr(u,f),v=Wi(e,d,u.H0,i,l,h),x=Math.max(p-2*v.bandWidth,r),g=Math.max(p-.5*v.bandWidth,.5*(x+p));if(c<2&&f<u.dur&&g<m){r=Math.max(r,m);continue}if(v.amount>0&&p>x){let b=(f-yc(u,g))/v.lifetime;if(b>0&&b<1){let S=(p-x+.03)/ie.BEACH_SLOPE,w=720*.6*v.amount*S;n+=w*6*b*(1-b)/v.lifetime}}r=Math.max(r,f<u.tUp?m:p)}return n}carriedFoam(){let e=this.sea.energy??1,a=this._seaTarget??1,o=Ra(),s=so();if(e!==this._supE||a!==this._supS||o!==this._supU||s!==this._supW){if(!this._carryRef){let i={yield:Ze.YIELD,life:Ze.LIFE,whitecapLife:1,whitecapCover:()=>1};this._carryRef=this._breakFoamCarry(1,1,i),this._supRef=this._carryRef[0]+this._windFoamFlux(io,i)}let r=this._breakFoamCarry(e,a,s),n=this._windFoamFlux(o,s);for(let i=0;i<r.length;i++)r[i]+=n;this._carry=r,this._supply=r[0]/this._supRef,this._supE=e,this._supS=a,this._supU=o,this._supW=s}return this._carry}beachFoamSupply(){return this.carriedFoam(),this._supply}_breakFoamCarry(e,a,o){let s=this.profiles.pk,r=this.profiles.rows,n=_a,i=new Float64Array(8),l=new Float64Array(8),h=new Float32Array(n),c=0;for(let f=0;f<r.length;f+=2,c++){let u=r[f],p=u.o*ut,m=s[p+3],v=0,x=n-1,g=1/0,b=0;for(let S=u.n-1;S>=0;S--){let w=(u.o+S)*ut,y=s[w+2],T=m-s[w+3];if(S<u.n-1&&(v*=Math.exp(-(s[w+3]-s[w+ut+3])/o.life)),y>.02&&S>0){for(let R=0;R<8;R++)i[R]=s[w+4+R],l[R]=s[w+12+R];let E=Math.hypot(s[w]-s[w-ut],s[w+1]-s[w-ut+1]),_=y/Math.max(Math.hypot(s[w]-s[p],s[w+1]-s[p+1]),2);for(let R of Di){let L=Pi(i,l,ie.H0_MEAN*e*R,-y,0,a),H=Co(.3,.7,L.beta);H>0&&(v+=H*fc(L.H,y,Jr(_,L.H,a)).V*E/Di.length)}}for(;x>=0&&zi[x]>=T;){let E=zi[x];h[x]+=g===1/0||g===T?v:b+(v-b)*(g-E)/(g-T),x--}g=T,b=v}for(;x>=0;x--)h[x]+=v}let d=o.yield/(c*ie.TP*a);for(let f=0;f<n;f++)h[f]*=d;return h}_windFoamFlux(e,a){let o=Math.min(Ki(e)*a.whitecapCover(e),ct.MEAN_AREA),s=ct.GROW,r=ct.SHAPE/(s/2+(1-s)*(1-s)/2);return o/r*uc(r)*ct.SHAPE/(ct.LIFE*a.whitecapLife)*a.yield*a.life*ct.DRIFT*e}shoreTime(e){return this.shoreAt(e)[0]}serialize(){let e=this.profiles,a=this.shoreTable,o=e.pk.slice(),s=a.data.slice(),r=this.sea.table.slice(),n={v:3,period:this.period,dirDeg:this.dirDeg,omega:this.omega,dir:{...this.dir},c0:this.c0,cg0:this.cg0,profiles:{s0:e.s0,ds:e.ds,rows:e.rows,pk:o},shoreTable:{s0:a.s0,ds:a.ds,n:a.n,levels:{...a.levels},data:s},sea:{...this.sea,table:r,clock:this.getSeaClock()},seaTarget:this._seaTarget,epoch:this.epoch,tideMode:this.tideMode,tideOffset:this.tideOffset,shoreSamples:this.shoreSamples,timings:this.timings,buildMs:this.buildMs};return{data:n,transfer:[o.buffer,s.buffer,r.buffer,n.sea.clock.data.buffer]}}static deserialize(e){if(!e||e.v!==3)throw new Error("WaveField.deserialize: unknown format");let a=Object.create(t.prototype);return Object.assign(a,e),a._seaTarget=e.seaTarget,delete a.v,delete a.seaTarget,a.deserialized=!0,a}gpu(){if(this._gpu)return this._gpu;let e=(n,i,l,h)=>{let c=new n[0].constructor(n.reduce((f,u)=>f+u.length,0));n.forEach((f,u)=>c.set(f,u*f.length));let d=new et.DataArrayTexture(c,i,l,n.length);return d.format=et.RGBAFormat,d.type=h,d.minFilter=d.magFilter=et.NearestFilter,d.wrapS=d.wrapT=et.ClampToEdgeWrapping,d.generateMipmaps=!1,d.needsUpdate=!0,d},a=this.far,o=this.shoreTable,s=[[a.data,a.nx],[o.data,o.n],[this.sea.table,this.sea.width],[this.beach.data,this.beach.nn]],r=s.map(([n])=>Ct.addTable(n));return this._gpu={uniforms:{uWaveField:{value:e([this.dataA,this.dataB],this.nx,this.nz,et.FloatType)},uWaveLevels:{value:e([Gc(this.dataC),Gc(this.dataD)],this.nx,2*this.nz,et.HalfFloatType)},uWaveTableBase:{value:new et.Vector4(...r)},uWaveTableWidth:{value:new et.Vector4(...s.map(([,n])=>n))},uDataAtlas:Ct.uniform},shoreLevels:new et.Vector3(o.levels.z0,o.levels.dz,o.levels.count),seaGrid:new et.Vector4(this.sea.duration,this.sea.count,this.sea.bin,this.sea.bins),beachGrid:new et.Vector3(this.beach.n0,this.beach.dn,this.beach.nn),grid:new et.Vector4(this.x0,this.z0,this.cell,0),gridN:new et.Vector2(this.nx,this.nz),farGrid:new et.Vector4(a.x0,a.z0,a.cell,0),farN:new et.Vector2(a.nx,a.nz),shoreGrid:new et.Vector3(o.s0,o.ds,o.n),dir:new et.Vector4(this.dir.x,this.dir.z,1/this.c0,this.period)},this._gpu}}});import*as ko from"./vendor/three-0.187.0/three.module.js";var Zi,Oc,Aa,$a,Es,nn,Uc,Ic,Vc,qc,Lo=Y(()=>{qa();Zi=`
precision highp float;
precision highp int;
precision highp sampler2D;
`,Oc=new ko.DataTexture(new Float32Array(4),1,1,ko.RGBAFormat,ko.FloatType);Oc.needsUpdate=!0;Aa={uRippleTex:{value:Oc},uRippleTile:{value:new ko.Vector4(0,0,1,0)},uRippleFlow:{value:1}},$a=`
#ifndef BEACH_RIPPLE_SAMPLE
#define BEACH_RIPPLE_SAMPLE
uniform sampler2D uRippleTex;   // h (m), dh/dx, dh/dz, water; mipmapped
uniform vec4 uRippleTile;       // corner x, z (m), size (m), weight

// The tile follows the camera, centred on it, so a round fade about its
// centre (from 0.3 to 0.45 of its edge, 11-16 m at high quality) keeps the
// simulated ripples' edge out of sight: a square fade showed the tile's
// straight edges across the water, and they swept with the camera.
float rp_tileFade(vec2 uv) {
  return 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5));
}

// Weight of the simulated ripples at p for footprint dpx, dpy (0..1).
float rippleWeight(vec2 p, vec2 dpx, vec2 dpy) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float fp = sqrt(length(dpx) * length(dpy));
  return uRippleTile.w * rp_tileFade(uv) * (1.0 - smoothstep(0.08, 0.35, fp));
}

vec3 rippleSample(vec2 p, vec2 dpx, vec2 dpy) {
  float w = rippleWeight(p, dpx, dpy);
  if (w <= 0.0) return vec3(0.0);
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  return textureGrad(uRippleTex, uv, dpx / uRippleTile.z, dpy / uRippleTile.z).xyz * w;
}

float rippleHeightLod(vec2 p, float spacing) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float texel = uRippleTile.z / float(textureSize(uRippleTex, 0).x);
  return textureLod(uRippleTex, uv, log2(max(spacing / texel, 1.0))).x * uRippleTile.w * rp_tileFade(uv);
}
#endif
`,Es=`
#ifndef BEACH_RIPPLE_FLOW
#define BEACH_RIPPLE_FLOW
uniform float uRippleFlow;   // 0: flow-advected ripple detail off
// Landward unit normal of the waterline at along-shore s (= z).
vec2 rp_shoreNormal(float s) {
  float inside;
  float dxs = (wv_shore(s + 2.0, inside).w - wv_shore(s - 2.0, inside).w) * 0.25;
  return normalize(vec2(1.0, -dxs));
}

// Swash film: velocity from the swash edge kinematics. In the uprush the
// sheet moves with its edge (d zeta / d tau over the beach slope), fastest
// as the bore arrives; in the backwash gravity drains it seaward, faster the
// further it has fallen. Turbulence: the bore tongue, roughest at its front,
// then the backwash.
vec3 rp_filmFlow(vec2 p, WvFilm fm, float g, vec2 gradG) {
  if (fm.on < 0.5) return vec3(0.0);
  vec2 n = rp_shoreNormal(p.y);
  float slope = clamp(dot(gradG, n), 0.015, 0.3);
  float drain = smoothstep(fm.tUp, fm.tUp + 0.8, fm.tau);
  float x = clamp(1.0 - fm.tau / fm.tUp, 0.0, 1.0);
  float up = min(2.0 * fm.rise * x / (fm.tUp * slope), 4.0) * step(0.0, fm.tau);
  float back = min(0.55 * sqrt(2.0 * WV_G * max(fm.R - g, 0.0)), 2.2);
  float u = mix(up, -back, drain);
  float e = max(fm.zeta - g, 0.0);
  float bore = x * x * (0.45 + 0.55 * exp(-e / 0.03));
  float turb = clamp(max(bore, 0.3 * drain * back / 2.2), 0.0, 1.0);
  return vec3(n * u, turb);
}

// Sea: depth-averaged shallow-water velocity u = eta c / h along the
// propagation direction (orbital motion; strongly shoreward under a bore),
// and turbulence from the roller and the broken crest's wake.
vec3 rp_seaFlow(WvWave w, float roller) {
  if (w.h <= 0.0) return vec3(0.0);
  float h = max(w.h, 0.15);
  float u = clamp(w.eta * sqrt(WV_G / h), -3.0, 3.0);
  float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * uWaveDir.w * w.ps;
  float turb = clamp(roller + 0.5 * w.passed * exp(-age / 1.5) + 0.04 * w.surf, 0.0, 1.0);
  return vec3(w.k * u, turb);
}
#endif
`,nn=`
const float RP_FLOW_T = 0.9;
WvShort rp_blend(WvShort a, WvShort b, float wa, float wb) {
  float nrm = inversesqrt(wa * wa + wb * wb);
  WvShort r;
  r.h = (wa * a.h + wb * b.h) * nrm;
  r.slope = (wa * a.slope + wb * b.slope) * nrm;
  r.cov = (wa * a.cov + wb * b.cov) / (wa + wb);
  r.kCut = min(a.kCut, b.kCut);
  return r;
}
// In slack water the ripples are the plain field. The advected copies carry
// offsets, so they are a different pattern: cross-fade into them between
// 0.01 and 0.1 m/s, or every line where the flow crosses zero (the swell's
// mean-level crossings, travelling shoreward with each wave) shows a seam.
WvShort rp_flowRipples(vec2 p, float t, float atten, vec2 dx, vec2 dy, vec2 vel) {
  float sv = length(vel);
  if (sv < 0.01) return wv_short(p, t, atten, dx, dy);
  float wa = smoothstep(0.01, 0.1, sv);
  float ph = t / RP_FLOW_T;
  float c0 = floor(ph), c1 = floor(ph + 0.5);
  float f0 = ph - c0, f1 = ph + 0.5 - c1;
  float w0 = 1.0 - abs(2.0 * f0 - 1.0), w1 = 1.0 - w0;
  vec2 o0 = vec2(fract(c0 * 0.618), fract(c0 * 0.382)) * 9.0;
  vec2 o1 = vec2(fract(c1 * 0.618), fract(c1 * 0.382)) * 9.0 + 4.5;
  WvShort moved = rp_blend(wv_short(p - vel * (f0 * RP_FLOW_T) + o0, t, atten, dx, dy),
                           wv_short(p - vel * (f1 * RP_FLOW_T) + o1, t, atten, dx, dy), w0, w1);
  if (wa >= 1.0) return moved;
  return rp_blend(wv_short(p, t, atten, dx, dy), moved, 1.0 - wa, wa);
}
`,Uc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ic=t=>Zi+t+`
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform float uRpSpacing; // the ocean grid's spacing near the camera (m)
varying vec2 vUv;
layout(location = 0) out vec4 oA;   // water margin d (m; > 0 wet), velocity x, z (m/s), turbulence
layout(location = 1) out vec4 oB;   // water surface y, foam, fresh sheen, collision

void main() {
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  float t = uWaveTime;
  WvField f = wv_field(p);
  float g = f.g;
  WvWave w = wv_wave(f, p, t);
  WvFilm fm = wv_film(p, g, t);
  float seaY = w.h > 0.0 ? w.level + w.eta : -1e3;
  float seaD = w.h > 0.0 ? seaY - g : -1.0;
  float filmE = fm.on > 0.5 ? fm.zeta - g : -1.0;
  float d = max(seaD, filmE);
  bool film = fm.on > 0.5 && g + fm.thick >= seaY;
  vec2 e = vec2(0.5, 0.0);
  vec2 gradG = vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx));
  float roller = wv_roller(w);
  vec3 fl = film ? rp_filmFlow(p, fm, g, gradG) : rp_seaFlow(w, roller);

  // Foam that bubbles pop out of: on the swash film the beach's lace (the
  // ocean's, as much as the bores bring: uWaveTide.w) and the foam it
  // strands; in the sea the broken crests' (wv_seaFoam: the air they entrain).
  float foam;
  float patchy = vnoise3(vec3(p * 0.12, t * 0.02 + 7.0));
  if (film) {
    foam = max(min((0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0) * uWaveTide.w, 1.0) * step(0.0, filmE), fm.strand);
  } else {
    float P = uWaveDir.w * w.ps;
    float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * P;
    foam = wv_seaFoam(f, w, p, roller, age, 1.0, patchy * patchy / 0.29);
  }

  // Water the backwash leaves in the surface just behind its edge.
  float sheen = 0.0;
  if (fm.on > 0.5 && fm.tau > fm.tUp && filmE < 0.0 && g < fm.R)
    sheen = exp(-max(fm.tau - fm.uncover, 0.0) / 1.2);

  // Collision: the new bore running up into the previous crest's backwash,
  // at its front, while that backwash is still draining.
  float collide = 0.0;
  if (fm.on > 0.5 && fm.tau < fm.tUp)
    collide = smoothstep(fm.durPrev + 1.5, fm.durPrev - 0.5, fm.tauPrev) * (1.0 - smoothstep(0.0, 0.6 * fm.tUp, fm.tau))
            * exp(-abs(filmE) / 0.05);
  // The surface as the ocean mesh draws it (the underwater view's waterline
  // and water depth); where dry, 2 cm under the ground or the mean level,
  // whichever is lower (behind the beach the wave model's ground is a
  // placeholder metres above the real bluff).
  WvSurface sf = wv_surface(p, t, uRpSpacing, f, w, fm);
  float surfY = sf.wet > 0.5 ? sf.y : min(g, w.level) - 0.02;
  // The roller and the bore's wake are mostly under foam: stir them less.
  oA = vec4(d, fl.xy, film ? fl.z : 0.15 * fl.z);
  oB = vec4(surfY, foam, sheen, collide);
}
`,Vc=Zi+yt+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform sampler2D uEnvB;
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform vec4 uRpStep;     // dt (s), t (s), tile shift since the last step (texels, x, z)
uniform vec4 uRpGain;     // source gains: turbulence, swash front, collision, cat's-paws
uniform vec4 uRpParams;   // dispersion kappa (m^4/s^2), pop depth (m), -, restoring omega^2 (1/s^2)
uniform vec4 uRpBody;     // a wading or swimming viewer: x, z (m), radius (m), stirring gain (m/s^2)
uniform vec4 uRpSteps[4]; // footfalls this step: x, z (m), -, dip depth (m; 0 = none)
varying vec2 vUv;
layout(location = 0) out vec4 oS;

void main() {
  float dt = uRpStep.x, t = uRpStep.y, dx = uRpTile.w;
  vec2 texel = 1.0 / vec2(textureSize(uState, 0));
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  vec4 A = texture(uEnvA, vUv), B = texture(uEnvB, vUv);
  float d = A.x;
  float wet = smoothstep(-0.001, 0.004, d);
  float medium = max(wet, 0.8 * B.z);
  if (medium < 0.01) { oS = vec4(0.0); return; }

  vec2 vel = A.yz;
  // The field is not carried by the flow: per-step resampling would smear
  // the short crests away along it. The ripple normals the ocean shader
  // advects (rp_flowRipples) carry the transport; the sources here ride the
  // moving front and bore.
  vec2 uv = vUv + uRpStep.zw * texel;
  vec2 ex = vec2(texel.x, 0.0), ey = vec2(0.0, texel.y);
  vec2 S = texture(uState, uv).rg;
  if (dt <= 0.0) { oS = vec4(S, 0.0, 0.0); return; }   // carry only (tile moved)
  float h = S.r, hp = S.g;
  float a1 = texture(uState, uv + ex).r + texture(uState, uv - ex).r + texture(uState, uv + ey).r + texture(uState, uv - ey).r;
  float a2 = texture(uState, uv + ex + ey).r + texture(uState, uv - ex + ey).r + texture(uState, uv + ex - ey).r + texture(uState, uv - ex - ey).r;
  float a3 = texture(uState, uv + 2.0 * ex).r + texture(uState, uv - 2.0 * ex).r + texture(uState, uv + 2.0 * ey).r + texture(uState, uv - 2.0 * ey).r;
  float lap = (4.0 * a1 + a2 - 20.0 * h) / (6.0 * dx * dx);
  float bih = (20.0 * h - 8.0 * a1 + 2.0 * a2 + a3) / (dx * dx * dx * dx);

  // One speed, 0.37 m/s: near the phase speed of 5-10 cm capillary-gravity
  // ripples, and the shallow-water speed of a 1.4 cm film (the swash film is
  // mostly 1-7 cm). Slowing waves down in the thin edge would pile them up
  // against the dry sand; the damping below absorbs them there instead.
  const float c2 = 0.14;
  // Damping: ripples last ~1-2 s on open water; they are absorbed where the
  // film thins to dry sand (over the last centimetre of elevation, so a
  // steep face, where that band is narrow, reflects instead), in the sheen,
  // and in a sponge along the tile border.
  vec2 bd = min(vUv, 1.0 - vUv) * uRpTile.z;
  float border = 1.0 - smoothstep(0.0, 1.5, min(bd.x, bd.y));
  float gamma = 0.9 + 14.0 * wet * (1.0 - smoothstep(0.0, 0.012, d)) + 6.0 * (1.0 - wet) + 14.0 * border;

  // Sources.
  float turb = A.w, foam = B.y, collide = B.w;
  float spd = length(vel);
  // Band-limited noise (~5-10 cm), decorrelating faster where the water
  // moves fast so the sources do not paint streaks along the flow.
  float n1 = vnoise3(vec3(p * 18.0, t * (7.0 + 12.0 * spd))) - 0.5;
  // Turbulent water (bore tongue, roller, backwash) stirs the surface.
  float F = uRpGain.x * turb * n1;
  // Wavelets shed along the moving swash front (and the bore's edge).
  float front = exp(-(d * d) / (0.006 * 0.006)) * smoothstep(0.15, 1.0, spd);
  F += uRpGain.y * front * n1;
  // Collision of uprush and backwash: short crests in two families crossing
  // at +-50 degrees to the flow (noise stretched along each family's crests,
  // so the criss-cross stays irregular).
  if (collide > 0.01) {
    vec2 nd = spd > 0.05 ? vel / spd : vec2(1.0, 0.0);
    vec2 a1 = vec2(0.64 * nd.x - 0.77 * nd.y, 0.77 * nd.x + 0.64 * nd.y);
    vec2 a2 = vec2(0.64 * nd.x + 0.77 * nd.y, -0.77 * nd.x + 0.64 * nd.y);
    vec2 q1 = vec2(dot(p, a1), dot(p, vec2(-a1.y, a1.x))), q2 = vec2(dot(p, a2), dot(p, vec2(-a2.y, a2.x)));
    float cr = vnoise3(vec3(q1 * vec2(28.0, 5.0), t * 6.0)) + vnoise3(vec3(q2 * vec2(28.0, 5.0), t * 6.0 + 7.0)) - 1.0;
    F += uRpGain.z * collide * cr;
  }
  // Wind cat's-paws: occasional gust patches a few metres across running
  // downwind (toward azimuth 65 deg) and roughening the water they cross.
  float gust = smoothstep(0.62, 0.86, vnoise3(vec3((p - vec2(0.9063, -0.4226) * 2.5 * t) / 3.5, t * 0.04)));
  if (gust > 0.0) F += uRpGain.w * gust * wet * (vnoise3(vec3(p * 25.0, t * 11.0)) - 0.5);
  // The viewer's body where it cuts the surface: a ring it stirs as it moves.
  if (uRpBody.w > 0.0) {
    float rb = length(p - uRpBody.xy) - uRpBody.z;
    F += uRpBody.w * exp(-rb * rb / (0.06 * 0.06)) * n1;
  }

  // The restoring term (a ~1 Hz oscillator, negligible at ripple scales)
  // keeps the sources' local mean from lifting whole patches of water.
  // Sources act in the water only; the sheen just carries ripples in and
  // absorbs them.
  float hn = h + (h - hp) * (1.0 - gamma * dt) + dt * dt * (c2 * lap - uRpParams.x * bih - uRpParams.w * h + wet * F);

  // Bubble pops in the foam: a tiny crater whose ring spreads. One chance
  // per 30 cm cell every 0.5 s, more likely in denser foam.
  if (foam > 0.02 && uRpParams.y > 0.0) {
    ivec2 ci = ivec2(floor(p / 0.3));
    float ph = hash3i(ivec3(ci, 71));
    float slot = floor(t / 0.5 + ph);
    int si = int(mod(slot, 65536.0)) * 4;
    if (hash3i(ivec3(ci, si + 5)) < 0.45 * foam) {
      float tp = (slot + hash3i(ivec3(ci, si + 6)) - ph) * 0.5;
      if (tp <= t && tp > t - dt) {
        vec2 pp = (vec2(ci) + 0.2 + 0.6 * vec2(hash3i(ivec3(ci, si + 7)), hash3i(ivec3(ci, si + 8)))) * 0.3;
        vec2 q = p - pp;
        hn -= uRpParams.y * exp(-dot(q, q) / (0.03 * 0.03));
      }
    }
  }
  // Footfalls: the foot pushes the water aside over a heel's width, and the
  // dip it leaves rings outward (in the water only).
  for (int i = 0; i < 4; i++) {
    vec4 fs = uRpSteps[i];
    if (fs.w > 0.0) { vec2 q = p - fs.xy; hn -= wet * fs.w * exp(-dot(q, q) / (0.07 * 0.07)); }
  }
  hn = clamp(hn * smoothstep(0.01, 0.25, medium), -0.02, 0.02);
  oS = vec4(hn, h, 0.0, 0.0);
}
`,qc=Zi+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform vec4 uRpTile;
varying vec2 vUv;
layout(location = 0) out vec4 oO;

void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  ivec2 n = textureSize(uState, 0) - 1;
  float h = texelFetch(uState, ij, 0).r;
  float hx1 = texelFetch(uState, min(ij + ivec2(1, 0), n), 0).r, hx0 = texelFetch(uState, max(ij - ivec2(1, 0), ivec2(0)), 0).r;
  float hz1 = texelFetch(uState, min(ij + ivec2(0, 1), n), 0).r, hz0 = texelFetch(uState, max(ij - ivec2(0, 1), ivec2(0)), 0).r;
  float wet = smoothstep(-0.001, 0.004, texture(uEnvA, vUv).x);
  oO = vec4(h, vec2(hx1 - hx0, hz1 - hz0) / (2.0 * uRpTile.w), wet);
}
`});import*as ha from"./vendor/three-0.187.0/three.module.js";function lo(t){let e=t.gpu();Et.uWaveTableBase.value.copy(e.uniforms.uWaveTableBase.value),Et.uWaveTableWidth.value.copy(e.uniforms.uWaveTableWidth.value),Et.uWaveShoreGrid.value.copy(e.shoreGrid),Et.uWaveShoreLevels.value.copy(e.shoreLevels),Et.uWaveSeaGrid.value.copy(e.seaGrid),Et.uWaveReady.value=1}function cn(t,e){Et.uWaveTide.value.set(t.tide(e),t.seepLevel(e),t.sea.energy??1,t.beachFoamSupply()),Et.uWaveFoamCarry.value.set(t.carriedFoam());let a=so();Et.uWaveFoamWater.value.set(a.yield,a.life,a.persist,0),t.tickSea(e);let o=t.sea.clock;if($c!==o||jc!==o.v){let s=Et.uWaveClock.value;for(let r=0;r<o.n;r++)s[r].fromArray(o.data,4*r);Et.uWaveClockN.value.set(o.n,Number.isFinite(o.lo)?o.lo:-1e9),$c=o,jc=o.v}}function Kc(t,e=Ss()){lo(e);let a=t.attributes.position,o=a.count,s=new Float32Array(o).fill(-1),[r,n]=ms;for(let i=0;i<o;i++){let l=a.getX(i),h=a.getY(i),c=a.getZ(i);if(c<r-15||c>n+15||h<-8||h>8)continue;let d=e.shoreAt(c)[3];Math.abs(l-d)>150||(s[i]=e.shoreTime(c))}t.setAttribute("aShoreT",new ha.BufferAttribute(s,1))}var pr,ln,Et,$c,jc,co=Y(()=>{Mt();kt();qo();Vo();ur();ir();Lo();Ga();pr=Bi+`
#ifndef BEACH_SWASH
#define BEACH_SWASH
uniform float uWaveReady;

float sandWetness(vec3 worldPos, float shoreT) {
  float y = worldPos.y;
  float tide = uWaveTide.x;
  if (y < tide - 1.0) return 1.0;
  float inside = 0.0;
  vec4 sh = vec4(0.0);
  if (uWaveReady > 0.5 && shoreT > -0.5) sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return y < tide - 0.1 ? 1.0 : 0.0;
  if (y > tide + 3.0) return 0.0;
  vec2 beat = wv_beat(uWaveTime - sh.x);
  float ps = wv_seaScale(uWaveTime - sh.x);
  float level = wv_shoreLevel(sh.z, beat.x, ps);
  // Where the ocean draws its sea, the sand is under it: below the sea's
  // mean level here (wv_level, with the surf beat as it arrives at this
  // height) less the edge lobes and the depth over which the ocean fades
  // its water in (a crest's trough there stays above the ground, its
  // height at most ~0.8 of the depth), the water over it draws the
  // reflection, not the sand. (Left at the swash's own wetness, every
  // finished swash uncovered a band of mirror there, seen through the
  // shallow sea: its edge, where that crest's swash had just ended, swept
  // along the beach with the peel. With the cut at the backwash low, the
  // band between that low and the mean level kept its gloss under
  // knee-deep water, a straight-edged pale patch, and toward the sun the
  // sand's glint showed through the sea, tinted lime by the water column.)
  float sea = wv_level(sh, inside, worldPos.z, y, wv_shoreAtLevel(worldPos.z, y).x, uWaveTime);
  if (y < sea - wv_seaLobe(wv_edgeLobes(worldPos.xz, uWaveTime), sea - y) - WV_EDGE_FADE) return 1.0;
  float since = uWaveTime - wv_shoreAtLevel(worldPos.z, level).x;
  float m = floor(wv_crestCount(since).x);
  float wet = 0.0, Rmax = -1e3;
  for (int k = 0; k < 4; k++) {
    WvSwash c = wv_crestSwash(sh, m - float(k));
    float tau = since - c.t;
    float R = wv_swashPeak(c);
    Rmax = max(Rmax, R);
    // Under a running swash (the previous one can outlast a short interval).
    if (k < 2 && tau < c.dur && y < wv_swashEdge(c, tau)) return 1.0;
    if (y >= R || tau < c.tUp) continue;   // never reached, or the edge is still rising below y
    float dry = max(tau - wv_swashUncover(c, y), 0.0);
    wet = max(wet, 0.45 * exp(-dry / 3.0) + 0.5 * exp(-dry / 150.0));
  }
  // The recent surges' reach and the seepage line leave the sand saturated.
  float Rsurge = wv_shoreLevel(sh.z, beat.y, ps) + WV_RUNUP_INC * sqrt(WV_HS * uWaveTide.z * sh.z * WV_L0) * ps;
  wet = max(wet, 0.42 * smoothstep(Rsurge + 0.02, Rsurge - 0.08, y));
  float Rseep = uWaveTide.y + sqrt(sh.z * uWaveTide.z) * ps * WV_SETUP;
  wet = max(wet, 0.38 * smoothstep(Rseep + 0.05, Rseep - 0.3, y));
  // Capillary fringe: damp sand just above the recent run-up.
  float Rtop = max(Rmax, Rsurge);
  wet = max(wet, 0.45 * smoothstep(Rtop + 0.4, Rtop - 0.02, y));
  // The lowest part of the face is always saturated.
  wet = max(wet, 0.9 * smoothstep(level + 0.08, level - 0.06, y));
  return wet;
}

// Elevation as the swash edges see it: run-up and backwash lines are not
// straight contours (lobes, cusps), so the wipe and uncover tests use a
// wobbled elevation (up to ~3 cm over 1-8 m along the beach).
float wv_edgeY(vec3 p) {
  return p.y + 0.035 * (vnoise3(vec3(p.xz * 0.13, 2.5)) - 0.5) + 0.02 * (vnoise3(vec3(p.xz * 0.5, 6.5)) - 0.5);
}

// Foam on the beach face at worldPos: (coverage, freshness, density, lift).
// Stranded foam on the sand; with withFilm, also the foam the draining film
// is about to strand (lift = film thickness it floats on). fw: footprint (m),
// 0 for full detail (vertex shaders).
vec4 wv_foamAt(vec3 worldPos, float shoreT, float fw, bool withFilm) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0 || y > tide + 2.2) return vec4(0.0);
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return vec4(0.0);
  // Landward shore normal, for the slight creep downslope as the film drains.
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3;     // highest elevation a more recent swash has reached
  vec4 res = vec4(0.0);
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) {
      // Under the swash film: only the foam its backwash is stranding.
      if (!withFilm || tau < c.tUp) return vec4(0.0);
      float dens = wv_strandDensity(wv_strandParams(worldPos.z, mk, c.H0), R, y, worldPos.xz, mk) * smoothstep(c.tUp, c.tUp + 1.5, tau);
      return vec4(wv_bubbleLace(worldPos.xz, dens, fw), 1.0, dens, wv_filmThick(edge - y, tau, vec2(c.tUp, c.dur)));
    }
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float age = dry / sp.y;
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.002 && age < 1.0) {
          float dens = d0 * (1.0 - smoothstep(0.0, 1.0, age));
          float cv = wv_bubbleLace(worldPos.xz + nrm * min(0.004 * dry, 0.15), dens, fw);
          if (cv > res.x) res = vec4(cv, 1.0 - age, dens, 0.0);
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return res;
}

// A shed bubble with coverage threshold theta at worldPos: born when the
// stranded lace there thins below theta (holes opening, trailing edges), so
// its birth time follows from the dissolve curve. Returns seconds since
// birth (< 0: not born, or no foam to shed from here).
float wv_shedAge(vec3 worldPos, float shoreT, float theta) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0 || y > tide + 2.2) return -1.0;
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return -1.0;
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3, best = -1.0, bestD = 0.0;
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) return -1.0;
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.05 && d0 > bestD) {
          // Density at which coverage crosses theta (inverse of wv_bubbleLace),
          // then the age at which it falls to it.
          float soft = wv_laceSoft(0.0);
          float pat = wv_lacePat(worldPos.xz + nrm * min(0.004 * dry, 0.15));
          float dc = (1.0 - pat + 2.0 * soft * wv_invSmooth(theta)) / (1.0 + 2.0 * soft);
          if (dc < d0) {
            float ageC = dc <= 0.0 ? 1.0 : wv_invSmooth(1.0 - dc / d0);
            best = dry - ageC * sp.y;
            bestD = d0;
          }
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return best;
}

#ifndef WV_VERTEX
vec2 strandedFoam(vec3 worldPos, float shoreT) {
  vec2 dpx = dFdx(worldPos.xz), dpy = dFdy(worldPos.xz);
  return wv_foamAt(worldPos, shoreT, sqrt(length(dpx) * length(dpy)), false).xy;
}
#endif

// Height (m, 0-0.03) of the stranded foam above the sand, matching the lace
// of strandedFoam (at full detail). Vertex or fragment shader.
float strandedFoamHeight(vec3 worldPos, float shoreT) {
  vec4 f = wv_foamAt(worldPos, shoreT, 0.0, false);
  return 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);
}
#endif
`,ln=`#define WV_VERTEX
`+pr,Et={uWaveTime:N.uTime,uDataAtlas:Ct.uniform,uWaveTableBase:{value:new ha.Vector4},uWaveTableWidth:{value:new ha.Vector4},uWaveShoreGrid:{value:new ha.Vector3(0,1,1)},uWaveShoreLevels:{value:new ha.Vector3(0,1,1)},uWaveSeaGrid:{value:new ha.Vector4(1,1,1,1)},uWaveTide:{value:new ha.Vector4(0,0,1,1)},uWaveClock:{value:Array.from({length:To},()=>new ha.Vector4(0,0,1,1))},uWaveClockN:{value:new ha.Vector2(1,-1e9)},uWaveFoamCarry:{value:new Float32Array(_a)},uWaveFoamWater:{value:new ha.Vector4(Ze.YIELD,Ze.LIFE,1,0)},uWaveReady:{value:0},...Aa};$c=null,jc=-1});function Xc({cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,density:n}){let[i,l,h,c]=a,d=8192,f=new Float64Array(d+1);for(let w=0;w<d;w++){let y=(w+.5)/d*hn,T=sv(Math.cos(y),Math.sin(y));f[w+1]=f[w]+n(T)}let u=f[d];for(let w=0;w<=d;w++)f[w]/=u;let p=new Float64Array(o),m=0;for(let w=0;w<o;w++){let y=w/o;for(;m<d-1&&f[m+1]<y;)m++;let T=(y-f[m])/Math.max(1e-12,f[m+1]-f[m]);p[w]=(m+T)/d*hn}let v=new Float64Array(o),x=new Float64Array(o),g=new Float64Array(o),b=new Float64Array(o);for(let w=0;w<o;w++){let y=Math.cos(p[w]),T=Math.sin(p[w]);v[w]=y,x[w]=T;let E=1/0;y>1e-9?E=Math.min(E,(h-t)/y):y<-1e-9&&(E=Math.min(E,(i-t)/y)),T>1e-9?E=Math.min(E,(c-e)/T):T<-1e-9&&(E=Math.min(E,(l-e)/T)),g[w]=E;let _=Math.log(2*E/r)/s;for(let R=0;R<40;R++)_=Math.asinh(E*_/r)/s;b[w]=_}return{cx:t,cz:e,bounds:a,nTheta:o,nR:s,s0:r,phi:p,cos:v,sin:x,rmax:g,b,radius:(w,y)=>r/b[w]*Math.sinh(b[w]*y),cdf:f}}function sv(t,e){let a=Math.atan2(t,-e)*180/Math.PI;return a<0?a+360:a}function Yc(t,e,a,o,s,r){let{cx:n,cz:i,nTheta:l,nR:h,s0:c,b:d,cdf:f}=t,u=h+1,p=f.length-1,[m,v,x,g]=a,b=(x-m)/o,S=(g-v)/s,w=p/hn,y=1/c;for(let T=0;T<s;T++){let E=v+(T+.5)*S-i,_=E*E;for(let R=0;R<o;R++){let L=m+(R+.5)*b-n,H=Math.sqrt(L*L+_),W=Math.atan2(E,L);W<0&&(W+=hn);let U=W*w,P=U>=p?p-1:U|0,Z=(f[P]+(f[P+1]-f[P])*(U-P))*l,B=Z|0,j=Z-B;B>=l&&(B-=l);let se=B+1===l?0:B+1,ye=d[B],ve=d[se],M=Math.asinh(H*ye*y)/ye,z=Math.asinh(H*ve*y)/ve;M>h&&(M=h),z>h&&(z=h);let C=M|0;C>h-1&&(C=h-1);let V=z|0;V>h-1&&(V=h-1);let I=B*u+C,O=se*u+V,F=e[I]+(e[I+1]-e[I])*(M-C),A=e[O]+(e[O+1]-e[O])*(z-V);r(T*o+R,F+(A-F)*j)}}}var hn,Qc=Y(()=>{hn=Math.PI*2});function un(t){let e=t.toward*Math.PI/180,a=t.kmh/3.6;return[a*Math.sin(e),-a*Math.cos(e)]}function Zc(){let t=St,e=Math.sqrt((t.R_TOP-t.R_GROUND)*(t.R_TOP+t.R_GROUND));return`
#define PI 3.14159265358979
#define R_GROUND ${Oe(t.R_GROUND)}
#define R_TOP ${Oe(t.R_TOP)}
#define H_TOP_RHO ${Oe(e)}
#define RAY_SCA ${dn(t.RAY_SCA)}
#define RAY_H ${Oe(t.RAY_H)}
#define MIE_SCA ${Oe(t.MIE_SCA)}
#define MIE_EXT ${Oe(t.MIE_EXT)}
#define MIE_H ${Oe(t.MIE_H)}
#define MIE_G ${Oe(t.MIE_G)}
#define OZONE_ABS ${dn(t.OZONE_ABS)}
#define OZONE_C ${Oe(t.OZONE_C)}
#define OZONE_W ${Oe(t.OZONE_W)}
#define FOG_EXT ${dn(Ji())}
#define FOG_SCA ${dn(Ji().map(a=>a*t.FOG_ALBEDO))}
#define FOG_H ${Oe(t.FOG_H)}
#define FOG_W1 ${Oe(t.FOG_W1)}
#define FOG_ZI ${Oe(t.FOG_ZI)}
#define FOG_DZ ${Oe(t.FOG_DZ)}
#define FOG_G ${Oe(t.FOG_G)}
#define FOG_AUR_G ${Oe(t.FOG_AUR_G)}
#define FOG_AUR_W ${Oe(t.FOG_AUR_W)}
#define FOG_BACK_G ${Oe(t.FOG_BACK_G)}
#define FOG_BACK_W ${Oe(t.FOG_BACK_W)}
#define FOG_LAND ${Oe(t.FOG_LAND)}
#define SPRAY_EXT ${Oe(t.SPRAY_EXT)}
#define SPRAY_H ${Oe(t.SPRAY_H)}
#define GROUND_ALBEDO ${Oe(t.GROUND_ALBEDO)}
#define SUN_E ${Oe(t.SUN_ILLUMINANCE)}
#define SUN_RADIUS ${Oe(t.SUN_ANGULAR_RADIUS)}
#define CLOUD_EXT ${Oe(qe.EXT)}
#define CLOUD_ALBEDO ${Oe(qe.ALBEDO)}
#define CI_BASE ${Oe(qe.CI_BASE)}
#define CI_TOP ${Oe(qe.CI_TOP)}
#define CI_EXT ${Oe(qe.CI_EXT)}
#define CLOUD_EVOLVE_DETAIL ${Oe(qe.EVOLVE_DETAIL)}
#define SUN_EDGE_WANDER ${Oe(fn.wander)}
#define CLOUD_OUTLINE_SLIDE ${Oe(qe.BOIL/qe.EVOLVE)}
#define CLOUD_BREATH_AMP ${Oe(qe.BREATH_AMP)}
#define CLOUD_THIN ${Oe(qe.THIN)}
#define CLOUD_RAG_VAR ${Oe(qe.RAG_VAR)}
#define NUM_BANKS ${Ua.length}
#define NUM_CIRRUS ${jo.length}
`}function Ji(){return[680,550,440].map(t=>St.FOG_EXT*(550/t)**St.FOG_ANGSTROM)}function rv(t){let e=St;return e.FOG_W1*Math.exp(-t/e.FOG_H)+(1-e.FOG_W1)/(1+Math.exp(Math.min((t-e.FOG_ZI)/e.FOG_DZ,60)))}function nv(t,e){let a=St,o=Math.exp(-t/a.RAY_H),s=Math.exp(-t/a.MIE_H),r=Math.max(0,1-Math.abs(t-a.OZONE_C)/a.OZONE_W),n=rv(t)*e,i=Ji();return[0,1,2].map(l=>a.RAY_SCA[l]*o+a.MIE_EXT*s+a.OZONE_ABS[l]*r+i[l]*n)}function el(t,e,a=1){let o=St,s=o.R_GROUND+t,r=(s*e)**2-t*(2*o.R_GROUND+t);if(e<0&&r>=0)return[0,0,0];let n=(o.R_TOP-s)*(o.R_TOP+s)+(s*e)**2,i=-s*e+Math.sqrt(Math.max(0,n)),l=2e3,h=[0,0,0];for(let c=0;c<l;c++){let d=c/l,f=(c+1)/l,u=i*d*d,p=i*f*f,m=.5*(u+p),v=Math.sqrt(m*m+2*s*e*m+s*s)-o.R_GROUND,x=nv(v,a);for(let g=0;g<3;g++)h[g]+=x[g]*(p-u)}return h.map(c=>Math.exp(-c))}var St,Ua,fn,$o,qe,jo,Oe,dn,ho=Y(()=>{Mt();St={R_GROUND:636e4,R_TOP:646e4,RAY_SCA:[5802e-9,13558e-9,331e-7],RAY_H:8e3,MIE_SCA:12e-6,MIE_EXT:13e-6,MIE_H:1200,MIE_G:.76,OZONE_ABS:[16e-7,175e-8,3e-7],OZONE_C:25e3,OZONE_W:15e3,FOG_EXT:2e-4,FOG_ANGSTROM:.4,FOG_ALBEDO:.97,FOG_H:90,FOG_W1:.35,FOG_ZI:800,FOG_DZ:150,FOG_G:.75,FOG_AUR_G:.95,FOG_AUR_W:.18,FOG_BACK_G:-.5,FOG_BACK_W:.1,MORNING_HAZE:.5,FOG_LAND:.4,HAZE_WIND:.035,SPRAY_WIND:.08,WIND_LOADING_RANGE:[.6,2.5],SPRAY_EXT:6e-4,SPRAY_H:28,SHAFT_GAIN:4,GROUND_ALBEDO:.08,SUN_ILLUMINANCE:Qs,SUN_ANGULAR_RADIUS:.004654},Ua=[{name:"sun",cx:-8034,cz:4137,len:3500,wid:4e3,angle:146,base:830,top:1050,coverage:.82,density:1,scale:1.2,seed:4,roll:236,stretch:3,rolls:1,flat:.85,ragged:.5,boil:1,sway:60,swayPeriod:1200,phase:.75},{name:"nw",type:"cumulus",cx:-18018,cz:-12628,len:9e3,wid:4e3,angle:215,base:750,top:3800,coverage:.8,density:1,scale:1,seed:1,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2400,phase:0},{name:"w",type:"cumulus",cx:-29940,cz:2093,len:8e3,wid:4e3,angle:176,base:800,top:4500,coverage:.8,density:1,scale:1.1,seed:3,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2700,phase:0},{name:"congestus",type:"cumulus",cx:-24432,cz:-8893,len:2600,wid:2200,angle:200,base:800,top:5e3,coverage:.95,density:1,scale:1.1,seed:9,roll:0,stretch:1,rolls:1,flat:0,ragged:.15,boil:1.5,sway:200,swayPeriod:2600,phase:0},{name:"humilis",type:"cumulus",cx:-10876,cz:-5071,len:6e3,wid:2500,angle:205,base:650,top:1500,coverage:.55,density:1,scale:.45,seed:7,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:300,swayPeriod:2e3,phase:0},{name:"sw",type:"cumulus",cx:-20944,cz:26792,len:7e3,wid:4e3,angle:128,base:800,top:4e3,coverage:.8,density:1,scale:1,seed:5,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:3e3,phase:0},{name:"south",cx:-2500,cz:9500,len:6500,wid:2800,angle:120,base:380,top:700,coverage:.7,density:.7,scale:1.4,seed:2,roll:120,stretch:2,rolls:.2,flat:.8,ragged:1,boil:1,sway:400,swayPeriod:2e3}],fn={offset:46,ragged:30,width:15,side:1,boil:3,wander:1},$o={el0:6,el1:16,cover:.85,shaftGain:0},qe={EXT:.045,ALBEDO:.985,WIND:{kmh:2.5,toward:65},U10_DEFAULT:3,CI_COUPLING:.15,EVOLVE_WIND:.25,EVOLVE_WIND_RANGE:[.8,1.8],EVOLVE:15e-5,EVOLVE_DETAIL:3.2,BREATH_AMP:.08,BREATH_PERIOD:600,THIN:2.5,RAG_VAR:.5,BOIL:4e-5,CI_BASE:8700,CI_TOP:9400,CI_EXT:6e-4,CI_WIND:{kmh:3,toward:80},CI_SWAY:2500,CI_SWAY_PERIOD:3600},jo=[{az:160,dist:3e3,len:6e4,wid:6e3,angle:250,density:.45,hook:.15,bend:700,seg:14e3,veil:0,bars:0,look:1},{az:228,dist:25e3,len:11e3,wid:4500,angle:75,density:1,hook:.9,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:186,dist:3e4,len:1e4,wid:5e3,angle:62,density:.8,hook:.5,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:335,dist:27e3,len:14e3,wid:4e3,angle:48,density:.85,hook:.35,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:236,dist:55e3,len:22e3,wid:2e4,angle:236,density:.22,hook:0,bend:0,seg:3e4,veil:.85,bars:0,look:1},{az:72,dist:3e4,len:12e3,wid:4500,angle:30,density:.75,hook:.6,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:237,dist:67e3,len:17e3,wid:2e4,angle:236,density:1,hook:0,bend:0,seg:2e4,veil:0,bars:1,look:.4}];Oe=t=>{let e=Number(t).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+".0"},dn=t=>`vec3(${Oe(t[0])}, ${Oe(t[1])}, ${Oe(t[2])})`});var Jc,pn,tl,al,ol=Y(()=>{ho();Jc=Ua.filter(t=>t.type!=="cumulus"),pn=Math.min(...Jc.map(t=>t.base))-60,tl=Math.max(...Jc.map(t=>t.top))+60,al=`
#define DOME_LOW 0.6
#define CU_WARP 300.0
#define ST_WARP 350.0
#define SE_WARP 60.0
#define LOW_MIN ${pn.toFixed(1)}
#define LOW_MAX ${tl.toFixed(1)}
uniform sampler3D uShapeTex;
uniform sampler3D uDetailTex;
uniform sampler2D uFlatTex;
uniform vec4 uBankA[NUM_BANKS];   // centre x, z (drifting), half length, half width
uniform vec4 uBankB[NUM_BANKS];   // long axis (x, z), base, top
uniform vec4 uBankC[NUM_BANKS];   // coverage, density, noise scale, seed
uniform vec4 uBankD[NUM_BANKS];   // roll axis (x, z), noise stretch along it, roll strength
uniform float uBankFlat[NUM_BANKS]; // 0 cumuliform .. 1 stratiform
uniform float uBankRagged[NUM_BANKS]; // outline noise amplitude (1 = default)
uniform float uBankCumulus[NUM_BANKS]; // 1 for a cumulus field, 0 for a stratiform bank
uniform float uBankPuff[NUM_BANKS];   // 0..1, high-sun rounding of a stratiform bank (HIGH_SUN)
uniform vec4 uBankE[NUM_BANKS];   // cell drift offset (x, z) in m, evolution phase, street phase (cycles)
uniform float uCloudBreath;       // breathing phase (radians)
// The sun edge of bank 0: a ragged boundary beside the beach's sun line,
// fixed relative to the sun so the framing holds while the cloud evolves.
uniform vec4 uSunEdgeA;           // observer x, z; unit axis across the sun line (x, z), toward the bank
uniform vec4 uSunEdgeB;           // edge offset (m), ragged amplitude (m), boil phase, thinning half-width (m)
uniform vec3 uWindOffset;         // low-level wind displacement (m)
uniform vec2 uCirrusOffset;       // cirrus wind displacement (m)
uniform vec4 uCiA[NUM_CIRRUS];    // centre x, z (drifting), half length, half width
uniform vec4 uCiB[NUM_CIRRUS];    // fibre axis (x, z), density, hook
uniform vec4 uCiC[NUM_CIRRUS];    // fibre bend (m), strand segment length (m), veil, bars (0..1)
uniform float uCiLook[NUM_CIRRUS]; // ARTISTIC: density seen by eye relative to the shadow map

// --- Low banks ---------------------------------------------------------------

// The flat-noise channels are fBm with median 0.5 and spread ~0.085; nrm()
// stretches them to zero mean and spread ~0.25 (range about -0.6..0.6).
float nrm(float x) { return (x - 0.5) * 3.0; }

// Horizontal footprint of bank i in [0,1], with a ragged two-scale outline
// that moves with the bank. Also returns the outline noises (large edgeN,
// small smallN), which double as low-frequency masks for the profile, the
// breathing and the density and erosion variation.
// grow: widen the outline by this fraction of the half sizes (the probe's
// allowance for a warp it skips).
float bankFootprint(int i, vec2 xz, float grow, out float edgeN, out float smallN) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = xz - A.xy;
  vec2 q = vec2(dot(d, B.xy), dot(d, vec2(-B.y, B.x))) / A.zw;
  float r = length(q);
  if (r > 1.9) { edgeN = 0.0; smallN = 0.0; return 0.0; }
  vec2 so = vec2(0.37, 0.71) * uBankC[i].w;
  // The large-scale outline is fixed; the small-scale raggedness boils.
  float n1 = nrm(textureLod(uFlatTex, d / 9000.0 + so, 0.0).r);
  float n2 = nrm(textureLod(uFlatTex, d / 2600.0 + so.yx + uBankE[i].z * CLOUD_OUTLINE_SLIDE * vec2(1.3, -0.9), 0.0).g);
  edgeN = n1;
  smallN = n2;
  float rr = r + (n1 * 0.4 + n2 * 0.18) * uBankRagged[i] - grow;
  return smoothstep(1.0, 0.6, rr);
}

// Breathing in [1 - CLOUD_BREATH_AMP, 1 + CLOUD_BREATH_AMP]: two slow
// sinusoids whose phase follows the fixed large-scale outline noise n
// (bankFootprint's edgeN), so kilometre-sized regions of a bank swell while
// others shrink. No texture fetch.
float cloudBreath(float n) {
  return 1.0 + CLOUD_BREATH_AMP * (0.6 * sin(uCloudBreath + 5.0 * n) + 0.4 * sin(1.7 * uCloudBreath + 7.0 * n + 1.3));
}

// Patchiness, from the outline noises: thin in [0,1] marks semi-transparent
// patches (density times exp(-CLOUD_THIN * thin * weight * (1 - d0)), d0 the
// density before erosion: a dense cloud is opaque until its density falls an
// order of magnitude, and only the rims and flanks of its outline are
// thinned), ero in [0,1] the local
// erosion character (0 crisp and billowy, 1 frayed and wispy; strength
// times 1 -+ CLOUD_RAG_VAR).
vec2 cloudPatchiness(float edgeN, float smallN) {
  return vec2(smoothstep(-0.1, 0.4, smallN), sat(0.5 + 1.5 * (0.8 * edgeN - 0.6 * smallN)));
}
float raggedScale(float ero) { return 1.0 + CLOUD_RAG_VAR * (2.0 * ero - 1.0); }

// A cumulus field: towers of different heights (a cell field sets each
// tower's top), an isotropic 3D billow shape with a flat base at the
// condensation level and rounded tops, eroded by inverted Worley noise at
// two scales (lobes on lobes) with a curl-like distortion that frays the
// edges. dil > 0: the dilated probe for empty-space skipping.
float cumulusDensity(int i, vec3 p, float h, float detail, float fp, float dil, vec2 patchy) {
  vec4 B = uBankB[i], C = uBankC[i], E = uBankE[i];
  vec2 wp = p.xz + E.xy;
  float scale = 3000.0 * C.z;
  // The tower field drifts slowly with height, so towers lean and bulge
  // instead of rising as straight extruded columns.
  float cellN = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.37 + C.w * 0.13 + (h - B.z) / 9000.0), 0.0).g;
  // uBankD.w ('rolls', unused by cumulus) is the peak amount: the field's
  // footprint itself lifts the towers into one dominant dome at its centre.
  float tower = max(sat((cellN - 0.25) / 0.35), fp * uBankD[i].w);
  // Each cloud has its own level base (+-70 m between clouds) with a lumpy,
  // ragged underside; heights are skewed so most clouds stay low and a few
  // grow into tall congestus.
  float cellB = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.71 + C.w * 0.13), 0.0).b;
  float lump = textureLod(uFlatTex, wp / 700.0 + C.w * 0.3, 0.0).b - 0.5;
  float baseL = B.z + (cellB - 0.45) * 250.0 + lump * 150.0;
  float topL = baseL + (B.w - B.z) * (0.08 + 0.92 * tower * tower);
  float hf = (h - baseL) / (topL - baseL);
  if (hf <= -0.05 * dil || hf >= 1.05 + 0.15 * dil) return 0.0;
  // Soft, ragged base; tops fall off gently over the upper two thirds, with
  // no hard cut, so the billows set the crowns.
  float grad = dil > 0.0 ? 1.0 : smoothstep(0.0, 0.1, hf) * (1.0 - smoothstep(0.3, 1.05, hf));
  // Billows: sphere-like inverted Worley cells at two scales (~1.25 km domes
  // carrying ~500 m domes) dominate the silhouette, with a little
  // Perlin-Worley for irregularity. Isotropic, so lobes are round.
  vec3 q = vec3(wp.x, h - B.z, wp.y) + vec3(0.0, E.z * scale, 0.0);
  vec4 sBig = textureLod(uShapeTex, q / (5000.0 * C.z) + C.w * 0.31, 0.0);
  vec4 sSmall = textureLod(uShapeTex, q / (2000.0 * C.z) + C.w * 0.17 + 0.5, 0.0);
  float big = sat((sBig.g - 0.25) / 0.5);
  float small = sat((sSmall.g - 0.25) / 0.5);
  float pw = sat((sSmall.r - 0.5) / 0.3);
  float shape = (big * 0.5 + small * 0.35 + pw * 0.15) * grad;
  // Only the stronger cells hold cloud: separate clouds with sky between.
  // Towers taper with height, so their sides round into domes instead of
  // standing as straight walls.
  float cov = fp * C.x * smoothstep(0.55, 0.9, tower - 0.3 * sat(hf));
  // Thin patches have a softer edge ramp: translucent rims.
  float d = sat((shape - (1.0 - cov) + 0.06 * dil) / max(cov, 0.05) * 2.5 * (1.0 - 0.4 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec2 curl = textureLod(uFlatTex, wp / 1700.0 + vec2(h / 1100.0, C.w * 0.21), 0.0).rg * 2.0 - 1.0;
    vec3 dp = vec3(wp.x + curl.x * 160.0, h, wp.y + curl.y * 160.0) / (1100.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 d1 = textureLod(uDetailTex, dp, 0.0).rgb;
    float w2 = textureLod(uDetailTex, dp * 2.9 + 0.31, 0.0).g;
    float billow = sat((d1.r * 0.625 + d1.g * 0.25 + d1.b * 0.125 - 0.2) / 0.55) * 0.88 + sat((w2 - 0.2) / 0.55) * 0.12;
    // Inverted Worley frays the thin edges into wisps; dense interiors are
    // left whole, so no cracks are carved into the lobes.
    float edge = 1.0 - smoothstep(0.25, 0.8, d);
    d = sat(remap(d, (1.0 - billow) * 0.45 * edge * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Thin patches thin out the lower flanks' rims; the crowns and the dense
  // cores stay whole.
  return d * C.y * exp(-CLOUD_THIN * patchy.x * 0.8 * (1.0 - sat(hf)) * (1.0 - d0));
}

// Density of bank i at p (altitude h). detail = 0 skips the erosion fetch.
// detail < 0 returns a dilated probe for empty-space skipping: no vertical
// profile, a taller slab and a lowered threshold, so it covers every thin
// feature of the real field.
float bankDensity(int i, vec3 p, float h, float detail) {
  float dil = detail < 0.0 ? 1.0 : 0.0;
  vec4 B = uBankB[i], C = uBankC[i];
  float edgeN, smallN;
  // A cumulus field's outline wanders with height: its footprint is read at
  // a point pushed in or out from the field's centre by smooth 3D noise
  // (~CU_WARP m, kilometre scale), so the towers bulge and neck from base to
  // top on every side. A footprint read straight down extruded every wiggle
  // of the 2D outline into a vertical pipe up the whole tower. (One fetch:
  // a two-axis warp cost 1.5 ms a frame; a 2D lookup sliding with height is
  // cheaper still but shears the towers into slanted streaks.)
  // A stratiform bank, a few hundred metres deep, gets the same treatment
  // with the noise squeezed vertically (it must change within its depth) and
  // a smaller reach (ST_WARP); the sun bank's sun edge wanders with height
  // too (SE_WARP), its mean held, so the beach's sun is unchanged.
  vec2 xzF = p.xz;
  bool cu = uBankCumulus[i] > 0.5;
  float reach = cu ? CU_WARP : ST_WARP;
  // The coarse probe skips the warp and widens the outline by its reach.
  float grow = 0.0, warpN = 0.0;
#ifdef CLOUD_NO_WARP
  // The cloud shadow map (passes.glsl.js) reads the banks unwarped: a few
  // hundred metres of wander is invisible in a shadow cast 10 km away, the
  // 3D fetch at every one of its steps cost 8 ms a refresh, and so the
  // beach's sun (which the shadow map sets) is unchanged by the warp.
  if (false) {
#else
  if (dil > 0.0) grow = reach / min(uBankA[i].z, uBankA[i].w);
  else {
#endif
    vec2 rad = p.xz - uBankA[i].xy;
    // Stratiform banks are a few hundred metres deep: their noise is
    // squeezed vertically so it changes within that depth.
    vec3 wq = cu ? vec3(p.x, h, p.z) / 2400.0 : vec3(p.x / 2400.0, h / 300.0, p.z / 2400.0);
    warpN = (textureLod(uShapeTex, wq + uBankC[i].w * 0.19, 0.0).r - 0.65) / 0.15;
    xzF += rad * (warpN * reach / max(length(rad), 1.0));
  }
  float fp = bankFootprint(i, xzF, grow, edgeN, smallN);
  if (fp <= 0.0) return 0.0;
  float breath = cloudBreath(edgeN);
  vec2 patchy = cloudPatchiness(edgeN, smallN);
  if (uBankCumulus[i] > 0.5) return cumulusDensity(i, p, h, detail, fp * breath, dil, patchy);
  float fl = uBankFlat[i];
  // High sun (pf > 0): a flat bank's outline, the same at every height,
  // would show its sides as vertical walls; it rounds into billows instead.
  float pf = uBankPuff[i];
  // Noise frame stretched along the roll axis; cloud streets (rolls about
  // 1 km apart) with clear lanes between them. Cells flow along the streets
  // (E.xy) and evolve (E.z); the lanes are laid out in the fixed frame so the
  // clear gaps, and the shafts, stay put. For stratiform banks the noise is
  // nearly two-dimensional (no rounded lumps) and the lanes are narrow slits
  // between broad sheets. Under a high sun the noise varies more with height
  // (measured from the base, so the outline at the base holds still as the
  // sun climbs) and the outline wanders from base to top.
  vec4 D = uBankD[i], E = uBankE[i];
  float scale = 4200.0 * C.z;
  vec2 wp = p.xz + E.xy;
  vec2 sp = vec2(dot(wp, D.xy) / D.z, dot(wp, vec2(-D.y, D.x)));
  vec2 sp0 = vec2(dot(p.xz, D.xy) / D.z, dot(p.xz, vec2(-D.y, D.x)));
  vec3 np = vec3(sp.x, h * mix(3.2, 1.3, fl) + (h - B.z) * 4.0 * pf, sp.y) / scale + C.w * 0.31 + vec3(0.0, E.z, 0.0);
  vec4 s = textureLod(uShapeTex, np, 0.0);
  // Perlin-Worley (0.49..0.80) and Worley fBm (0.2..0.75), both normalised
  // to about 0..1 so that coverage is close to the filled fraction.
  float pw = sat((s.r - 0.5) / 0.3);
  float cells = sat((s.g * 0.625 + s.b * 0.25 + s.a * 0.125 - 0.2) / 0.55);
  float lane = nrm(textureLod(uFlatTex, sp0 / (9000.0 * C.z) + C.w * 0.17, 0.0).g);
  float rolls = 0.5 + 0.5 * cos(6.2831853 * (sp0.y / (1000.0 * C.z) + lane * 0.8 + E.w));
  float streets = mix(rolls, smoothstep(0.15, 0.6, rolls), fl);
  // Vertical profile: a base that wanders a little and, for stratus, sags
  // under each street and undulates with the cells (a rolled underside); a
  // lumpy top for stratocumulus, a flat one for stratus.
  float base = B.z + edgeN * 90.0 - fl * (45.0 * streets + 60.0 * (pw - 0.5));
  float top = B.w + edgeN * mix(220.0, 60.0, fl);
  float hf = (h - base) / (top - base);
  if (hf <= -0.1 * dil || hf >= 1.0 + 0.1 * dil) return 0.0;
  // The sun bank's edge (bank 0): its distance ue (m) inside the edge.
  float ue = 1e5;
  if (i == 0) {
    // Ragged, boiling edge a set distance beside the sun line. The low sun
    // crosses it on a 5 km slant, averaging the raggedness: the beach sees a
    // steady fraction of the sun while the edge's shape keeps changing.
    vec2 rel = p.xz - uSunEdgeA.xy;
    float u = dot(rel, uSunEdgeA.zw);
    float along = dot(rel, vec2(uSunEdgeA.w, -uSunEdgeA.z));   // toward the sun
    vec2 eq = vec2(along / 1800.0, u / 700.0) + uSunEdgeB.z * vec2(0.7, 1.1);
    float rag = nrm(textureLod(uFlatTex, eq, 0.0).r) + 0.5 * nrm(textureLod(uFlatTex, eq * 2.7 + 0.3, 0.0).b);
    // A straight edge along the sun's azimuth casts its shadow as the same
    // vertical plane: from the beach you look along it, from the air it is
    // a ruler-straight wall over the sea to the horizon. So the edge wanders,
    // the more the further out to sea this point's shadow lands (its ground
    // point down the key light's rays): kilometre-scale noise (it must vary
    // within the few kilometres where the bank meets the sun line, or it only
    // tilts the line), amplitude SUN_EDGE_WANDER of that distance. Zero for
    // the parts of the bank whose shadow lands at the beach or inland: the
    // observer's own sun ray (whose every point shadows the observer), and
    // the bank nearer than it, which the beach sees just above and right of
    // the sun. Those still cast the straight stretch of wall nearest the beach.
    vec2 land = p.xz - uSunDir.xz * (p.y / max(uSunDir.y, 0.05)) - uSunEdgeA.xy;
    float seaward = max(dot(land, vec2(uSunEdgeA.w, -uSunEdgeA.z)), 0.0);
    float wander = nrm(textureLod(uFlatTex, vec2(along / 1100.0, u / 900.0) + 0.61 + uSunEdgeB.z * 0.3, 0.0).g)
                 + 0.5 * nrm(textureLod(uFlatTex, vec2(along / 420.0, u / 380.0) + 0.17, 0.0).r);
    ue = u - uSunEdgeB.x + rag * uSunEdgeB.y + wander * SUN_EDGE_WANDER * seaward + (dil > 0.0 && grow > 0.0 ? SE_WARP : warpN * SE_WARP);
  }
  // A stratiform bank thins toward its outline and the sun edge, as real
  // ones do: the base stays at the condensation level and the top comes
  // down, to TAPER_MIN of the depth at the very edge. Without it the nearly
  // two-dimensional outline stood as vertical walls, and next to the sun,
  // seen almost end-on with its flat base and top, the bank read as a dark
  // box. The density rises as the depth shrinks, so the optical depth along
  // the low sun's slanted path through it (and the beach's sun) holds.
  float side = smoothstep(0.0, 0.8, fp) * smoothstep(-20.0, 600.0, ue);
  float tf = mix(0.25, 1.0, side * side * (3.0 - 2.0 * side));
  float hfT = hf / tf;
  // High sun: a domed profile instead, applied before the coverage
  // threshold, so only the denser cells reach the full thickness and the
  // sides slope into a flat base.
  // Even under a low sun the cells are partly domed (DOME_LOW): the profile
  // is applied before the coverage threshold, so a cell's thinner parts stop
  // short of the full depth and its sides slope, instead of the flat-topped
  // slab with vertical walls that the nearly 2D noise cut on its own.
  float prof = dil > 0.0 ? 1.0 : mix(smoothstep(0.0, 0.06, hfT) * smoothstep(1.0, mix(0.4, 0.62, fl), hfT),
                                     smoothstep(0.0, 0.12, hfT) * smoothstep(1.0, 0.25, hfT), max(pf, DOME_LOW));
  // Stratiform banks lean on the smooth Perlin-Worley; cumuliform ones (and
  // a stratiform bank under a high sun) on the billowy Worley cells. Clamped
  // to 1 so that zero coverage always means no cloud.
  // Under a high sun the noise varies with height, and the patchiness (thin
  // rims, the erosion's variation) bares that as stacked plates: it fades to
  // a quarter as the bank puffs up.
  patchy = mix(vec2(0.0, 0.5), patchy, 1.0 - 0.75 * pf);
  float shape = min(mix(pw * 0.55 + cells * 0.45, pw * 0.85 + cells * 0.15, fl * (1.0 - 0.6 * pf)) * mix(1.0, 0.25 + 0.95 * streets, D.w), 1.0) * prof;
  float edgeThin = 1.0;
  if (i == 0) {
    fp *= smoothstep(-uSunEdgeB.w, uSunEdgeB.w, ue);
    // The first few hundred metres inside the edge are thin and translucent:
    // the bank thins toward the sun and glows there (the silver lining).
    edgeThin = mix(0.12, 1.0, smoothstep(0.0, 450.0, ue));
    // The breathing and the patchiness stay out of the strip that sets the
    // beach's sun.
    float hold = smoothstep(300.0, 1200.0, ue);
    breath = mix(1.0, breath, hold);
    patchy = vec2(patchy.x * hold, mix(0.5, patchy.y, hold));
  }
  float cov = fp * C.x * breath;
  // Edge ramp: stratiform banks thin out gradually, so their outline is a
  // thin, sunlit rim (the silver lining) rather than a hard wall; softer
  // still in the thin patches.
  float d = sat((shape - (1.0 - cov) + 0.04 * dil) / max(cov, 0.05) * mix(2.5, 1.2, fl) * (1.0 - 0.3 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec3 dp = vec3(p.x + E.x * 1.6, h * 1.5, p.z + E.y * 1.6) / (650.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 dn = textureLod(uDetailTex, dp, 0.0).rgb;
    float dfbm = sat((dn.r * 0.625 + dn.g * 0.25 + dn.b * 0.125 - 0.2) / 0.55);
    // Wispy, fractus-like erosion at the base; billowy at the top (and,
    // under a high sun, billowy and deeper all over). The patchiness moves
    // the wispy band up or down and varies the strength, so some edges stay
    // crisp and others fray.
    float dmod = mix(1.0 - dfbm, dfbm, sat(hf * 3.0 + pf - 1.2 * (patchy.y - 0.5)));
    d = sat(remap(d, dmod * (0.5 + 0.2 * pf) * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Semi-transparent patches: the rims and thin flanks of the outline (low
  // d0, before erosion) thin out, most in the lower part of the bank; the
  // cores stay whole. Keyed to d0, not d: thinning the erosion's own low
  // spots bared its ~150 m layering as stacked plates under a high sun.
  return d * C.y * edgeThin / tf * exp(-CLOUD_THIN * patchy.x * mix(1.0, 0.75, hf) * (1.0 - d0));
}

// Ray interval [t0, t1] through the bounding cylinder of bank i (flat xz).
vec2 bankInterval(int i, vec3 ro, vec3 rd) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = ro.xz - A.xy;
  vec2 axis = B.xy, perp = vec2(-B.y, B.x);
  vec2 scale = A.zw * 1.9;
  vec2 o = vec2(dot(d, axis), dot(d, perp)) / scale;
  vec2 v = vec2(dot(rd.xz, axis), dot(rd.xz, perp)) / scale;
  float a = dot(v, v), b = dot(o, v), c = dot(o, o) - 1.0;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-12) return vec2(1.0, -1.0);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}

// Interval of the ray inside the altitude shell [h0, h1] (first crossing),
// starting from a camera at altitude hc with zenith cosine mu.
vec2 shellInterval(float hc, float mu, float h0, float h1) {
  if (hc < h0) {
    if (mu <= 0.0) return vec2(1.0, -1.0);
    return vec2(distToShell(hc, mu, h0, true), distToShell(hc, mu, h1, true));
  } else if (hc <= h1) {
    float tIn = 0.0;
    float tOut = distToShell(hc, mu, h1, true);
    float tDown = distToShell(hc, mu, h0, false);
    if (tDown > 0.0) tOut = min(tOut, tDown);
    return vec2(tIn, tOut);
  } else {
    if (mu >= 0.0) return vec2(1.0, -1.0);
    float tIn = distToShell(hc, mu, h1, false);
    if (tIn < 0.0) return vec2(1.0, -1.0);
    float tOut = distToShell(hc, mu, h0, false);
    if (tOut < 0.0) tOut = distToShell(hc, mu, h1, true);
    return vec2(tIn, tOut);
  }
}

// --- Cirrus --------------------------------------------------------------------

// Fibrous cirrus (fibratus with uncinus hooks) in [0,1] at horizontal xz:
// the densest of the placed patches. foot: pixel footprint in metres, for
// the texture LOD of the fibre detail.
float cirrusLod(float foot, float scale) { return max(0.0, log2(foot * 512.0 / scale)); }
float cirrusPatch(int i, vec2 xz, float foot, bool seen) {
  vec4 A = uCiA[i], B = uCiB[i], C = uCiC[i];
  vec2 d = xz - A.xy;
  vec2 ax = B.xy, pe = vec2(-ax.y, ax.x);
  vec2 q = vec2(dot(d, ax), dot(d, pe));
  vec2 qn = q / A.zw;
  if (dot(qn, qn) > 4.0) return 0.0;
  vec2 so = vec2(float(i) * 0.137, float(i) * 0.291);
  vec2 w = xz + uCirrusOffset;
  // Ragged outline; the patch is denser at its upwind end.
  float edge = nrm(textureLod(uFlatTex, d / 16000.0 + so, 0.0).r) * 0.45
             + nrm(textureLod(uFlatTex, d / 5000.0 + so.yx, 0.0).b) * 0.2;
  float fp = smoothstep(1.0, 0.45, length(qn) + edge) * (0.75 + 0.25 * sat(0.5 - 0.5 * qn.x));
  if (fp <= 0.0) return 0.0;
  fp *= cloudBreath(edge + float(i) * 0.37);
  // Fibre coordinates in the wind frame (X along, Y across). A slow, gentle
  // warp bends the fibres (slope under ~0.2 for a 1500 m bend).
  vec2 wq = vec2(dot(w, ax), dot(w, pe));
  float warp = nrm(textureLod(uFlatTex, w / 40000.0 + so + vec2(0.4, 0.1), 0.0).g);
  float X = wq.x, Y = wq.y + warp * C.x;
  // Uncinus commas: along each lane a sawtooth s runs from a faint tail
  // (s = 0) to a dense head (s ~ 0.85) and cuts off; the tail curls away
  // across the fibres. The lane phase changes slowly across the fibres so
  // the curl never folds them; the jump at the wrap falls where the
  // intensity is zero.
  float lane = nrm(textureLod(uFlatTex, vec2(0.21, Y / 12000.0) + so, 0.0).r);
  float s = fract(X / 5200.0 + lane * 0.5);
  Y += B.w * 700.0 * (1.0 - s) * (1.0 - s);
  float head = smoothstep(0.0, 0.8, s) * (1.0 - smoothstep(0.88, 1.0, s));
  float I = mix(1.0, head * 1.35, B.w);
  // Strands: one-dimensional noise across the fibres (a line through the
  // noise texture), ridged into thin filaments at two widths...
  float a = nrm(textureLod(uFlatTex, vec2(0.13, Y / 2200.0) + so, cirrusLod(foot, 2200.0)).r);
  float b = nrm(textureLod(uFlatTex, vec2(0.71, Y / 650.0) + so, cirrusLod(foot, 650.0)).g);
  float c = nrm(textureLod(uFlatTex, vec2(0.29, Y / 210.0) + so, cirrusLod(foot, 210.0)).b);
  float fil = 0.6 * pow(sat(1.0 - abs(b) * 1.8), 2.0) + 0.4 * pow(sat(1.0 - abs(c) * 1.6), 2.0);
  // ...broken into kilometre-long segments along them.
  float seg = sat(0.5 + nrm(textureLod(uFlatTex, vec2(X / C.y, Y / 1800.0) + so.yx, cirrusLod(foot, 1800.0)).r) * 1.4);
  float fib = sat(0.45 + a * 1.2) * (0.2 + 0.8 * fil) * seg;
  // Cirrostratus: the strands melt into a smooth, faintly banded sheet.
  fib = mix(fib, 0.45 + 0.25 * a, C.z);
  // Bars: dense bars and clear gaps of irregular width (0.3-1.5 km) from a
  // coarser line through the noise.
  if (C.w > 0.0) {
    float bn = nrm(textureLod(uFlatTex, vec2(0.53, Y / 7000.0) + so, cirrusLod(foot, 7000.0)).g)
             + 0.5 * nrm(textureLod(uFlatTex, vec2(0.17, Y / 2600.0) + so, cirrusLod(foot, 2600.0)).r);
    // As seen (not in the shadow map, whose bars cast the rays overhead),
    // the bars soften and thin out toward the patch's ends: seen nearly
    // end-on along the sun line, an abrupt end is foreshortened into a few
    // pixels and the bars read as boxy slats above the set sun; tapered, they
    // fade like shafts.
    float endT = seen ? smoothstep(0.1, 0.85, abs(qn.x)) : 0.0;
    float barW = 0.4 + 0.9 * endT;
    fib = mix(fib, smoothstep(-barW, barW, bn - 0.35 * endT) * (0.75 + 0.25 * fil) * (1.0 - endT), C.w);
    // Keep a clear lane along the beach's own sun line: the beach and the
    // column over it stand in a lit beam (the bank's edge sets the beach's
    // sun, not these distant bars).
    fib *= mix(1.0, smoothstep(120.0, 380.0, abs(dot(xz - uSunEdgeA.xy, uSunEdgeA.zw))), C.w);
  }
  return sat(fib * I * 1.8 - 0.08) * fp * B.z;
}
// seen: true for what the eye sees (scaled by the artistic look factor),
// false for the shadow map.
float cirrusDensity(vec2 xz, float foot, bool seen) {
  float d = 0.0;
  for (int i = 0; i < NUM_CIRRUS; i++) d = max(d, cirrusPatch(i, xz, foot, seen) * (seen ? uCiLook[i] : 1.0));
  return d;
}

// --- Phase ---------------------------------------------------------------------

// Water droplets: a sharp forward (diffraction) lobe, a broad forward lobe
// and a weak back lobe. k < 1 flattens it for higher scattering orders.
float phaseCloud(float c, float k) {
  return 0.42 * phaseHG(c, 0.9 * k) + 0.43 * phaseHG(c, 0.55 * k) + 0.15 * phaseHG(c, -0.3 * k);
}
// Ice crystals: strong forward peak plus a broad lobe.
float phaseCirrus(float c) {
  return 0.55 * phaseHG(c, 0.86) + 0.45 * phaseHG(c, 0.3);
}
`});var va,Ko=Y(()=>{ol();ho();va=`
#ifndef BEACH_CLOUD_SHADOW
#define BEACH_CLOUD_SHADOW
uniform sampler2D uCloudShadowMap;
uniform mat4 uCloudShadowMatrix;
float cloudShadow(vec3 worldPos) {
  vec4 c = uCloudShadowMatrix * vec4(worldPos, 1.0);
  vec4 od = texture(uCloudShadowMap, c.xy);
  float h = worldPos.y + dot(worldPos.xz, worldPos.xz) * ${(.5/St.R_GROUND).toExponential(6)};
  float f = (h - ${pn.toFixed(1)}) * ${(3/(tl-pn)).toExponential(6)};
  float o;
  if (f <= 0.0) o = od.r;
  else if (f < 1.0) o = mix(od.r, od.g, f);
  else if (f < 2.0) o = mix(od.g, od.b, f - 1.0);
  else if (f < 3.0) o = mix(od.b, od.a, f - 2.0);
  else o = od.a * clamp((${qe.CI_TOP.toFixed(1)} - h) / ${(qe.CI_TOP-qe.CI_BASE).toFixed(1)}, 0.0, 1.0);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), c.xy) * smoothstep(vec2(1.0), vec2(0.95), c.xy);
  return exp(-o * e.x * e.y);
}
#endif
`});var ga,Xo=Y(()=>{ga=`
#ifndef BEACH_TERRAIN_SHADOW
#define BEACH_TERRAIN_SHADOW
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;

float terrainHeightAt(vec2 xz) {
  vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
  return texture(uHeightMap, uv).r;
}

float terrainShadow(vec3 p, vec3 n, vec3 L) {
  if (L.y < -0.03) return 0.0;
  vec2 size = uHeightBounds.zw - uHeightBounds.xy;
  vec2 tsz = vec2(textureSize(uHeightMap, 0));
  float texel = max(size.x / tsz.x, size.y / tsz.y);
  // Start above the surface by a fraction of a texel: the bilinear heightmap
  // sits a little above the true surface on convex ground.
  vec3 o = p + n * (0.3 + 0.15 * texel);
  float t = 0.6 * texel;
  float vis = 1.0;
  const float SUN_DIAM = 0.0093;
  for (int i = 0; i < 72; i++) {
    vec3 q = o + L * t;
    vec2 uv = (q.xz - uHeightBounds.xy) / size;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || q.y > 1100.0) break;
    float h = texture(uHeightMap, uv).r;
    // Height of the ray above the ground, over the sun's half-width at t.
    float d = q.y - h + 0.04 * texel;
    vis = min(vis, clamp(0.5 + d / (SUN_DIAM * t + 0.25 * texel), 0.0, 1.0));
    if (vis <= 0.001) break;
    t += max(0.5 * texel, 0.11 * t);
  }
  return vis * vis * (3.0 - 2.0 * vis);
}

// Fraction of the sky dome (cosine weighted) not hidden by surrounding ground,
// from horizon angles in 8 directions at 3 radii.
float terrainSkyVisibility(vec3 p) {
  float occ = 0.0;
  for (int k = 0; k < 8; k++) {
    float a = float(k) * 0.785398 + 0.3;
    vec2 dir = vec2(cos(a), sin(a));
    float hmax = 0.0;
    float r = 12.0;
    for (int s = 0; s < 4; s++) {
      float dh = terrainHeightAt(p.xz + dir * r) - p.y;
      hmax = max(hmax, dh / r);
      r *= 3.2;
    }
    // sin^2 of the horizon elevation angle.
    occ += hmax * hmax / (1.0 + hmax * hmax);
  }
  return 1.0 - occ / 8.0;
}
#endif
`});import*as mn from"./vendor/three-0.187.0/three.module.js";function da(t){Object.assign(t.uniforms,th);let e=mn.ShaderChunk.shadowmap_pars_fragment,a=e.indexOf(`#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow(`),o=a>=0?a:e.search(/#if defined\( SHADOWMAP_TYPE_PCF \)\s*float getShadow\(/),s=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",o);if(o<0||s<0)return;let r=e.slice(0,o)+`#if defined( SHADOWMAP_TYPE_PCF )
`+iv+`
`+e.slice(s);t.fragmentShader=t.fragmentShader.replace("#include <shadowmap_pars_fragment>",r)}function lv(t){if(!t||!t.shadow||!t.shadow.camera)return;let e=t.shadow.camera;th.uPCSSParams.value.set(e.far-e.near,e.right-e.left,0,1)}function vn(t,e){(!_s||!_s.parent)&&(_s=null,e.traverse(a=>{!_s&&a.isDirectionalLight&&a.castShadow&&(_s=a)})),lv(_s)}var th,eh,iv,_s,fo=Y(()=>{th={uPCSSParams:{value:new mn.Vector4(1,1,0,0)}},eh=Math.tan(.265*Math.PI/180),iv=`
uniform vec4 uPCSSParams;
// How much of the shadow map a fragment takes (the ground near the camera
// takes the projected shadows of the small casters instead, grassShadow.js).
float gPCSSWeight = 1.0;

float pcssBlocked(sampler2DShadow map, vec2 uv, vec2 r, float ref, float phi, int n) {
  float lit = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= n) break;
    lit += texture(map, vec3(uv + vogelDiskSample(i, n, phi) * r, ref));
  }
  return 1.0 - lit / float(n);
}

float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  float shadow = 1.0;
  shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
  float zs = -1.0;
#else
  float zs = 1.0;
#endif
  shadowCoord.z += zs * shadowBias;
  bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  if (!(inFrustum && shadowCoord.z <= 1.0)) return 1.0;
  float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  vec2 texel = 1.0 / shadowMapSize;
  if (uPCSSParams.w < 0.5) {
    // No light tracked: three's 5-tap PCF.
    shadow = 0.0;
    for (int i = 0; i < 5; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 5, phi) * shadowRadius * texel, shadowCoord.z));
    return mix(1.0, shadow * 0.2, shadowIntensity * gPCSSWeight);
  }
  float range = uPCSSParams.x;          // metres per unit of shadow depth
  float mPerUV = uPCSSParams.y;         // metres per unit of shadow uv
  // Search disc: the penumbra of a blocker up to 24 m away.
  const float DMAX = 24.0;
  vec2 rs = vec2(max(DMAX * ${eh.toFixed(6)} / mPerUV, 1.5 * texel.x));
  // Blocker distribution: fraction of taps with a blocker more than D
  // metres sunward of the receiver, at D = 0.05, 0.6, 2.5, 8 m.
  if (gPCSSWeight <= 0.0) return 1.0;
  float b0 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.05 / range, phi, 6);
  if (b0 <= 0.0) return 1.0;
  float b1 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.6 / range, phi + 1.3, 6);
  float b2 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 2.5 / range, phi + 2.6, 6);
  float b3 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 8.0 / range, phi + 3.9, 6);
  // Mean blocker distance: the integral of the survival function.
  float d = 0.05 + (0.55 * b1 + 1.9 * b2 + 5.5 * b3 + 8.0 * b3) / b0;
  // Penumbra diameter on the receiver, never below a texel.
  float w = max(2.0 * d * ${eh.toFixed(6)} / mPerUV, 1.2 * texel.x);
  shadow = 0.0;
  for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * 0.5 * w, shadowCoord.z));
  return mix(1.0, shadow / 12.0, shadowIntensity * gPCSSWeight);
}
`;_s=null});import*as Ts from"./vendor/three-0.187.0/three.module.js";function xa(){return{uSunDir:N.uSunDir,uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds}}function ba(t,e=null){let a=Ts.ShaderChunk.lights_fragment_begin,o=a.indexOf("#if ( NUM_SUN_LIGHTS > 0 )"),s=a.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )"),r=a.slice(o,s).replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`$&
		directLight.color *= ${t};`).replace(/getSunLightInfo\( sunLight, directLight \);/,`$&
		directLight.color *= ${t};`);return e&&(r=r.replaceAll("RE_Direct( directLight, geometryPosition, geometryNormal,",`RE_Direct( directLight, geometryPosition, ${e},`)),a.slice(0,o)+r+a.slice(s)}function mr({name:t,roughness:e=.8,side:a=Ts.FrontSide}={}){let o=new Ts.MeshStandardMaterial({color:16777215,roughness:e,metalness:0,side:a,vertexColors:!0});return o.name=t,o.onBeforeCompile=s=>{Object.assign(s.uniforms,xa()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vSunWPos = (modelMatrix * wp).xyz;
  vSunWNrm = normalize(mat3(modelMatrix) * wn);
}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;
${wa}`).replace("#include <lights_fragment_begin>",`float propSun = cloudShadow(vSunWPos);
if (propSun > 0.0) propSun *= terrainShadow(vSunWPos, normalize(vSunWNrm) * (gl_FrontFacing ? 1.0 : -1.0), uSunDir);
${ba("propSun")}`),da(s)},o.customProgramCacheKey=()=>`beach-sunlit-color-${a}-v2`,o}var wa,uo=Y(()=>{Mt();Ko();Xo();fo();wa=`
#ifndef BEACH_SUN_DIR
#define BEACH_SUN_DIR
uniform vec3 uSunDir;
#endif
${va}
${ga}
`});import*as sl from"./vendor/three-0.187.0/three.module.js";var ah,Rs,cv,lt,qt=Y(()=>{ah={SAND_DRY:"#C8B48E",SAND_WET:"#8A7A60",SAND_HEAVY:"#4A4440",SAND_PALE:"#D6C6A2",ROCK_GREY:"#9C948A",ROCK_WARM:"#B8A58C",ROCK_DARK:"#5A5550",LICHEN_O:"#C08A3E",LICHEN_B:"#2E2C2A",BLUFF:"#B08A5E",BLUFF_DARK:"#8A6644",BLUFF_PALE:"#C8A878",SCRUB:"#4A4E31",SAGE:"#616959",ICE_G:"#4B5D30",ICE_R:"#8A4436",SCRUB_OLIVE:"#5E5A34",SCRUB_BROWN:"#6A5236",SCRUB_GOLD:"#86704A",SCRUB_GREY:"#66684F",SCRUB_DARK:"#3A4128",GRASS_G1:"#3F5530",GRASS_G2:"#485B34",GRASS_GOLD:"#A28B5D",GRASS_TAN:"#95815D",CANYON:"#2F3E2A",DIRT:"#8E7656",ASPHALT:"#4A4A4C",LINE_Y:"#D8A830",LINE_W:"#E0E0D8",WRACK:"#3A3222",ALGAE:"#3E4A2E"},Rs=t=>new sl.Color(ah[t]),cv=t=>{let e=new sl.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},lt=Object.entries(ah).map(([t,e])=>`#define C_${t} ${cv(e)}`).join(`
`)});var oh,As,gn=Y(()=>{oh={SUN:.64,SKY:.72},As=`
#define CANOPY_SUN ${oh.SUN.toFixed(3)}
#define CANOPY_SKY ${oh.SKY.toFixed(3)}
`});import*as aa from"./vendor/three-0.187.0/three.module.js";function nh(t){let e=Math.ceil((Vt[1]-Vt[0])/Fo),a=Math.ceil((Yo[1]-Yo[0])/Fo),o=new Float32Array(e*a),s=new Float32Array(e*a);for(let i of t){let[l,h]=i.a,[c,d]=i.b,f=i.y0+i.R-i.ground0,u=i.y1+i.R-i.ground1,p=Math.max(f,u)*6+i.R*3+.5,m=Math.min(h,d)-p,v=Math.max(h,d)+p,x=c-l,g=d-h,b=x*x+g*g,S=Math.sqrt(b);for(let w=Math.max(0,Math.floor((m-Vt[0])/Fo));w<=Math.min(e-1,Math.ceil((v-Vt[0])/Fo));w++){let y=Vt[0]+(w+.5)*Fo,T=wt.at(y),E=wt.d(y),_=1/Math.sqrt(1+E*E),R=Math.min(l,c)-p,L=Math.max(l,c)+p,H=(R-T)*_,W=(L-T)*_;for(let U=Math.max(0,Math.floor((H-Yo[0])/Fo));U<=Math.min(a-1,Math.ceil((W-Yo[0])/Fo));U++){let P=Yo[0]+(U+.5)*Fo,B=T+P/_-l,j=y-h,se=(B*x+j*g)/b,ye=Math.min(1,Math.max(0,se)),ve=B-x*ye,M=j-g*ye,z=Math.sqrt(ve*ve+M*M),C=f+(u-f)*ye;if(C<=.02)continue;let V=Math.max(0,-se,se-1)*S,I=Math.exp(-((V/(1.2*i.R+.1))**2)),O=Math.max(z-.75*i.R,.02),F=Math.atan2(C,O),A=.5*Math.sin(F)**2*I;z<.75*i.R&&(A=Math.max(A,.85*I));let k=w+U*e;o[k]=1-(1-o[k])*(1-A);let K=ve*sh[0]+M*sh[1],X=Math.max(z-i.R,0),ne=K>0?.5*C*Math.exp(-X/(2.2*C+.2)):.3*C*Math.exp(-X/(.8*C+.1));s[k]=Math.max(s[k],ne*I*Math.min(1,z/(.6*i.R+.001)))}}}let r=new Uint8Array(e*a*2);for(let i=0;i<e*a;i++)r[i*2]=Math.round(Math.min(1,o[i])*255),r[i*2+1]=Math.round(Math.min(1,s[i]/rh)*255);let n=new aa.DataTexture(r,e,a,aa.RGFormat,aa.UnsignedByteType);return n.minFilter=aa.LinearFilter,n.magFilter=aa.LinearFilter,n.generateMipmaps=!1,n.wrapS=n.wrapT=aa.ClampToEdgeWrapping,n.colorSpace=aa.NoColorSpace,n.needsUpdate=!0,vr.uContactMap.value=n,n}var Fo,Yo,rh,sh,vr,xn,wn=Y(()=>{kt();Fo=.25,Yo=[0,64],rh=.6,sh=[Math.sin(70*Math.PI/180),-Math.cos(70*Math.PI/180)],vr={uContactMap:{value:null},uContactBounds:{value:new aa.Vector4(Vt[0],Yo[0],Vt[1],Yo[1])}},xn=`
#ifndef BEACH_CONTACT
#define BEACH_CONTACT
uniform sampler2D uContactMap;
uniform vec4 uContactBounds;
vec2 contactAt(float s, float n) {
  vec2 uv = vec2((s - uContactBounds.x) / (uContactBounds.z - uContactBounds.x),
                 (n - uContactBounds.y) / (uContactBounds.w - uContactBounds.y));
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 t = texture(uContactMap, uv).rg;
  return vec2(t.r, t.g * ${rh.toFixed(2)});
}
#endif
`});import*as ot from"./vendor/three-0.187.0/three.module.js";function hh(t,e,a,o,s){let r=new ot.DataArrayTexture(new Uint8Array([t,e,a,o,t,e,a,o]),1,1,2);return r.wrapS=r.wrapT=ot.RepeatWrapping,r.colorSpace=s?ot.SRGBColorSpace:ot.NoColorSpace,r.needsUpdate=!0,r}function fh(t){let e=t.gpu();nt.uWaveBeachGrid.value.copy(e.beachGrid)}async function uv(t){let e=await fetch(t);if(!e.ok)throw new Error(`sand texture ${t}: HTTP ${e.status}`);let a=await createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),o=new OffscreenCanvas(a.width,a.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(a,0,0);let r=s.getImageData(0,0,a.width,a.height).data;return a.close?.(),{px:r,w:o.width,h:o.height}}function ih(t,e,a,o){let s=new ot.DataArrayTexture(t,e,e,2);return s.wrapS=s.wrapT=ot.RepeatWrapping,s.magFilter=ot.LinearFilter,s.minFilter=ot.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=o,s.colorSpace=a?ot.SRGBColorSpace:ot.NoColorSpace,s.needsUpdate=!0,s}async function lh(t,e,a){let o=h=>new URL(`${t.file}_${h}_${e}.jpg`,a).href,[s,r,n,i]=await Promise.all(["diff","disp","nor_gl","rough"].map(h=>uv(o(h)))),l=s.w;for(let h of[r,n,i])if(h.w!==l||h.h!==l)throw new Error(`sand texture ${t.file}: map sizes differ`);return{diff:s,disp:r,nor:n,rough:i,n:l}}function ch(t,e,a,o){let{diff:s,disp:r,nor:n,rough:i,n:l}=t,h=e*l*l*4;for(let c=0;c<l*l*4;c+=4)a[h+c]=s.px[c],a[h+c+1]=s.px[c+1],a[h+c+2]=s.px[c+2],a[h+c+3]=r.px[c],o[h+c]=n.px[c],o[h+c+1]=n.px[c+1],o[h+c+2]=i.px[c],o[h+c+3]=255}function uh({quality:t="high",renderer:e=null,base:a=hv}={}){if(bn)return bn;let o=t==="low"?"1k":"2k",s=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,r=performance.now();return bn=Promise.all([lh(gr.dry,o,a),lh(gr.wet,o,a)]).then(([n,i])=>{let l=n.n;if(i.n!==l)throw new Error("sand textures: the dry and wet sets differ in size");let h=new Uint8Array(l*l*4*2),c=new Uint8Array(l*l*4*2);return ch(n,0,h,c),ch(i,1,h,c),nt.uSandA.value=ih(h,l,!0,s),nt.uSandB.value=ih(c,l,!1,s),nt.uSandTex.value.set(1,l,0,0),{bytes:Math.round(l*l*2*4*2*4/3),res:o,ms:performance.now()-r}}),bn}var hv,gr,dv,fv,po,Ho,dh,nt,bn,mo=Y(()=>{hv=new URL("./assets/textures/sand/",import.meta.url).href,gr={dry:{file:"sand_03",size:2,hScale:.042,hMean:.56,meanLin:[.1512,.1183,.0785]},wet:{file:"damp_beach_sand_02",size:1.87,hScale:.014,hMean:.505,meanLin:[.1096,.0928,.0611]}};dv=hh(128,128,128,128,!0),fv=hh(128,128,220,255,!1),po=5,Ho=8,dh=new ot.DataArrayTexture(new Uint8Array(4*po),1,1,po);dh.needsUpdate=!0;nt={uSandA:{value:dv},uSandB:{value:fv},uSandTex:{value:new ot.Vector4(0,1,0,0)},uSandPatch:{value:new ot.Vector4(0,0,0,0)},uSandUnderwater:{value:-1e4},uSandWaterEnv:{value:null},uSandWaterTile:{value:new ot.Vector4(0,0,1,0)},uSandWaterLevel:{value:new ot.Vector2(-1e4,-1e4)},uSandWaterLensRegion:{value:new ot.Vector4},uSandWaterLensTile:{value:new ot.Vector4(0,0,1,0)},uWaveBeachGrid:{value:new ot.Vector3(0,0,0)},uPrintMap:{value:dh},uPrintLevel:{value:Array.from({length:po},()=>new ot.Vector4(0,0,1,0))},uPrintInfo:{value:new ot.Vector4(0,0,0,0)},uPrintRecent:{value:Array.from({length:Ho},()=>new ot.Vector4)},uPrintRecentB:{value:Array.from({length:Ho},()=>new ot.Vector4)}};bn=null});import*as Ne from"./vendor/three-0.187.0/three.module.js";function Sv(){return new Ne.RawShaderMaterial({name:"footprint-stamp",glslVersion:Ne.GLSL3,vertexShader:bv,fragmentShader:yv,uniforms:{uLevel:{value:new Ne.Vector4}},side:Ne.DoubleSide,depthTest:!1,depthWrite:!1,transparent:!1,blending:Ne.CustomBlending,blendEquation:Ne.MaxEquation,blendEquationAlpha:Ne.MaxEquation,blendSrc:Ne.OneFactor,blendDst:Ne.OneFactor,blendSrcAlpha:Ne.OneFactor,blendDstAlpha:Ne.OneFactor})}function vh(t){let e=new Ne.InstancedBufferGeometry;e.setAttribute("position",new Ne.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let a=(s,r)=>{let n=new Ne.InstancedBufferAttribute(new Float32Array(t*r),r);return n.setUsage(Ne.DynamicDrawUsage),e.setAttribute(s,n),n},o={p0:a("aP0",4),p1:a("aP1",4),p2:a("aP2",4),ext:a("aExt",2)};return e.instanceCount=0,{g:e,a:o}}function gh(t,e,a){t.p0.setXYZW(e,a.x,a.z,a.hx,a.hz),t.p1.setXYZW(e,vv[a.type],a.side,a.crisp,a.depth),t.p2.setXYZW(e,a.erode,a.soft,a.spray,a.seed),t.ext.setXY(e,Qo[a.type].ext[0],Qo[a.type].ext[1])}function Ev(t,e){let a=bt(t,e);return a.zone==="beach"&&a.n-a.toeN<-.35&&a.headland<.2&&a.rock<.01}function wh({renderer:t,waveField:e}){let a=new Ne.WebGLArrayRenderTarget(oa,oa,po,{format:Ne.RGBAFormat,type:Ne.UnsignedByteType,minFilter:Ne.LinearFilter,magFilter:Ne.LinearFilter,depthBuffer:!1,generateMipmaps:!1});a.texture.name="footprints";let o=Sv(),s=vh(rl),r=vh(16),n=new Ne.Mesh(s.g,o),i=new Ne.Mesh(r.g,o);n.frustumCulled=i.frustumCulled=!1;let l=new Ne.Scene,h=new Ne.Camera,c=nt,d=Array.from({length:po},(M,z)=>{let C=nl*2**z;return{k:z,texel:C,size:C*oa,cx:NaN,cz:NaN,dirty:null,drawn:!1,u:c.uPrintLevel.value[z]}}),f=[],u=mv,p=null,m=0,v=1,x=1,g=Ke(1013),b=!1,S=0,w=!1,y=-1/0,T=new Ne.Color;function E(M,z,C){o.uniforms.uLevel.value.set(M.cx,M.cz,1/M.size,M.texel);let V=t.getRenderTarget(),I=t.autoClear;if(t.autoClear=!1,C&&(a.scissor.set(C[0],C[1],C[2]-C[0],C[3]-C[1]),a.scissorTest=!0),t.setRenderTarget(a,M.k),C){t.getClearColor(T);let O=t.getClearAlpha();t.setClearColor(0,0),t.clear(!0,!1,!1),t.setClearColor(T,O)}l.add(z),t.render(l,h),l.remove(z),a.scissorTest=!1,t.setRenderTarget(V),t.autoClear=I}function _(M,z){let C=Math.hypot(...Qo[z.type].ext)+.1,V=Math.floor(((z.x-C-M.cx)/M.size+.5)*oa)-2,I=Math.ceil(((z.x+C-M.cx)/M.size+.5)*oa)+2,O=Math.floor(((z.z-C-M.cz)/M.size+.5)*oa)-2,F=Math.ceil(((z.z+C-M.cz)/M.size+.5)*oa)+2;return I<=0||F<=0||V>=oa||O>=oa?null:[Math.max(0,V),Math.max(0,O),Math.min(oa,I),Math.min(oa,F)]}let R=(M,z)=>M?[Math.min(M[0],z[0]),Math.min(M[1],z[1]),Math.max(M[2],z[2]),Math.max(M[3],z[3])]:z;function L(M){for(let z of d){let C=_(z,M);C&&(z.dirty=R(z.dirty,C))}}function H(){let M=Math.min(f.length,rl);for(let z=0;z<M;z++)gh(s.a,z,f[z]);for(let z of Object.values(s.a))z.clearUpdateRanges(),z.addUpdateRange(0,M*z.itemSize),z.needsUpdate=!0;s.g.instanceCount=M,b=!1}function W(){b&&H();for(let M of d)M.dirty&&((f.length||M.drawn)&&E(M,n,M.dirty),M.drawn=f.length>0,M.dirty=null)}function U(M){r.g.instanceCount=M.length,M.forEach((z,C)=>gh(r.a,C,z));for(let z of Object.values(r.a))z.needsUpdate=!0;for(let z of d)Number.isFinite(z.cx)&&M.some(C=>_(z,C))&&(E(z,i,null),z.drawn=!0)}function P(M){let z=M.position.x,C=M.position.z;for(let V of d){if(Math.max(Math.abs(z-V.cx),Math.abs(C-V.cz))<=xv*V.size)continue;let I=16*V.texel;V.cx=Math.round(z/I)*I,V.cz=Math.round(C/I)*I,V.u.set(V.cx,V.cz,1/V.size,1),V.dirty=[0,0,oa,oa],w=!0}}function Z(M){f.push(M),f.length>rl&&L(f.shift()),b=!0}function B(M,z,C,V,I,O,F,A){let k=Qo[M],K=Math.min(1.4,.85+.15*(A/2.2));return{type:M,x:z,z:C,hx:V,hz:I,side:O,crisp:F,ground:Ve(z,C),depth:(k.dry+(k.wet-k.dry)*F)*K,spray:k.spray*Math.min(1,A/2.2),erode:0,soft:0,drawnErode:0,drawnSoft:0,seed:x++*.61803%1*100,born:S,checked:S,nextWash:0}}function j(M){if(u==="off"||!Qo[u]){p=null;return}let z=M.cx??M.x,C=M.cz??M.z,V=M.dx??0,I=M.dz??-1,O=M.kind==="splash"&&M.depth>gv,F=p;if(p={cx:z,cz:C,t:S},O)return;let A=Ve(z,C),k=M.kind==="dry"?xh(1.15,.6,A):1,K=Qo[u],X=[],ne=(ae,ce,we,ue,Te,ge,be)=>{let q=ae+ue*we-Te*ge*be,J=ce+Te*we+ue*ge*be;if(!Ev(q,J))return;let Re=Math.cos(K.toeOut),Ie=Math.sin(K.toeOut)*ge,Me=B(u,q,J,ue*Re-Te*Ie,Te*Re+ue*Ie,ge,k,M.speed??2.2);Z(Me),X.push(Me)};if(u==="gull"){let ae=z-V*.9,ce=C-I*.9;F&&Math.hypot(z-F.cx,C-F.cz)<3&&S-F.t<2?(ae=F.cx,ce=F.cz):m=0;let we=Math.hypot(z-ae,C-ce);if(we<.001)return;let ue=(z-ae)/we,Te=(C-ce)/we;for(let ge=mh-m;ge<=we;ge+=mh){if(g()<.06&&ge+.3<we){ge+=.3;for(let be of[-1,1])ne(ae,ce,ge,ue,Te,be,K.half)}else v=-v,ne(ae,ce,ge,ue,Te,v,K.half+.006*(g()-.5));m=we-ge}}else ne(z,C,0,V,I,M.foot??1,K.half);X.length&&(c.uPrintInfo.value.x=1,U(X.slice(-16)))}let se=0;function ye(M,z){let C=e.tide(M),V=Math.min(.08,55e-5*(Ra()/3)**3),I=Math.min(f.length,Math.ceil(f.length*Math.min(1,z/wv)));for(;I-- >0&&f.length;){se>=f.length&&(se=0);let O=f[se],F=M-O.checked;if(O.checked=M,O.ground<C+4&&M>=O.nextWash){let A=Math.max(e.swashEdgeAt(O.z,M),C)-O.ground;A>0&&(O.erode=Math.min(1,O.erode+F*(.03+1.2*Math.min(A,.15)))),O.nextWash=M+Math.min(3,Math.max(0,-A-.2))}if(V>0&&O.crisp<.5&&(O.soft=Math.min(1,O.soft+F*V*(1-2*O.crisp))),O.erode>=.98){L(O),f.splice(se,1),b=!0;continue}(Math.abs(O.erode-O.drawnErode)>ph||Math.abs(O.soft-O.drawnSoft)>ph)&&(O.drawnErode=O.erode,O.drawnSoft=O.soft,L(O),b=!0),se++}f.length||(c.uPrintInfo.value.x=0)}function ve(){let M=0;for(let z=f.length-1;z>=0&&M<Ho;z--){let C=f[z],V=S-C.born;if(V>3)break;if(C.crisp<.6||C.type==="gull")continue;let I=Qo[C.type];c.uPrintRecent.value[M].set(C.x,C.z,C.hx,C.hz),c.uPrintRecentB.value[M].set(V,I.halo[0],I.halo[1],xh(.6,1,C.crisp)*(1-C.erode)),M++}c.uPrintInfo.value.y=M}return{get feet(){return u},set feet(M){pv.includes(M)&&(u=M,p=null)},get count(){return f.length},list(){return f.map(M=>({type:M.type,x:M.x,z:M.z,ground:M.ground,crisp:M.crisp,erode:M.erode,soft:M.soft,age:S-M.born}))},texture:a.texture,step:j,update(M,z){let C=Math.max(0,M-S);S=M,c.uPrintMap.value=a.texture,P(z),f.length&&C>0&&ye(M,C),ve(),d.some(V=>V.dirty)&&(w||M-y>=.25||M<y)&&(W(),y=M,w=!1)},clear(){f.length=0,p=null,b=!0,c.uPrintInfo.value.set(0,0,0,0);for(let M of d)M.dirty=[0,0,oa,oa];w=!0},invalidate(){for(let M of d)M.cx=NaN,M.cz=NaN},programs(){return[[n,h,l]]},dispose(){a.dispose(),o.dispose(),s.g.dispose(),r.g.dispose()}}}var oa,nl,il,ll,pv,mv,vv,rl,gv,xv,wv,ph,Qo,mh,bv,yv,xh,cl=Y(()=>{kt();Mo();Xt();mo();oa=1024,nl=.008,il=.07,ll=.02,pv=["off","boots","bare","robot","gull"],mv="bare",vv={boots:1,bare:2,robot:3,gull:4},rl=2048,gv=.06,xv=.2,wv=.25,ph=.03,Qo={boots:{dry:.03,wet:.009,half:.1,toeOut:.1,ext:[.27,.11],halo:[.19,.08],spray:.8},bare:{dry:.033,wet:.01,half:.09,toeOut:.12,ext:[.26,.1],halo:[.17,.075],spray:1},robot:{dry:.045,wet:.018,half:.14,toeOut:.05,ext:[.28,.15],halo:[.21,.13],spray:1},gull:{dry:.006,wet:.002,half:.026,toeOut:-.22,ext:[.06,.06],halo:[0,0],spray:0}},mh=.11,bv=`
precision highp float;
in vec3 position;
in vec4 aP0;     // centre x, z; heading cos, sin
in vec4 aP1;     // foot type, side (+1 right), crisp (0 dry .. 1 wet), depth (m)
in vec4 aP2;     // swash erosion 0..1, wind softening 0..1, spray 0..1, seed
in vec2 aExt;    // half extent along, across (m)
uniform vec4 uLevel;   // centre x, z, 1 / size (m), texel (m)
out vec2 vQ;
flat out vec4 vP1;
flat out vec4 vP2;
void main() {
  // Foot coordinates: x heel to toe, y outward (the little toe's side).
  vec2 q = position.xy * (aExt + 0.06 * aP2.x + 0.02 * aP2.y + 2.0 * uLevel.w);
  vec2 f = aP0.zw, r = vec2(-f.y, f.x) * aP1.y;
  vec2 w = aP0.xy + f * q.x + r * q.y;
  gl_Position = vec4(((w - uLevel.xy) * uLevel.z) * 2.0, 0.0, 1.0);
  vQ = q; vP1 = aP1; vP2 = aP2;
}`,yv=`
precision highp float;
in vec2 vQ;
flat in vec4 vP1;
flat in vec4 vP2;
uniform vec4 uLevel;
out vec4 outColor;

float hash(vec2 p, float s) { return fract(sin(dot(p, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }
float sdEll(vec2 p, vec2 c, vec2 r) { return (length((p - c) / r) - 1.0) * min(r.x, r.y); }
float sdBox(vec2 p, vec2 c, vec2 h, float rr) { vec2 d = abs(p - c) - h + rr; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rr; }
float sdSeg(vec2 p, vec2 a, vec2 b, float r0, float r1) {
  vec2 pa = p - a, ba = b - a;
  float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * t) - mix(r0, r1, t);
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
// A groove of the given width every period along v (1 in it).
float groove(float v, float period, float width, float e) {
  float d = abs(fract(v / period) - 0.5) * period;
  return smoothstep(0.5 * width + e, 0.5 * width - e, 0.5 * period - d);
}

// The press of one part: its depth (relative) inside, the wall falling over
// [-ei, eo] across the outline (slumped sand runs outward).
float ei, eo;
float part(float d, float dep) { return dep * (1.0 - smoothstep(-ei, eo, d)); }

// One sample of the print at foot coordinates q: x relative depth, y signed
// distance to the outline (m), z detail (lugs, treads: relative depth to take
// off), w clumps' ground (where thrown sand can lie, 0..1).
vec4 foot(vec2 q, float type, float crisp) {
  float dep = 0.0, d = 1.0, det = 0.0, fan = 0.0;
  if (type < 1.5) {
    // Boots: a lugged outsole, heel block, shank barely touching.
    float fore = sdEll(q, vec2(0.052, -0.003), vec2(0.098, 0.054));
    float heel = sdBox(q, vec2(-0.104, 0.002), vec2(0.046, 0.043), 0.026);
    float shank = sdBox(q, vec2(-0.045, 0.004), vec2(0.032, 0.036), 0.012);
    dep = max(max(part(fore, 0.9), part(heel, 1.0)), part(shank, 0.4));
    d = min(min(fore, heel), shank);
    // Lugs: chevron blocks under the forefoot, bars under the heel, a
    // channel down the middle; the sole's grooves leave ridges.
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float u = q.x + 0.5 * abs(q.y + 0.002);
    float gf = max(groove(u, 0.021, 0.006, e), max(groove(q.y + 0.06, 0.03, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e)));
    float gh = max(groove(q.x + 0.2, 0.016, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e));
    det = 0.35 * mix(gh, gf, smoothstep(-0.07, -0.05, q.x)) * (1.0 - smoothstep(-0.006, 0.0, max(fore, heel) + 0.006));
    fan = smoothstep(0.1, 0.19, q.x);
  } else if (type < 2.5) {
    // Bare foot: heel, the outer edge of the arch, ball, five toes.
    float heel = sdEll(q, vec2(-0.086, 0.002), vec2(0.041, 0.031));
    float band = sdSeg(q, vec2(-0.06, 0.017), vec2(0.022, 0.027), 0.016, 0.018);
    float ball = sdEll(rot(q - vec2(0.036, -0.004), -0.18), vec2(0.0), vec2(0.03, 0.047));
    dep = max(max(part(heel, 1.0), part(band, 0.5)), part(ball, 0.85 + 0.15 * smoothstep(0.02, -0.035, q.y)));
    d = min(min(heel, band), ball);
    // Toes: the big toe inward (y < 0), the rest along an arc.
    vec4 T[5] = vec4[5](vec4(0.101, -0.03, 0.02, 0.0155), vec4(0.107, -0.0045, 0.0125, 0.0095),
                        vec4(0.1005, 0.0125, 0.0115, 0.009), vec4(0.0915, 0.0265, 0.0105, 0.0085), vec4(0.0795, 0.0385, 0.0095, 0.008));
    for (int i = 0; i < 5; i++) {
      float dt = sdEll(q, T[i].xy, T[i].zw);
      dep = max(dep, part(dt, i == 0 ? 0.95 : 0.7 - 0.05 * float(i)));
      d = min(d, dt);
    }
    fan = smoothstep(0.1, 0.17, q.x);
  } else if (type < 3.5) {
    // Robot: a hexagonal heel plate (a sunken ring and three bolts), three
    // splayed toes with tread bars and claw tips, a spur behind.
    vec2 hc = q - vec2(-0.075, 0.0);
    float plate = sdHex(hc.yx, 0.056);
    dep = part(plate, 1.0);
    d = plate;
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float ring = smoothstep(0.004 + e, 0.004 - e, abs(sdHex(hc.yx, 0.036)));
    float bolts = 0.0;
    for (int i = 0; i < 3; i++) {
      float a = 1.5708 + 2.0944 * float(i);
      bolts = max(bolts, smoothstep(0.0065 + e, 0.0065 - e, length(hc - 0.022 * vec2(cos(a), sin(a)))));
    }
    det = -0.2 * ring - 0.3 * bolts;
    for (int i = 0; i < 3; i++) {
      float a = 0.52 * float(i - 1);
      vec2 t = rot(q - vec2(-0.03, 0.0), a);
      float len = i == 1 ? 0.18 : 0.15;
      float toe = sdSeg(t, vec2(0.02, 0.0), vec2(len, 0.0), 0.022, 0.016);
      float claw = sdSeg(t, vec2(len, 0.0), vec2(len + 0.022, 0.0), 0.012, 0.002);
      dep = max(dep, max(part(toe, 0.9), part(claw, 1.15)));
      d = min(d, min(toe, claw));
      det = max(det, 0.3 * groove(t.x, 0.024, 0.008, e) * (1.0 - smoothstep(-0.004, 0.0, toe + 0.004)) * step(0.035, t.x));
    }
    float spur = sdBox(q, vec2(-0.145, 0.0), vec2(0.026, 0.011), 0.008);
    dep = max(dep, part(spur, 0.8));
    d = min(d, spur);
    fan = smoothstep(0.12, 0.22, q.x) + 0.5 * smoothstep(0.06, 0.12, abs(q.y)) * (1.0 - smoothstep(0.0, 0.15, q.x));
  } else {
    // Gull: three webbed toes from a small pad, claw pits at their tips, a
    // faint hind toe.
    vec2 p = q + vec2(0.022, 0.0);
    float L[3] = float[3](0.043, 0.055, 0.046);
    float A[3] = float[3](-0.7, 0.0, 0.66);
    float pad = length(p - vec2(0.002, 0.0)) - 0.0075;
    dep = part(pad, 1.0);
    d = pad;
    for (int i = 0; i < 3; i++) {
      vec2 dir = vec2(cos(A[i]), sin(A[i]));
      float toe = sdSeg(p, dir * 0.004, dir * L[i], 0.0038, 0.0024);
      float claw = length(p - dir * (L[i] + 0.0035)) - 0.0022;
      dep = max(dep, max(part(toe, 1.0), part(claw, 1.35)));
      d = min(d, toe);
    }
    // The web: between neighbouring toes, out to a curve hollowed between
    // their tips.
    float th = atan(p.y, p.x), r = length(p);
    for (int i = 0; i < 2; i++) {
      float t = (th - A[i]) / (A[i + 1] - A[i]);
      if (t > 0.0 && t < 1.0) {
        float edge = mix(L[i], L[i + 1], t) * 0.82 * (1.0 - 0.3 * sin(3.14159 * t));
        float web = r - edge;
        dep = max(dep, part(web, 0.42));
        d = min(d, web);
      }
    }
    float hind = length(p - vec2(-0.017, -0.004)) - 0.0026;
    dep = max(dep, part(hind, 0.45));
    fan = 0.0;
  }
  return vec4(dep, d, det, fan);
}

void main() {
  float type = vP1.x, crisp = vP1.z, depth = vP1.w;
  float erode = vP2.x, soft = vP2.y, spray = vP2.z, seed = vP2.w;
  float scale = type > 3.5 ? 0.25 : type > 2.5 ? 1.2 : 1.0;
  // Walls: crisp in firm wet sand, slumped toward the angle of repose in
  // loose dry sand; the swash and the wind widen them.
  float relax = (0.04 * erode + 0.016 * soft) * scale;
  ei = mix(0.006, 0.0012, crisp) * scale + relax + 0.5 * uLevel.w;
  eo = mix(0.026, 0.002, crisp) * scale + 1.5 * relax + 0.5 * uLevel.w;
  float amp = pow(1.0 - erode, 1.5) * (1.0 - 0.5 * soft);
  // Four samples a texel (rotated grid).
  vec2 dx = dFdx(vQ), dy = dFdy(vQ);
  vec4 o = vec4(0.0);
  for (int s = 0; s < 4; s++) {
    vec2 j = vec2(s == 0 ? 0.125 : s == 1 ? 0.375 : s == 2 ? -0.125 : -0.375, s == 0 ? 0.375 : s == 1 ? -0.125 : s == 2 ? -0.375 : 0.125);
    vec2 q = vQ + j.x * dx + j.y * dy;
    vec4 F = foot(q, type, crisp);
    float det = F.z * mix(0.35, 1.0, crisp) * (1.0 - erode) * (1.0 - soft);
    float press = max(F.x - det * step(0.0, F.x - 0.05), 0.0) * amp;
    // The rim: sand pushed out of the press, heaped toward the toe in dry
    // sand (the push-off), a thin bulge in wet.
    float rw = mix(0.018, 0.005, crisp) * scale + relax;
    float rim = exp(-pow((F.y - eo * 0.5 - rw) / rw, 2.0)) * mix(0.35, 0.12, crisp)
              * (0.45 + 0.55 * smoothstep(-0.06 * scale, 0.1 * scale, q.x)) * pow(1.0 - erode, 3.0) * (1.0 - 0.8 * soft);
    // Clumps of damper sand thrown out of a dry print: ahead of the toe,
    // one at most per 14 mm cell, 2-4.5 mm across.
    vec2 cell = floor(q / 0.014);
    float c = 0.0, ch = 0.0;
    float thrown = spray * (1.0 - crisp) * F.w * (1.0 - smoothstep(0.0, 0.12, erode)) * (1.0 - soft);
    if (thrown > 0.0 && F.y > eo && hash(cell, seed) < 0.55 * thrown * exp(-max(q.x - 0.15, 0.0) / 0.05)) {
      vec2 ctr = (cell + 0.32 + 0.36 * vec2(hash(cell, seed + 1.0), hash(cell, seed + 2.0))) * 0.014;
      float rad = 0.002 + 0.0025 * hash(cell, seed + 3.0);
      float k = 1.0 - smoothstep(0.6, 1.0, length(q - ctr) / rad);
      c = k; ch = k * rad * 0.7;
    }
    o += vec4(press * depth / ${il.toFixed(3)}, c, (rim * depth + ch) / ${ll.toFixed(3)},
              smoothstep(0.5, 1.0, crisp) * (1.0 - erode) * (1.0 - smoothstep(-ei, 0.0, F.y)));
  }
  outColor = clamp(0.25 * o, 0.0, 1.0);
}`;xh=(t,e,a)=>{let o=Math.min(1,Math.max(0,(a-t)/(e-t)));return o*o*(3-2*o)}});var yn,hl=Y(()=>{Ga();yn=wo+`
#ifndef BEACH_NEAR_LENS_READ
#define BEACH_NEAR_LENS_READ
float wv_lensSurface(ivec4 region, vec4 tile, vec2 xz, float outside) {
  if (tile.w < 0.5) return outside;
  vec2 g = (xz - tile.xy) / tile.z - 0.5;
  vec2 n = vec2(region.zw - 1);
  float edge = min(min(g.x, g.y), min(n.x - g.x, n.y - g.y));   // texels to the tile's edge
  if (edge <= 0.0) return outside;
  ivec2 i = ivec2(g);
  vec2 f = g - vec2(i);
  float a = da_block(region, i).x, b = da_block(region, i + ivec2(1, 0)).x;
  float c = da_block(region, i + ivec2(0, 1)).x, d = da_block(region, i + ivec2(1, 1)).x;
  return mix(outside, mix(mix(a, b, f.x), mix(c, d, f.x), f.y), smoothstep(0.0, 8.0, edge));
}
#endif
`});function _v(){let t=Ke(4242),e=[],a=(s,r,n)=>{let i=r[0]-s[0],l=r[1]-s[1],h=Math.hypot(i,l);e.push([[s[0],s[1],i/h,l/h],[h,n.stride,n.amp,n.wl],[t()*6.28,n.age,n.depth,t()<.5?0:1]])},o=[{n:27,z0:-110,z1:120,stride:.71,amp:.35,wl:11,age:.15,depth:.014},{n:33.5,z0:-90,z1:100,stride:.66,amp:.55,wl:8,age:.7,depth:.026},{n:38,z0:-70,z1:80,stride:.76,amp:.6,wl:13,age:.9,depth:.03}];for(let s of o){let r=t()<.5;for(let n=s.z0;n<s.z1;n+=40){let i=n,l=Math.min(n+40,s.z1),h=[wt.at(i)+s.n,i],c=[wt.at(l)+s.n,l];r&&([h,c]=[c,h]),a(h,c,s)}}for(let[s,r,n]of[[-17,6,.6],[8,-5,.4],[23,9,.85]])a([wt.at(s)+41,s],[wt.at(s+r)+24,s+r],{stride:.74,amp:.25,wl:9,age:n,depth:.024});return e}var Ia,bh,Ms,dl,Sn,En,Zo,_n,Tn,Rn,An=Y(()=>{kt();Xt();mo();cl();qo();Lo();hl();Ia=t=>Number.isInteger(t)?t.toFixed(1):String(t),bh=t=>`vec3(${t.map(Ia).join(", ")})`;Ms=_v(),dl=t=>`vec4[${Ms.length}](${Ms.map(e=>`vec4(${e[t].map(a=>Ia(+a.toFixed(4))).join(", ")})`).join(", ")})`,Sn=gr.dry,En=gr.wet,Zo=ma+$a+yn+`
#ifndef BEACH_SAND
#define BEACH_SAND
precision highp sampler2DArray;
uniform sampler2DArray uSandA;   // photoscans, layers SD_DRY, SD_WET: albedo (sRGB), displacement
uniform sampler2DArray uSandB;   // the same layers: normal xy, roughness, 1
uniform vec4 uSandTex;      // x: textures loaded, y: texels per tile edge, z: 1 = lite (reflection pass)
uniform vec4 uSandPatch;    // centre x, z, hand-over radius, on
uniform float uSandUnderwater;  // water level (m) while the camera is under the water, else -1e4
uniform sampler2D uSandWaterEnv;   // the water surface tile (src/underwater): .x surface height (m)
uniform vec4 uSandWaterTile;       // its corner x, z, size (m), 1 while valid
uniform vec2 uSandWaterLevel;      // beyond it: the mean level, the tide (m); -1e4 when unset
uniform ivec4 uSandWaterLensRegion;  // the near patch's surface about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uSandWaterLensTile;   // its corner x, z, texel (m), 1 while the patch is drawn
uniform sampler2DArray uPrintMap;  // the walker's footprints (sd_printTap)
uniform vec4 uPrintLevel[${po}];     // each level's centre x, z, 1 / size (m), 1 while drawn
uniform vec4 uPrintInfo;           // x: 1 once there are prints, y: how many uPrintRecent hold
uniform vec4 uPrintRecent[${Ho}];    // the freshest prints: centre x, z, heading cos, sin
uniform vec4 uPrintRecentB[${Ho}];   // their age (s), half length and width (m), halo strength
const int SD_PRINT_LEVELS = ${po}, SD_PRINT_RECENT = ${Ho};
const float SD_PRINT_TEXEL = ${Ia(nl)}, SD_PRINT_DEPTH = ${Ia(il)}, SD_PRINT_RIM = ${Ia(ll)};

// How surely the sand at P lies under the water (0..1), by the same surface
// the underwater view uses (uw_surfaceTrue): near the camera the near
// patch's, short waves and ripples included; then the surface tile about
// the camera, handed over to the mean level over a ring 0.3-0.45 of its
// edge; beyond it, only sand
// under the tide is surely under water (the swash band above it comes and
// goes, and the swash's wetness covers it). Under the swash's thin film
// (a few centimetres) the sand keeps its glaze: the film and the glaze
// read as one sheet, and a step in the sheen there drew the bore's front
// as a hard line.
float sd_submerged(vec3 P) {
  float tide = uSandWaterLevel.y;
  float sub = smoothstep(tide + 0.05, tide - 0.15, P.y) * step(P.y, uSandWaterLevel.x);
  vec2 uv = (P.xz - uSandWaterTile.xy) / uSandWaterTile.z;
  float inTile = uSandWaterTile.w * (1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
  if (inTile > 0.0) {
    float surf = wv_lensSurface(uSandWaterLensRegion, uSandWaterLensTile, P.xz, texture(uSandWaterEnv, uv).x);
    sub = mix(sub, smoothstep(0.03, 0.15, surf - P.y), inTile);
  }
  return sub;
}
// uWaveBeachGrid (declared by WAVE_FIELD_GLSL) is bound through sandUniforms
// from the shared WaveField; the beach table is in the data atlas.

// The ground height the swash model works on at P: waves' accurate beach-face
// table where it covers, else P.y. Far from the observer the terrain mesh is
// faceted over metres, and run-up, wipe and foam lines evaluated on its
// interpolated height would follow the facets in straight lines.
float sandSwashGround(vec3 P) {
  if (uWaveBeachGrid.y <= 0.0) return P.y;
  float ok;
  float g = wv_beachGround(P.xz, ok);
  return mix(P.y, g, ok);
}

const float SD_DRY = 0.0, SD_WET = 1.0;   // layers of uSandA / uSandB
const float SD_DRY_SIZE = ${Ia(Sn.size)};
const float SD_DRY_H = ${Ia(Sn.hScale)};
const float SD_DRY_HMEAN = ${Ia(Sn.hMean)};
const vec3 SD_DRY_MEAN = ${bh(Sn.meanLin)};
const float SD_WET_SIZE = ${Ia(En.size)};
const float SD_WET_H = ${Ia(En.hScale)};
const float SD_WET_HMEAN = ${Ia(En.hMean)};
const vec3 SD_WET_MEAN = ${bh(En.meanLin)};
// The onshore wind blows toward azimuth 65 deg; ripple crests lie across it.
const vec2 SD_WIND = vec2(0.9063, -0.4226);
const int SD_NTRAIL = ${Ms.length};
// The shading's noise, from one fbm2 call site (every inlined call site
// adds to the program link, a stall on the GPU thread; fbm2(p, 1) is
// vnoise2(p) exactly): job k is fbm2(P.xz * SD_N[k].x + SD_N[k].yz,
// int(SD_N[k].w)), except the jobs from SD_N_WRACK_LINE on, whose points
// sandSurfaceD gives. The last two follow the heavy-mineral laminae, so they
// come after the two the laminae are made of.
const int SD_N_WN = 0, SD_N_WN2 = 1, SD_N_MID = 2, SD_N_LOBES = 3, SD_N_TANGLE = 4, SD_N_KELP = 5, SD_N_MICRO = 6,
  SD_N_LEVEL = 7, SD_N_BROAD = 8, SD_N_PALE = 9, SD_N_PEPPER = 10, SD_N_LOBE_A = 11, SD_N_LOBE_B = 12, SD_N_LOBE_C = 13,
  SD_N_DAMP = 14, SD_N_FEATHER = 15, SD_N_BITS = 16, SD_N_GRAIN = 17,
  SD_N_WRACK_LINE = 18, SD_N_WRACK_BAND = 19, SD_N_LAMINAE = 20, SD_N_PIECE = 21, SD_NN = 22;
const vec4 SD_N[SD_NN] = vec4[SD_NN](
  vec4(1.0 / 3.5, 2.0, 2.0, 1.0),      // SD_N_WN, SD_N_WN2: the laminae's wander
  vec4(1.0 / 11.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 2.7, 0.0, 0.0, 3.0),      // SD_N_MID: macro colour
  vec4(1.0 / 1.3, 9.0, 9.0, 3.0),      // SD_N_LOBES: ragged swash reach
  vec4(1.0 / 0.35, 3.0, 3.0, 3.0),     // SD_N_TANGLE: kelp wrack
  vec4(1.0 / 0.22, 11.0, 11.0, 3.0),   // SD_N_KELP: kelp bits
  vec4(7.0, 3.0, 3.0, 2.0),            // SD_N_MICRO: drained micro-topography
  vec4(1.7, 5.0, 5.0, 3.0),            // SD_N_LEVEL: water level in it
  vec4(1.0 / 23.0, 3.7, 3.7, 1.0),     // SD_N_BROAD: macro colour
  vec4(1.0 / 9.0, 0.0, 0.0, 1.0),      // SD_N_PALE: pale upper back beach
  vec4(90.0, 0.0, 0.0, 1.0),           // SD_N_PEPPER: dark mineral flecks
  vec4(1.0 / 12.0, 0.0, 0.0, 1.0),     // SD_N_LOBE_A, _B, _C: swash lobes
  vec4(1.0 / 5.0, 0.0, 0.0, 1.0),
  vec4(4.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 6.0, 0.0, 0.0, 1.0),      // SD_N_DAMP: damp sand's reach
  vec4(3.0, 0.0, 0.0, 1.0),            // SD_N_FEATHER: laminae edges
  vec4(7.0, 0.0, 0.0, 1.0),            // SD_N_BITS: twigs and crumbs
  vec4(40.0, 0.0, 0.0, 1.0),           // SD_N_GRAIN: drained micro-topography
  vec4(0.0, 0.0, 0.0, 1.0),            // SD_N_WRACK_LINE, _BAND: kelp wrack line
  vec4(0.0, 0.0, 0.0, 1.0),
  vec4(0.0, 0.0, 0.0, 2.0),            // SD_N_LAMINAE: heavy-mineral patches
  vec4(0.0, 0.0, 0.0, 1.0));           // SD_N_PIECE: laminae pieces
const vec4 SD_TA[${Ms.length}] = ${dl(0)};
const vec4 SD_TB[${Ms.length}] = ${dl(1)};
const vec4 SD_TC[${Ms.length}] = ${dl(2)};

float sd_sat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size s (m) is resolved at sampling interval w (m).
float sd_lod(float w, float s) { return 1.0 - smoothstep(0.3, 1.2, w / s); }
vec2 sd_rot(vec2 cs, vec2 d) { return vec2(cs.x * d.x - cs.y * d.y, cs.y * d.x + cs.x * d.y); }
vec2 sd_rotT(vec2 cs, vec2 d) { return vec2(cs.x * d.x + cs.y * d.y, cs.x * d.y - cs.y * d.x); }

// ---- Hex tiling (Mikkelsen 2022, "Practical Real-Time Hex-Tiling") ----
// Three randomly offset and rotated copies of the tile blended over a
// triangle grid, so no repeat is visible.
struct SdHex { vec2 q1; vec2 q2; vec2 q3; vec2 r1; vec2 r2; vec2 r3; vec3 w; };

vec2 sd_hexUV(vec2 uv, vec2 v, int seed, out vec2 cs) {
  ivec2 iv = ivec2(v);
  float a = 6.2831853 * hash3i(ivec3(iv, seed));
  cs = vec2(cos(a), sin(a));
  vec2 cen = vec2(v.x + 0.5 * v.y, 0.8660254 * v.y) / 3.4641016;
  return sd_rot(cs, uv - cen) + cen + vec2(hash3i(ivec3(iv, seed + 1)), hash3i(ivec3(iv, seed + 2)));
}

SdHex sd_hex(vec2 uv, int seed) {
  SdHex H;
  vec2 st = uv * 3.4641016;
  vec2 sk = vec2(st.x, -0.57735027 * st.x + 1.15470054 * st.y);
  vec2 bf = floor(sk);
  vec3 t = vec3(sk - bf, 0.0);
  t.z = 1.0 - t.x - t.y;
  float s = step(0.0, -t.z);
  float s2 = 2.0 * s - 1.0;
  vec3 w = vec3(-t.z * s2, s - t.y * s2, s - t.x * s2);
  H.q1 = sd_hexUV(uv, bf + vec2(s, s), seed, H.r1);
  H.q2 = sd_hexUV(uv, bf + vec2(s, 1.0 - s), seed, H.r2);
  H.q3 = sd_hexUV(uv, bf + vec2(1.0 - s, s), seed, H.r3);
  H.w = w * w * w;
  return H;
}

// Blend weights: the hex weights, favouring the higher sample (a height blend).
vec3 sd_hexW(vec3 w, vec3 h) {
  vec3 W = w * pow(h + 0.2, vec3(3.0));
  return W / max(W.x + W.y + W.z, 1e-6);
}

// Photoscan sample, already turned into scene terms:
// alb = albedo / the set's mean (a ratio near 1), h = height (m, zero mean),
// g = surface slope (dh/dx, dh/dz), rough = the map's roughness.
struct SdTex { vec3 alb; float h; vec2 g; float rough; };

vec2 sd_slope(vec4 b) {
  vec2 n = b.rg * 2.0 - 1.0;
  float nz = sqrt(max(1.0 - dot(n, n), 0.04));
  return vec2(-n.x, n.y) / nz;
}

SdTex sd_texFS(sampler2DArray tA, sampler2DArray tB, float layer, vec2 xz, float size, float hScale, float hMean, vec3 meanLin, vec2 dx, vec2 dy, int seed) {
  vec2 uv = xz / size;
  vec2 gx = dx / size, gy = dy / size;
  SdHex H = sd_hex(uv, seed);
  vec4 a1 = textureGrad(tA, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 a2 = textureGrad(tA, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 a3 = textureGrad(tA, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec4 b1 = textureGrad(tB, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 b2 = textureGrad(tB, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 b3 = textureGrad(tB, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec3 hs = vec3(a1.a, a2.a, a3.a);
  vec3 W = sd_hexW(H.w, hs);
  SdTex o;
  o.alb = (W.x * a1.rgb + W.y * a2.rgb + W.z * a3.rgb) / meanLin;
  o.h = (dot(W, hs) - hMean) * hScale;
  o.g = W.x * sd_rotT(H.r1, sd_slope(b1)) + W.y * sd_rotT(H.r2, sd_slope(b2)) + W.z * sd_rotT(H.r3, sd_slope(b3));
  o.rough = dot(W, vec3(b1.b, b2.b, b3.b));
  return o;
}

// Height only, at an explicit mip level (vertex shader, shadow march).
float sd_texH(sampler2DArray tA, float layer, vec2 xz, float size, float hScale, float hMean, float lod, int seed) {
  SdHex H = sd_hex(xz / size, seed);
  vec3 hs = vec3(textureLod(tA, vec3(H.q1, layer), lod).a, textureLod(tA, vec3(H.q2, layer), lod).a, textureLod(tA, vec3(H.q3, layer), lod).a);
  return (dot(sd_hexW(H.w, hs), hs) - hMean) * hScale;
}

// ---- Where things are ----
struct SdCtx {
  float swashTex;   // 0 dry trampled set .. 1 swash-smoothed set
  float ripple;     // wind ripples
  float prints;     // footprints survive (above the reach of the swash)
  float marks;      // run-up marks
  float rill;       // backwash rills and rhomboid marks
  float lag;        // pebble and shell density per 9 cm cell
  float scatter;    // density of loose footprints of all ages (trampled upper beach)
  float band;       // the debris band just above the reach of the swash
  float runnel;     // cross-section of the creek runnel (1 on its bed)
  float runnelMargin; // damp sand either side of it
  vec2 down;        // unit downhill direction
  vec2 gy;          // base surface slope (dy/dx, dy/dz)
  float slope;      // |gy|
};

// The creek that cuts the bluff at z ~ -165 (geo.js) drains across the sand
// in a shallow runnel that meanders and widens toward the swash. Returns
// (bed 1 .. bank top 0, damp margin 0..1).
vec2 sd_runnel(vec2 xz, float nShore, float nToe) {
  float zc = -165.0 + 3.5 * sin(nShore / 7.0 + 1.0) + 1.6 * sin(nShore / 2.9 + 0.4);
  float hw = (0.55 + 1.1 * smoothstep(32.0, 3.0, nShore)) * (0.75 + 0.5 * vnoise2(vec2(nShore / 3.0, 7.0)));
  float d = abs(xz.y - zc) / hw + 0.3 * (vnoise2(xz * 1.3) - 0.5);
  float on = smoothstep(-0.2, -1.5, nToe) * smoothstep(-3.0, 1.0, nShore);
  return vec2(1.0 - smoothstep(0.25, 1.0, d), 1.0 - smoothstep(1.0, 1.9, d)) * on;
}

SdCtx sd_ctx(vec3 P, vec3 Nb, float nToe, float nShore) {
  SdCtx c;
  vec2 rn = abs(P.z + 165.0) < 14.0 ? sd_runnel(P.xz, nShore, nToe) : vec2(0.0);
  c.runnel = rn.x;
  c.runnelMargin = rn.y;
  float yn = P.y + 0.25 * (vnoise2(P.xz / 6.0) - 0.5);
  // The face is ~1:31 up to y ~0.45, then steepens to the berm. Swashes reach
  // 0.35-0.5 m; the damp band runs to ~1.1 m; above it the sand is dry.
  c.swashTex = smoothstep(1.05, 0.75, yn);
  c.scatter = smoothstep(0.95, 1.3, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.ripple = smoothstep(1.15, 1.45, yn) * smoothstep(0.4, 0.62, fbm2(P.xz / 9.0 + 4.0, 2)) * (1.0 - smoothstep(-3.0, -0.8, nToe));
  c.prints = smoothstep(0.58, 0.72, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.marks = smoothstep(0.5, 0.62, P.y) * smoothstep(1.15, 1.0, yn);
  c.rill = smoothstep(0.45, 0.25, P.y) * smoothstep(-0.18, 0.02, P.y);
  c.band = exp(-pow((yn - 0.78) / 0.14, 2.0)) * (0.5 + 0.5 * smoothstep(0.35, 0.6, vnoise2(vec2(P.z / 9.0, 2.0))));
  c.lag = 0.02 + 0.14 * c.band + 0.015 * c.scatter + 0.06 * smoothstep(0.2, 0.0, P.y);
  c.gy = -Nb.xz / max(Nb.y, 0.2);
  c.slope = max(length(c.gy), 0.02);
  float gl = length(Nb.xz);
  c.down = gl > 1e-4 ? Nb.xz / gl : vec2(-1.0, 0.0);
  return c;
}

// ---- Procedural relief (heights in metres; w = sampling interval) ----

// Wind ripples: ~10 cm wavelength, gentle upwind (stoss) faces and steep lee
// faces, crests that wander, fork and fade.
float sd_ripples(vec2 p, float w) {
  float lod = sd_lod(w, 0.035);
  if (lod <= 0.0) return 0.0;
  float ph = 6.2831853 * (dot(p, SD_WIND) / 0.105 + 1.7 * fbm2(p / 1.3 + 3.0, 2) + 0.35 * vnoise2(p / 0.33 + 1.0));
  float prof = sin(ph) - 0.33 * sin(2.0 * ph) + 0.1 * sin(3.0 * ph);
  float amp = 0.0024 * (0.45 + 0.55 * vnoise2(p / 0.9 + 5.0));
  return amp * prof * lod;
}

// One footprint in foot coordinates (x heel to toe, m), in units of its
// depth: a bowl, deeper under heel and ball, with a rim pushed up at the toe.
// age 0 = crisp (firm damp sand), 1 = slumped (loose dry sand).
float sd_print(vec2 q, float age) {
  float a = q.x / 0.13;
  float hw = mix(0.036, 0.052, smoothstep(-0.7, 0.3, a)) * (1.0 - 0.35 * smoothstep(0.8, 1.05, a)) * (1.0 + 0.25 * age);
  // Superellipse: blunt heel and toe rather than a pointed lens.
  vec2 e = abs(vec2(a, q.y / hw));
  float r = pow(pow(e.x, 2.6) + pow(e.y, 2.2), 0.42);
  float soft = mix(0.18, 0.55, age);
  float bowl = 1.0 - smoothstep(1.0 - soft, 1.0 + 0.2 * age, r);
  float prof = 0.8 + 0.2 * smoothstep(0.3, 0.0, abs(abs(a) - 0.6));
  float rim = exp(-pow((r - 1.1 - 0.15 * age) / (0.12 + 0.15 * age), 2.0)) * (0.25 + 0.5 * smoothstep(0.2, 0.9, a));
  return -bowl * prof + 0.35 * rim;
}

// 1 along the trails' walked band, where wind ripples are erased.
float sd_trample(vec2 p) {
  float tr = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    float vv = dot(rel, vec2(-A.w, A.z)) - B.z * sin(u * 6.2831853 / B.w + C.x);
    tr = max(tr, (1.0 - smoothstep(0.25, 0.8, abs(vv))) * smoothstep(-0.3, 0.5, u) * (1.0 - smoothstep(B.x - 0.5, B.x + 0.3, u)));
  }
  return tr;
}

float sd_footprints(vec2 p, float w) {
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    if (u < -0.3 || u > B.x + 0.3) continue;
    float k2 = 6.2831853 / B.w;
    float mc = B.z * sin(u * k2 + C.x);
    float vv = dot(rel, vec2(-A.w, A.z)) - mc;
    if (abs(vv) > 0.3) continue;
    float head = atan(B.z * k2 * cos(u * k2 + C.x));
    float kf = floor(u / B.y);
    for (int j = 0; j < 2; j++) {
      float k = kf + float(j);
      float jit = hash3i(ivec3(int(k), i, 91)) - 0.5;
      float side = mod(k + C.w, 2.0) < 1.0 ? -1.0 : 1.0;
      vec2 q = vec2(u - k * B.y - 0.05 * jit, vv - side * (0.085 + 0.02 * jit));
      float ang = head + side * 0.12 + 0.1 * jit;
      vec2 fq = sd_rotT(vec2(cos(ang), sin(ang)), q);
      h += C.z * (0.8 + 0.4 * hash3i(ivec3(int(k), i, 92))) * sd_print(fq, C.y);
    }
  }
  return h * lod;
}

// Loose footprints of every age over the trampled upper beach: at most one
// per 0.6 m cell, random heading (mostly along the beach), crisp to
// wind-softened. Returns height; 'cover' says how much of p is inside one.
float sd_scatterPrints(vec2 p, float w, float density, out float cover) {
  cover = 0.0;
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  vec2 cc = p / 0.6;
  vec2 b = floor(cc - 0.5);
  float h = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 ci = ivec2(b) + ivec2(i, j);
    if (hash3i(ivec3(ci, 51)) > density) continue;
    vec2 ctr = (vec2(ci) + 0.3 + 0.4 * vec2(hash3i(ivec3(ci, 52)), hash3i(ivec3(ci, 53)))) * 0.6;
    float ang = 1.5708 + 0.9 * (hash3i(ivec3(ci, 54)) - 0.5) + (hash3i(ivec3(ci, 56)) < 0.5 ? 0.0 : 3.14159);
    float age = hash3i(ivec3(ci, 55));
    vec2 q = sd_rotT(vec2(cos(ang), sin(ang)), p - ctr);
    float pr = sd_print(q, mix(0.25, 1.0, age));
    h += mix(0.018, 0.007, age) * (pr > 0.0 ? 0.5 * pr : pr);
    cover = max(cover, smoothstep(0.0, -0.4, pr));
  }
  return h * lod;
}

// Run-up marks: thin ridges of fine sand and foam residue along the highest
// reach of earlier swashes: overlapping seaward-convex scallops a few metres
// across, steep on the landward side, broken into pieces. 'dark' marks the
// heavy minerals left along them.
float sd_marks(vec3 P, SdCtx c, float w, out float dark) {
  dark = 0.0;
  float lod = sd_lod(w, 0.012);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float lam = 3.0 + 2.5 * hash3i(ivec3(i, 7, 3));
    float ph = P.z / lam + fi * 1.37 + 0.4 * vnoise2(vec2(P.z / 9.0, fi));
    float scallop = 0.09 * sqrt(abs(sin(3.14159 * ph)));
    float lvl = 0.58 + 0.13 * fi + 0.1 * (vnoise2(vec2(P.z / 13.0, fi * 3.1)) - 0.5) + 0.6 * scallop;
    float dn = (P.y - lvl) / c.slope;
    float seg = smoothstep(0.45, 0.7, vnoise2(vec2(P.z / 2.5, fi * 7.7 + 1.0)));
    float ridge = dn < 0.0 ? exp(-pow(dn / 0.025, 2.0)) : exp(-pow(dn / 0.006, 2.0));
    h += 0.0018 * ridge * seg;
    dark = max(dark, ridge * seg);
  }
  dark *= lod;
  return h * lod;
}

// Lower beach face: rhomboid backwash marks (two families of low, short
// ridges about 28 deg off the fall line, irregularly spaced) and rills cut by
// the draining water, in separate patches.
float sd_backwash(vec2 p, SdCtx c, float w) {
  float lod = sd_lod(w, 0.03);
  if (lod <= 0.0) return 0.0;
  vec2 t = vec2(-c.down.y, c.down.x);
  float a = dot(p, t), d = dot(p, c.down);
  float which = smoothstep(0.4, 0.65, vnoise2(p / 3.0 + 11.0));
  float h = 0.0;
  if (which < 0.999) {
    float sc = 0.09 + 0.07 * vnoise2(p / 1.7 + 5.0);
    float rhomb = 0.0;
    for (int i = 0; i < 2; i++) {   // the two families, either side of the fall line
      float fi = float(i);
      vec2 f = c.down * 0.883 + t * (i == 0 ? 0.469 : -0.469);
      float q = dot(p, vec2(-f.y, f.x)) / sc + 1.1 * fbm2(p / 0.6 + 3.0 * fi, 2);
      float s = smoothstep(0.35, 0.7, vnoise2(vec2(dot(p, f) / 0.25, floor(q) * 1.7 + 9.0 * fi)));
      rhomb += pow(0.5 + 0.5 * cos(6.2831853 * q), 6.0) * s;
    }
    h += 0.0004 * rhomb * (1.0 - which);
  }
  if (which > 0.001) {
    float qr = a / 0.2 + 1.5 * fbm2(vec2(a / 0.8, d / 2.0) + 7.0, 2);
    float rill = pow(0.5 + 0.5 * cos(6.2831853 * qr), 4.0) * smoothstep(0.35, 0.7, vnoise2(vec2(a / 0.3, d / 0.5)));
    h -= 0.002 * rill * which;
  }
  return h * lod;
}

// Pebbles and shell bits: at most one per 9 cm cell, so one cell is enough.
// Returns height; cover (0..1) and col (linear albedo) for the shader.
float sd_pebble(vec2 p, float density, float w, out float cover, out vec3 col) {
  cover = 0.0; col = vec3(0.0);
  vec2 cc = p / 0.09;
  vec2 fc = floor(cc);
  ivec2 ci = ivec2(fc);
  if (hash3i(ivec3(ci, 31)) > density) return 0.0;
  float rr = mix(0.004, 0.017, pow(hash3i(ivec3(ci, 35)), 1.7));
  float lod = sd_lod(w, rr);
  if (lod <= 0.0) return 0.0;
  vec2 ctr = 0.28 + 0.44 * vec2(hash3i(ivec3(ci, 32)), hash3i(ivec3(ci, 33)));
  float an = 6.2831853 * hash3i(ivec3(ci, 36));
  vec2 d = sd_rotT(vec2(cos(an), sin(an)), (cc - fc - ctr) * 0.09);
  d.y /= mix(0.55, 1.0, hash3i(ivec3(ci, 37)));
  float q = length(d) / rr;
  if (q >= 1.0) return 0.0;
  float kind = hash3i(ivec3(ci, 34)), t = hash3i(ivec3(ci, 38));
  float h;
  if (kind < 0.3) {
    // Shell fragment: a thin curved plate; white, lilac or mussel blue-black.
    h = 0.0012 + 0.0022 * (1.0 - q * q);
    col = t < 0.5 ? vec3(0.62, 0.58, 0.5) : (t < 0.8 ? vec3(0.42, 0.36, 0.42) : vec3(0.05, 0.06, 0.09));
  } else {
    // Granitic pebble, partly buried: grey, pink feldspar, quartz, dark.
    h = rr * (0.75 * sqrt(1.0 - q * q) - 0.25);
    col = t < 0.35 ? vec3(0.22, 0.21, 0.2) : (t < 0.6 ? vec3(0.34, 0.2, 0.16) : (t < 0.8 ? vec3(0.55, 0.54, 0.5) : vec3(0.04, 0.04, 0.04)));
  }
  cover = (1.0 - smoothstep(0.85, 1.0, q)) * lod;
  return max(h, 0.0) * lod;
}

// ---- The walker's footprints (footprints.js) ----
// A clipmap about the camera: SD_PRINT_LEVELS layers of 1024 texels,
// SD_PRINT_TEXEL m a texel at the finest, twice that at each level up. r: the
// press's depth (x SD_PRINT_DEPTH m), g: clumps of sand thrown out of it, b:
// the rim and the clumps' height (x SD_PRINT_RIM m), a: the floor of a print
// made in wet sand. The texel at xz for sampling interval w: from the finest
// level that holds xz and resolves w, faded into the next over each level's
// outer rim and as w outgrows its texels.
vec4 sd_printTap(vec2 xz, float w) {
  if (uPrintInfo.x < 0.5) return vec4(0.0);
  float kw = log2(max(0.5 * w / SD_PRINT_TEXEL, 1.0));
  vec4 acc = vec4(0.0);
  float got = 0.0;
  for (int k = 0; k < SD_PRINT_LEVELS; k++) {
    float fk = float(k);
    vec4 L = uPrintLevel[k];
    vec2 uv = (xz - L.xy) * L.z + 0.5;
    vec2 a = abs(uv - 0.5);
    float edge = max(a.x, a.y);
    if (fk + 1.0 <= kw || L.w < 0.5 || edge > 0.495) continue;
    float f = (1.0 - smoothstep(0.42, 0.495, edge)) * min(fk + 1.0 - kw, 1.0);
    acc += (1.0 - got) * f * textureLod(uPrintMap, vec3(uv, fk), 0.0);
    got += (1.0 - got) * f;
    if (got > 0.999) break;
  }
  return acc;
}

// Height of all the procedural relief; also the run-up marks' heavy minerals
// (markDark), the pebble there (pebCover, pebCol) and the walker's prints
// (print, sd_printTap) for the shading. A foot flattens the relief it presses
// into. Every call site inlines the whole of it (a tenth of a second of
// program link each), so the fragment shader calls it from one loop.
float sd_procH(vec3 P, SdCtx c, float w, out float markDark, out float pebCover, out vec3 pebCol, out vec4 print) {
  print = sd_printTap(P.xz, w);
  float keep = 1.0 - sd_sat(print.r * 25.0);
  float h = 0.0;
  if (c.prints > 0.001) h += c.prints * sd_footprints(P.xz, w);
  float inPrint = 0.0;
  if (c.scatter > 0.001) h += c.scatter * sd_scatterPrints(P.xz, w, 0.45, inPrint);
  if (c.ripple > 0.001) h += c.ripple * (1.0 - c.prints * sd_trample(P.xz)) * (1.0 - inPrint) * sd_ripples(P.xz, w);
  markDark = 0.0;
  if (c.marks > 0.001) h += c.marks * sd_marks(P, c, w, markDark);
  if (c.rill > 0.001) h += c.rill * sd_backwash(P.xz, c, w);
  h -= 0.06 * c.runnel * c.runnel * (3.0 - 2.0 * c.runnel);
  h += sd_pebble(P.xz, c.lag, w, pebCover, pebCol);
  pebCover *= keep;
  return h * keep + print.b * SD_PRINT_RIM - print.r * SD_PRINT_DEPTH;
}

// Photoscan height at P for sampling interval w.
float sd_texHeight(vec2 xz, SdCtx c, float w) {
  if (uSandTex.x < 0.5) return 0.0;
  float lod = log2(max(w * uSandTex.y / SD_DRY_SIZE, 1.0));
  float hd = c.swashTex < 0.999 ? sd_texH(uSandA, SD_DRY, xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, lod, 11) : 0.0;
  float hw = c.swashTex > 0.001 ? sd_texH(uSandA, SD_WET, xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, lod, 23) : 0.0;
  return mix(hd, hw, c.swashTex);
}

float sandDisplacement(vec3 P, vec3 Nb, float nToe, float nShore, float spacing) {
  SdCtx c = sd_ctx(P, Nb, nToe, nShore);
  float w = 2.0 * spacing;
  float dk, pc; vec3 pcol; vec4 pt;
  float h = sd_procH(P, c, w, dk, pc, pcol, pt) + sd_texHeight(P.xz, c, w);
  // Within the swash's reach the relief stays at or below the base surface,
  // so it never pokes through the thin swash film the ocean draws.
  return mix(h, min(h, 0.0), smoothstep(0.7, 0.55, P.y));
}

// Relief (m) the near-field patch adds above its base surface at P, for
// other modules that set things on the sand (waves' foam blobs and bubbles).
// Band-limited to 2 cm, zero outside the patch and wherever the patch is off;
// excludes the stranded-foam height (add strandedFoamHeight for that).
// nShore: landward distance from the mean waterline. Assumes open beach
// (away from the bluff toe) and the 1:31 face's slope, which is exact to a
// millimetre or so on the swash zone. Needs sandUniforms; in a vertex
// shader #define SAND_VERTEX before SAND_GLSL.
float sandReliefHeight(vec3 P, float nShore) {
  if (uSandPatch.w < 0.5) return 0.0;
  float r = length(P.xz - uSandPatch.xy);
  float fade = 1.0 - smoothstep(uSandPatch.z - 3.0, uSandPatch.z - 0.4, r);
  if (fade <= 0.0) return 0.0;
  return fade * sandDisplacement(P, normalize(vec3(-0.032, 1.0, 0.0)), -10.0, nShore, 0.01);
}

// ---- Shading (fragment shaders only) ----
#ifndef SAND_VERTEX
// Tilt normal nrm by a height field h (m) over pos, from screen derivatives
// (call in uniform control flow). Used for the sand banked against driftwood.
vec3 sandBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}

struct SandOut {
  vec3 albedo;
  float rough;
  vec3 N;          // shading normal (world)
  float wet;       // sandWetness-based wetness 0..1
  float water;     // standing water film on the surface (backwash), 0..1
  float mirror;    // weight of the planar mirror in the specular
  float f0;        // Fresnel reflectance at normal incidence
  float shadow;    // micro-relief sun shadow (1 = lit)
  float h;         // relief height (m), for debugging
};

// Foam stranded by the backwash on the sand (waves' wv_foamAt, which
// strandedFoam and strandedFoamHeight of SWASH_GLSL wrap): x coverage and
// y freshness at Pb, as strandedFoam gives them; close up, where
// sandSurfaceD shades foam shadows, also z its height (m) at Pb and w 5 cm
// toward the sun, as strandedFoamHeight gives them. Pb: the shaded point on
// the swash model's ground (x, sandSwashGround, z); Nb, foot as for
// sandSurfaceD. Call in uniform control flow (it takes screen derivatives).
// The three evaluations share one call site in a loop of run-time length:
// each inlined copy of wv_foamAt costs the program link about 0.1 s.
vec4 sandFoam(vec3 Pb, vec3 Nb, float shoreT, float foot) {
  float fw = sqrt(length(dFdx(Pb.xz)) * length(dFdy(Pb.xz)));
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  vec2 gy = -Nb.xz / max(Nb.y, 0.2);
  vec3 toSun = vec3(Ld.x, dot(gy, Ld), Ld.y) * 0.05;
  int n = uSandTex.z < 0.5 && uSunDir.y > -0.02 && shoreT > -0.5 && foot < 0.005 ? 3 : 1;
  vec4 r = vec4(0.0);
  for (int j = 0; j < n; j++) {
    vec4 f = wv_foamAt(j == 2 ? Pb + toSun : Pb, shoreT, j == 0 ? fw : 0.0, false);
    // TODO: replace with wv_foamHeight(f) from swash.glsl.js
    float h = 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);   // as strandedFoamHeight
    if (j == 0) r.xy = f.xy; else if (j == 1) r.z = h; else r.w = h;
  }
  return r;
}

// Bubble relief of stranded foam (m), for the shading normal.
float sandFoamHeight(vec4 foam) { return 0.004 * foam.x * (0.5 + 0.5 * foam.y); }

// dx, dy: screen derivatives of P.xz; foot: pixel footprint (m). Taking them
// as arguments lets callers branch around this function. Nt is the normal
// the sand's relief is shaded on: Nb tilted by larger shapes the base mesh
// does not have (sand banked against driftwood); zones and the shadow march
// keep to the base surface Nb.
// foam: sandFoam(), taken outside because it needs screen derivatives;
// sandFoamHeight() gives the height to fold into Nt.
SandOut sandSurfaceD(vec3 P, vec2 dx, vec2 dy, float foot, vec3 Nb, vec3 Nt, float baseY, float nToe, float nShore, float shoreT, vec4 foam) {
  SandOut o;
  float lite = uSandTex.z;
  // The base surface as the swash model has it, and P lifted with it.
  float dyS = sandSwashGround(vec3(P.x, baseY, P.z)) - baseY;
  vec3 Pb = vec3(P.x, baseY + dyS, P.z);
  vec3 Ps = P + vec3(0.0, dyS, 0.0);
  SdCtx c = sd_ctx(Pb, Nb, nToe, nShore);

  float fb[SD_NN];
  float wn = 0.0;   // the heavy-mineral laminae's wavy across-shore coordinate (below)
  for (int k = 0; k < SD_NN; k++) {
    if (k == SD_N_LAMINAE) wn = nShore + 1.2 * (fb[SD_N_WN] - 0.5) + 0.6 * sin(P.z / 5.0 + fb[SD_N_WN2] * 4.0);
    vec2 q = k == SD_N_WRACK_LINE ? vec2(P.z / 25.0, 4.0)
           : k == SD_N_WRACK_BAND ? vec2(P.z / 9.0, 1.0)
           : k == SD_N_LAMINAE ? vec2(P.z / 7.0, wn / 3.0)
           : k == SD_N_PIECE ? vec2(P.z / 3.0 + 0.4 * wn, floor(wn * 0.9) * 3.7)
           : P.xz * SD_N[k].x + SD_N[k].yz;
    fb[k] = fbm2(q, int(SD_N[k].w));
  }

  // Macro colour: broad patches and the pale wind-sorted upper back beach.
  float broad = fb[SD_N_BROAD];
  float mid = fb[SD_N_MID];
  vec3 dry = C_SAND_DRY * (0.9 + 0.12 * broad + 0.08 * (mid - 0.5) * 2.0);
  dry = mix(dry, C_SAND_PALE, 0.35 * smoothstep(2.2, 3.0, Pb.y) * fb[SD_N_PALE]);
  vec3 wetC = C_SAND_WET * (0.88 + 0.2 * broad + 0.1 * (mid - 0.5));

  // Photoscan detail, faded to its mean once a pixel covers several cm.
  vec3 ratio = vec3(1.0);
  vec2 gT = vec2(0.0);
  float hT = 0.0, texRough = 0.83;
  float texW = uSandTex.x * (1.0 - lite) * (1.0 - smoothstep(0.05, 0.14, foot));
  if (texW > 0.0) {
    SdTex td = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.83), tw = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.9);
    if (c.swashTex < 0.999) td = sd_texFS(uSandA, uSandB, SD_DRY, P.xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, SD_DRY_MEAN, dx, dy, 11);
    if (c.swashTex > 0.001) tw = sd_texFS(uSandA, uSandB, SD_WET, P.xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, SD_WET_MEAN, dx, dy, 23);
    float m = c.swashTex;
    ratio = mix(vec3(1.0), mix(td.alb, tw.alb, m), texW);
    gT = mix(td.g, tw.g, m) * texW;
    hT = mix(td.h, tw.h, m);
    texRough = mix(td.rough, tw.rough, m);
  }
  // Recolour: the photo's brightness with a little of its own tint.
  float lr = dot(ratio, vec3(0.2126, 0.7152, 0.0722));
  vec3 tint = mix(vec3(lr), ratio, 0.35);
  dry *= tint;
  wetC *= tint;

  // Salt and pepper: black biotite and hornblende flecks.
  float fineLod = sd_lod(foot, 0.03);
  float pepper = smoothstep(0.8, 0.93, fb[SD_N_PEPPER]) * fineLod;
  dry = mix(dry, C_SAND_HEAVY * 0.6, pepper * mix(0.5, 0.25, texW));
  dry *= 1.0 - 0.06 * (1.0 - fineLod) * (1.0 - texW);

  // Wetness: the swash, the saturated zone below the water line, and damp
  // sand below the last high water.
  // The swash does not stop on a contour: its tongues and the cusps make the
  // reach ragged and lobed. Away from the moving film (which the ocean draws,
  // so its edge must match), read the wetness a little higher or lower.
  // (Both reads from one sandWetness call site.)
  float lobes = 0.07 * abs(sin(P.z / 4.2 + 3.0 * fb[SD_N_LOBE_A])) + 0.035 * abs(sin(P.z / 1.6 + 2.5 * fb[SD_N_LOBE_B])) - 0.06
              + 0.035 * (fb[SD_N_LOBES] - 0.5) + 0.012 * (fb[SD_N_LOBE_C] - 0.5);
  float film = 0.0;
  for (int k = 0; k < 2; k++) {
    float wk = sandWetness(Ps - vec3(0.0, float(k) * lobes, 0.0), shoreT);
    film = k == 0 ? wk : min(wk, 0.995);
    if (film >= 0.999 || Pb.y >= 1.0 || shoreT <= -0.5) break;
  }
  float under = smoothstep(0.15, -0.05, P.y);
  float damp = smoothstep(1.15, 0.6, Pb.y + 0.2 * (fb[SD_N_DAMP] - 0.5));
  float wet = max(max(film, under), max(0.75 * damp, max(0.6 * smoothstep(0.0, 0.5, c.runnel), 0.5 * c.runnelMargin)));
  vec3 sand = mix(dry, wetC, wet);

  // Heavy-mineral laminae: thin dark wavy bands on the lower foreshore, a
  // few metres long, left by the backwash.
  float face = smoothstep(0.08, 0.3, Pb.y) * smoothstep(1.0, 0.6, Pb.y);
  float lam = abs(fract(wn * 0.9) - 0.5);
  float hmPatch = smoothstep(0.55, 0.8, fb[SD_N_LAMINAE]);
  // Pieces a few metres long with feathered edges, not continuous lines.
  float piece = smoothstep(0.35, 0.65, fb[SD_N_PIECE]);
  float feather = 0.08 + 0.12 * fb[SD_N_FEATHER];
  float streak = (1.0 - smoothstep(0.02, feather, lam)) * face * hmPatch * piece * sd_lod(foot, 0.3);
  float streakAvg = 0.08 * face * hmPatch * (1.0 - sd_lod(foot, 0.3));
  // Fine laminae inside the bands, a few mm apart, where they are resolved.
  float fineLam = (1.0 - smoothstep(0.1, 0.3, abs(fract(wn * 9.0) - 0.5))) * sd_lod(foot, 0.02);
  sand = mix(sand, C_SAND_HEAVY, max(streak * (0.3 + 0.3 * fineLam), streakAvg));

  // Procedural relief: its height and slope (forward differences) at P, and
  // close up, for the micro shadows, its height at five points 2.4-38 cm
  // toward the sun: the low sun drops ripple, footprint and lump shadows
  // several centimetres long. One sd_procH call site, in a loop of run-time
  // length (so the compiler keeps a single copy).
  float h0 = 0.0, hx = 0.0, hz = 0.0;
  vec2 gP = vec2(0.0);
  float markDark = 0.0, pebCover = 0.0;
  vec3 pebCol = vec3(0.0);
  vec4 print = vec4(0.0);
  float shadow = 1.0;
  float shW = 1.0 - smoothstep(0.004, 0.012, foot);
  int nRelief = foot < 0.06 && lite < 0.5 ? (shW > 0.0 && uSunDir.y > -0.02 ? 8 : 3) : 0;
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  float LdY = dot(c.gy, Ld);
  float rise = uSunDir.y / max(length(uSunDir.xz), 1e-3) - LdY;
  float e = clamp(foot, 0.002, 0.03);
  for (int j = 0; j < nRelief; j++) {
    float d = 0.012 * exp2(float(j - 2));   // j >= 3: 2.4, 4.8 ... 38 cm
    vec3 Q = j == 0 ? Pb : j == 1 ? Pb + vec3(e, c.gy.x * e, 0.0) : j == 2 ? Pb + vec3(0.0, c.gy.y * e, e) : Pb + vec3(Ld.x, LdY, Ld.y) * d;
    float w = j < 3 ? foot : 0.3 * d;
    float dk, pc; vec3 pcol; vec4 pt;
    float hq = sd_procH(Q, c, w, dk, pc, pcol, pt);
    if (j == 0) { h0 = hq; markDark = dk; pebCover = pc; pebCol = pcol; print = pt; }
    else if (j == 1) hx = hq;
    else if (j == 2) hz = hq;
    else {
      hq += sd_texHeight(Q.xz, c, w);
      float above = h0 + hT + d * rise - hq;
      shadow = min(shadow, sd_sat(0.5 + above / (0.002 + 0.0093 * d)));
    }
  }
  if (nRelief > 0) gP = vec2(hx - h0, hz - h0) / e;
  sand = mix(sand, C_SAND_HEAVY * 0.6, 0.25 * markDark * c.marks);

  // The walker's footprints: in dry sand the damper sand from under the
  // surface, in the press and in the clumps thrown out of it; the floor of a print in wet
  // sand, where the water the foot squeezed out wells back in (darker, with
  // a sheen); and about a fresh step in wet sand its dilatancy halo (the
  // sheared grains' packing opens and draws the surface water into the
  // pores, so the sand pales for a second or two until the water returns).
  float pale = 0.0, printWet = 0.0;
  if (uPrintInfo.x > 0.5) {
    float ramp = 1.0;
    for (int i = 0; i < SD_PRINT_RECENT; i++) {
      if (float(i) >= uPrintInfo.y) break;
      vec4 A = uPrintRecent[i], B = uPrintRecentB[i];
      vec2 d = P.xz - A.xy;
      float halo = 1.0 - smoothstep(0.9, 1.6, length(vec2(dot(d, A.zw), dot(d, vec2(-A.w, A.z))) / B.yz));
      pale = max(pale, B.w * halo * smoothstep(0.0, 0.12, B.x) * (1.0 - smoothstep(0.7, 2.5, B.x)));
      ramp = min(ramp, mix(1.0, smoothstep(0.5, 2.2, B.x), halo));
    }
    pale *= smoothstep(0.4, 0.8, wet);
    printWet = print.a * ramp;
    float turned = max(print.g, sd_sat(print.r * 4.0)) * (1.0 - wet);   // damper sand from under the dry skin
    sand *= (1.0 + 0.45 * pale) * (1.0 - 0.22 * printWet) * (1.0 - 0.12 * turned);
    wet = max(wet * (1.0 - 0.5 * pale), printWet);
  }

  // Kelp wrack along the last high-tide line: small dark tangles, not a band.
  float wrackLine = 1.25 + 0.2 * (fb[SD_N_WRACK_LINE] - 0.5);
  float wrackBand = exp(-pow((Pb.y - wrackLine) / 0.12, 2.0)) * smoothstep(0.45, 0.7, fb[SD_N_WRACK_BAND]);
  float tangle = smoothstep(0.7, 0.82, fb[SD_N_TANGLE]);
  float wrack = wrackBand * tangle * sd_lod(foot, 0.15);
  sand = mix(sand, C_WRACK, wrack * 0.8 + wrackBand * 0.06 * (1.0 - sd_lod(foot, 0.15)));
  // Twigs and wood crumbs on the back beach near the bluff toe.
  float debrisZone = smoothstep(-14.0, -3.0, nToe);
  float bits = smoothstep(0.9, 0.95, fb[SD_N_BITS]) * sd_lod(foot, 0.08);
  sand = mix(sand, C_ROCK_DARK * 0.7, bits * debrisZone * 0.6);
  // Pebbles and shells, darker when wet.
  sand = mix(sand, pebCol * mix(1.0, 0.55, wet), pebCover);
  // Kelp bits in the debris band above the swash.
  float kelpBits = smoothstep(0.76, 0.86, fb[SD_N_KELP]) * c.band * sd_lod(foot, 0.06);
  sand = mix(sand, C_WRACK * 0.8, kelpBits * 0.85);

  // Foam stranded by the backwash: white and fresh, then yellow-grey as it
  // dissolves, with a faint shadow along its lacy edges.
  float fc = foam.x, ff = foam.y;
  sand *= 1.0 - 0.15 * fc * (1.0 - fc);
  sand = mix(sand, mix(vec3(0.55, 0.52, 0.45), vec3(0.8, 0.79, 0.76), ff), fc);

  // Water held in the surface after the backwash: a near mirror that breaks
  // up as it drains (grain tops, pebbles and ridges dry first). Under the
  // moving swash film the ocean draws the water surface itself.
  float underFilm = step(0.999, film);
  // A thin sheet of creek water runs down the runnel's bed.
  float fresh = max(smoothstep(0.5, 0.95, film) * (1.0 - underFilm), smoothstep(0.7, 0.92, c.runnel));
  float sat = smoothstep(0.3, 0.5, film) * (1.0 - underFilm);
  // The drying front is ragged: drainage varies over decimetres to metres.
  // Water stays longest in hollows and troughs; crests and grains dry first.
  // The swash-smoothed face is nearly flat, so give it the few-mm
  // micro-topography real drained sand has.
  float micro = 0.0016 * (fb[SD_N_MICRO] - 0.5) + 0.0008 * (fb[SD_N_GRAIN] - 0.5);
  float level = mix(-0.0035, 0.0045, fresh) + 0.003 * (fb[SD_N_LEVEL] - 0.5);
  float cover = smoothstep(-0.0012, 0.0012, level - (hT + h0 + micro)) * smoothstep(0.0, 0.2, fresh);
  cover = mix(cover, fresh * fresh * (3.0 - 2.0 * fresh), smoothstep(0.004, 0.03, foot));
  cover *= (1.0 - pebCover * (1.0 - fresh)) * (1.0 - fc);

  // Roughness: dry grains, damp, saturated (a soft dull sheen), water film.
  float rough = clamp(0.93 + 0.4 * (texRough - 0.83), 0.85, 1.0);
  rough = mix(rough, 0.8, 0.6 * damp * (1.0 - film));
  rough = mix(rough, 0.55, sat);
  rough = mix(rough, 0.6, under * (1.0 - film));
  rough = mix(rough, 0.04 + 0.14 * (1.0 - fresh), cover);
  rough = mix(rough, 0.55, underFilm);
  rough = mix(rough, mix(0.7, 0.35, ff), fc);
  rough = mix(mix(rough, 0.97, pale), 0.5, printWet * (1.0 - cover));

  // Shading normals: the sand's own relief; the water film follows only the
  // broader bed forms.
  // Bubble-scale relief on stranded foam (a few mm), close up only.
  float fl = sd_lod(foot, 0.004);
  if (foam.x > 0.01 && fl > 0.0) {
    float eb = 0.0015;
    vec2 q = P.xz * 260.0;
    vec3 b = vec3(0.0);   // here, eb along x, eb along z
    for (int k = 0; k < 3; k++) b += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * vnoise2(q + vec2(k == 1 ? eb * 260.0 : 0.0, k == 2 ? eb * 260.0 : 0.0));
    gP += vec2(b.y - b.x, b.z - b.x) / eb * 0.0007 * foam.x * fl;
  }
  // The water also carries the waves' close-range ripples (the sheen the
  // backwash leaves shimmers as they die out in it).
  vec2 bs = Nt.xz / max(Nt.y, 0.2);
  vec3 rs = rippleSample(P.xz, dx, dy);
  vec3 Ns = normalize(vec3(bs.x - gT.x - gP.x, 1.0, bs.y - gT.y - gP.y));
  vec3 Nw = normalize(vec3(bs.x - 0.6 * gP.x - 0.15 * gT.x - rs.y, 1.0, bs.y - 0.6 * gP.y - 0.15 * gT.y - rs.z));
  o.N = normalize(mix(Ns, Nw, cover));

  // Micro shadows (the relief's, marched above), and stranded foam's: it
  // stands up to 3 cm proud, and one test 5 cm toward the sun (sandFoam's
  // heights) gives the shadow it drops beside its edges and into its holes.
  if (nRelief > 3) {
    if (film > 0.45 && shoreT > -0.5 && foot < 0.005)
      shadow = min(shadow, sd_sat(0.5 + (h0 + hT + foam.z + 0.05 * rise - foam.w) / 0.004));
    shadow = mix(1.0, shadow, shW * (1.0 - cover));
  }

  o.albedo = sand;
  o.rough = rough;
  o.wet = wet;
  o.water = cover;
  o.mirror = max(cover, 0.5 * sat);
  // Fresh foam bubbles glint in the low sun.
  o.f0 = max(mix(mix(0.04, 0.02, max(cover, sat)), 0.005, underFilm), 0.04 * fc * ff);
  // Submerged sand has water, not air, above it: no gloss and no mirror
  // (sandF0Chunk turns the Fresnel rise off too); the ocean draws the
  // water's own surface. So too seen from above: in the shallows the sand's
  // sheen toward grazing caught the low sun beside the glitter path, and
  // the water-column tint turned it lime green; where the swash model's
  // table ends, the sheen's step showed through as a straight-edged patch.
  if (P.y < uSandUnderwater) { o.f0 = 0.0; o.mirror = 0.0; }
  else {
    float dry = 1.0 - sd_submerged(P);
    o.f0 *= dry;
    o.mirror *= dry;
  }
  o.shadow = shadow;
  o.h = hT + h0;
  return o;
}

#endif

// The patch draws the sand inside its hand-over radius; the terrain skips
// those fragments. The patch keeps a margin beyond these limits (see
// sandPatch.js), so the two always overlap rather than leave a gap.
bool sandPatchOwns(vec3 P, float nToe, float headland, float rock) {
  if (uSandPatch.w < 0.5) return false;
  vec2 d = P.xz - uSandPatch.xy;
  return dot(d, d) < uSandPatch.z * uSandPatch.z && nToe < -0.35 && headland < 0.2 && rock < 0.01;
}
#endif
`,_n=t=>`
material.specularColor = vec3(${t});
material.specularColorBlended = vec3(${t});
material.specularF90 = clamp(${t} / 0.005, 0.0, 1.0);`,Tn=(t,e,a)=>`
if (${t} > 0.001) radiance = mix(radiance, mirrorRadiance(${e}, ${a}, material.roughness), ${t});`,Rn=`outgoingLight = min(outgoingLight, vec3(3.0e4));
#include <opaque_fragment>`});var Jo,Mn=Y(()=>{Ga();Jo=wo+`
#ifndef BEACH_MIRROR
#define BEACH_MIRROR
uniform sampler2D uMirrorTex;      // rgb premultiplied radiance, a coverage; mipmapped
uniform ivec4 uMirrorDepth;        // mirror camera depth, in the data atlas: block x, y, then the depth map's width, height
                                   // (wetReflection.js packs four depths along x into each texel)
uniform mat4 uMirrorViewProj;
uniform mat4 uMirrorInvViewProj;
uniform vec4 uMirrorParams;        // x on, y radians per texel, z top mip, w haze distance (m)
uniform samplerCube uMirrorSky;
uniform vec3 uMirrorSkyInfo;       // x 1 = cube bound, y x-flip, z top mip

vec3 mirrorSky(vec3 d, float rough) {
  d.y = max(d.y, 0.005);
  d = normalize(d);
  if (uMirrorSkyInfo.x > 0.5) return textureLod(uMirrorSky, vec3(uMirrorSkyInfo.y * d.x, d.y, d.z), rough * uMirrorSkyInfo.z).rgb;
  return mix(vec3(0.6, 0.5, 0.4), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

// Depth-march steps (define before including to change; 0 treats every
// reflected object as distant).
#ifndef MR_STEPS
#define MR_STEPS 2
#endif
vec2 mr_uv(vec4 clip) { return clip.xy / clip.w * 0.5 + 0.5; }
bool mr_out(vec2 uv) { return any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0))); }

// The mirror's depth at texel ij.
float mr_depth(ivec2 ij) { return texelFetch(uDataAtlas, uMirrorDepth.xy + ivec2(ij.x >> 2, ij.y), 0)[ij.x & 3]; }

// Inverse distance along R from P to what the mirror saw around uv (0 for
// sky). The depth texture can only be read nearest, which made the reflection
// jump in blocks a mirror texel wide; this blends the four nearest texels'
// hits bilinearly instead (inverse distance, so sky texels blend in smoothly).
float mr_hitInv(vec3 P, vec3 R, vec2 uv) {
  vec2 sz = vec2(uMirrorDepth.zw);
  vec2 f = uv * sz - 0.5, i = floor(f), w = f - i;
  float acc = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ij = clamp(ivec2(i) + o, ivec2(0), ivec2(sz) - 1);
    float d = mr_depth(ij);
    if (d >= 0.999999) continue;
    vec4 hw = uMirrorInvViewProj * vec4(vec3((vec2(ij) + 0.5) / sz, d) * 2.0 - 1.0, 1.0);
    acc += (o.x == 1 ? w.x : 1.0 - w.x) * (o.y == 1 ? w.y : 1.0 - w.y) / max(dot(hw.xyz / hw.w - P, R), 0.05);
  }
  return acc;
}

vec3 mirrorRadiance(vec3 P, vec3 N, float roughness) {
  vec3 V = normalize(cameraPosition - P);
  vec3 R = reflect(-V, N);
  // A normal tilted far enough sends the ray into the sand; graze instead.
  R.y = max(R.y, 0.004);
  R = normalize(R);
  vec3 sky = mirrorSky(R, roughness);
  if (uMirrorParams.x < 0.5) return sky;

  vec4 c = uMirrorViewProj * vec4(R, 0.0);
  if (c.w <= 1e-6) return sky;
  vec2 uv = mr_uv(c);
  float t = 1e5;
  for (int i = 0; i < MR_STEPS; i++) {
    if (mr_out(uv)) break;
    float inv = mr_hitInv(P, R, uv);
    if (inv <= 1e-5) break;
    t = max(1.0 / inv, 0.05);
    vec4 c2 = uMirrorViewProj * vec4(P + R * t, 1.0);
    if (c2.w <= 1e-6) break;
    uv = mr_uv(c2);
  }
  if (mr_out(uv)) return sky;

  // Blur: the reflection lobe's width at the hit, as seen by the mirror camera.
  float a = roughness * roughness;
  float lobe = 0.9 * a + 0.0015;
  float eye = length(cameraPosition - P);
  float ang = lobe * t / (t + eye);
  float lod = clamp(log2(max(ang / uMirrorParams.y, 1.0)), 0.0, uMirrorParams.z);
  vec4 m = textureLod(uMirrorTex, uv, lod);
  // Marine haze along the reflected path, toward the horizon sky.
  float haze = (1.0 - exp(-t / uMirrorParams.w)) * m.a;
  vec3 hz = mirrorSky(vec3(R.x, 0.03, R.z), 0.6);
  return mix(m.rgb, hz * m.a, haze) + sky * (1.0 - m.a);
}
#endif
`});var Cn,kn,fl,Cs,ks,ul,yh,Ln,Fn,Sh,Hn,Ls=Y(()=>{qo();Ko();Xo();Fs();Lo();Mo();Cn=t=>Number.isInteger(t)?t.toFixed(1):String(t),kn=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,fl=`
#ifndef BEACH_WATER_COLUMN
#define BEACH_WATER_COLUMN
vec3 wv_columnSigma(float turb) { return vec3(0.45, 0.09, 0.12) + turb * vec3(0.35, 0.12, 0.16); }
vec3 wv_columnTau(float turb, float z, float cosT) { return exp(-wv_columnSigma(turb) * z * (1.0 / max(cosT, 0.25) + 1.2)); }
float wv_columnMean(vec3 tau) { return dot(tau, vec3(0.25, 0.45, 0.3)); }
#endif
`,Cs=`
uniform vec4 uWaveWind[${ji}];   // kx, kz, omega, amplitude (m)
uniform vec4 uWindChop;              // x: depth limit (the chop's height at most 0.4 x depth, as 1/m) (windRipples.js)
uniform vec4 uWindSea[${no}];      // the wind sea (windRipples.js): kx, kz, omega, slope amplitude
uniform vec4 uWindSeaTail[${no+2>>1}];   // components i.. and the capillary tail: slope variance, upwind minus crosswind (two entries per vec4)
uniform vec2 uWindDir;
uniform vec4 uWindParams;   // gust depth, slick floor, -, U10 (windRipples.js)
const float WV_FADE0 = 1.0, WV_FADE1 = 2.2;   // wv_resolved's fade (rad per sample)

// The footprint of one sample: dx, dy are the steps to the next sample
// across and down (screen derivatives of the world point, or a grid's
// spacing). Its narrowest width: no direction samples a wave more finely
// than half of it.
float wv_footprintNarrow(vec2 dx, vec2 dy) {
  return abs(dx.x * dy.y - dx.y * dy.x) / max(max(length(dx), length(dy)), 1e-6);
}
// Its extent along a unit horizontal axis u and across it (x, y): at a
// grazing view, long along the line of sight and narrow across it.
vec2 wv_footprintAxes(vec2 dx, vec2 dy, vec2 u) {
  vec2 v = vec2(-u.y, u.x);
  return vec2(abs(dot(dx, u)) + abs(dot(dy, u)), abs(dot(dx, v)) + abs(dot(dy, v)));
}

// Fraction of a wave component that the sampling resolves, from its phase
// change per sample step (radians) along the two footprint axes. It fades
// between 1 and 2.2 rad, wavelengths of about 6 and 3 samples. (Bruneton,
// Neyret & Holzschuch 2010 faded from 2.5 to 1 sample per wavelength; here,
// with plane waves and no supersampling, 1.5-3 rad drew the shortest
// ripples as crisp straight lines crossing in a fabric, and their
// highlights shimmered as pixel-sized speckle.)
float wv_resolved(vec2 k, vec2 dx, vec2 dy) {
  float pd = max(abs(dot(k, dx)), abs(dot(k, dy)));
  return 1.0 - smoothstep(WV_FADE0, WV_FADE1, pd);
}

// Short wind waves riding on the swell: (eta, d/dx, d/dz, unresolved slope
// variance). dx, dy: footprint of one sample (pixel or grid cell).
vec4 wv_wind(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec4 r = vec4(0.0);
  for (int i = 0; i < ${ji}; i++) {
    vec4 c = uWaveWind[i];
    float vis = wv_resolved(c.xy, dx, dy);
    float ph = dot(c.xy, p) - c.z * t + float(i) * 1.71;
    float a = c.w * atten;
    r.x += a * vis * sin(ph);
    r.yz += a * vis * cos(ph) * c.xy;
    r.w += (1.0 - vis * vis) * 0.5 * a * a * dot(c.xy, c.xy);
  }
  return r;
}

// Whitewater roller: where it sits on a crest (0..1).
float wv_roller(WvWave w) {
  // Starts at the lip when the crest breaks and spreads down the face and
  // back over the crest as the bore forms. Its size follows the crest's
  // own height, not the wavelength: a roller lies about 1.5 H down the
  // front face as it forms and ~2.5 H on a settled bore (Svendsen 1984;
  // Duncan 1981), never more than the face, and ~0.4-0.8 H back over the
  // crest. (Sized by the wavelength, a 1 m wave on a 13 s swell carried a
  // roller ~20 m long, a big wave's curtain.) In phase units of L.
  float front = min((1.5 + 1.0 * w.collapse) * w.H / w.L, w.delta * (0.12 + 1.15 * w.collapse)) + 0.003;
  float back = (0.4 + 0.4 * w.collapse) * w.H / w.L + 0.003;
  return w.brk * smoothstep(-front, -0.75 * front, w.v) * (1.0 - smoothstep(0.3 * back, back, w.v));
}

// --- Foam of the broken crests (crest.js FOAM) ---
// Each is the whiteness of the air a broken crest entrains with part of the
// energy it dissipates (wv_entrainedAir, wv_foamWhite); the sea state sets
// the crests' heights and so how much.

// The foam pattern's mean coverage at density 0.05, 0.1, .. 0.8 (measured
// over the resolved pattern below: its lace and billows thresholded at
// 1 - dens, with the thin foam's opacity), and its inverse: the density
// whose pattern covers c, so the foam drawn covers what the air's whiteness
// says, near and far.
const float WV_FOAM_PAT[16] = float[16](0.0, 0.0005, 0.005, 0.021, 0.051, 0.098, 0.159, 0.220, 0.278, 0.346, 0.459, 0.636, 0.826, 0.934, 0.978, 1.0);
float wv_foamDens(float c) {
  if (c <= 0.0) return 0.0;
  c = min(c, 1.0);
  for (int i = 1; i < 16; i++)
    if (c <= WV_FOAM_PAT[i]) return 0.05 * (float(i) + (c - WV_FOAM_PAT[i - 1]) / max(WV_FOAM_PAT[i] - WV_FOAM_PAT[i - 1], 1e-6));
  return 0.8;
}
float wv_foamCover(float dens) {
  float x = clamp(dens / 0.05 - 1.0, 0.0, 15.0);
  int i = int(min(floor(x), 14.0));
  return mix(WV_FOAM_PAT[i], WV_FOAM_PAT[i + 1], x - float(i));
}

// The beach's foam density for the approved look's density d (at the
// default sea) and the supply S (uWaveTide.w, 1 at the default sea): the
// pattern thresholded at it covers less where S < 1 (d S) and overlaps more
// where S > 1 (1 - (1 - d)^S). How opaque the foam that is drawn looks stays
// the approved look's (its opacity follows d, not this; see the pattern
// below): less supply leaves fewer, smaller pieces of the same foam, not
// fainter foam.
float wv_beachFoam(float d) {
  float S = uWaveTide.w;
  return S >= 1.0 ? 1.0 - pow(max(1.0 - d, 0.0), S) : d * S;
}

// Air (m^3 per m^2) the crest that last passed here left, age s ago, from
// its plume pl (wv_entrainedAir): (the plume still rising out, as seen
// through the surf's turbid water down to its mean depth and back; the
// residual foam the air that surfaced made, a share YIELD fed as the plume
// degasses and decaying over LIFE).
vec2 wv_trailAir(vec2 pl, float age) {
  float tb = max(pl.y, 0.05), tf = WV_FOAM_LIFE, d = tf - tb;
  float eb = exp(-age / tb), ef = exp(-age / tf);
  float res = abs(d) > 0.05 ? tf * (ef - eb) / d : age / tf * ef;
  return pl.x * vec2(eb * exp(-2.0 * WV_SURF_C * pl.y * WV_FOAM_RISE), WV_FOAM_YIELD * res);
}

// Foam density of the sea's broken crests at p, age s after the last crest
// passed: the roller, the crest's trail, the residual foam on the water, and
// the feather of a crest top starting to spill. roller: wv_roller (with the
// foam's ragged phase); plume, raft: mean-1 patchiness.
// The residual foam is what the bores carry in (wv_carriedFoam: the flux
// made where the sea's crests broke seaward of p, each part decayed over
// its travel time to p), spread over the water at the bores' speed here
// (1 / |grad T|); a bore that is breaking here (fresh) adds the residual
// of its own plume as it degasses (wv_trailAir). A depth-limited bore that
// broke further out makes no more of its own: on a small sea little is made
// out on the bars, so little arrives.
float wv_seaFoam(WvField f, WvWave w, vec2 p, float roller, float age, float plume, float raft) {
  // The roller, (1.5 + collapse) H long (wv_roller).
  float rollW = wv_foamWhite(wv_rollerAir(w.H, wv_plunge(f.S, w.H, w.ps), 1.5 + w.collapse));
  vec2 tr = w.passed * wv_trailAir(wv_entrainedAir(w.Hw, w.h, wv_plunge(f.S, w.Hw, w.ps)), age);
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  float carried = wv_carriedFoam(inside > 0.5 ? max(sh.x - f.T, 0.0) : 1e4) * length(f.gT);
  float rafts = (tr.y * w.fresh + carried) * raft;
  float trail = 1.0 - (1.0 - wv_foamWhite(tr.x * plume)) * (1.0 - wv_foamWhite(rafts));
  float feather = smoothstep(0.86, 1.0, w.b) * (1.0 - w.brk) * (1.0 - smoothstep(0.0, 0.03, abs(w.v + 0.01)));
  return wv_foamDens(max(max(roller, feather) * rollW, trail));
}

// Lumpy height of the aerated roller (m) at p; octaves finer than the
// sample spacing sp fade out (the vertex grid must not alias them).
float wv_rollerLift(vec2 p, float t, float roller, float H, float sp) {
  if (roller < 0.01) return 0.0;
  float d = 1.0 - smoothstep(0.08, 0.2, sp);
  float n = 0.6 * vnoise3(vec3(p * 0.9, t * 0.6)) + 0.4 * mix(0.5, vnoise3(vec3(p * 2.3, t * 0.9 + 3.0)), d);
  return roller * min(H, 1.2) * (0.06 + 0.22 * n);
}

struct WvFilm {
  float on;     // 1 on the sandy beach's swash zone
  float zeta;   // swash edge elevation (m above MSL)
  float tau;    // s since the crest carrying the film reached the waterline
  float R;      // that crest's highest reach (m above MSL)
  float Rprev;  // the other of the two latest crests' reach
  float tUp;    // rise time (s)
  float dur;    // swash duration (s)
  float thick;  // film thickness over this ground (m), 0 if dry
  float strand; // foam this crest strands here as the film drains (density)
  float rise;   // vertical rise of its swash, backwash low to peak (m)
  float uncover;   // s after its arrival when the draining edge uncovers this ground
  float tauPrev;   // the previous crest's swash: s since its arrival ...
  float durPrev;   // ... and its duration (s)
  float m;         // index of the crest whose film this is
};

WvFilm wv_film(vec2 p, float g, float t) {
  WvFilm r;
  float tide = uWaveTide.x;
  r.on = 0.0; r.thick = 0.0; r.zeta = tide - 1.0; r.tau = 0.0; r.R = 0.0; r.Rprev = 0.0; r.tUp = 1.0; r.dur = 2.0; r.strand = 0.0;
  r.rise = 0.0; r.uncover = 0.0; r.tauPrev = 1e3; r.durPrev = 1.0; r.m = 0.0;
  if (g < tide - 1.5 || g > tide + 2.2) return r;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  if (inside < 0.5 || abs(p.x - sh.w) > 60.0) return r;
  float since = wv_shoreSince(sh, p.y, t);
  float m = floor(wv_crestCount(since).x);
  // A straight beach's contours are straight, and every edge below follows
  // one. The face is not that smooth: ridges and runnels of a few
  // centimetres a few metres long (cusps, swash bars) lobe the edges the
  // same way for every crest. Edges are tested against that ground.
  float gm = g + 0.05 * (0.6 * vnoise3(vec3(p.y / 3.3, p.x / 1.6, 31.7)) + 0.4 * vnoise3(vec3(p.y / 1.1, p.x / 0.7, 35.1)) - 0.5);
  // The film here is the newest swash that covers this ground: a new bore
  // runs up over the last one's backwash only as far as its own edge, and
  // above that the older film still drains (wv_foamAt's rule). The next
  // crest, still on its way to the waterline (tau < 0), already covers the
  // ground below its front, which climbs at the uprush's starting rate to
  // the backwash low it reaches at tau = 0. Picking one crest per
  // along-shore position, or letting the arriving crest cover everything
  // below that low at once, switched the whole cross-shore band at the z
  // where the crest arrived: a ruled line across the swash. Where none
  // covers it, the highest edge (the dry sand's limits).
  // (One call site in a loop: each inlined wv_crestSwash costs link time.)
  // (c and cn are set on every path: an uninitialised struct here showed
  // as rectangles of garbage.)
  WvSwash c = WvSwash(m, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 2.0);   // replaced in the loop's first pass
  WvSwash cn = c;
  float tau = 0.0, e = -1e3, tauN = 1e3;
  bool found = false;
  // (A bound the compiler cannot see, so it keeps one copy of the body.)
  int nk = uWaveSeaGrid.w > 0.5 ? 4 : 0;
  for (int k = 0; k < nk; k++) {
    WvSwash ck = wv_crestSwash(sh, m + 1.0 - float(k));
    float tk = since - ck.t;
    float ek = wv_swashEdge(ck, tk);
    if (tk < 0.0) ek += 2.0 * (ck.R - ck.lo) / ck.tUp * tk;
    // A bore's front is ragged: tongues and bays a metre or so across (a
    // few centimetres of elevation on this gentle face), a pattern per crest.
    if (tk < ck.tUp) ek += 0.1 * (0.6 * vnoise3(vec3(p * vec2(0.55, 0.4), ck.m * 3.1)) + 0.4 * vnoise3(vec3(p * 1.6, ck.m * 3.1 + 9.0)) - 0.5) * (1.0 - smoothstep(0.0, ck.tUp, tk));
    if (found) { cn = ck; tauN = tk; break; }
    // The latest crest to arrive (k = 1) still stands at its backwash low
    // after its swash; older ones count while their swash runs. That low
    // is the level the next crest's front reaches at its arrival, so the
    // hand-over is continuous.
    bool live = k <= 1 || tk < ck.dur;
    if (live && gm < ek) { c = ck; tau = tk; e = ek; cn = ck; found = true; }
    else if (live && k >= 1 && ek > e) { c = ck; tau = tk; e = ek; cn = ck; }
  }
  tau = max(tau, 0.0);
  r.R = wv_swashPeak(c);
  r.Rprev = wv_swashPeak(cn);
  r.tauPrev = tauN; r.durPrev = cn.dur;
  r.tau = tau; r.tUp = c.tUp; r.dur = c.dur; r.m = c.m;
  r.rise = c.R - c.lo;
  r.uncover = g < r.R ? wv_swashUncover(c, g) : c.tUp;
  vec2 tm = vec2(c.tUp, c.dur);
  // Foam gathering on the draining film where this crest will strand it
  // (strandedFoam in swash.glsl.js takes over once the sand is uncovered).
  if (tau > c.tUp && g < r.R)
    r.strand = wv_strandDensity(wv_strandParams(p.y, c.m, c.H0), r.R, g, p, c.m) * smoothstep(c.tUp, c.tUp + 1.5, tau);
  r.zeta = e;
  r.on = 1.0;
  r.thick = wv_filmThick(e - gm, tau, tm);
  return r;
}

// The water surface the ocean's vertex grid draws at p, for grid spacing sp
// (m): swell, wind waves and the roller's lift, or the swash film. Shared by
// the ocean's vertex shaders and the ripple environment pass, whose copy
// places the waterline when the camera is at or under the surface.
struct WvSurface {
  float y;       // surface height (m above MSL); below the ground where dry
  float g;       // ground
  vec2 grad;     // slope of the swell and wind waves
  float roller;  // whitewater roller (0..1)
  float film;    // 1 on the swash film
  float wet;     // 1 where there is water (sea or film) above the ground
};

// f, w, fm: the wave state at p (wv_field, wv_wave, wv_film).
WvSurface wv_surface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm) {
  // Fade geometric swell where the grid cannot resolve it (normals keep it).
  float fade = clamp(w.L / (5.0 * sp) - 1.0, 0.0, 1.0);
  float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
  WvSurface s;
  s.y = w.level; s.g = f.g; s.grad = vec2(0.0); s.roller = 0.0; s.film = 0.0;
  if (w.h > 0.0) {
    vec4 wind = wv_wind(p, t, atten, vec2(1.5 * sp, 0.0), vec2(0.0, 1.5 * sp));
    float roller = wv_roller(w);
    s.y += w.eta * fade + wind.x;
    s.y += wv_rollerLift(p, t, roller, w.H, sp) * fade;
    s.grad = w.grad * fade + wind.yz;
    s.roller = roller;
  }
  s.wet = w.h > 0.0 && s.y > f.g ? 1.0 : 0.0;
  if (fm.on > 0.5) {
    // Keep the swash band just above the sand so the fragment shader's
    // per-pixel test, not the triangle, decides where the film ends.
    if (fm.thick > 0.0) { s.y = max(s.y, f.g + fm.thick + 0.015); s.film = 1.0; s.wet = 1.0; }
    else if (f.g < max(fm.R, fm.Rprev) + 0.3) s.y = max(s.y, f.g + 0.012);
  }
  return s;
}

// The ground's slope at p, over 1.5 m (the swash film's tilt).
vec2 wv_groundGrad(vec2 p) {
  vec2 e = vec2(0.75, 0.0);
  return vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx)) / 1.5;
}

// Film or sea on top (0 sea, 1 film): the two are shaded differently, so the
// switch is blended over a few centimetres of height with a ragged edge (as a
// hard switch it drew a ruled line along each incoming bore's front).
float wv_filmShare(vec2 p, float t, float seaY, float filmY, float lobeN) {
  return smoothstep(-0.015, 0.015, filmY - seaY + 0.16 * (lobeN - 0.5) + 0.02 * (vnoise3(vec3(p * 1.7, t * 0.5)) - 0.5));
}

// The short wind sea (windRipples.js) at p: its height and resolved slope,
// and the slope covariance the pixel cannot resolve (xx, zz, xz, world).
struct WvShort { float h; vec2 slope; vec3 cov; float kCut; };

// Gusts (x) and slicks (y) as factors on the short waves' slopes: gusts
// roughen the sea in broad patches elongated along the wind and drifting
// with it; slicks smooth it in broad, soft-edged bands over about a quarter
// of it and leave the rest the clean surface Cox & Munk measured.
vec2 wv_windPatches(vec2 p, float t) {
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd), dot(p, wn));   // along, across the wind (m)
  float gust = 1.0 + uWindParams.x * (vnoise3(vec3((q - vec2(2.5 * t, 0.0)) / vec2(60.0, 25.0), 4.0)) - 0.5);
  float slick = mix(uWindParams.y, 1.0, smoothstep(0.2, 0.4, vnoise3(vec3((q - vec2(0.4 * t, 0.0)) / vec2(90.0, 30.0), 9.0))));
  return vec2(gust, slick);
}

// Slope factor on a component of wavenumber k from the patches g. Ripples
// shorter than a few centimetres grow and die within seconds (viscous decay
// 1 / (2 nu k^2): 1.3 s at 1 cm, 32 s at 5 cm, 2 min at 10 cm), so a passing
// gust raises only them; a slick damps the 1-30 cm waves and leaves the
// longer ones.
float wv_patchFactor(float k, vec2 g) {
  return mix(1.0, g.x, smoothstep(63.0, 209.0, k)) * mix(1.0, g.y, smoothstep(10.0, 30.0, k));
}

// Filtered by the footprint dx, dy into normals and roughness (Bruneton,
// Neyret & Holzschuch 2010): each component fades out of the slope as the
// pixel stops resolving it, and its slope variance moves into the
// covariance along its direction. The components run long to short; once
// even the footprint's narrowest width cannot resolve one, it and the rest
// of the spectrum come from a table (upwind and crosswind) and the loop
// ends. atten: 0..1 from the water depth, breaking and the swell (the
// caller). kCut: the wavenumber where the resolved band stops.
WvShort wv_short(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec2 g = wv_windPatches(p, t);
  WvShort r;
  r.h = 0.0; r.slope = vec2(0.0); r.cov = vec3(0.0);
  float hmin = 0.5 * wv_footprintNarrow(dx, dy);
  float kMax = WV_FADE1 / max(hmin, 1e-6);
  int n = uWindSeaTail[0].x > 0.0 ? ${no} : 0;   // (a bound the compiler cannot see: one copy of the body)
  int i = 0;
  for (; i < n; i++) {
    vec4 c = uWindSea[i];
    float kk = length(c.xy);
    if (kk > kMax) break;
    vec2 kd = c.xy / kk;
    float s = c.w * atten * wv_patchFactor(kk, g);
    float vis = wv_resolved(c.xy, dx, dy);
    if (vis > 0.0) {
      float ph = dot(c.xy, p) - c.z * t + float(i) * 2.39996;
      r.slope += vis * s * cos(ph) * kd;
      r.h += vis * s / kk * sin(ph);
    }
    r.cov += (1.0 - vis * vis) * 0.5 * s * s * vec3(kd * kd, kd.x * kd.y);
  }
  vec4 tv = uWindSeaTail[i >> 1];
  vec2 tl = (i & 1) == 0 ? tv.xy : tv.zw;
  r.kCut = i < n ? length(uWindSea[i].xy) : 436.0;
  float m = atten * wv_patchFactor(r.kCut, g);
  vec2 wd = uWindDir;
  float an = wd.x * wd.x - wd.y * wd.y;
  r.cov += m * m * 0.5 * vec3(tl.x + tl.y * an, tl.x - tl.y * an, 2.0 * tl.y * wd.x * wd.y);
  return r;
}
`,ks=`
#ifndef BEACH_NEAR_PATCH
#define BEACH_NEAR_PATCH
uniform vec4 uNearPatch;   // camera x, z (m), the detail's weight (0..1), 1 while the patch is drawn
const float WV_NEAR_R0 = 4.5, WV_NEAR_R1 = 6.5, WV_NEAR_RD = 7.0, WV_NEAR_R = 7.3;   // m
const float WV_NEAR_PUSH = 0.006;   // m
float wv_nearR(vec2 p) { return length(p - uNearPatch.xy); }
// How far the grid is moved away from the patch (m).
float wv_nearPush(vec2 p) { return uNearPatch.w * WV_NEAR_PUSH * (1.0 - smoothstep(WV_NEAR_RD, WV_NEAR_R, wv_nearR(p))); }
// The weight of the patch's own detail: full inside R0, none from R1.
float wv_nearFade(vec2 p) { return uNearPatch.z * (1.0 - smoothstep(WV_NEAR_R0, WV_NEAR_R1, wv_nearR(p))); }
#endif
`,ul=`
// wf: the film's share (wv_filmShare); gradF: the ground's slope where
// wf > 0; dx, dy: the footprint of one sample; eye: the camera's x, z.
WvShort wv_nearShort(vec2 p, float t, WvWave w, WvFilm fm, float g, float wf, vec2 gradF, float roller, vec2 dx, vec2 dy, vec2 eye) {
  float ripF = 0.0, ripS = 0.0;
  if (wf > 0.0) {
    float upr = 1.0 - smoothstep(0.0, fm.tUp, fm.tau);
    ripF = 0.08 + 0.3 * upr;
  }
  // The swell modulates the short waves: steeper and rougher on its crests
  // and forward faces, smoother in the troughs. Centimetre to decimetre
  // ripples do not feel the bottom until it is a few centimetres down, so
  // they reach the water's edge. The forward face (w.v < 0) is 1.1, the back
  // 0.9, eased over a tenth of a wavelength at the crest and the trough: as
  // a step it put a seam in the near patch's height along both lines.
  float face = 1.0 - 0.1 * (2.0 * smoothstep(-0.309, 0.309, sin(6.2832 * w.v)) - 1.0);
  if (wf < 1.0) ripS = (1.0 - 0.5 * w.surf) * smoothstep(0.02, 0.25, w.h) * mix(0.65, 1.35, w.top) * face;
  float ripAtten = mix(ripS, ripF, wf);
  // Near the camera the ripples ride on the water's flow (swash edge
  // kinematics, orbital and bore velocity) and roughen where it is fast or
  // turbulent. The procedural ripples are a sum of plane waves: boosted
  // much, they read as a regular grid, so they roughen only a little with
  // the flow.
  float nearF = uRippleFlow * (1.0 - smoothstep(35.0, 80.0, length(p - eye)));
  vec3 flow = vec3(0.0);
  if (nearF > 0.0) {
    if (wf > 0.0) flow += wf * rp_filmFlow(p, fm, g, gradF);
    if (wf < 1.0) flow += (1.0 - wf) * rp_seaFlow(w, roller);
    flow *= nearF;
  }
  ripAtten *= (1.0 + min(0.25 * length(flow.xy) + 0.6 * flow.z, 0.8));
  return rp_flowRipples(p, t, ripAtten, dx, dy, flow.xy);
}
`,yh=`
uniform float uNearGridSp;   // the ocean grid's spacing near the camera (m)
float wv_nearSurface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm, vec2 eye, out WvSurface s) {
  s = wv_surface(p, t, uNearGridSp, f, w, fm);
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, uNearGridSp);
  float k = wv_nearFade(p);
  if (k <= 0.0) return y;
  WvSurface sf = wv_surface(p, t, sp, f, w, fm);
  float d = sf.y + rippleHeightLod(p, sp) - y;
  if (sf.wet > 0.5) {
    // The film's share as OCEAN_FRAG finds it, at this spacing.
    float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
    float roller = wv_roller(w);
    float lobeN = wv_edgeLobes(p, t);
    vec2 dx = vec2(sp, 0.0), dy = vec2(0.0, sp);
    float seaY = w.h > 0.0 ? w.level + w.eta + wv_wind(p, t, atten, dx, dy).x + wv_rollerLift(p, t, roller, w.H, sp) - wv_seaLobe(lobeN, w.h) : -1e3;
    float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
    float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
    d += wv_nearShort(p, t, w, fm, f.g, wf, wf > 0.0 ? wv_groundGrad(p) : vec2(0.0), roller, dx, dy, eye).h;
  }
  return y + k * d;
}
`,Ln=kn+ma+Cs+$a+ks+`
uniform vec2 uOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)
#endif

void main() {
  vec2 p = position.xz + uOrigin;
  float t = uWaveTime;
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s = wv_surface(p, t, aSpacing, f, w, wv_film(p, f.g, t));
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, aSpacing);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
  if (uNearPatch.w > 0.5) vWorld.y += wv_nearPush(p);
#else
  if (uNearPatch.w > 0.5) vWorld.y -= wv_nearPush(p);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Fn=kn+ma+Cs+$a+Es+nn+ks+ul+yh+`
uniform vec2 uNearOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;
#endif

void main() {
  vec2 p = position.xz + uNearOrigin;
  float t = uWaveTime;
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s;
  float y = wv_nearSurface(p, t, aSpacing, f, w, wv_film(p, f.g, t), cameraPosition.xz, s);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Sh=kn+ma+Cs+$a+Es+nn+ks+ul+yh+`
uniform vec4 uNearLensTile;   // corner x, z (m), texel (m), -
uniform vec2 uNearOrigin;
uniform vec2 uNearWarp;       // the patch's spacing at its centre (m) and its warp's scale A (m)
void main() {
  vec2 p = uNearLensTile.xy + gl_FragCoord.xy * uNearLensTile.z;
  float t = uWaveTime;
  vec2 o = (p - uNearOrigin) / uNearWarp.y;
  float sp = uNearWarp.x * sqrt(1.0 + max(o.x * o.x, o.y * o.y));
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);
  WvSurface s;
  gl_FragColor = vec4(wv_nearSurface(p, t, sp, f, w, wv_film(p, f.g, t), uNearPatch.xy, s), 0.0, 0.0, 1.0);
}
`,Hn=kn+fl+ma+va+ga+Jo+Cs+$a+Es+ks+`
uniform float uHasHeightMap;   // 1 once the terrain has built shared.uHeightMap
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;
uniform float uWaveDebug;               // 1: crest bands and breaking state; 2: swash film; 3: foam coverage; 4: whitecaps
uniform vec4 uWhitecap;     // the wind's whitecaps (windRipples.js): coverage W, cell (m), slot (s), drift (m/s)
varying vec3 vWorld;

vec3 wv_sky(vec3 d) {
  d.y = max(d.y, 0.002);
  d = normalize(d);
  if (uHasSky > 0.5) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
  float up = d.y;
  vec3 c = mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(up, 0.45));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  return c + vec3(2.2, 1.15, 0.4) * pow(sd, 8.0) * exp(-3.0 * up);
}

// One point of the open sky for the sea's diffuse light (Esky), kept off the
// key light's disc. The disc's light is already the direct term, and a point
// sample that lands on it (the Moon crossing 45 degrees due east, say) would
// light the whole sea as if all the sky were as bright as the disc. Within 4
// degrees of the key light the sample steps 7 degrees to the side.
vec3 wv_skyOpen(vec3 d) {
  vec3 L = normalize(uSunDir);
  d = normalize(d);
  if (dot(d, L) > 0.9976) d = normalize(d + 0.12 * normalize(cross(L, vec3(0.31, 0.2, 0.93))));
  return wv_sky(d);
}

// The sky a rough surface reflects around R (R.y >= 0), blurred over the
// spread of reflected directions. cov: the pixel's unresolved slope
// covariance (xx, zz, xz, world). A facet tilted by s along the reflection's
// azimuth turns it by 2 s in elevation, but tilted across it, by only 2 s
// sin(e) in azimuth at elevation e (Bruneton, Neyret & Holzschuch 2010,
// section 5): over a low sea the blur is a vertical streak, twelve times
// taller than wide at 20 m from a standing eye. Five taps along the
// elevation, Gaussian-weighted over +-1.5 sigma, each blurred by the cube's
// mip level to the larger of the azimuth spread and half the tap spacing.
// (A level of l spreads a texel by 2^(l-1) under the bilinear tent.)
vec3 wv_skyRough(vec3 R, vec3 cov) {
  if (uHasSky < 0.5) return wv_sky(R);
  vec2 u = R.xz / max(length(R.xz), 1e-4);
  float sAlong = sqrt(max(u.x * u.x * cov.x + u.y * u.y * cov.y + 2.0 * u.x * u.y * cov.z, 0.0));
  float sAcross = sqrt(max(u.y * u.y * cov.x + u.x * u.x * cov.y - 2.0 * u.x * u.y * cov.z, 0.0));
  float sigE = 2.0 * sAlong, sigA = 2.0 * sAcross * max(R.y, 0.02);
  float texel = 1.5708 / float(textureSize(uSkyCube, 0).x);
  // Lifted off the horizon as the rough sea's masking does (the facets the
  // eye sees lean toward it).
  vec3 d = normalize(vec3(R.x, max(R.y, 0.002) + 0.5 * sAlong, R.z));
  if (sigE < 2.0 * texel) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), max(log2(2.0 * max(sigE, sigA) / texel), 0.0)).rgb;
  float lod = max(log2(2.0 * max(sigA, 0.375 * sigE) / texel), 0.0);
  vec3 up = normalize(vec3(0.0, 1.0, 0.0) - d.y * d);
  vec3 c = vec3(0.0);
  for (int j = -2; j <= 2; j++) {
    float o = 0.75 * float(j);
    vec3 e = normalize(d + o * sigE * up);
    e.y = max(e.y, 0.002);
    c += exp(-0.5 * o * o) * textureLod(uSkyCube, vec3(uSkyFlip * e.x, e.y, e.z), lod).rgb;
  }
  return c / 3.1626;
}

${nn}
${ul}

// The wind's whitecaps (windRipples.js WHITECAP): foam whiteness 0..1 at p,
// which the foam pattern draws as coverage. The sea is cut into cells along
// and across the wind (uWhitecap.y m), drifting with the surface. In each
// cell's slots of uWhitecap.z s (staggered per cell) a whitecap breaks with
// a probability set so that the mean coverage is uWhitecap.x = W(U10): an
// ellipse of semi-axes ${ct.AXES.join(" and ")} of the cell (along, across the wind) at
// a random place, whose foam grows over the first ${ct.GROW} of the slot and
// shrinks linearly to nothing by its end (a ragged edge that keeps its area
// on average), fading from a white stage A to the patchy foam of stage B
// (whiteness 1 - ${ct.FADE} age). Beyond the footprint fw (m) it is the mean.
float wv_whitecap(vec2 p, float t, float fw) {
  if (uWhitecap.x <= 0.0) return 0.0;
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd) - uWhitecap.w * t, dot(p, wn)) / uWhitecap.y;
  ivec2 ic = ivec2(floor(q));
  vec2 fr = fract(q);
  float s = t / uWhitecap.z + hash3i(ivec3(ic, 601));
  float slot = floor(s), age = s - slot;
  float c = 0.0;
  if (hash3i(ivec3(ic.x * 7 + int(slot) * 131, ic.y, 607)) < uWhitecap.x / ${Cn(ct.MEAN_AREA)}) {
    // Centre: anywhere the ragged ellipse stays inside its cell.
    vec2 ax = vec2(${ct.AXES.map(Cn).join(", ")});
    vec2 o = 0.5 + (vec2(hash3i(ivec3(ic, int(slot) + 613)), hash3i(ivec3(ic, int(slot) + 617))) - 0.5) * (0.98 - 2.2 * ax);
    vec2 d = (fr - o) / ax;
    float r2 = dot(d, d) + 0.35 * (vnoise3(vec3(q * 4.0, slot)) - 0.5);
    float size = min(age / ${Cn(ct.GROW)}, 1.0) * (1.0 - age);
    float e = 0.04 + fw / uWhitecap.y;
    c = (1.0 - smoothstep(size - e, size + e, r2)) * (1.0 - ${Cn(ct.FADE)} * age);
  }
  return mix(c, uWhitecap.x, smoothstep(0.1, 0.3, fw / uWhitecap.y));
}

// Billowy foam height in [0,1] and its gradient (per metre).
float wv_foamH1(vec2 q, float t, float hi) {
  float a = vnoise3(vec3(q * 1.9, t * 0.45));
  float b = vnoise3(vec3(q * 4.7 + 7.0, t * 0.7));
  float c = vnoise3(vec3(q * 11.0 + 3.0, t));
  return 0.55 * a * a * (3.0 - 2.0 * a) + 0.3 * b + 0.15 * c * hi;
}
vec3 wv_foamHeight(vec2 q, float t, float aa) {
  float hi = 1.0 - aa;
  float e = 0.05;
  float h = wv_foamH1(q, t, hi);
  return vec3(h, (wv_foamH1(q + vec2(e, 0.0), t, hi) - h) / e, (wv_foamH1(q + vec2(0.0, e), t, hi) - h) / e) * vec3(1.0, 0.12, 0.12);
}
// The foam pattern, thresholded at 1 - density: lace on the billows (height
// h) at the warped point wq, the billows alone where the foam is solid.
float wv_foamPat(vec2 wq, float h, float breakup, float solid) {
  float lace = wv_lace(wq, 7) * (0.35 + 0.8 * h) * (0.4 + 0.8 * breakup);
  lace = max(lace, 0.8 * wv_lace(wq * 2.3 + 13.0, 11) * h * breakup);
  return mix(lace, h, solid);
}
// The narrowest a foam edge is drawn (m): bubbles a few millimetres across,
// the edge a few of them.
const float WV_FOAM_EDGE = 0.05;
// The width of the swash film's meniscus at its contact line (m).
const float WV_MENISCUS = 0.01;

// Glitter: a pixel sees a countable number of the unresolved ripples'
// facets aimed between the sun and the eye, so the sun's lobe arrives as
// points, densest at the glitter path's heart and sparse at its edges,
// converging to the smooth lobe where a pixel holds many (Zirr & Kaplanyan
// 2016; Deliot & Belcour 2023). Returns the pixel's count over its mean
// (mean 1). aimed: the expected count per square metre.
// The counts live in cells fixed to the sea and aligned with the sun's
// azimuth (the glitter path runs along it, so a grazing footprint there is
// long along one axis and narrow across the other). Along each axis the
// cell size follows the footprint in octaves; the pixel's facets are shared
// among the four nearest cells by their bilinear weights, and each cell draws
// its own share's count, so the sum is one binomial draw over the footprint
// (b(N1, p) + b(N2, p) = b(N1 + N2, p)) and the levels blend without
// ghosting or swimming. A cell draws as Deliot & Belcour's gated binomial:
// lit with probability 1 - (1 - p)^n, then one more than a Gaussian with the
// moments of b(n - 1, p). The counts are drawn again about twelve times a
// second (a 1.7 cm ripple's period is 0.07 s).
const float WV_SUN_SR = 6.8e-5;   // the sun's solid angle (sr)
// A facet: a patch of the capillaries flat enough to mirror the sun's disc,
// a few millimetres (their crests curve faster than that).
const float WV_FACET = 0.004;     // m
float wv_glitterCell(vec2 q, vec2 lv, float t, float n, float pr) {
  vec2 sz = exp2(lv);
  ivec2 c = ivec2(floor(q / sz));
  int l = (int(lv.x) + 64) * 131 + int(lv.y);
  int roll = int(floor(t * 12.0 + 7.0 * hash3i(ivec3(c, l))));
  float u1 = hash3i(ivec3(c, roll * 8192 + l));
  if (u1 >= 1.0 - pow(1.0 - pr, n)) return 0.0;
  float u2 = hash3i(ivec3(c, roll * 8192 + 4096 + l)), u3 = hash3i(ivec3(c, roll * 8192 + 6144 + l));
  float m = max(n - 1.0, 0.0) * pr;
  return 1.0 + max(m + (u2 + u3 - 1.0) * 2.449 * sqrt(m * (1.0 - pr)), 0.0);
}
float wv_glitter(vec2 p, float t, vec2 dx, vec2 dy, vec3 L, float aimed) {
  vec2 gu = L.xz / max(length(L.xz), 1e-4), gv = vec2(-gu.y, gu.x);
  vec2 q = vec2(dot(p, gu), dot(p, gv));
  vec2 e = wv_footprintAxes(dx, dy, gu);
  vec2 lv = log2(max(e, 1e-3));
  vec2 l0 = floor(lv), f = lv - l0;
  // The pixel's facets and the chance that one is aimed. Where fewer than a
  // tenth of a glint is expected, the facets are pooled so a glint is at
  // most ten times the mean: a brighter one, a pixel wide, would only clip
  // in the tone map and dim the glitter it belongs to (the mean is kept).
  float area = abs(dx.x * dy.y - dx.y * dy.x);
  float nF = area / (WV_FACET * WV_FACET);
  float pr = clamp(aimed * WV_FACET * WV_FACET, 1e-7, 1.0);
  float pool = max(1.0, 0.1 / max(nF * pr, 1e-9));
  pr = min(pr * pool, 1.0);
  nF = nF * (aimed * WV_FACET * WV_FACET) * pool / pr;   // (pr capped at 1: more facets instead)
  float c = wv_glitterCell(q, l0, t, nF * (1.0 - f.x) * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(1.0, 0.0), t, nF * f.x * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(0.0, 1.0), t, nF * (1.0 - f.x) * f.y, pr)
          + wv_glitterCell(q, l0 + 1.0, t, nF * f.x * f.y, pr);
  return c / max(nF * pr, 1e-9);
}

float wv_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (4.0 * WV_PI * d * sqrt(d));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWaveTime;
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(max(length(dpx), length(dpy)), 1e-3);
#if defined(OCEAN_NEAR)
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#elif !defined(OCEAN_MIRROR)
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
#ifdef OCEAN_MIRROR
  vec3 geoN = cross(dFdx(vWorld), dFdy(vWorld));   // the triangle's normal (either sign)
#endif
  WvField f = wv_field(p);
  WvWave w = wv_wave(f, p, t);

  // --- Surface: sea (swell + wind waves + roller) or the swash film ---
  float atten = smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf);
  vec4 ww = wv_wind(p, t, atten, dpx, dpy);
  float P = uWaveDir.w * w.ps;   // the crests' period here
  float swellVis = wv_resolved(f.gT * (6.2832 / P) / max(w.delta * 2.0, 0.05), dpx, dpy);
  float roller = wv_roller(w);
  float lift = wv_rollerLift(p, t, roller, w.H, fp);
  // Along the shore the sea's edge and the bore's front are not ruled lines:
  // the edge lobes (wv_seaLobe) pull the edge back and break up where the
  // bore overtakes the swash film. (The crests reach this beach parallel to
  // it, so without them both are straight lines tens of metres long.)
  float lobeN = wv_edgeLobes(p, t);
  float seaY = w.h > 0.0 ? w.level + w.eta + ww.x + lift - wv_seaLobe(lobeN, w.h) : -1e3;
  WvFilm fm = wv_film(p, f.g, t);
  float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
  float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
  bool film = wf > 0.5;
  float top = max(seaY, filmY);
  float depth = top - f.g;
  if (depth <= 0.0) discard;

  vec2 gradF = vec2(0.0), gradS = vec2(0.0);
  float varS = 0.0;
  if (wf > 0.0) gradF = wv_groundGrad(p);
  if (wf < 1.0) {
    // The chop's slope where the pixel resolves it, its variance where not
    // (wv_wind); short-crested, so no distance hides it.
    gradS = w.grad * swellVis + ww.yz;
    varS = ww.w + (1.0 - swellVis) * 0.5 * pow(w.H * WV_PI / max(w.L * w.delta * 2.0, 1.0), 2.0);
    if (lift > 0.0) {
      float d = 0.12;
      gradS += vec2(wv_rollerLift(p + vec2(d, 0.0), t, roller, w.H, fp) - lift,
                    wv_rollerLift(p + vec2(0.0, d), t, roller, w.H, fp) - lift) / d * (1.0 - smoothstep(0.05, 0.3, fp));
    }
  }
  vec2 grad = mix(gradS, gradF, wf);
  float var = (1.0 - wf) * varS;
  // The short wind sea, and the ripple sim's waves on top of it: the
  // swash's, the bores' and the cat's-paws', not the wind sea's centimetre
  // band.
  WvShort rip = wv_nearShort(p, t, w, fm, f.g, wf, gradF, roller, dpx, dpy, cameraPosition.xz);
  vec3 sim = rippleSample(p, dpx, dpy);
  // The slope covariance the pixel cannot resolve (xx, zz, xz): the short
  // wind sea's along its components, the rest (chop, swell) isotropic.
  vec3 slopeCov = rip.cov + vec3(0.5 * var, 0.5 * var, 0.0);
  float varUnres = rip.cov.x + rip.cov.y + ww.w;   // what the glitter's facets carry

  // --- Foam ---
  // The whitewater's front is not the crest's ruled line: it runs ahead in
  // tongues and lags in bays a metre or two along the beach, ragged at the
  // decimetre scale, as broken water does. Its phase on the crest shifts
  // with that (for the foam only; the surface keeps the wave's).
  WvWave wF = w;
  wF.v = fract(w.v + 0.06 * (lobeN - 0.5) + 0.02 * (vnoise3(vec3(p * 0.9, t * 0.3)) - 0.5) + 0.5) - 0.5;
  float rollerF = wv_roller(wF);
  float age = (wF.v >= 0.0 ? wF.v : wF.v + 1.0) * P;      // s since the last crest passed
  // Dense foam breaks into tongues and holes rather than one sheet.
  float holes = smoothstep(0.2, 0.7, vnoise3(vec3(p * 0.45, t * 0.12 + 11.0)));
  // Foam moves with the water: orbital excursion plus a slow longshore drift
  // to the north; the swash film's foam drifts less.
  float drift = clamp(w.eta * w.L / (6.2832 * max(w.h, 0.3)), -2.5, 2.5);
  // (Switched, not blended: a pattern blended between two drifts smears.)
  vec2 pf = film ? p + vec2(0.0, 0.1 * t) : p - w.k * drift + vec2(0.0, 0.2 * t);
  float densF = 0.0, densF0 = 0.0, densS = 0.0;
  float patchy = vnoise3(vec3(pf * 0.12, t * 0.02 + 7.0));
  if (wf > 0.0) {
    // The beach's foam: the swash's edge, its uprushing sheet and the lace
    // it leaves as it drains. Their pattern and brightness are the
    // approved look at the default sea; how much of it there is follows
    // the foam the bores bring to the waterline (wv_beachFoam).
    float e = fm.zeta - f.g;
    float rising = 1.0 - smoothstep(fm.tUp * 0.6, fm.tUp + 1.2, fm.tau);
    float edge = (1.0 - smoothstep(0.0, 0.035 + 0.04 * fm.rise, e)) * rising * mix(0.45, 1.0, holes);
    float sheet = 0.85 * mix(0.35, 1.0, holes) * (1.0 - smoothstep(0.4 * fm.tUp, fm.tUp + 1.5, fm.tau));
    float lace = (0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0);
    densF0 = max(max(edge, sheet), lace);
    densF = wv_beachFoam(densF0);
  }
  if (wf < 1.0) {
    // The water's foam: the air the broken crests entrain (wv_seaFoam).
    // Patchiness, mean 1: the plume of a bore sheds unevenly along the
    // shore (tongues and holes); residual foam gathers in drifting patches
    // and lines (surfactant, convergence), patchy^2 over its mean, 0.29.
    float plume = mix(0.3, 1.0, holes) * mix(0.5, 1.0, lobeN) / 0.53;
    densS = wv_seaFoam(f, wF, p, rollerF * mix(0.6, 1.0, holes), age, plume, patchy * patchy / 0.29) * smoothstep(0.0, 0.06, w.h);
  }
  float dens = mix(densS, densF, wf);
  // The wind's whitecaps offshore (in the surf the swell's breakers own the
  // foam: the wind sea there is depth-limited and its breaking is lost in theirs).
  float wcap = wf < 1.0 ? (1.0 - wf) * smoothstep(3.0, 8.0, w.h) * wv_whitecap(p, t, sqrt(length(dpx) * length(dpy))) : 0.0;
  dens = max(dens, wv_foamDens(wcap));
  // The foam is filtered over the pixel's footprint anisotropically. At a
  // grazing view the footprint is metres long along the line of sight and
  // centimetres across it (wv_footprintAxes, along the line of sight). The
  // pattern's threshold is softened by how much the pattern changes over the
  // footprint, along each axis by its own extent, so an edge is as wide as
  // the pixel across the line of sight (WV_FOAM_EDGE at least) however long
  // the pixel is along it. Where the
  // footprint is three or more times longer than wide, three taps spread
  // over the long axis are averaged, each taking a third of it; each tap is
  // blended to the pattern's mean by the geometric mean of its share. (Both
  // were the whole footprint's, with a fixed softness of 0.08: the lace was
  // blurred across the line of sight too, decimetres wide whatever the
  // pixel's width, and drew as soft streaks; farther out it was replaced by
  // its mean where only the long axis was unresolved.)
  vec2 fpU = p - cameraPosition.xz;   // the horizontal line of sight
  fpU /= max(length(fpU), 1e-6);
  vec2 fpAx = wv_footprintAxes(dpx, dpy, fpU);
  float nTap = fpAx.x > 3.0 * fpAx.y ? 3.0 : 1.0;
  float fpTap = sqrt(fpAx.x * fpAx.y / nTap);
  float foamAA = smoothstep(0.06, 0.35, fpTap);
  if (foamAA >= 1.0) nTap = 1.0;   // every tap at its mean
  bool sea = dens > 0.005, strand = wf > 0.0 && fm.strand > 0.002;
  vec3 foamH = vec3(0.5, 0.0, 0.0);
  float pat = 0.0;     // the pattern at the centre, then at the side taps
  vec2 patSide = vec2(0.0);
  if (sea) {
    // Billowy foam height (lumps lit by the low sun) and warped lace. The
    // warp and the breakup are metres across: the taps share the centre's.
    foamH = wv_foamHeight(pf, t, foamAA);
    vec2 wq = pf * 0.8 + 0.9 * vec2(vnoise3(vec3(pf * 0.5, 1.0)), vnoise3(vec3(pf * 0.5, 5.0)));
    float breakup = smoothstep(0.2, 0.7, vnoise3(vec3(pf * 0.6, 9.0)));
    float solid = smoothstep(0.35, 0.85, dens);
    pat = wv_foamPat(wq, foamH.x, breakup, solid) * 0.75 + dens * 0.3;
    if (nTap > 1.0) {
      float o = fpAx.x / 3.0;
      patSide = vec2(wv_foamPat(wq - 0.8 * o * fpU, wv_foamH1(pf - o * fpU, t, 1.0 - foamAA), breakup, solid),
                     wv_foamPat(wq + 0.8 * o * fpU, wv_foamH1(pf + o * fpU, t, 1.0 - foamAA), breakup, solid)) * 0.75 + dens * 0.3;
    }
  }
  // The pattern's gradient (per metre), from its screen derivatives (taken
  // out of the branch: where a neighbour has no foam the coverage is ~0).
  vec2 dv = vec2(dFdx(pat), dFdy(pat));
  float det = dpx.x * dpy.y - dpx.y * dpy.x;
  det = abs(det) > 1e-12 ? det : 1e-12;
  vec2 gp = vec2(dpy.y * dv.x - dpx.y * dv.y, dpx.x * dv.y - dpy.x * dv.x) / det;
  float cov = 0.0;
  if (sea || strand) {
    // Half the pattern's change over a tap's footprint (at least WV_FOAM_EDGE
    // on each axis: the edge of the foam itself).
    float soft = 0.5 * (abs(dot(gp, fpU)) * max(fpAx.x / nTap, WV_FOAM_EDGE) + abs(gp.x * fpU.y - gp.y * fpU.x) * max(fpAx.y, WV_FOAM_EDGE));
    soft = clamp(soft, 0.01, 0.3);
    float thr = 1.04 - dens;
    // Inside its edge the foam is as opaque as it is thick: where the pattern
    // barely clears the threshold it is a single layer of bubbles and lets
    // half the water through, opaque 0.2 above it. (Crisp edges alone drew a
    // faint patch as a flat solid blob: the two lace octaves together fill
    // each other's holes, and the soft threshold had shown their difference.)
    // (Faint foam fades in by its density; the beach's by its approved
    // look's, so a smaller supply draws fewer pieces, not translucent ones.)
    float fadeIn = smoothstep(0.0, 0.2, mix(dens, max(densF0, dens), wf));
    // Far away the pattern is unresolved: its mean coverage (the water's
    // measured, WV_FOAM_PAT; the beach's as it was approved).
    float covMean = mix(wv_foamCover(dens), 0.75 * dens * dens, wf);
    vec3 pats = vec3(pat, patSide);
    for (int i = 0; i < 3; i++) {
      if (float(i) >= nTap) break;
      float o = float(i == 2) - float(i == 1);   // centre, behind, ahead
      float c = 0.0;
      if (sea) c = mix(smoothstep(thr - soft, thr + soft, pats[i]) * mix(0.5, 1.0, smoothstep(0.0, 0.2, pats[i] - thr)) * fadeIn, covMean, foamAA);
      // Foam the backwash is stranding: same static lace as on the sand.
      if (strand) c = max(c, wf * wv_bubbleLace(p + o * fpAx.x / 3.0 * fpU, fm.strand, fpTap));
      cov += c;
    }
    cov /= nTap;
  }
  // Foam roughens the surface; bores leave turbulent chop between the lines.
  slopeCov.xy += 0.5 * (cov * 0.08 + (1.0 - wf) * (0.03 * w.surf + 0.03 * wv_roller(w)));

  // At a grazing view a pixel spans metres along the line of sight, and a
  // resolved slope that leans away from the eye more steeply than the view
  // angle hides its own back face behind the next crest: shaded as one
  // facet per pixel it turns the normal away from the viewer and reads as a
  // dark dash a pixel tall (ripples over a far crest's lip, swell behind
  // it). Slope leaning away along the view is kept to half the view angle;
  // the rest is masked, and its energy joins the unresolved roughness, where
  // the Smith term below accounts for masking statistically.
#ifdef OCEAN_NEAR
  vec3 pos = vWorld;   // (the patch carries the short waves the eye sees at grazing)
#else
  vec3 pos = vec3(p.x, top, p.y);
#endif
  vec3 V = normalize(cameraPosition - pos);
  vec2 slope = grad + rip.slope + sim.yz;
  float hv = max(length(V.xz), 1e-6);
  vec2 vh = V.xz / hv;
  float cut = max(dot(slope, vh) - 0.5 * max(V.y, 0.0) / hv, 0.0);
  slope -= cut * vh;
  float masked = 0.5 * cut * cut;
  slopeCov += masked * vec3(vh * vh, vh.x * vh.y);
  varUnres += masked;
  // Resolved slopes that still turn within the pixel near the fade limit
  // shimmer as a pixel-sized highlight: their spread across the pixel joins
  // the lobe (geometric specular antialiasing, as in the Afterlight demo),
  // capped so crest lines and the water's edge do not turn rough.
  vec2 sdx = dFdx(slope), sdy = dFdy(slope);
  slopeCov.xy += 0.5 * min(0.11 * (dot(sdx, sdx) + dot(sdy, sdy)), 0.004);
  var = slopeCov.x + slopeCov.y;   // the total mean-square slope
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  // Guard for the last fraction of a degree: a facet the eye sees is never
  // quite edge-on (the masking above has turned the steeper ones away).
  N = normalize(N + V * max(0.0, 0.015 - dot(N, V)));

  // --- Lighting ---
  vec3 L = normalize(uSunDir);
  // Headland and bluff shadows on the water (terrain heightfield march).
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(pos, vec3(0.0, 1.0, 0.0), L) : 1.0;
  vec3 sun = uSunColor * cloudShadow(pos) * tsh * smoothstep(-0.01, 0.02, L.y);
  float NdV = max(dot(N, V), 1e-4);
  // GGX roughness from the mean-square slope: an isotropic Beckmann lobe
  // with total mean-square slope var has alpha^2 = var (alpha^2 is twice the
  // slope variance per axis). 0.0005 keeps the sun a disc.
  float a2 = 0.0005 + var;
  float NdVe = max(NdV, 0.7 * sqrt(var));
  float F = 0.02 + 0.98 * pow(1.0 - NdVe, 5.0);
  vec3 R = reflect(-V, N);
  // Off a steep or overhanging face (a plunging crest's front, its lip)
  // the reflected ray can point down: it meets the water in front of it,
  // which shows its own light, not the sky: skyUp fades the sky out as the
  // reflected ray sinks below the horizon by the spread of the reflected
  // directions (~sqrt(2 var)). (Turned up into the sky with abs(), those
  // rays read the sky cube just over the horizon, where the haze and the
  // land are, and drew dark brown, sand-coloured patches on breaking faces.)
  float skyUp = smoothstep(-max(sqrt(2.0 * var), 0.02), 0.0, R.y);
  R.y = max(R.y, 0.0);
  // Rough sea at grazing view: the reflected rays of the facets the eye
  // sees clear the waves around with probability G1v (Smith, GGX, for the
  // same slopes); the rest meet the next wave and see the water's own light
  // (below), not black.
  float G1v = 2.0 * NdV / (NdV + sqrt(a2 + (1.0 - a2) * NdV * NdV));
  // Near the camera, while the sand module's planar mirror pass runs, the
  // reflection includes the beach, bluff, headland and breaking waves; far
  // out, or without the pass, sky only.
  vec3 skyR = wv_skyRough(R, slopeCov);
  float mirrorW = (1.0 - smoothstep(250.0, 450.0, length(pos.xz - cameraPosition.xz))) * step(0.5, uMirrorParams.x);
  if (mirrorW > 0.0) skyR = mix(skyR, mirrorRadiance(pos, N, clamp(sqrt(sqrt(a2)), 0.03, 1.0)), mirrorW);

  vec3 Hv = normalize(L + V);
  float NdH = max(dot(N, Hv), 0.0);
  float NdL = max(dot(N, L), 0.0);
  // The sun's lobe is anisotropic, along the covariance's principal axes:
  // GGX with alpha^2 twice each axis's slope variance, and its height-
  // correlated Smith visibility (Heitz 2014).
  float cm = 0.5 * (slopeCov.x + slopeCov.y), cd = sqrt(0.25 * (slopeCov.x - slopeCov.y) * (slopeCov.x - slopeCov.y) + slopeCov.z * slopeCov.z);
  float th = 0.5 * atan(2.0 * slopeCov.z, slopeCov.x - slopeCov.y + 1e-9);
  vec3 Ta = vec3(cos(th), 0.0, sin(th));
  Ta = normalize(Ta - N * dot(N, Ta));
  vec3 Ba = cross(N, Ta);
  float at = sqrt(0.0005 + 2.0 * (cm + cd)), ab = sqrt(0.0005 + 2.0 * max(cm - cd, 0.0));
  float hx = dot(Hv, Ta) / at, hy = dot(Hv, Ba) / ab;
  float dd = hx * hx + hy * hy + NdH * NdH;
  float D = 1.0 / (WV_PI * at * ab * dd * dd);
  float vis = 0.5 / (NdL * length(vec3(at * dot(V, Ta), ab * dot(V, Ba), NdV)) + NdV * length(vec3(at * dot(L, Ta), ab * dot(L, Ba), NdL)) + 1e-5);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = sun * (D * vis * Fh * NdL);
  // Glitter: the unresolved ripples' facets that send the sun to the eye,
  // counted per pixel (wv_glitter). The expected count per square metre is
  // the facets there times the share aimed within the sun's disc.
  float aimed = D * NdH * WV_SUN_SR / (4.0 * max(dot(V, Hv), 0.05)) / (WV_FACET * WV_FACET);
  spec *= mix(1.0, wv_glitter(p, t, dpx, dpy, L, aimed), clamp(varUnres / (varUnres + 0.002), 0.0, 1.0) * mix(1.0, 0.3, wf));
  // The film's landward edge: the meniscus where it thins to nothing curves
  // through every tilt, so like a glass rod it catches the low sun along
  // its length (a thin bright wavy line when backlit, not a step in tone),
  // wherever the half vector lies near the plane across the edge. The
  // meniscus is the film's last WV_MENISCUS (a few capillary lengths, 2.7 mm
  // for water) before the contact line: drawn at least a pixel and a half
  // wide, with its light spread over the drawn width. (It was the film's
  // thinnest 4 mm of thickness: over sand a few degrees steeper than the
  // film's surface that is 5-20 cm, a band ~20 px tall at the waterline view.
  // Its thickness filter width was a derivative taken inside the branch,
  // undefined where a pixel quad straddled it, and a second thin contour
  // drew as a dashed line.)
  // (Added after the film's edge fade below, as light: premultiplied.)
  vec3 rim = vec3(0.0);
  vec2 dth = vec2(dFdx(fm.thick), dFdy(fm.thick));
  vec2 gth = vec2(dpy.y * dth.x - dpx.y * dth.y, dpx.x * dth.y - dpy.x * dth.x) / det;
  if (wf > 0.0 && fm.thick > 0.0 && fm.thick < 0.008) {
    float sl = max(length(gth), 1e-4);                // the film's thickening per metre from the edge
    float dEdge = fm.thick / sl;                      // m from the contact line
    float pxE = max(abs(dth.x) + abs(dth.y), 1e-7) / sl;   // the pixel's extent across the edge (m)
    float wd = max(WV_MENISCUS, 1.5 * pxE);
    float band = (1.0 - smoothstep(wd - 0.5 * pxE, wd + 0.5 * pxE, dEdge)) * WV_MENISCUS / wd;
    vec2 ln = rp_shoreNormal(p.y);
    float wob = 0.6 * (vnoise3(vec3(p * 0.7, 3.0)) - 0.5) + 0.3 * (vnoise3(vec3(p * 3.0, t * 0.5)) - 0.5);
    vec2 tg = vec2(-ln.y, ln.x);
    tg = tg * cos(wob) + ln * sin(wob);
    float across = abs(dot(Hv, vec3(tg.x, 0.0, tg.y)));
    float lit = 1.0 - smoothstep(0.1, 0.75, across);
    float breakup = smoothstep(0.2, 0.65, vnoise3(vec3(p * 0.35, t * 0.3 + 5.0)));
    rim = min(sun * Fh * 120.0 * band * lit * mix(0.45, 1.0, breakup) * wf * (1.0 - cov), vec3(2000.0));
  }
  // Clamped so the glint stays inside half-float range (no Inf/NaN).
  spec = min(spec, vec3(20000.0));

  vec3 Esky = WV_PI * (0.5 * wv_skyOpen(vec3(0.0, 1.0, 0.0)) + 0.25 * wv_skyOpen(vec3(0.7, 0.7, 0.0)) + 0.25 * wv_skyOpen(vec3(-0.7, 0.7, 0.0)));

  // Water body: deep blue-green offshore, turbid teal-green in the surf.
  // The turbidity, like the damped chop and the rough water between the
  // lines, is what many bores leave (the surf zone's dissipation, w.surf),
  // not one crest's broken flag: keyed to the crest, a section that broke
  // late showed as a clear band behind it, ruled along the rays.
  float turb = clamp(smoothstep(7.0, 1.0, w.h) * 0.75 + 0.5 * w.surf + 0.6 * wf, 0.0, 1.0);
  vec3 Rrs = mix(vec3(0.0006, 0.0034, 0.0048), vec3(0.0070, 0.0165, 0.0135), turb);
  vec3 Ed = sun * max(L.y, 0.0) + Esky;
  // (Light surf-zone turbidity: sand over 2-6 m shows through as teal.)
  float cosT = sqrt(max(1.0 - (1.0 - NdV * NdV) / 1.77, 0.0));
  vec3 tau = wv_columnTau(turb, depth, cosT);
  float tauM = wv_columnMean(tau);
  vec3 body = Ed * Rrs * (1.0 - tau) * 3.0;

  // Sun shining through thin backlit crests.
  float backlit = clamp(0.25 - dot(N, L) * 2.0, 0.0, 1.0);
  float thick = 0.2 + 2.2 * w.H * (1.0 - w.top);
  vec3 trans = exp(-vec3(0.55, 0.085, 0.12) * (1.0 + turb) * thick * 1.6);
  float crestAmt = w.H * smoothstep(0.35, 0.95, w.top) * (w.v < 0.0 ? 1.0 : 0.35) * (1.0 - wf);
  vec3 glow = sun * trans * wv_hg(dot(-V, L), 0.55) * backlit * crestAmt * 0.35 * vec3(0.8, 1.0, 0.62);

  vec3 water = spec + F * mix(body, skyR, skyUp * G1v) + (1.0 - F) * (body + glow);
  float alphaW = 1.0 - (1.0 - F) * tauM;
  float edgeA = smoothstep(0.0, WV_EDGE_FADE, depth);
  water *= edgeA;
  alphaW *= edgeA;

  // Foam: a bright volume scatterer, lit by the sun (with some light through
  // the aerated water) and the sky.
  vec3 Nf = normalize(N + vec3(-foamH.y, 0.0, -foamH.z) * 0.5 * (1.0 - foamAA));
  float foamNL = max(dot(Nf, L), 0.0) * 0.8 + 0.3;
  float ao = 0.65 + 0.35 * foamH.x;
  // Matte, and translucent: with the sun behind it whitewater glows from
  // forward-scattered light, thin lace more than dense roller.
  float foamTrans = wv_hg(dot(-V, L), 0.6) * (1.0 - 0.45 * dens) * (0.6 + 0.4 * foamH.x);
  vec3 foam = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * Nf.y)) * ao / WV_PI + sun * foamTrans) + glow * 0.5;
  cov *= edgeA;
  vec3 col = water * (1.0 - cov) + foam * cov + rim;
  float alpha = alphaW * (1.0 - cov) + cov;
#ifdef OCEAN_MIRROR
  // The mirror camera sits below the water plane, so of the sea it sees only
  // the faces of crests that lean toward it, and those far out as slivers at
  // a grazing angle, dark (shaded at the grazing limit) and a pixel tall. The
  // ocean looked them up for its reflection toward the horizon and showed
  // them as dark dashes. Slivers are left out: the mirror's sky fill, what
  // the far sea itself reflects, takes their place.
  float sliver = smoothstep(0.03, 0.12, abs(dot(geoN, V)) / max(length(geoN), 1e-12));
  if (sliver <= 0.0) discard;   // nor in the mirror's depth
  col *= sliver;
  alpha *= sliver;
#endif
  if (uWaveDebug > 2.5) {
    // Foam debug: coverage as grey (3), the wind's whitecaps alone (4).
    col = vec3(uWaveDebug > 3.5 ? wcap : cov);
    alpha = 1.0;
  } else if (uWaveDebug > 1.5) {
    // Swash debug: film red (brighter = thicker), its foam green, sea blue.
    col = film ? vec3(0.2 + 20.0 * fm.thick, cov * 3.0, 0.0) * 4.0 : vec3(0.0, cov * 3.0, 2.0);
    alpha = 1.0;
  } else if (uWaveDebug > 0.5) {
    // Crest m = red band (front face just ahead of it), broken crests yellow.
    float band = 1.0 - smoothstep(0.0, 0.04 + 0.5 * fp / max(w.L, 1.0), abs(w.v));
    vec3 dbg = mix(vec3(0.02, 0.05, 0.1) * (0.5 + 0.5 * cos(6.2832 * w.w)), mix(vec3(1.0, 0.1, 0.05), vec3(1.0, 0.9, 0.1), w.brk), band);
    col = mix(dbg * 2.0, col, 0.15);
    alpha = 1.0;
  }
  gl_FragColor = vec4(col, alpha);
}
`});import*as _t from"./vendor/three-0.187.0/three.module.js";function Rv(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(Tv*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return n}function Av(t,e){let a=Rv(t,e),o=new Float32Array(t*t*3),s=new Float32Array(t*t),r=h=>h<t-1?a[h+1]-a[h]:a[h]-a[h-1];for(let h=0;h<t;h++)for(let c=0;c<t;c++){let d=h*t+c;o[d*3]=a[c],o[d*3+2]=a[h],s[d]=Math.max(r(c),r(h))}let n=new Uint32Array((t-1)*(t-1)*6),i=0;for(let h=0;h<t-1;h++)for(let c=0;c<t-1;c++){let d=h*t+c,f=d+1,u=d+t,p=u+1;n[i++]=d,n[i++]=u,n[i++]=f,n[i++]=f,n[i++]=u,n[i++]=p}let l=new _t.BufferGeometry;return l.setAttribute("position",new _t.BufferAttribute(o,3)),l.setAttribute("aSpacing",new _t.BufferAttribute(s,1)),l.setIndex(new _t.BufferAttribute(n,1)),l}function zn(t,{quality:e="high",mirror:a=!1}={}){let[o,s]=Dn[e]||Dn.high,r=t.gpu();lo(t);let n={...Et,...r.uniforms,uWaveGrid:{value:r.grid},uWaveGridN:{value:r.gridN},uWaveFarGrid:{value:r.farGrid},uWaveFarN:{value:r.farN},uWaveDir:{value:r.dir},uWaveBeachGrid:{value:r.beachGrid},...sn(qe.WIND.toward),...Wc(qe.WIND.toward),uOrigin:{value:new _t.Vector2},uNearPatch:{value:new _t.Vector4},uNearGridSp:{value:s},uWaveDebug:{value:0},uSunDir:N.uSunDir,uSunColor:N.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds,uHasHeightMap:{value:0},...es,...Aa},i=new _t.ShaderMaterial({name:"ocean",uniforms:n,vertexShader:Ln,fragmentShader:Hn,defines:a?{OCEAN_MIRROR:""}:{},transparent:!0,premultipliedAlpha:!0,blending:_t.CustomBlending,blendSrc:_t.OneFactor,blendDst:_t.OneMinusSrcAlphaFactor,blendSrcAlpha:_t.OneFactor,blendDstAlpha:_t.ZeroFactor,depthWrite:!0}),l=new _t.Mesh(Av(o,s),i);l.name="ocean",l.frustumCulled=!1;let h=s*2;return l.onBeforeRender=(c,d,f)=>{cn(t,N.uTime.value),n.uOrigin.value.set(Math.round(f.position.x/h)*h,Math.round(f.position.z/h)*h);let u=N.uSkyCube.value;n.uSkyCube.value=u,n.uHasSky.value=u?1:0,n.uSkyFlip.value=u&&u.isRenderTargetTexture?1:-1,n.uHasHeightMap.value=N.uHeightMap.value?1:0},l}var Dn,Tv,Eh,Pn=Y(()=>{Mt();Ls();Mo();ho();Mo();co();Fs();Lo();Dn={low:[640,.5],medium:[1024,.4],high:[1536,.3]},Tv=25e3,Eh=t=>(Dn[t]||Dn.high)[1]});import*as Ae from"./vendor/three-0.187.0/three.module.js";function Cv(t,e=2){let a=t.mesh.geometry,{nTheta:o,nR:s}=t.grid,r=s+1,n=[];for(let p=0;p<o;p+=e)n.push(p);let i=[];for(let p=0;p<=s;p+=e)i.push(p);i[i.length-1]!==s&&i.push(s);let l=new Ae.BufferGeometry;for(let p of Object.keys(a.attributes))l.setAttribute(p,a.attributes[p]);let h=n.length,c=i.length,d=new Uint32Array(h*(c-1)*6),f=0;for(let p=0;p<h;p++){let m=n[p]*r,v=n[(p+1)%h]*r;for(let x=0;x<c-1;x++){let g=m+i[x],b=m+i[x+1],S=v+i[x],w=v+i[x+1];d[f++]=g,d[f++]=S,d[f++]=b,d[f++]=b,d[f++]=S,d[f++]=w}}l.setIndex(new Ae.BufferAttribute(d,1)),l.boundingSphere=a.boundingSphere;let u=new Ae.Mesh(l,t.mesh.material);return u.name="terrain-reflection",u.frustumCulled=!1,u.receiveShadow=!0,u}function _h(t,{scene:e,terrain:a=null,waveField:o=null,quality:s="high",planeY:r=.3,clipY:n=0,scale:i}={}){let l=i??(s==="low"?.33:.5),h=new Ae.WebGLRenderTarget(4,4,{type:Ae.HalfFloatType,generateMipmaps:!0,minFilter:Ae.LinearMipmapLinearFilter,magFilter:Ae.LinearFilter,depthTexture:new Ae.DepthTexture(4,4,Ae.UnsignedIntType)});h.texture.name="wet-reflection";let c=new Ae.PerspectiveCamera;c.layers.set(pl);let d=[];if(a&&d.push(Cv(a,s==="low"?4:2)),o){let y=zn(o,{quality:"low",mirror:!0});y.name="ocean-reflection",d.push(y)}for(let y of d)y.layers.set(pl),e.add(y);let f=new Ae.Vector2,u=[new Ae.Plane(new Ae.Vector3(0,1,0),-n)],p=new Ae.Vector3,m=new Ae.Vector3,v=new Ae.Color,x=!0,g=new Ae.Mesh(new Ae.BufferGeometry().setAttribute("position",new Ae.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),new Ae.ShaderMaterial({name:"mirror-depth-pack",glslVersion:Ae.GLSL3,uniforms:{uDepth:{value:h.depthTexture},uSize:{value:new Ae.Vector2},uBlock:{value:new Ae.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uDepth;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oD;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 d;
  for (int k = 0; k < 4; k++) d[k] = texelFetch(uDepth, ivec2(min(4 * b.x + k, uSize.x - 1), b.y), 0).r;
  oD = d;
}`,depthTest:!1,depthWrite:!1,blending:Ae.NoBlending,toneMapped:!1}));g.frustumCulled=!1;let b=new Ae.OrthographicCamera(-1,1,1,-1,0,1),S=es,w={target:h,camera:c,proxies:d,planeY:r,clipY:n,lastMs:0,include(...y){for(let T of y)T.traverse(E=>E.layers.enable(pl))},set enabled(y){x=y,y||(S.uMirrorParams.value.x=0)},get enabled(){return x},update(y,T,E,_=!0){if(!x||!_||E.position.y<w.planeY+.05){S.uMirrorParams.value.x=0;return}let R=performance.now();y.getDrawingBufferSize(f);let L=Math.max(16,Math.round(f.x*l)),H=Math.max(16,Math.round(f.y*l));(h.width!==L||h.height!==H)&&h.setSize(L,H),E.updateMatrixWorld(),c.position.copy(E.position),c.position.y=2*w.planeY-E.position.y,p.set(0,0,-1).transformDirection(E.matrixWorld),p.y=-p.y,m.set(0,1,0).transformDirection(E.matrixWorld),m.y=-m.y,c.up.copy(m),c.lookAt(c.position.x+p.x,c.position.y+p.y,c.position.z+p.z),c.fov=Math.min(150,2*Math.atan(Math.tan(E.fov*Math.PI/360)*1.15)*180/Math.PI),c.aspect=E.aspect,c.near=E.near,c.far=E.far,c.updateProjectionMatrix(),c.updateMatrixWorld(),u[0].constant=-w.clipY,S.uMirrorParams.value.x=0,S.uMirrorTex.value=ml;let W=nt.uSandPatch.value.w;nt.uSandPatch.value.w=0,nt.uSandTex.value.z=1;let U=y.getRenderTarget(),P=y.shadowMap.autoUpdate,Z=y.getClearAlpha(),B=y.clippingPlanes;y.clippingPlanes=u,y.getClearColor(v),y.shadowMap.autoUpdate=!1,y.setRenderTarget(h),y.setClearColor(0,0),y.clear(),y.render(T,c),y.setRenderTarget(U),y.clippingPlanes=B,y.setClearColor(v,Z),y.shadowMap.autoUpdate=P,nt.uSandPatch.value.w=W,nt.uSandTex.value.z=0,S.uMirrorTex.value=h.texture,g.material.uniforms.uSize.value.set(L,H);let j=Ct.block("mirror-depth",Math.ceil(L/4),H);g.material.uniforms.uBlock.value.copy(j),Ct.draw(y,g,b,j),S.uMirrorDepth.value.set(j.x,j.y,L,H),S.uMirrorViewProj.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),S.uMirrorInvViewProj.value.copy(S.uMirrorViewProj.value).invert();let se=2*Math.tan(c.fov*Math.PI/360)/H;S.uMirrorParams.value.set(1,se,Math.floor(Math.log2(Math.max(L,H)))-1,S.uMirrorParams.value.w),w.lastMs=performance.now()-R},dispose(){h.dispose(),g.geometry.dispose(),g.material.dispose();for(let y of d)y.removeFromParent()}};return w}var pl,ml,Mv,es,Fs=Y(()=>{Mt();Pn();mo();Ga();Mn();pl=5,ml=new Ae.DataTexture(new Uint8Array([0,0,0,0]),1,1);ml.needsUpdate=!0;Mv={get x(){return N.uSkyCube.value?1:0},get y(){let t=N.uSkyCube.value;return t&&t.isRenderTargetTexture?1:-1},get z(){let t=N.uSkyCube.value,e=t&&(t.image&&t.image.width||t.source&&t.source.data&&t.source.data[0]&&t.source.data[0].width);return e?Math.log2(e):6}},es={uMirrorTex:{value:ml},uMirrorDepth:{value:new Ae.Vector4},uDataAtlas:Ct.uniform,uMirrorViewProj:{value:new Ae.Matrix4},uMirrorInvViewProj:{value:new Ae.Matrix4},uMirrorParams:{value:new Ae.Vector4(0,.003,6,2500)},uMirrorSky:N.uSkyCube,uMirrorSkyInfo:{value:Mv}}});var xr,vl=Y(()=>{xr=`
#ifndef TX_NOISE
#define TX_NOISE
const float TX_TAU = 6.28318530718;

uvec3 txPcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 txHash3(ivec2 c, int seed) { return vec3(txPcg3(uvec3(ivec3(c, seed) + 32768))) * (1.0 / 4294967296.0); }
vec2 txHash2(ivec2 c, int seed) { return txHash3(c, seed).xy; }
float txHash1(ivec2 c, int seed) { return txHash3(c, seed).x; }
// GLSL ES leaves % undefined for negative operands: offset into the positives first.
ivec2 txWrap(ivec2 c, ivec2 period) { return (c + period * 4096) % period; }
vec2 txShift(int seed) { return txHash2(ivec2(seed, 7), 991) * 64.0; }

vec2 txWrapDist(vec2 a, vec2 b) { vec2 d = b - a; return d - floor(d + 0.5); }
float txSmin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float txSat(float x) { return clamp(x, 0.0, 1.0); }
float txRemap(float x, float a, float b) { return clamp((x - a) / (b - a), 0.0, 1.0); }

// ---- Gradient (Perlin) noise -------------------------------------------
vec2 txGrad(ivec2 c, int seed) { float a = TX_TAU * txHash1(c, seed); return vec2(cos(a), sin(a)); }
float txPerlinP(vec2 p, ivec2 period, int seed) {
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n00 = dot(txGrad(txWrap(c, period), seed), f);
  float n10 = dot(txGrad(txWrap(c + ivec2(1, 0), period), seed), f - vec2(1.0, 0.0));
  float n01 = dot(txGrad(txWrap(c + ivec2(0, 1), period), seed), f - vec2(0.0, 1.0));
  float n11 = dot(txGrad(txWrap(c + ivec2(1, 1), period), seed), f - vec2(1.0, 1.0));
  return 1.4142 * mix(mix(n00, n10, u.x), mix(n01, n11, u.x), u.y);
}
float txPerlin(vec2 uv, vec2 cells, int seed) {
  return txPerlinP(uv * cells + txShift(seed), ivec2(cells + 0.5), seed);
}

float txFbm(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * txPerlin(uv, cells, seed + i * 131);
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}
float txRidged(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0, w = 1.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    float r = 1.0 - abs(txPerlin(uv, cells, seed + i * 131));
    r *= r;
    s += a * r * w; n += a;
    w = clamp(r * 1.8, 0.0, 1.0);
    a *= gain; cells *= 2.0;
  }
  return s / n;
}
float txBillow(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * abs(txPerlin(uv, cells, seed + i * 131));
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}

// ---- Domain warping (Quilez) ----------------------------------------------
vec2 txWarp(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  return uv + amount * vec2(txFbm(uv, cells, oct, 0.5, seed), txFbm(uv, cells, oct, 0.5, seed + 17));
}
vec2 txWarp2(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  vec2 q = txWarp(uv, cells, amount, oct, seed) - uv;
  return txWarp(uv + q, cells, amount, oct, seed + 53) - q;
}

// ---- Periodic rotating simplex noise with gradient (psrdnoise, 2-D) -----
// p in lattice units; period.x a whole number, period.y an even whole number.
float txSimplexP(vec2 x, vec2 period, float alpha, int seed, out vec2 gradient) {
  vec2 uv = vec2(x.x + x.y * 0.5, x.y);
  vec2 i0 = floor(uv), f0 = fract(uv);
  float cmp = step(f0.y, f0.x);
  vec2 o1 = vec2(cmp, 1.0 - cmp);
  vec2 v0 = vec2(i0.x - i0.y * 0.5, i0.y);
  vec2 v1 = vec2(v0.x + o1.x - o1.y * 0.5, v0.y + o1.y);
  vec2 v2 = vec2(v0.x + 0.5, v0.y + 1.0);
  vec2 x0 = x - v0, x1 = x - v1, x2 = x - v2;
  vec3 xw = mod(vec3(v0.x, v1.x, v2.x), period.x);
  vec3 yw = mod(vec3(v0.y, v1.y, v2.y), period.y);
  vec3 iu = floor(xw + 0.5 * yw + 0.5);
  vec3 iv = floor(yw + 0.5);
  vec3 psi = TX_TAU * vec3(txHash1(ivec2(iu.x, iv.x), seed), txHash1(ivec2(iu.y, iv.y), seed), txHash1(ivec2(iu.z, iv.z), seed)) + alpha;
  vec2 g0 = vec2(cos(psi.x), sin(psi.x)), g1 = vec2(cos(psi.y), sin(psi.y)), g2 = vec2(cos(psi.z), sin(psi.z));
  vec3 w = max(0.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec3 w2 = w * w, w4 = w2 * w2;
  vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));
  float n = dot(w4, gdotx);
  vec3 dw = -8.0 * w2 * w * gdotx;
  gradient = 10.9 * (w4.x * g0 + dw.x * x0 + w4.y * g1 + dw.y * x1 + w4.z * g2 + dw.z * x2);
  return 10.9 * n;
}
float txSimplex(vec2 uv, vec2 cells, float alpha, int seed, out vec2 grad) {
  float n = txSimplexP(uv * cells + txShift(seed), floor(cells + 0.5), alpha, seed, grad);
  grad *= cells;
  return n;
}
// Curl of a simplex fBm stream function: a divergence-free flow field
// (d psi/dv, -d psi/du), in stream-function units per tile.
vec2 txCurl(vec2 uv, vec2 cells, int oct, int seed) {
  vec2 c = vec2(0.0); float a = 1.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    vec2 g; txSimplex(uv, cells, 0.0, seed + i * 71, g);
    c += a * vec2(g.y, -g.x) / cells.x;
    a *= 0.5; cells *= 2.0;
  }
  return c;
}

// ---- Worley / Voronoi -----------------------------------------------------
struct TxCell {
  float f1;        // distance to the nearest feature point (cell units)
  float f2;        // distance to the second nearest
  float edge;      // distance to the cell border (cell units): to the F1-F2 bisector
                   // in txVoronoi (exact near most borders, cheap), to the nearest
                   // border in txVoronoiEdge (exact, ~2x the shader cost)
  vec2 toF1;       // vector from the sample to the nearest feature (cell units)
  float id;        // hash of the nearest cell in [0,1)
  vec2 centre;     // the nearest feature point in uv (may lie outside 0..1)
  ivec2 cell;      // wrapped lattice index of the nearest cell
};
TxCell txVoronoi(vec2 uv, vec2 cells, float jitter, int seed) {
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  float d1 = 1e9, d2 = 1e9;
  vec2 mr = vec2(0.0), mr2 = vec2(0.0); ivec2 mo = ivec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 o = ivec2(x, y);
    vec2 r = vec2(o) + 0.5 + jitter * (txHash2(txWrap(c + o, period), seed) - 0.5) - fp;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; mr2 = mr; d1 = d; mr = r; mo = o; } else if (d < d2) { d2 = d; mr2 = r; }
  }
  TxCell o;
  o.f1 = sqrt(d1); o.f2 = sqrt(d2); o.toF1 = mr;
  o.edge = dot(0.5 * (mr + mr2), normalize(mr2 - mr + 1e-7));
  o.cell = txWrap(c + mo, period);
  o.id = txHash1(o.cell, seed + 977);
  o.centre = (p + mr) / cells;
  return o;
}
// As txVoronoi, with the exact distance to the nearest cell border (Quilez's
// two-pass method). Use it for cracks and joints; it doubles the cost.
TxCell txVoronoiEdge(vec2 uv, vec2 cells, float jitter, int seed) {
  TxCell o = txVoronoi(uv, cells, jitter, seed);
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  ivec2 mo = ivec2(floor(p + o.toF1)) - c;
  float e = 1e9;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    ivec2 q = mo + ivec2(x, y);
    vec2 r = vec2(q) + 0.5 + jitter * (txHash2(txWrap(c + q, period), seed) - 0.5) - fp;
    vec2 dr = r - o.toF1;
    if (dot(dr, dr) > 1e-5) e = min(e, dot(0.5 * (o.toF1 + r), normalize(dr)));
  }
  o.edge = e;
  return o;
}
#endif
`});var wr,Th,Rh,Ah,Mh,Ch,Nn,kh,Lh,Fh,Hh,Dh,zh=Y(()=>{wr=`
uniform vec2 uRes;          // texels per tile (w, h)
uniform vec2 uSize;         // metres per tile (u, v)
uniform float uHeightScale; // metres for h = 0..1
ivec2 txWrapTexel(ivec2 c, ivec2 r) { return (c + r * 64) % r; }
// Bilinear fetch with wrap from an unfiltered (float) texture, uv in tile units.
vec4 txBilinear(highp sampler2D t, vec2 uv) {
  ivec2 r = textureSize(t, 0);
  vec2 p = uv * vec2(r) - 0.5;
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec4 a = texelFetch(t, txWrapTexel(c, r), 0), b = texelFetch(t, txWrapTexel(c + ivec2(1, 0), r), 0);
  vec4 d = texelFetch(t, txWrapTexel(c + ivec2(0, 1), r), 0), e = texelFetch(t, txWrapTexel(c + ivec2(1, 1), r), 0);
  return mix(mix(a, b, f.x), mix(d, e, f.x), f.y);
}
`,Th=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Rh=(t,e)=>`
${wr}
${e}
${t}
uniform float uRelief;
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = vec4(txErosionInit(uv) * uRelief, 0.0, 0.0, 0.0);
}`,Ah=(t,e,a)=>`
${wr}
${a?`uniform highp sampler2D uErosion;
uniform float uRelief;
vec4 txEroded(vec2 uv) { vec4 s = txBilinear(uErosion, uv); s.x /= uRelief; return s; }`:""}
${e}
#define TX_STAGE_HEIGHT
${t}
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = txHeight(uv);
}`,Mh=`
${wr}
uniform highp sampler2D uHeightTex;
uniform float uAoRadius;    // metres
uniform float uCurvRadius;  // metres
float Hn(ivec2 c) { return texelFetch(uHeightTex, txWrapTexel(c, ivec2(uRes)), 0).r * uHeightScale; }
float Hb(vec2 texelPos) { return txBilinear(uHeightTex, texelPos / uRes).r * uHeightScale; }
layout(location = 0) out highp vec4 txOut;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 P = gl_FragCoord.xy;
  vec2 texel = uSize / uRes;
  float h = Hn(c);
  float tl = Hn(c + ivec2(-1, 1)), t = Hn(c + ivec2(0, 1)), tr = Hn(c + ivec2(1, 1));
  float l = Hn(c + ivec2(-1, 0)), r = Hn(c + ivec2(1, 0));
  float bl = Hn(c + ivec2(-1, -1)), b = Hn(c + ivec2(0, -1)), br = Hn(c + ivec2(1, -1));
  float dx = ((tr + 2.0 * r + br) - (tl + 2.0 * l + bl)) / (8.0 * texel.x);
  float dy = ((tl + 2.0 * t + tr) - (bl + 2.0 * b + br)) / (8.0 * texel.y);
  vec3 n = normalize(vec3(-dx, -dy, 1.0));
  // Horizon-based AO: the mean over 8 directions of the sine of the highest
  // horizon within uAoRadius (cosine-weighted visibility, roughly).
  float occ = 0.0, ring = 0.0;
  for (int d = 0; d < 8; d++) {
    float a = (float(d) + 0.5) * 0.785398;
    vec2 dir = vec2(cos(a), sin(a));
    float ms = 0.0;
    for (int s = 1; s <= 6; s++) {
      float k = float(s) / 6.0;
      float rm = uAoRadius * k * k + 0.7 * min(texel.x, texel.y);
      float dh = Hb(P + dir * rm / texel) - h;
      ms = max(ms, dh / sqrt(dh * dh + rm * rm));
    }
    occ += ms;
    ring += Hb(P + dir * uCurvRadius / texel);
  }
  float ao = clamp(1.0 - occ / 8.0, 0.0, 1.0);
  float convex = (h - ring / 8.0) / uCurvRadius;
  txOut = vec4(n.xy, ao, convex);
}`,Ch=(t,e)=>`
${wr}
uniform highp sampler2D uHeightTex;
uniform highp sampler2D uAnalysisTex;
uniform float uAoStrength;
struct TxGeo {
  float h;       // height 0..1 (x uHeightScale = metres)
  vec3 aux;      // the height pass's extra channels
  vec3 n;        // tangent-space normal from the height (Sobel)
  float ao;      // horizon AO of the height field at the set's aoRadius
  float convex;  // (h - ring mean) / curvRadius: > 0 on ridges and edges, < 0 in hollows
};
struct TxOut {
  vec3 albedo; float rough; float ao; vec3 n; float height;
  float f0;        // specular reflectance at normal incidence (0.02 water .. 0.08)
  float sparkle;   // glint facet density 0..1 (mica, quartz facets, salt crystals)
  float coat;      // clearcoat amount: water film on wet variants, wax cuticle
  float coatRough; // clearcoat roughness
  vec2 aniso;      // anisotropy direction (tangent space, unit; along the fibres)
  float anisoStrength;
  float sheen;     // fibre sheen amount
};
vec4 txHeightAt(vec2 uv) { return txBilinear(uHeightTex, uv); }
// Ring-mean height minus the centre at radius rm metres (metres; > 0 in hollows).
float txCavity(vec2 uv, float rm) {
  float s = 0.0, h = txHeightAt(uv).x;
  for (int d = 0; d < 8; d++) {
    float a = float(d) * 0.785398;
    s += txHeightAt(uv + vec2(cos(a), sin(a)) * rm / uSize).x;
  }
  return (s / 8.0 - h) * uHeightScale;
}
${e}
#define TX_STAGE_SURFACE
${t}
layout(location = 0) out highp vec4 txA;
layout(location = 1) out highp vec4 txB;
layout(location = 2) out highp vec4 txC;
#ifdef TX_ANISO
layout(location = 3) out highp vec4 txD;
#endif
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy / uRes;
  vec4 hh = texelFetch(uHeightTex, c, 0);
  vec4 an = texelFetch(uAnalysisTex, c, 0);
  TxGeo g;
  g.h = hh.x; g.aux = hh.yzw;
  g.n = vec3(an.xy, sqrt(max(0.0, 1.0 - dot(an.xy, an.xy))));
  g.ao = an.z; g.convex = an.w;
  TxOut o;
  o.albedo = vec3(0.5); o.rough = 0.8; o.ao = 1.0; o.n = g.n; o.height = g.h;
  o.f0 = 0.04; o.sparkle = 0.0; o.coat = 0.0; o.coatRough = 0.08;
  o.aniso = vec2(1.0, 0.0); o.anisoStrength = 0.0; o.sheen = 0.0;
  txSurface(uv, g, o);
  txA = vec4(clamp(o.albedo, 0.0, 1.0), clamp(o.ao * mix(1.0, g.ao, uAoStrength), 0.0, 1.0));
  txB = vec4(clamp(o.n.xy * 0.5 + 0.5, 0.0, 1.0), clamp(o.rough, 0.0, 1.0), clamp(o.height, 0.0, 1.0));
  txC = clamp(vec4(o.coat, o.coatRough, o.sparkle, o.f0 / 0.08), 0.0, 1.0);
#ifdef TX_ANISO
  vec2 ad = normalize(o.aniso + vec2(1e-6, 0.0));
  txD = clamp(vec4(ad * 0.5 + 0.5, o.anisoStrength, o.sheen), 0.0, 1.0);
#endif
}`,Nn=`
${wr}
uniform highp sampler2D uState;
uniform highp sampler2D uFlux;
uniform vec2 uTilt;
uniform float uDt, uRain, uCapacity, uDissolve, uDeposit, uEvap, uTalus, uThermal;
ivec2 R() { return textureSize(uState, 0); }
vec4 S(ivec2 c) { return texelFetch(uState, txWrapTexel(c, R()), 0); }
vec4 F(ivec2 c) { return texelFetch(uFlux, txWrapTexel(c, R()), 0); }
// Velocity from the flux field (texels per unit time) given water depth d.
vec2 txVel(ivec2 c, float d) {
  vec4 f = F(c);
  float u = (F(c + ivec2(-1, 0)).y - f.x + f.y - F(c + ivec2(1, 0)).x) * 0.5;
  float v = (F(c + ivec2(0, -1)).w - f.z + f.w - F(c + ivec2(0, 1)).z) * 0.5;
  return vec2(u, v) / max(d, 0.02);
}
layout(location = 0) out highp vec4 txOut;
`,kh=`
${Nn}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float d = s.y + uRain * uDt;
  float H0 = s.x + d;
  vec4 Hn = vec4(S(c + ivec2(-1, 0)).x + S(c + ivec2(-1, 0)).y, S(c + ivec2(1, 0)).x + S(c + ivec2(1, 0)).y,
                 S(c + ivec2(0, -1)).x + S(c + ivec2(0, -1)).y, S(c + ivec2(0, 1)).x + S(c + ivec2(0, 1)).y);
  vec4 tilt = vec4(-uTilt.x, uTilt.x, -uTilt.y, uTilt.y);
  vec4 f = max(vec4(0.0), F(c) + uDt * 9.81 * (H0 - Hn + tilt));
  float sum = dot(f, vec4(1.0));
  float k = sum > 0.0 ? min(1.0, d / (sum * uDt)) : 0.0;
  txOut = f * k;
}`,Lh=`
${Nn}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c), f = F(c);
  float d1 = s.y + uRain * uDt;
  float inflow = F(c + ivec2(-1, 0)).y + F(c + ivec2(1, 0)).x + F(c + ivec2(0, -1)).w + F(c + ivec2(0, 1)).z;
  float d2 = max(0.0, d1 + uDt * (inflow - dot(f, vec4(1.0))));
  float dm = 0.5 * (d1 + d2);
  vec2 vel = txVel(c, dm);
  // Local slope of the terrain (plus the tilt).
  vec2 gb = 0.5 * vec2(S(c + ivec2(1, 0)).x - S(c + ivec2(-1, 0)).x, S(c + ivec2(0, 1)).x - S(c + ivec2(0, -1)).x) - uTilt;
  float sinA = length(gb) / sqrt(1.0 + dot(gb, gb));
  float cap = uCapacity * max(sinA, 0.03) * length(vel) * min(dm, 1.0);
  float b = s.x, sed = s.z;
  if (cap > sed) { float e = uDissolve * (cap - sed) * uDt * 10.0; b -= e; sed += e; }
  else { float e = uDeposit * (sed - cap) * uDt * 10.0; b += e; sed -= e; }
  d2 *= 1.0 - uEvap * uDt;
  float flow = mix(s.w, length(vel) * dm, 0.02);
  txOut = vec4(b, d2, sed, flow);
}`,Fh=`
${Nn}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  vec2 vel = txVel(c, s.y);
  vec2 from = (vec2(c) + 0.5 - vel * uDt) / vec2(R());
  s.z = txBilinear(uState, from).z;
  txOut = s;
}`,Hh=`
${Nn}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float db = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    ivec2 o = ivec2(x, y);
    float dist = length(vec2(o));
    // Height difference including the tilt plane (uTilt points downhill).
    float dh = S(c + o).x - s.x - dot(uTilt, vec2(o));
    float ex = abs(dh) - uTalus * dist;
    if (ex > 0.0) db += sign(dh) * ex / dist;
  }
  s.x += uThermal * db;
  txOut = s;
}`,Dh=`
uniform highp sampler2D uTex;
layout(location = 0) out highp vec4 txOut;
void main() { txOut = textureLod(uTex, vec2(0.5), 16.0); }
`});import*as Ce from"./vendor/three-0.187.0/three.module.js";function Lv(t,e,a,o){let s=new Ce.WebGLRenderTarget(t,e,{count:o,type:Ce.UnsignedByteType,format:Ce.RGBAFormat,depthBuffer:!1,minFilter:Ce.LinearMipmapLinearFilter,magFilter:Ce.LinearFilter,generateMipmaps:!0,wrapS:Ce.RepeatWrapping,wrapT:Ce.RepeatWrapping,anisotropy:a});return s.textures.forEach((r,n)=>{r.colorSpace=n===0?Ce.SRGBColorSpace:Ce.NoColorSpace}),s}async function Ph(t,e,{quality:a="high",progressive:o=!1,onSet:s=null,between:r=null}={}){let n=performance.now(),i=a==="low",l=t.capabilities.getMaxAnisotropy(),h=()=>new Promise(R=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>R()):setTimeout(R,0)),c=new Va(Mh,{uHeightTex:{value:null},uAoRadius:{value:.01},uCurvRadius:{value:.005}}),d=()=>({uState:{value:null},uFlux:{value:null},uTilt:{value:new Ce.Vector2},uDt:{value:0},uRain:{value:0},uCapacity:{value:0},uDissolve:{value:0},uDeposit:{value:0},uEvap:{value:0},uTalus:{value:0},uThermal:{value:0}}),f={flux:new Va(kh,d()),water:new Va(Lh,d()),advect:new Va(Fh,d()),thermal:new Va(Hh,d())},u=new Va(Dh,{uTex:{value:null}}),p=[c,u,...Object.values(f)],m=0,v=async(R,L)=>{let H=performance.now(),W=new Ce.Scene;for(let U of R)W.add(U.mesh);L?t.compile(W,xl):await t.compileAsync(W,xl),m+=performance.now()-H},x=e.map(R=>{let L=R.glsl,H=R.erosion?Object.assign({},Hv,R.erosion):null,W=new Va(Ah(gl(R.defines)+`
`+L,xr,!!H),H?{uErosion:{value:null},uRelief:{value:1}}:{}),U=H?new Va(Rh(gl(R.defines)+`
`+L,xr),{uRelief:{value:1}}):null,P=[{name:R.name,description:R.description,defines:{}},...R.variants||[]],Z=P.map(B=>new Va(Ch(gl(Object.assign({},R.defines,B.defines,R.anisotropy?{TX_ANISO:1}:{}))+`
`+L,xr),{uHeightTex:{value:null},uAnalysisTex:{value:null},uAoStrength:{value:R.aoStrength??1}}));return{def:R,erosion:H,height:W,erosionInit:U,variants:P,surfaces:Z,own:[W,...Z,...U?[U]:[]]}}),g=[...p,...x.flatMap(R=>R.own)];if(o)await v(p,!0);else if(r)for(let R of g)await r(),await v([R],!1);else await v(g,!1);let b=new Map,S=(R,L,H)=>{let W=`${R}x${L}:${H}`;return b.has(W)||b.set(W,kv(R,L)),b.get(W)},w=new Ce.WebGLRenderTarget(8,1,{type:Ce.FloatType,depthBuffer:!1}),y=new Float32Array(32),T=new Map;for(let{def:R,erosion:L,height:H,erosionInit:W,variants:U,surfaces:P,own:Z}of x){o&&await h();let B=i?R.res.map(X=>Math.max(64,X>>1)):R.res,[j,se]=B,ye=m;o&&await v(Z,!0);let ve=m-ye,M=t.getRenderTarget(),z=t.autoClear;t.autoClear=!1;let C=(X,ne=j,ae=se)=>{X.u.uRes.value.set(ne,ae),X.u.uSize.value.set(R.size[0],R.size[1]),X.u.uHeightScale.value=R.heightScale},V=performance.now(),I=0,O=S(j,se,"h"),F=S(j,se,"a");if(L){let X=performance.now(),ne=L,ae=Math.max(32,Math.round(j*ne.scale)),ce=Math.max(32,Math.round(se*ne.scale)),we=[S(ae,ce,"s0"),S(ae,ce,"s1")],ue=[S(ae,ce,"f0"),S(ae,ce,"f1")];for(let q of ue)t.setRenderTarget(q),t.setClearColor(0,0),t.clear();C(W,ae,ce),W.u.uRelief.value=ne.relief,W.run(t,we[0]);for(let q of Object.values(f)){let J=q.u;J.uRes.value.set(ae,ce),J.uDt.value=ne.dt,J.uRain.value=ne.rain,J.uCapacity.value=ne.capacity,J.uDissolve.value=ne.dissolve,J.uDeposit.value=ne.deposit,J.uEvap.value=ne.evap,J.uTalus.value=ne.talus,J.uThermal.value=ne.thermal,J.uTilt.value.set(ne.tilt[0],ne.tilt[1])}let Te=0,ge=0,be=(q,J)=>{q.u.uState.value=we[Te].texture,q.u.uFlux.value=ue[ge].texture,J?(q.run(t,we[1-Te]),Te=1-Te):(q.run(t,ue[1-ge]),ge=1-ge)};for(let q=0;q<ne.iterations;q++)be(f.flux,!1),be(f.water,!0),be(f.advect,!0),be(f.thermal,!0);H.u.uErosion.value=we[Te].texture,H.u.uRelief.value=ne.relief,I=performance.now()-X}C(H),H.run(t,O),C(c),c.u.uHeightTex.value=O.texture,c.u.uAoRadius.value=R.aoRadius??.01,c.u.uCurvRadius.value=R.curvRadius??(R.aoRadius??.01)*.5,c.run(t,F);let A=R.anisotropy?4:3,k=U.map((X,ne)=>{let ae=Lv(j,se,l,A),ce=P[ne];return C(ce),ce.u.uHeightTex.value=O.texture,ce.u.uAnalysisTex.value=F.texture,ce.run(t,ae),{name:X.name,description:X.description,parent:ne?R.name:null,size:R.size.slice(),res:[j,se],heightScale:R.heightScale,tileable:R.tileable!==!1,A:ae.textures[0],B:ae.textures[1],C:ae.textures[2],D:ae.textures[3]||null,renderTarget:ae,glint:Object.assign({},Fv,R.glint),specularColor:R.specularColor||[1,1,1],mean:new Ce.Color,meanRough:0,meanAo:1,bakeMs:0,compileMs:0,erosionMs:I,bytes:j*se*4*A*4/3}});k.forEach((X,ne)=>{for(let ae=0;ae<2;ae++)u.u.uTex.value=ae?X.B:X.A,w.viewport.set(ne*2+ae,0,1,1),u.run(t,w)}),t.readRenderTargetPixels(w,0,0,k.length*2,1,y);let K=performance.now()-V;k.forEach((X,ne)=>{X.mean.setRGB(y[ne*8],y[ne*8+1],y[ne*8+2]),X.meanAo=y[ne*8+3],X.meanRough=y[ne*8+6],X.bakeMs=K/k.length,X.compileMs=ve/k.length,T.set(X.name,X)}),t.setRenderTarget(M),t.autoClear=z;for(let X of Z)X.dispose();if(s)for(let X of k)s(X)}w.dispose();for(let R of b.values())R.dispose();for(let R of p)R.dispose();let E=performance.now()-n,_=0;for(let R of T.values())_+=R.bytes;return{sets:T,stats:{quality:a,progressive:o,compileMs:m,bakeMs:E-m,totalMs:E,bytes:_}}}var Wn,xl,Va,kv,Fv,gl,Hv,Nh=Y(()=>{vl();zh();Wn=null,xl=new Ce.OrthographicCamera(-1,1,1,-1,0,1),Va=class{constructor(e,a={},o={}){Wn||(Wn=new Ce.BufferGeometry,Wn.setAttribute("position",new Ce.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),this.material=new Ce.ShaderMaterial({glslVersion:Ce.GLSL3,vertexShader:Th,fragmentShader:e,defines:o,uniforms:Object.assign({uRes:{value:new Ce.Vector2},uSize:{value:new Ce.Vector2},uHeightScale:{value:1}},a),depthTest:!1,depthWrite:!1,blending:Ce.NoBlending,toneMapped:!1}),this.mesh=new Ce.Mesh(Wn,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}run(e,a){e.setRenderTarget(a),e.render(this.mesh,xl)}dispose(){this.material.dispose()}},kv=(t,e)=>new Ce.WebGLRenderTarget(t,e,{type:Ce.FloatType,format:Ce.RGBAFormat,depthBuffer:!1,minFilter:Ce.NearestFilter,magFilter:Ce.NearestFilter,generateMipmaps:!1,wrapS:Ce.RepeatWrapping,wrapT:Ce.RepeatWrapping});Fv={facets:.6,spread:.35,tolerance:.03,coverage:.3,f0:.05},gl=(t={})=>Object.entries(t).map(([e,a])=>`#define ${e} ${a}`).join(`
`),Hv={iterations:80,relief:24,dt:.05,rain:.02,capacity:1,dissolve:.3,deposit:.3,evap:.05,talus:.6,thermal:.1,tilt:[0,0],scale:1}});var Gh={};Jt(Gh,{glslColor:()=>le});import*as Wh from"./vendor/three-0.187.0/three.module.js";function le(t){let e=new Wh.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`}var ya=Y(()=>{});var Bh={};Jt(Bh,{default:()=>zv});var Dv,zv,Oh=Y(()=>{qt();ya();Dv=`
${lt}
#define C_BINDER ${le("#454546")}
#define C_SEAL ${le("#1A1919")}
#define C_CHIP ${le("#7C7A76")}
#define C_CHIP_DARK ${le("#4A4846")}
#define C_CHIP_WARM ${le("#80766A")}

// Wheel path: 1 in the longitudinal band where traffic polishes the stones.
float wheelPath(vec2 uv) {
  float v = uv.y + 0.03 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 4);
  float d = abs(fract(v - 0.35 + 0.5) - 0.5);           // tile units from the band centre
  return (1.0 - smoothstep(0.08, 0.17, d)) * (0.75 + 0.25 * txFbm(uv, vec2(6.0, 6.0), 2, 0.5, 5));
}

// A crack line (distance m to it) wandering about a straight path.
float crackLine(float along, float across, float centre, float wander, int seed) {
  float w = wander * txFbm(vec2(along, 0.37 + float(seed) * 0.11), vec2(5.0, 1.0), 4, 0.5, seed);
  return abs(fract(across - centre - w + 0.5) - 0.5) * 2.0;   // 2 m tile
}

// Long runs along a crack line: 1 where the crack is present.
float run(float along, float k, float lo, int seed) {
  return smoothstep(lo, lo + 0.25, txFbm(vec2(along, k), vec2(2.0, 1.0), 3, 0.5, seed));
}

// Crack network: crack (1 in an open crack) and sealant coverage. Long
// longitudinal and transverse cracks, and block cracking on the borders of a
// low-jitter Voronoi grid (so its borders run mostly along and across the
// road). Sealant follows one longitudinal crack and some block borders; the
// bands taper where a run ends. The rest stay open.
void cracks(vec2 uv, out float crack, out float seal) {
  float dl1 = crackLine(uv.x, uv.y, 0.12, 0.012, 31), r1 = run(uv.x, 0.1, -0.25, 41);
  float dl2 = crackLine(uv.x, uv.y, 0.62, 0.015, 32), r2 = run(uv.x, 0.6, -0.2, 42);
  float dt1 = crackLine(uv.y, uv.x, 0.21, 0.02, 33), q1 = run(uv.y, 0.2, -0.1, 43);
  float dt2 = crackLine(uv.y, uv.x, 0.58, 0.02, 34), q2 = run(uv.y, 0.5, -0.4, 44);
  float dt3 = crackLine(uv.y, uv.x, 0.86, 0.02, 35), q3 = run(uv.y, 0.8, 0.0, 45);
  // Block cracking on some Voronoi borders between them.
  vec2 wq = txWarp(uv, vec2(8.0, 8.0), 0.008, 3, 7);
  TxCell blk = txVoronoiEdge(wq, vec2(6.0, 6.0), 0.5, 11);
  float dB = blk.edge * (2.0 / 6.0);                      // 0.33 m cells
  float rB = smoothstep(-0.05, 0.2, txFbm(uv, vec2(3.0, 3.0), 3, 0.5, 46));
  // Widths vary along each crack.
  float wv = txSat(0.5 + txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 16));
  float wl = 0.0012 + 0.0016 * wv, wt = 0.0009 + 0.0012 * wv, wb = 0.0006 + 0.0008 * wv;
  float c = 0.0;
  c = max(c, r1 * (1.0 - smoothstep(wl * 0.5, wl, dl1)));
  c = max(c, r2 * (1.0 - smoothstep(wl * 0.5, wl, dl2)));
  c = max(c, q1 * (1.0 - smoothstep(wt * 0.5, wt, dt1)));
  c = max(c, q2 * (1.0 - smoothstep(wt * 0.5, wt, dt2)));
  c = max(c, q3 * (1.0 - smoothstep(wt * 0.5, wt, dt3)));
  c = max(c, rB * (1.0 - smoothstep(wb * 0.5, wb, dB)));
  crack = c;
  float rag = 0.004 * txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 18);
  float band = 0.022 + 0.006 * txFbm(uv, vec2(5.0, 5.0), 2, 0.5, 19) + rag;
  float sB = rB * smoothstep(0.05, 0.3, txFbm(uv, vec2(4.0, 4.0), 3, 0.5, 47));
  float b1 = band * smoothstep(0.2, 0.9, r1), b3 = band * 0.8 * smoothstep(0.2, 0.9, sB);
  float s1 = (1.0 - smoothstep(b1 - 0.003, b1, dl1)) * step(0.004, b1);
  float s3 = (1.0 - smoothstep(b3 - 0.003, b3, dB)) * step(0.004, b3);
  seal = max(s1, s3);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  // Stones: rounded, partly embedded, ~9 mm apart with binder between;
  // a finer stone population fills some gaps.
  TxCell c = txVoronoi(uv, vec2(220.0, 220.0), 0.9, 21);
  float r = 0.32 + 0.12 * fract(c.id * 13.1);
  float d = c.f1 / r;
  float dome = sqrt(txSat(1.0 - d * d)) * step(0.1, c.id);
  float lump = 1.0 + 0.25 * txFbm(uv, vec2(700.0, 700.0), 1, 0.5, 25);
  float stoneH = dome * 0.0016 * (0.7 + 0.3 * fract(c.id * 31.7)) * lump;
  float id = c.id;
  TxCell c2 = txVoronoi(uv, vec2(480.0, 480.0), 0.9, 24);
  float d2 = c2.f1 / 0.38;
  float h2 = sqrt(txSat(1.0 - d2 * d2)) * step(0.45, c2.id) * 0.0008;
  if (h2 > stoneH) { stoneH = h2; id = c2.id; }
  // Binder: rises around the stones off the wheel path, worn low in it.
  float wp = wheelPath(uv);
  float binder = 0.00045 * (1.0 - 0.6 * wp) + 0.00012 * txFbm(uv, vec2(300.0, 300.0), 2, 0.5, 22);
  float h = max(stoneH, binder);
  float crack, seal;
  cracks(uv, crack, seal);
  h -= crack * 0.0025;
  // Sealant: a flat film 1-2 mm proud of the binder.
  float sealH = 0.0016 + 0.0003 * txFbm(uv, vec2(30.0, 30.0), 2, 0.5, 26);
  h = mix(h, max(h, sealH), seal);
  float isStone = step(binder, stoneH) * (1.0 - step(0.5, seal));
  return vec4(0.5 + h / uHeightScale, crack, seal, isStone * (1.0 + 0.5 * id));
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float crack = g.aux.x, seal = g.aux.y;
  float isStone = step(0.5, g.aux.z), id = fract(g.aux.z * 2.0);
  float wp = wheelPath(uv);
  float v = fract(id * 47.3);
  vec3 chip = id < 0.65 ? C_CHIP : (id < 0.88 ? C_CHIP_DARK : C_CHIP_WARM);
  chip *= 0.8 + 0.35 * v;
  // Stones keep a dull binder film except their tops in the wheel path.
  float top = smoothstep(0.0, 0.6, g.convex * 4.0 + 0.2);
  float bare = isStone * mix(0.45, 0.95, wp * top);
  vec3 binder = C_BINDER * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 31)));
  vec3 c = mix(binder, chip, bare);
  float oil = smoothstep(0.1, 0.6, txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 32)) * (0.7 + 0.3 * txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 33));
  c *= 1.0 - 0.25 * txSat(oil) * (0.5 + 0.5 * wp);
  c = mix(c, C_SEAL * 0.6, crack);
  c = mix(c, C_SEAL * (0.9 + 0.2 * txFbm(uv, vec2(40.0, 40.0), 2, 0.5, 34)), seal);
  o.albedo = c;
  float rough = mix(0.85, 0.42, isStone * wp * top);
  rough = mix(rough, 0.7, txSat(oil) * 0.5);
  o.rough = mix(rough, 0.45, seal);
  o.ao = 1.0 - 0.5 * crack;
  // Specular: binder and sealant are plain dielectrics (F0 0.04); quartz and
  // feldspar faces on the stones glint, most where the wheel path has
  // polished them bare; the dull binder film and sealant cover them.
  o.f0 = 0.04;
  float glassy = id < 0.65 ? 0.7 : (id < 0.88 ? 0.25 : 0.45);
  o.sparkle = isStone * glassy * mix(0.25, 1.0, wp * top) * (1.0 - seal) * (1.0 - crack);
}
#endif
`,zv={name:"asphalt",description:"Aged chip-seal asphalt: embedded rounded stones, near-black binder, polished wheel path, longitudinal/transverse cracks, flat sealant overbands",size:[2,2],res:[1024,1024],heightScale:.006,aoRadius:.006,curvRadius:.003,aoStrength:.8,glsl:Dv,glint:{facets:.15,spread:.3,tolerance:.03,coverage:.2,f0:.045}}});var Uh={};Jt(Uh,{BLUFF_CREST_V:()=>br,BLUFF_UV_GLSL:()=>Gn,default:()=>Nv});var br,Gn,Pv,Nv,wl=Y(()=>{qt();ya();br=.97,Gn=`
#ifndef TX_BLUFF_UV
#define TX_BLUFF_UV
// Bluff texture coordinates from distance along the bluff (m) and depth below
// the crest (m). Tile 4 m; topsoil band once at the crest, sediment repeats.
vec2 bluffUV(float alongM, float depthM) {
  float d = max(depthM, 0.0);
  const float zone = (${br.toFixed(2)} - 0.5) * 4.0;   // 1.88 m
  float v = d < zone ? ${br.toFixed(2)} - d / 4.0 : 0.5 - mod(d - zone, 2.0) / 4.0;
  return vec2(alongM / 4.0, v);
}
#endif
`,Pv=`
${lt}
#define C_TOPSOIL ${le("#4C3D30")}
#define C_TOPSOIL_D ${le("#33291F")}
#define C_BHOR ${le("#9C6A44")}
#define C_IRON ${le("#B8763E")}
#define C_SILT ${le("#C9B08A")}
#define C_MATRIX ${le("#A48C6C")}
#define C_ROOT ${le("#A88E6C")}
const float V_CREST = ${br.toFixed(2)};
const float NB = 6.0;            // beds per 2 m sediment period
const float CELLM = 4.0 / 48.0;  // cobble cell (m)

// Sediment coordinate: one period per 2 m of depth (w = 2v), so v + 1 -> w + 2.
float sedW(vec2 uv) { return uv.y * 2.0; }

// Bed coordinate: floor() is the bed, fract() the position within it.
// A monotone periodic warp of w varies bed thickness; noise makes the
// contacts gently wavy along the bluff.
float bedCoord(vec2 uv, float w) {
  float ww = w + 0.03 * sin(TX_TAU * w * 2.0 + 1.3) + 0.01 * sin(TX_TAU * w * 5.0 + 0.4);
  return ww * NB + 0.3 * txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 5) + 0.06 * txFbm(vec2(uv.x, w), vec2(12.0, 4.0), 2, 0.5, 6);
}
int bedIndex(float L) { return int(mod(floor(L), NB)); }

// Lamina phase within a bed: flat laminae, or (in cross-bedded beds)
// laminae that dip and undulate along the bluff like trough cross-sets.
float lamPhase(vec2 uv, float f, vec3 hb) {
  float n = 8.0 + 14.0 * hb.z;
  float dip = hb.x > 0.55 ? 2.5 * sin(TX_TAU * uv.x * 3.0 + hb.z * 6.0) + 1.2 * sin(TX_TAU * uv.x * 7.0 + hb.y * 6.0) : 0.0;
  return f * n + dip * smoothstep(0.0, 0.3, f);
}

// Cobble-lens probability at (u, w): bed 1 is the lens, pinching out along
// the bluff; the coarse beds hold scattered pebbles.
float gravelAt(vec2 uv, float w) {
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  float lens = smoothstep(-0.3, 0.05, txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 9)) * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.8, f);
  if (b == 1) return 0.95 * lens;
  return hb.x < 0.35 ? 0.025 : 0.006;
}

// Rills: vertical runnels, one per column cell (if any), meandering and
// fading in and out down the face. Returns depth (m).
float rills(vec2 uv, float w, float cellsU, float density, float wMin, float wMax, float dMax, int seed) {
  int c = int(floor(uv.x * cellsU));
  float depth = 0.0;
  for (int i = -1; i <= 1; i++) {
    int cc = c + i;
    ivec2 wc = txWrap(ivec2(cc, 0), ivec2(int(cellsU + 0.5), 1));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    float cu = (float(wc.x) + 0.5) / cellsU;
    float uc = (float(cc) + 0.5 + 0.5 * (h.y - 0.5)) / cellsU;
    float mean = (0.5 * txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 1) + 0.12 * txPerlin(vec2(cu, w), vec2(cellsU, 5.0), seed + 2)) / cellsU;
    float act = smoothstep(-0.3, 0.3, txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 3) + 0.4 * (h.z - 0.5));
    float d = (uv.x - uc - mean) * uSize.x;
    float wr = mix(wMin, wMax, h.z) * (0.6 + 0.4 * act);
    float x = d / wr;
    depth = max(depth, dMax * act * (0.5 + 0.5 * h.z) * pow(txSat(1.0 - x * x), 2.0));
  }
  return depth;
}

// Depth below the crest (m) and topsoil weight (1 in the band, fading out
// above the crest into the filler).
float crestDepth(vec2 uv) { return (V_CREST - uv.y) * uSize.y; }
float topsoilBase(vec2 uv) {
  return 0.45 + 0.1 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 31) + 0.18 * pow(txSat(txFbm(uv, vec2(7.0, 1.0), 2, 0.5, 32)), 2.0);
}
float topsoilAmt(vec2 uv) {
  float dc = crestDepth(uv);
  float zb = topsoilBase(uv);
  float a = smoothstep(zb + 0.04, zb - 0.04, dc);
  return a * smoothstep(1.0, V_CREST + 0.005, uv.y);
}

// Cobbles: rounded, flattened ovals in a Voronoi lattice of ~8 cm cells.
float cobbles(vec2 uv, float w, inout float mask, inout float pid) {
  TxCell pc = txVoronoi(vec2(uv.x, w), vec2(48.0, 24.0), 0.8, 41);
  float p = gravelAt(vec2(pc.centre.x, pc.centre.y * 0.5), pc.centre.y);
  if (pc.id >= p) return 0.0;
  float hh = fract(pc.id * 131.7);
  float r = 0.018 + 0.032 * hh * hh + 0.01 * fract(pc.id * 57.3);
  float e = 0.15 + 0.25 * fract(pc.id * 17.9);
  vec2 dm = pc.toF1 * CELLM;
  float d = length(dm / vec2(r * (1.0 + e), r * (1.0 - e * 0.7)));
  if (d >= 1.0) return 0.0;
  float contact = smoothstep(0.0, 0.01, pc.edge * CELLM);
  mask = max(mask, smoothstep(1.0, 0.85, d) * contact);
  pid = pc.id;
  return r * 0.6 * sqrt(1.0 - d * d) * contact;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  // Differential erosion: cemented beds stand out as low ledges, soft ones recess.
  float res = hb.y - 0.5;
  float hBed = res * 0.035 * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.88, f);
  float lp = lamPhase(uv, f, hb);
  float lamRelief = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 14) - 0.5;
  float hLam = lamRelief * 0.003 * smoothstep(0.0, 0.25, fract(lp)) * smoothstep(1.0, 0.75, fract(lp));
  float grit = txFbm(uv, vec2(96.0, 96.0), 3, 0.55, 11) * 0.0025;
  float face = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 12) * 0.035;
  float cm = 0.0, pid = 0.0;
  float hCob = cobbles(uv, w, cm, pid);
  float top = topsoilAmt(uv);
  float dc = crestDepth(uv);
  // Rills start below the topsoil (roots hold it) and cut down the face.
  float rillOn = 1.0 - smoothstep(-0.05, 0.15, topsoilBase(uv) + 0.15 - dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  float rill = rills(uv, w, 10.0, 0.7, 0.12, 0.3, 0.06, 21) + rills(uv, w, 28.0, 0.45, 0.03, 0.07, 0.012, 23);
  rill *= rillOn;
  // Topsoil: proud, cohesive, broken into blocky peds.
  TxCell ped = txVoronoi(txWarp(uv, vec2(8.0, 8.0), 0.01, 2, 35), vec2(32.0, 32.0), 1.0, 33);
  float hTop = 0.025 - 0.007 * smoothstep(0.008, 0.0, ped.edge / 32.0 * uSize.x) + txFbm(uv, vec2(32.0, 32.0), 3, 0.55, 34) * 0.008;
  float hSed = hBed + hLam + grit + face + hCob - rill;
  float h = mix(hSed, hTop + face * 0.6, top);
  return vec4(0.5 + h / uHeightScale, cm, rill / 0.06, top);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cm = g.aux.x, rill = txSat(g.aux.y), top = g.aux.z;
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7), hb2 = txHash3(ivec2(b, 1), 7);
  // Bed tone.
  vec3 c = mix(C_BLUFF, C_BLUFF_PALE, hb.z * 0.8);
  if (hb2.x < 0.3) c = mix(c, C_IRON, 0.65);
  else if (hb2.x > 0.8) c = mix(c, C_SILT, 0.7);
  else if (hb2.y < 0.2) c = mix(c, C_BLUFF_DARK, 0.6);
  if (b == 1) c = mix(c, C_MATRIX, 0.6);
  // Laminae and cross-bedded sets.
  float lp = lamPhase(uv, f, hb);
  float lt = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 13);
  c *= 0.92 + 0.14 * lt;
  // Clay partings along the bed contacts.
  c = mix(c, C_BLUFF_DARK * 0.75, (1.0 - smoothstep(0.0, 0.03, f)) * 0.6);
  // Grain speckle and wash streaks down the face.
  c *= 0.9 + 0.2 * txSat(0.5 + txFbm(uv, vec2(160.0, 160.0), 2, 0.6, 51));
  c *= 1.0 + 0.08 * txFbm(vec2(uv.x, w), vec2(48.0, 2.0), 3, 0.5, 52);
  // Specular: matte sediment; quartz and mica grains in the sandy beds glint
  // faintly, fresh granitic and quartz cobble faces more; clay partings and
  // topsoil not at all.
  float clayLine = 1.0 - smoothstep(0.0, 0.03, f);
  float sandy = (hb2.x > 0.8 || hb2.y < 0.2) ? 0.35 : 1.0;
  float spark = 0.22 * sandy * (1.0 - clayLine);
  // Cobbles.
  if (cm > 0.0) {
    float cm2 = 0.0, pid = 0.0;
    cobbles(uv, w, cm2, pid);
    float k = fract(pid * 7.31);
    vec3 pc = k < 0.35 ? ${le("#A79E94")} : k < 0.6 ? ${le("#55514C")} : k < 0.72 ? ${le("#7E4A38")} : k < 0.93 ? ${le("#9C8668")} : ${le("#CFC8BC")};
    // Iron staining from the matrix.
    pc = mix(pc, C_IRON * 0.8, 0.25 * fract(pid * 23.1));
    pc *= 0.85 + 0.3 * fract(pid * 91.3) + 0.15 * txFbm(uv, vec2(256.0, 256.0), 2, 0.5, 53);
    c = mix(c, pc, cm);
    spark = mix(spark, k < 0.35 ? 0.6 : k >= 0.93 ? 0.5 : 0.15, cm);
  }
  // Rill floors: fine, moister wash, a little darker and smoother.
  c *= 1.0 - 0.15 * smoothstep(0.2, 0.9, rill);
  // Topsoil band: dark loam with a reddish-brown B horizon beneath and roots.
  float dc = crestDepth(uv), zb = topsoilBase(uv);
  float bh = smoothstep(zb + 0.14, zb + 0.02, dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  c = mix(c, C_BHOR, bh * 0.55);
  vec3 ts = mix(C_TOPSOIL, C_TOPSOIL_D, smoothstep(zb * 0.6, 0.0, dc));
  ts *= 0.88 + 0.24 * txSat(0.5 + txFbm(uv, vec2(40.0, 40.0), 3, 0.5, 54));
  float root = smoothstep(0.93, 0.985, 1.0 - abs(txPerlin(uv + vec2(0.004 * txPerlin(uv, vec2(8.0, 40.0), 56), 0.0), vec2(150.0, 6.0), 55)));
  float rootZone = top * smoothstep(zb + 0.25, zb * 0.3, dc);
  ts = mix(ts, C_ROOT, root * 0.7);
  c = mix(c, ts, top);
  c = mix(c, C_ROOT * 0.9, root * rootZone * (1.0 - top) * 0.6);
  c = mix(c, vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), 0.12);
  o.f0 = mix(0.037, 0.045, cm);
  o.sparkle = spark * (1.0 - top) * (1.0 - 0.5 * rill);
  o.albedo = c;
  o.rough = mix(mix(0.92, 0.72, cm), 0.95, top) - 0.05 * rill;
  o.ao = 1.0 - 0.15 * rill;
}
#endif
`,Nv={name:"bluff",description:"Bluff sediment: bedded orange-tan terrace sands, cobble lens, rills; topsoil band once at the crest (bluffUV)",size:[4,4],res:[1024,1024],heightScale:.16,aoRadius:.06,curvRadius:.02,glsl:Pv}});var Ih={};Jt(Ih,{WOOD_GLSL:()=>yr});var yr,Bn=Y(()=>{yr=`
// Long splits along the grain. Cells of 1/cellsU along u by linesPerCell grain
// lines; each cell may hold one check centred on a grain line. Returns depth
// (m) and raises mask (1 inside the opening).
float txChecks(vec2 uv, float psi, float nLines, float cellsU, float linesPerCell, float density,
               float maxW, float maxD, int seed, inout float mask) {
  float spacing = uSize.y / nLines;
  float texel = uSize.y / uRes.y;
  float rows = nLines / linesPerCell;
  vec2 a = vec2(uv.x * cellsU, psi / linesPerCell);
  ivec2 c = ivec2(floor(a));
  float depth = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -2; i <= 2; i++) {
    ivec2 cc = c + ivec2(i, j);
    ivec2 wc = txWrap(cc, ivec2(int(cellsU + 0.5), int(rows + 0.5)));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    vec3 h2 = txHash3(wc, seed + 1);
    float uc = (float(cc.x) + h.y) / cellsU;
    float halfL = (0.45 + 1.1 * h.z) / cellsU;
    float s = uv.x - uc;
    float du = s / halfL;
    if (abs(du) >= 1.0) continue;
    float pc = (float(cc.y) + 0.15 + 0.7 * h2.x) * linesPerCell;
    float w = maxW * (0.25 + 0.75 * h2.y) * pow(1.0 - du * du, 0.6);
    float we = max(w, 1.6 * texel);
    float off = (psi - pc + 0.25 * sin(s * 31.0 + h2.z * 6.28) + 0.15 * sin(s * 97.0 + h2.z * 17.0)) * spacing;
    float x = abs(off) / (0.5 * we);
    float d = maxD * (0.3 + 0.7 * w / maxW) * (w / we);
    // V-shaped opening with weathered, rounded shoulders.
    depth = max(depth, d * txSat(1.0 - x) + 0.25 * d * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  return depth;
}
`});var Vh={};Jt(Vh,{default:()=>Gv});var Wv,Gv,qh=Y(()=>{qt();Bn();ya();Wv=`
${lt}
#define C_SILVER ${le("#CDCBC5")}
#define C_SILVER_WARM ${le("#CAC6BD")}
#define C_SALT ${le("#E6E5E1")}
#define C_GROOVE ${le("#97928B")}
#define C_CHECK ${le("#3A332C")}
#define C_HOLE ${le("#241F1A")}
#define C_LINING ${le("#CFC8B8")}
#define C_DAMP ${le("#857868")}
${yr}
const float N_LINES = 150.0;

float grainPsi(vec2 uv) {
  return uv.y * N_LINES
    + txFbm(uv, vec2(1.0, 1.0), 3, 0.5, 3) * 3.0
    + txFbm(uv, vec2(2.0, 12.0), 3, 0.5, 4) * 1.8
    + txFbm(uv, vec2(6.0, 8.0), 3, 0.5, 5) * 0.35;
}

// Borer holes and exposed shipworm tunnels: depth (m), mask.
float holes(vec2 uv, inout float mask, inout float lining) {
  vec2 cells = vec2(32.0, 16.0);
  vec2 cellM = uSize / cells;
  float cl = txRemap(txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 52), -0.05, 0.5);
  TxCell hc = txVoronoi(uv, cells, 0.85, 51);
  float depth = 0.0;
  if (hc.id < 0.03 + 0.22 * cl) {
    float r = 0.0011 + 0.0022 * fract(hc.id * 37.1);
    vec2 dm = hc.toF1 * cellM * vec2(0.75, 1.0);
    float d = length(dm) / r;
    depth = 0.008 * smoothstep(1.0, 0.65, d);
    mask = max(mask, smoothstep(1.05, 0.8, d));
  }
  // Shipworm tunnels: meandering grooves, mostly along the grain.
  vec2 gc = vec2(4.0, 8.0);
  vec2 a = uv * gc;
  ivec2 c = ivec2(floor(a));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 57);
    if (h.x > 0.14) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 58);
    vec2 cen = (vec2(cc) + h.yz) / gc;
    float halfL = (0.04 + 0.08 * h2.x) / uSize.x;
    float s = clamp(uv.x - cen.x, -halfL, halfL);
    float vline = cen.y + (0.005 * sin(s * uSize.x * 28.0 + h2.y * 6.28) + 0.0015 * sin(s * uSize.x * 71.0 + h2.z * 9.0)) / uSize.y;
    vec2 dm = vec2((uv.x - cen.x - s) * uSize.x, (uv.y - vline) * uSize.y);
    float r = 0.0022 + 0.0014 * h2.z;
    float d = length(dm) / r;
    if (d < 1.6) {
      depth = max(depth, 0.0035 * sqrt(txSat(1.0 - d * d)));
      mask = max(mask, smoothstep(1.0, 0.7, d) * 0.85);
      lining = max(lining, smoothstep(0.55, 0.85, d) * smoothstep(1.25, 0.95, d));
    }
  }
  return depth;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi = grainPsi(uv);
  float line = floor(psi), ph = psi - line;
  vec3 lh = txHash3(ivec2(int(mod(line, N_LINES)), 0), 11);
  // Sand-blasting cuts the soft earlywood of each growth line into a groove
  // and leaves the latewood as a flat-topped ridge. Groove width and depth
  // vary per line and fade in and out along it.
  float ew = 0.3 + 0.45 * lh.x;
  float groove = pow(txSat(1.0 - abs(ph - 0.4) / (0.5 * ew)), 0.7);
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N_LINES), vec2(5.0, N_LINES), 13);
  float gd = (0.35 + 0.65 * lh.y) * txSat(0.55 + 0.9 * along);
  float weather = txRemap(txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21), -0.45, 0.45);
  float grain = -groove * gd * (0.0006 + 0.002 * weather);
  float ridge = 1.0 - groove;
  // Fibres along the grain and a gentle undulation of the surface.
  float fib = txFbm(vec2(uv.x, psi / N_LINES), vec2(6.0, 450.0), 3, 0.55, 31) * 0.00025;
  float und = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 41) * 0.0016;
  float ck = 0.0, hole = 0.0, lining = 0.0;
  float d = txChecks(uv, psi, N_LINES, 3.0, 10.0, 0.42, 0.0055, 0.0075, 61, ck);
  d = max(d, txChecks(uv, psi, N_LINES, 11.0, 3.0, 0.3, 0.0012, 0.002, 71, ck));
  d = max(d, holes(uv, hole, lining));
  float h = grain + fib + und - d;
  return vec4(0.5 + h / uHeightScale, ck, hole, ridge);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, hole = g.aux.y, ridge = g.aux.z;
  float hm = (g.h - 0.5) * uHeightScale;
  float psi = grainPsi(uv);
  float streak = txFbm(vec2(uv.x, psi / N_LINES), vec2(2.0, 24.0), 4, 0.5, 81);
  float patchy = txFbm(uv, vec2(2.0, 1.0), 4, 0.5, 82);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, txSat(0.45 + patchy * 1.3));
  // Weathering streaks along the grain and patches that bleached less.
  c *= (1.0 + 0.16 * streak) * (1.0 - 0.15 * smoothstep(0.05, 0.45, patchy));
  // Earlywood grooves keep grime and stay darker; latewood ridges bleach.
  float exposed = txSat(0.5 + g.convex * 2.5);
  c = mix(C_GROOVE * (0.9 + 0.2 * patchy), c, 0.35 + 0.65 * exposed);
  c *= mix(0.94, 1.04, ridge);
  // Salt-whitened high points.
  float salt = smoothstep(0.0012, 0.0028, hm + 0.0006 * txFbm(uv, vec2(16.0, 16.0), 3, 0.5, 83));
  c = mix(c, C_SALT, salt * 0.55);
  // Sand lodged in hollows and the bottoms of checks.
  float cav = txCavity(uv, 0.004);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(160.0, 80.0), 2, 0.6, 84));
  float sandAmt = txSat(smoothstep(0.0004, 0.0016, cav) * (0.5 + 0.8 * txFbm(uv, vec2(6.0, 3.0), 3, 0.5, 85)));
  vec3 sand = C_SAND_DRY * (0.75 + 0.45 * grains);
  // Check and hole interiors.
  c = mix(c, C_CHECK, ck * 0.85);
  c = mix(c, sand * 0.8, sandAmt * (0.3 + 0.5 * ck) * (1.0 - hole));
  float lining = smoothstep(0.25, 0.6, hole) * (1.0 - smoothstep(0.8, 0.95, hole));
  c = mix(c, C_HOLE, smoothstep(0.75, 1.0, hole));
  c = mix(c, C_LINING, lining * 0.5);
  float rough = mix(0.9, 0.7, exposed) - 0.06 * ridge;
  rough = mix(rough, 0.95, max(ck, sandAmt * 0.6));
  o.ao = 1.0 - 0.55 * ck - 0.6 * smoothstep(0.6, 1.0, hole);
#ifdef DAMP
  // Damp: water darkens the porous wood, sand sticks, a faint green film.
  vec3 d = mix(C_DAMP, c * vec3(0.92, 0.88, 0.82), 0.45) * 0.55;
  float film = smoothstep(0.1, 0.6, txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 91)) * (1.0 - exposed * 0.6);
  d = mix(d, C_ALGAE * 0.7, film * 0.35);
  float wetSand = txSat(sandAmt * 1.4 + 0.25 * smoothstep(0.2, 0.7, txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 92)));
  d = mix(d, C_SAND_WET * (0.75 + 0.4 * grains), wetSand * 0.6 * (1.0 - hole));
  c = d;
  rough = mix(0.5, 0.68, exposed) + 0.15 * wetSand;
#endif
  // Specular. Sand-scoured latewood crests are polished: a sheen along the
  // fibres (anisotropy, direction = the grain streamlines, tangent to the
  // level sets of psi). Salt crystals on the high points glint.
  vec2 e = vec2(1.0 / uRes.x, 0.0);
  vec2 gpsi = vec2(grainPsi(uv + e.xy) - grainPsi(uv - e.xy), grainPsi(uv + e.yx * uRes.x / uRes.y) - grainPsi(uv - e.yx * uRes.x / uRes.y)) / uSize;
  o.aniso = normalize(vec2(gpsi.y, -gpsi.x) * sign(gpsi.y + 1e-6));
  o.anisoStrength = (0.25 + 0.45 * exposed * ridge) * (1.0 - ck);
  o.f0 = 0.04;
  // Salt crystals crust the exposed latewood crests in patches (wind-dried
  // spray); sand grains lodged in hollows glint too; polished crests a little.
  float crust = smoothstep(-0.1, 0.35, txFbm(uv, vec2(6.0, 3.0), 4, 0.5, 86));
  float saltSpark = crust * smoothstep(0.35, 0.8, exposed) * (0.4 + 0.6 * ridge);
  o.sparkle = txSat(0.9 * saltSpark + 0.6 * sandAmt + 0.12 * ridge * exposed) * (1.0 - hole) * (1.0 - ck);
  // Fibre sheen: strongest on the sand-polished crests, none in checks and holes.
  o.sheen = (0.3 + 0.4 * exposed * ridge) * (1.0 - ck) * (1.0 - hole);
#ifdef DAMP
  // Damp, not wet: a thin discontinuous water film in the hollows and on wet sand.
  o.coat = txSat(0.25 + 0.6 * (1.0 - exposed)) * 0.6;
  o.coatRough = 0.18;
  o.sparkle = wetSand * 0.35;
  o.sheen *= 0.4;
  o.anisoStrength *= 0.5;
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,Gv={name:"driftwood",description:"Bleached driftwood, side grain: latewood ridges, checks, borer holes, sand in crevices, salt-whitened highs",size:[1.6,.8],res:[1536,768],heightScale:.012,aoRadius:.008,curvRadius:.0025,anisotropy:!0,glint:{facets:.5,spread:.4,tolerance:.035,coverage:.25,f0:.045},glsl:Wv,variants:[{name:"driftwood-damp",description:"Driftwood, damp underside: same relief, darker, wet sand, faint algae film",defines:{DAMP:1}}]}});var $h={};Jt($h,{default:()=>Ov});var Bv,Ov,jh=Y(()=>{qt();ya();Bv=`
${lt}
#define C_GREY ${le("#B9B5AD")}
#define C_SAP ${le("#C2B8A4")}
#define C_HEART ${le("#A08268")}
#define C_CHECK ${le("#2E2822")}
#define C_ROT ${le("#6A584A")}
#define C_ROT_PALE ${le("#C4B9A3")}
#define C_ZONE ${le("#1C1714")}
const vec2 PITH = vec2(0.525, 0.482);
const float EDGE = 0.4;   // bark radius, metres

// Ring coordinate: whole numbers are ring boundaries. Rings are wider near
// the pith, eccentric (compression side narrower) and wavy.
float ringCoord(vec2 uv, out float r, out float th) {
  vec2 d = (uv - PITH) * uSize;
  r = length(d); th = atan(d.y, d.x);
  float rr = r * (1.0 + 0.08 * cos(th - 0.6)) + 0.005 * txFbm(uv, vec2(3.0), 4, 0.5, 7) + 0.0012 * txFbm(uv, vec2(14.0), 3, 0.5, 8);
  float R = 330.0 * pow(max(rr, 0.0), 1.15);
  return R + 1.4 * txFbm(vec2(rr * 5.0, 0.37), vec2(8.0, 1.0), 3, 0.5, 9);
}

// Radial checks: depth (m); mask = 1 in the opening.
float checks(float r, float th, inout float mask) {
  float texel = uSize.x / uRes.x;
  float depth = 0.0;
  const float NS = 30.0;
  float a = th / TX_TAU * NS;
  float s0 = floor(a);
  for (int i = -1; i <= 1; i++) {
    float s = s0 + float(i);
    int si = int(mod(s, NS));
    vec3 h = txHash3(ivec2(si, 3), 101);
    bool major = si == 4 || si == 14;
    if (!major && h.x > 0.5) continue;
    float tk = (s + 0.2 + 0.6 * h.y) / NS * TX_TAU;
    float rin = major ? 0.02 + 0.03 * h.z : 0.14 + 0.22 * h.z;
    if (r < rin) continue;
    float t = min((r - rin) / (EDGE - rin), 1.6);
    float dth = th - tk; dth = atan(sin(dth), cos(dth));
    float off = r * sin(dth) + 0.0025 * t * sin(r * 70.0 + h.y * 20.0) + 0.0008 * sin(r * 300.0 + h.z * 9.0);
    float wmax = major ? 0.009 + 0.004 * h.y : 0.0012 + 0.0022 * h.y;
    float w = wmax * pow(t, 0.9);
    float we = max(w, 1.5 * texel);
    float x = abs(off) / (0.5 * we);
    float dmax = major ? 0.012 : 0.004 + 0.004 * h.x;
    depth = max(depth, dmax * (0.3 + 0.7 * t) * (w / we) * txSat(1.0 - x) + 0.15 * dmax * t * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  // Star check at the pith: short splits, widest at the centre.
  for (int k = 0; k < 4; k++) {
    vec3 h = txHash3(ivec2(k, 9), 103);
    float rmax = 0.04 + 0.07 * h.x;
    if (r > rmax) continue;
    float dth = th - (float(k) * 1.5708 + h.y); dth = atan(sin(dth), cos(dth));
    float w = 0.003 * (1.0 - r / rmax) * (0.5 + 0.5 * h.z);
    float we = max(w, 1.5 * texel);
    float x = abs(r * sin(dth)) / (0.5 * we);
    if (abs(dth) < 1.5) {
      depth = max(depth, 0.007 * (w / we) * txSat(1.0 - x));
      mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
    }
  }
  return depth;
}

// Decay: heart rot around the pith and scattered pockets (0..1), and the
// field whose level set draws the black zone lines.
float decay(vec2 uv, float r, out float field) {
  field = txFbm(uv, vec2(4.0), 5, 0.5, 31) + 0.25 * txFbm(uv, vec2(16.0), 3, 0.5, 32);
  float heart = smoothstep(0.09, 0.03, r) * smoothstep(-0.25, 0.1, field + 0.1);
  float pockets = smoothstep(0.46, 0.58, field) * smoothstep(0.05, 0.12, r);
  return txSat(max(heart, pockets));
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float r, th;
  float R = ringCoord(uv, r, th);
  float ph = fract(R);
  float late = smoothstep(0.62, 0.78, ph) * (1.0 - smoothstep(0.9, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  float grain = (late * (0.5 + 0.5 * lh) - 0.4) * 0.0009;
  float fib = txFbm(uv, vec2(160.0), 2, 0.5, 21) * 0.00012;
  float und = txFbm(uv, vec2(2.0), 4, 0.5, 41) * 0.0018 - 0.003 * smoothstep(EDGE - 0.04, EDGE + 0.04, r);
  float field;
  float rot = decay(uv, r, field);
  float rotH = -rot * (0.004 + 0.002 * txFbm(uv, vec2(40.0), 3, 0.6, 33)) + rot * txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 34) * 0.0008;
  float ck = 0.0;
  float d = checks(r, th, ck);
  float h = grain * (1.0 - 0.7 * rot) + fib + und + rotH - d;
  return vec4(0.5 + h / uHeightScale, ck, rot, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, rot = g.aux.y, late = g.aux.z;
  float r, th;
  float R = ringCoord(uv, r, th);
  float field;
  decay(uv, r, field);
  // Weathered grey outside, sapwood paler band, browner heartwood inside.
  float heart = smoothstep(0.3, 0.16, r);
  vec3 c = mix(C_GREY, C_SAP, 0.35 * smoothstep(0.38, 0.3, r));
  c = mix(c, C_HEART, heart * 0.55);
  c *= 1.0 + 0.12 * txFbm(uv, vec2(3.0), 4, 0.5, 51);
  // Latewood bands darker, varying ring to ring.
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  c *= mix(1.06, 0.6 + 0.15 * lh, late);
  // Exposed high points bleach.
  c = mix(c, c * 1.15 + 0.03, txSat(g.convex * 3.0) * 0.5);
  // Decay: dark brown, fibrous, with pale white-rot flecks and zone lines.
  float flecks = smoothstep(0.35, 0.6, txFbm(uv, vec2(48.0), 3, 0.5, 52));
  vec3 rc = mix(C_ROT, C_ROT_PALE, flecks * 0.45) * (0.85 + 0.3 * txFbm(uv, vec2(90.0), 2, 0.5, 53));
  c = mix(c, rc, rot * 0.85);
  float zone = 1.0 - smoothstep(0.0, 0.012, abs(field - 0.44));
  zone = max(zone, (1.0 - smoothstep(0.0, 0.01, abs(field - 0.05))) * smoothstep(0.14, 0.06, r));
  c = mix(c, C_ZONE, zone * 0.8 * smoothstep(0.05, 0.12, r + 0.05));
  // Checks: dark, partly filled with sand.
  float cav = txCavity(uv, 0.004);
  float sandAmt = txSat(smoothstep(0.0006, 0.003, cav) * (0.4 + 0.8 * txFbm(uv, vec2(6.0), 3, 0.5, 54)));
  c = mix(c, C_CHECK, ck * 0.9);
  c = mix(c, C_SAND_DRY * (0.7 + 0.5 * txSat(0.5 + txFbm(uv, vec2(220.0), 2, 0.6, 55))), sandAmt * (0.25 + 0.6 * ck));
  o.albedo = c;
  o.rough = mix(0.86, 0.78, late * (1.0 - rot));
  o.rough = mix(o.rough, 0.95, max(rot, max(ck, sandAmt * 0.7)));
  o.ao = 1.0 - 0.6 * ck - 0.25 * rot;
  // Specular: end grain is open pores, isotropic and dull; rot is matte with
  // a lower F0; sand grains in the cracks glint a little.
  o.f0 = mix(0.04, 0.032, rot);
  o.sparkle = sandAmt * (0.25 + 0.5 * ck) * (1.0 - rot);
}
#endif
`,Ov={name:"driftwood-end",description:"Driftwood end grain disc (not tileable): eccentric growth rings, radial and star checks, decay pockets with zone lines, sand in cracks",size:[.8,.8],res:[1024,1024],heightScale:.016,aoRadius:.008,curvRadius:.003,tileable:!1,glint:{coverage:.2},glsl:Bv}});var Kh={};Jt(Kh,{default:()=>Iv});var Uv,Iv,Xh=Y(()=>{qt();ya();Uv=`
${lt}
#define C_PLAG ${le("#C8C6BE")}
#define C_QTZ ${le("#6E6F70")}
#define C_KFS ${le("#C6BBB0")}
#define C_MAFIC ${le("#1F1E1D")}
#define C_GRIME ${le("#77716A")}
#define C_CRUST ${le("#A9AC9A")}
#define C_BARNACLE ${le("#D6D2C6")}
#define C_VERRUCARIA ${le("#1B1B19")}

// Joint network: a few warped, straight-ish fractures.
// Returns the joint's strength (0 where a crack dies out along its length).
float joints(vec2 uv, out float edge) {
  vec2 w = txWarp(uv, vec2(3.0), 0.02, 3, 7);
  TxCell j = txVoronoiEdge(w, vec2(2.0), 0.95, 3);
  edge = j.edge / 2.0 * uSize.x;   // metres to the nearest joint
  return smoothstep(-0.15, 0.25, txFbm(uv, vec2(4.0), 3, 0.5, 8));
}

float txErosionInit(vec2 uv) {
  vec2 w = txWarp(uv, vec2(2.0), 0.06, 3, 5);
  float base = txFbm(w, vec2(2.0), 6, 0.5, 1) * 0.5 + 0.5;
  float ridge = txRidged(w, vec2(3.0), 4, 0.5, 2);
  float e; float js = joints(uv, e);
  float groove = (1.0 - smoothstep(0.0, 0.04, e)) * js;
  return 0.6 * base + 0.3 * ridge - 0.2 * groove;
}

// Crystal mosaic: class 0 plagioclase, 1 quartz, 2 K-feldspar, 3 mafic.
// Returns the class; shade is a per-crystal value in [0,1); edge in metres.
float crystal(vec2 uv, out float shade, out float edge) {
  vec2 w = txWarp(uv, vec2(16.0), 0.004, 2, 11);
  TxCell g = txVoronoi(w, vec2(170.0), 1.0, 12);
  shade = fract(g.id * 13.7);
  edge = g.edge / 170.0 * uSize.x;
  float id = g.id;
  float cls = id < 0.5 ? 0.0 : id < 0.8 ? 1.0 : 2.0;
  // Biotite and hornblende: smaller flakes and prisms, loosely clustered.
  float clot = txFbm(uv, vec2(20.0), 3, 0.5, 14);
  TxCell m = txVoronoi(txWarp(uv, vec2(32.0), 0.002, 2, 13), vec2(360.0), 1.0, 17);
  float mr = 0.32 + 0.25 * fract(m.id * 3.9);
  if (m.id < 0.2 + 0.25 * smoothstep(-0.2, 0.4, clot) && m.f1 < mr) { cls = 3.0; shade = fract(m.id * 5.7); edge = min(edge, (mr - m.f1) / 360.0 * uSize.x); }
  // Larger K-feldspar phenocrysts, 1-3 cm.
  TxCell p = txVoronoi(txWarp(uv, vec2(8.0), 0.006, 2, 15), vec2(36.0), 0.9, 16);
  float r = 0.004 + 0.009 * fract(p.id * 5.3);
  vec2 dm = p.toF1 / 36.0 * uSize;
  // Rectangular-ish (tabular) crystals, randomly oriented.
  float a = p.id * 31.4;
  vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dm;
  float box = max(abs(q.x) / 1.6, abs(q.y)) / r;
  if (p.id < 0.2 && box < 1.0) { cls = 2.0; shade = 0.5 + 0.5 * fract(p.id * 9.1); edge = min(edge, (1.0 - box) * r); }
  return cls;
}

// Shallow salt-weathering pits: depth (m).
float pits(vec2 uv) {
  float zone = smoothstep(0.0, 0.5, txFbm(uv, vec2(3.0), 3, 0.5, 21));
  TxCell c = txVoronoi(uv, vec2(14.0), 0.9, 22);
  float r = 0.012 + 0.02 * fract(c.id * 3.7);
  float d = length(c.toF1 / 14.0 * uSize) / r;
  return c.id < 0.6 * zone ? 0.006 * (1.0 - d * d) * step(d, 1.0) : 0.0;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  vec4 er = txEroded(uv);
  float macro = er.x * 0.035;
  float shade, cedge;
  float cls = crystal(uv, shade, cedge);
  // Grain relief: quartz proud, biotite pitted, grain boundaries etched.
  float grain = (cls == 1.0 ? 0.00035 : cls == 3.0 ? -0.0004 : 0.0) + 0.00012 * shade;
  grain -= 0.00025 * (1.0 - smoothstep(0.0, 0.0006, cedge));
  float je; float js = joints(uv, je);
  float crack = (1.0 - smoothstep(0.0, 0.0015, je)) * js;
  float h = macro + grain - pits(uv) - 0.004 * crack;
  return vec4(0.5 + (h - 0.0175) / uHeightScale, cls + 0.9 * shade, er.w, crack);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cls = floor(g.aux.x), shade = fract(g.aux.x) / 0.9;
  float flow = txSat(g.aux.y * FLOW_GAIN);
  float crack = g.aux.z;
  vec3 c = cls == 0.0 ? C_PLAG : cls == 1.0 ? C_QTZ : cls == 2.0 ? C_KFS : C_MAFIC;
  c *= 0.85 + 0.3 * shade;
  float rough = cls == 1.0 ? 0.45 : cls == 3.0 ? 0.6 : 0.72;
  // Weathering dulls the crystals toward buff grime; strongest in hollows.
  float weather = txSat(0.45 + 0.8 * txFbm(uv, vec2(3.0), 5, 0.5, 31) - 3.0 * g.convex);
  c = mix(c, C_ROCK_WARM * (0.75 + 0.25 * shade), 0.15 * weather);
  c = mix(c, C_GRIME, 0.22 * weather);
  c *= 0.92;
  // Iron staining along the flow paths.
  c *= mix(vec3(1.0), vec3(0.85, 0.72, 0.58), 0.6 * flow);
  // Joints: dark, dirt-filled.
  c = mix(c, C_ROCK_DARK * 0.4, crack * 0.8);
  rough = mix(rough, 0.85, 0.5 * weather);
  o.ao = 1.0 - 0.5 * crack;
  float hm = (g.h - 0.5) * uHeightScale;
  float exposed = txSat(0.5 + 6.0 * g.convex) * smoothstep(-0.01, 0.01, hm);
#ifndef WET
  // Orange Xanthoria rosettes with lobed margins, on exposed highs.
  // Colonies cluster where birds perch: a low-frequency density field.
  float colony = smoothstep(-0.15, 0.3, txFbm(uv, vec2(2.0), 3, 0.5, 40)) * (0.35 + 0.65 * exposed);
  TxCell L = txVoronoi(uv, vec2(16.0), 0.95, 41);
  float lr = 0.006 + 0.03 * pow(fract(L.id * 7.7), 2.0);
  vec2 ld = L.toF1 / 16.0 * uSize;
  float lobe = 1.0 + 0.35 * txFbm(uv, vec2(96.0), 3, 0.55, 42);
  float inLich = 1.0 - smoothstep(0.9, 1.0, length(ld) / (lr * lobe));
  float orange = inLich * step(L.id, 1.1 * colony);
  // Older colonies die back in the centre.
  orange *= 1.0 - 0.7 * smoothstep(0.45, 0.25, length(ld) / lr) * step(0.75, fract(L.id * 11.3));
  vec3 lc = C_LICHEN_O * (0.85 + 0.3 * txFbm(uv, vec2(256.0), 2, 0.5, 43));
  // Darker apothecia dots toward the centre.
  float apo = step(0.55, txFbm(uv, vec2(320.0), 1, 0.5, 44)) * smoothstep(0.7, 0.2, length(ld) / lr);
  lc = mix(lc, lc * vec3(0.75, 0.55, 0.35), apo);
  c = mix(c, lc, orange);
  // Black crusts and pale grey-green crustose dots.
  float black = smoothstep(0.32, 0.45, txFbm(uv, vec2(6.0), 5, 0.6, 45)) * (0.3 + 0.7 * exposed);
  c = mix(c, C_LICHEN_B, black * 0.8 * (1.0 - orange));
  TxCell D = txVoronoi(uv, vec2(40.0), 0.9, 46);
  float dot1 = (1.0 - smoothstep(0.7, 1.0, D.f1 / (0.2 + 0.3 * fract(D.id * 5.0)))) * step(D.id, 0.3);
  c = mix(c, C_CRUST * (0.9 + 0.2 * shade), dot1 * 0.8 * (1.0 - orange));
  rough = mix(rough, 0.88, max(orange, max(black, dot1)));
  // Specular: biotite cleavage flakes are the mirrors; a few fresh quartz
  // faces and feldspar cleavages flash too, plagioclase barely. Grime and
  // lichen kill the glints, so they cluster on fresh, exposed crystals
  // instead of glittering uniformly.
  float lich = max(orange, max(black * 0.8, dot1));
  float fresh = mix(0.45, 1.0, (1.0 - smoothstep(0.2, 0.8, weather)) * (0.5 + 0.5 * exposed));
  o.f0 = mix(cls == 3.0 ? 0.05 : 0.045, 0.03, max(lich, 0.5 * weather));
  o.sparkle = (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.35 : cls == 2.0 ? 0.15 : 0.08) * fresh * (1.0 - lich) * (1.0 - crack);
#else
  // Intertidal: wet rock, algae film in hollows and along flow paths, black
  // Verrucaria patches, barnacle clusters.
  float porous = 0.4;
  float hollow = txSat(0.5 - 10.0 * g.convex);
  // A soft green-brown film that collects in hollows and along runnels.
  float film = txSat(0.35 * hollow + 0.9 * flow + 0.45 * txFbm(uv, vec2(3.0), 5, 0.5, 51) + 0.15);
  film = smoothstep(0.25, 0.85, film);
  float fil = 0.75 + 0.5 * txFbm(uv, vec2(12.0, 96.0), 3, 0.5, 52);
  vec3 algaeC = mix(C_ALGAE, C_ALGAE * vec3(0.8, 1.05, 0.7), txSat(0.5 + txFbm(uv, vec2(6.0), 3, 0.5, 56)));
  c = mix(c, algaeC * fil, film * 0.8);
  // Verrucaria: thin tar-black crust, fuzzy-edged, on the drier exposed rock.
  float verr = smoothstep(0.2, 0.55, txFbm(uv, vec2(4.0), 6, 0.6, 53) + 0.3 * exposed) * (1.0 - film);
  c = mix(c, C_VERRUCARIA, verr * 0.75);
  // Barnacle clusters on exposed highs: white cones, dark opercula.
  float cluster = smoothstep(-0.2, 0.2, txFbm(uv, vec2(5.0), 4, 0.5, 54)) * smoothstep(0.05, 0.5, exposed) * (1.0 - film);
  TxCell B = txVoronoi(uv, vec2(80.0), 0.8, 55);
  float br = 0.3 + 0.18 * fract(B.id * 3.3);
  float bd = B.f1 / br;
  float barn = step(B.id, cluster) * (1.0 - smoothstep(0.85, 1.0, bd));
  vec3 bc = mix(C_BARNACLE * (0.85 + 0.2 * fract(B.id * 7.0)), C_ROCK_DARK * 0.35, smoothstep(0.42, 0.28, bd));
  c = mix(c, bc, barn);
  o.ao *= 1.0 - 0.35 * barn * smoothstep(0.42, 0.28, bd);
  float algae = film;
  // Wet darkening (as txWet in sample.glsl.js; not part of the bake toolkit).
  float wet = 1.0 - barn * 0.7;
  c *= mix(1.0, mix(0.85, 0.35, porous), wet);
  rough = mix(rough, mix(0.08, 0.35, porous), wet * 0.85);
  rough = mix(rough, 0.32, algae);
  rough = mix(rough, 0.7, barn);   // chalky shells
  // Water film as clearcoat: pooled and glassy in hollows and runnels, thin
  // and broken (rougher, partial) over exposed highs, almost gone on the
  // barnacle shells, which drain and dry first. Under water the mineral
  // interface reflects less (F0 ~0.02); a few glints survive where the film
  // is thin over fresh crystals.
  float pool = txSat(max(hollow, flow) * 1.2);
  o.coat = mix(0.65, 1.0, pool) * mix(1.0, 0.15, barn) * (1.0 - 0.25 * verr);
  o.coatRough = mix(mix(0.13, 0.03, pool), 0.06, algae * (1.0 - pool));
  o.f0 = 0.02;
  o.sparkle = 0.25 * (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.3 : 0.05) * (1.0 - pool) * (1.0 - film) * (1.0 - barn);
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,Iv={name:"granite",description:"Granodiorite: crystal speckle, joints, eroded rills and rounding, salt pits, orange and black lichen",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.02,curvRadius:.01,defines:{FLOW_GAIN:"1.0"},erosion:{scale:.5,iterations:60,dt:.08,relief:24,capacity:2},glint:{facets:.8,spread:.3,tolerance:.03,coverage:.3,f0:.05},glsl:Uv,variants:[{name:"granite-wet",description:"Intertidal granodiorite: wet, algae film, black Verrucaria, barnacles",defines:{WET:1}}]}});var Yh={};Jt(Yh,{default:()=>qv});var Vv,qv,Qh=Y(()=>{qt();ya();Vv=`
${lt}
#define C_STRAW ${le("#D6C79C")}
#define C_WEATHERED ${le("#9C8E72")}
const float N_BLADES = 8.0;

// Blade frame at uv: x across the blade in -1..1 (|x| > 1 outside), tip
// fade, blade index and its hash.
struct Blade { float x; float inside; float idx; vec3 h; float v; };
Blade blade(vec2 uv) {
  Blade b;
  b.idx = floor(uv.x * N_BLADES);
  b.h = txHash3(ivec2(int(b.idx), 3), 17);
  float lx = fract(uv.x * N_BLADES) - 0.5;                 // column units
  float v = uv.y;
  float vEnd = b.h.y < 0.3 ? 0.72 + 0.2 * b.h.z : 0.995;   // some tips broken off
  b.v = v / vEnd;
  float w0 = 0.26 + 0.1 * b.h.x;
  float taper = b.h.y < 0.3 ? 1.0 - 0.35 * b.v : pow(max(0.0, 1.0 - pow(b.v, 2.2)), 0.7);
  float w = w0 * taper * smoothstep(-0.02, 0.03, v);
  float bend = (b.h.z - 0.5) * 0.24;
  float xc = bend * v * v;
  b.x = (lx - xc) / max(w, 1e-4);
  float px = 1.0 / (uRes.x / N_BLADES);                     // one texel in column units
  b.inside = txSat((1.0 - abs(b.x)) * w / px + 0.5) * step(b.v, 1.0) * step(0.0, v);
  if (b.h.y < 0.3) b.inside *= txSat((1.0 - b.v) * vEnd * uRes.y * 0.5 + 0.5);
  return b;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Blade b = blade(uv);
  float ax = min(abs(b.x), 1.0);
  // Channelled blade: margins curl up, a groove along the midrib, fine veins.
  float h = 0.5 + 0.25 * ax * ax - 0.06 * (1.0 - smoothstep(0.0, 0.12, ax));
  h -= 0.03 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  return vec4(mix(0.5, h, b.inside), b.inside, 0.0, 0.0);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  Blade b = blade(uv);
  float id = b.idx;
  float v = clamp(b.v, 0.0, 1.0);
  float ax = min(abs(b.x), 1.0);
  vec3 base, mid, tip;
  // Physical albedo: dry blades ~0.25-0.4 luminance, green bases ~0.1.
  if (id < 4.0) { base = C_GRASS_TAN * 0.85; mid = C_GRASS_GOLD * 0.85; tip = C_STRAW * 0.65; }
  else if (id < 6.0) { base = C_GRASS_G1 * 0.42; mid = C_GRASS_G2 * 0.55; tip = C_GRASS_GOLD * 0.8; }
  else { base = C_WEATHERED * 0.95; mid = C_GRASS_TAN * 0.8; tip = C_WEATHERED; }
  vec3 c = v < 0.45 ? mix(base, mid, v / 0.45) : mix(mid, tip, (v - 0.45) / 0.55);
  c *= 0.9 + 0.2 * b.h.x;
  // Streaks along the blade, pale midrib, darker veins, a few fungal specks.
  c *= 1.0 + 0.12 * txFbm(vec2(b.x * 0.05 + id * 0.13, uv.y), vec2(8.0, 6.0), 2, 0.5, 21);
  c = mix(c, c * 1.25, 1.0 - smoothstep(0.0, 0.1, ax));
  c *= 1.0 - 0.12 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  TxCell sc = txVoronoi(uv, vec2(64.0, 160.0), 0.9, 23);
  float speck = step(sc.id, 0.1) * smoothstep(0.38, 0.22, sc.f1) * step(5.5, id);
  c = mix(c, c * 0.45, speck * 0.8);
  // Edges darker and drier.
  c *= 1.0 - 0.15 * smoothstep(0.7, 1.0, ax);
  o.albedo = c;
  o.rough = id >= 4.0 && id < 6.0 ? mix(0.5, 0.65, v) : 0.68;
  o.ao = b.inside;   // alpha (aoStrength 0)
  // Waxy cuticle: specular stretched across the blade by its parallel veins
  // (anisotropy along v, the blade's length) and a cuticle sheen, stronger on
  // the living green bases.
  float green = (id >= 4.0 && id < 6.0) ? 1.0 - v : 0.0;
  o.f0 = 0.04;
  o.aniso = vec2(0.0, 1.0);
  o.anisoStrength = 0.5 + 0.2 * green;
  o.sheen = 0.3 + 0.3 * green;
}
#endif
`,qv={name:"grass-blade",description:"Dry grass blade atlas: 8 blades (base v=0, tip v=1), veins, midrib; A.a = alpha",size:[.08,.5],res:[256,1024],heightScale:8e-4,aoRadius:5e-4,curvRadius:3e-4,aoStrength:0,tileable:!1,glsl:Vv,anisotropy:!0}});var Zh={};Jt(Zh,{default:()=>jv});var $v,jv,Jh=Y(()=>{qt();ya();$v=`
${lt}
#define C_LEAF_BASE ${le("#8E9A4C")}
#define C_GLAUCOUS ${le("#8A9C70")}
#define C_LEAF_LIGHT ${le("#9AB04C")}
#define C_DEAD ${le("#8C6E44")}
#define C_DEAD_D ${le("#5A4630")}
#define C_LITTER ${le("#3A3024")}
const float CELLS = 12.0;     // shoot tips per metre per layer
const int LAYERS = 4;
const float LAYER_DZ = 0.007; // m between layers (a narrow band keeps displacement usable)

// Top-most leaf at uv: (height m or -1, along-leaf 0..1, leaf hash, layer
// 0..1; dead leaves get layer -0.5). Also returns |across| / half-width.
vec4 iceLeaves(vec2 uv, out float across) {
  float best = -1.0, bx = 0.0, bh = 0.0, bl = -1.0;
  across = 1.0;
  for (int L = 0; L < LAYERS; L++) {
    vec2 a = uv * CELLS + txHash2(ivec2(L, 3), 5) * CELLS;
    ivec2 c = ivec2(floor(a));
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      ivec2 cc = c + ivec2(i, j);
      ivec2 wc = txWrap(cc, ivec2(int(CELLS)));
      vec3 h = txHash3(wc, 10 + L * 7);
      vec3 h2 = txHash3(wc, 11 + L * 7);
      vec2 node = vec2(cc) + 0.1 + 0.8 * h.xy;
      vec2 rel = (a - node) / CELLS * uSize.x;
      if (dot(rel, rel) > 0.01) continue;
      bool dead = L == 0 && h2.z < 0.55;
      // Shoots trail in runs: orientation follows a slowly varying field, with spread.
      vec2 nodeUv = (node - txHash2(ivec2(L, 3), 5) * CELLS) / CELLS;
      float ang = txFbm(nodeUv, vec2(3.0, 3.0), 2, 0.5, 70 + L) * 5.0 + (h.z - 0.5) * 2.4;
      // A shoot tip seen from above: an older pair and a younger, shorter,
      // more upright pair at right angles (decussate), splayed a little.
      for (int k = 0; k < 4; k++) {
        if (dead && k > 1) break;
        float young = k > 1 ? 1.0 : 0.0;
        float th = ang + float(k & 1) * (3.14159 + (h2.x - 0.5) * 0.9) + young * (1.5708 + (h2.z - 0.5) * 0.6);
        vec2 dir = vec2(cos(th), sin(th));
        // Projected (foreshortened) length: the leaves angle up 30-60 degrees.
        float Lk = (0.055 + 0.03 * fract(h2.y * 7.0 + float(k) * 0.37)) * (1.0 - 0.3 * young) * (dead ? 1.3 : 1.0);
        float W = (0.017 + 0.006 * fract(h2.y * 13.0 + float(k) * 0.61)) * (1.0 - 0.1 * young);
        if (dead) { W *= 0.8; }
        float s = dot(rel, dir);
        if (s <= 0.0 || s >= Lk) continue;
        float x = s / Lk;
        // Bend sideways along the leaf (curved fingers).
        float t = dot(rel, vec2(-dir.y, dir.x)) - (fract(h2.x * 5.0 + float(k) * 0.5) - 0.5) * 0.45 * Lk * x * x;
        float wd = 0.5 * W * pow(sin(3.14159 * min(x * 0.8 + 0.2, 1.0)), 0.3);
        float q = abs(t) / wd;
        if (q >= 1.0) continue;
        // Sharp keel with plump, slightly convex faces (about as thick as
        // wide); tips curve up. The leaf's own elevation eases off toward its
        // edges so overlaps step down gently instead of in cliffs.
        float thick = W * (dead ? 0.2 : 0.55) * (1.0 - pow(q, 1.6)) * (1.0 - pow(x, 5.0));
        float lift = float(L) * LAYER_DZ + 0.003 * h2.z + x * x * Lk * (dead ? 0.03 : 0.25 + 0.15 * young) + 0.004 * young;
        float z = lift * (0.6 + 0.4 * smoothstep(1.0, 0.45, q)) + thick;
        if (z > best) { best = z; bx = x; bh = fract(h.x * 17.0 + float(k) * 0.29); bl = dead ? -0.5 : float(L) / float(LAYERS - 1); across = q; }
      }
    }
  }
  return vec4(best, bx, bh, bl);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float q;
  vec4 lf = iceLeaves(uv, q);
  float ground = 0.003 * txFbm(uv, vec2(32.0, 32.0), 3, 0.5, 41);
  float h = lf.x < 0.0 ? ground : max(lf.x, ground);
  // aux: along-leaf position, leaf hash, layer (-1 litter, -0.5 dead leaf).
  return vec4(h / uHeightScale, lf.x < 0.0 ? 0.0 : lf.y, lf.z, lf.x < 0.0 ? -1.0 : lf.w);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float x = g.aux.x, lh = g.aux.y, layer = g.aux.z;
  // Sun-stressed patches flush red-bronze.
  float stress = smoothstep(0.2, 0.6, txFbm(uv, vec2(3.0, 3.0), 4, 0.5, 61));
  vec3 c;
  if (layer < -0.75) {
    c = C_LITTER * (0.6 + 0.5 * txSat(0.5 + txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 62)));
    o.rough = 0.95;
  } else if (layer < 0.0) {
    c = mix(C_DEAD, C_DEAD_D, lh) * 0.8 * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(200.0, 200.0), 2, 0.5, 63)));
    o.rough = 0.85;
  } else {
    // Fresh succulent leaves are dark (albedo luminance ~0.1); under a low
    // sun their brightness comes from the waxy cuticle (clearcoat), not albedo.
    vec3 body = mix(C_ICE_G * 0.62, C_LEAF_LIGHT * 0.3, 0.3 + 0.5 * lh);
    body = mix(body, C_GLAUCOUS * 0.4, 0.25 * fract(lh * 7.3));
    c = mix(C_LEAF_BASE * 0.42, body, smoothstep(0.0, 0.3, x));
    // Red tips, and the whole leaf reddening where stressed.
    float tip = smoothstep(0.78 - 0.25 * stress, 1.0, x) * (0.45 + 0.55 * fract(lh * 3.7));
    c = mix(c, mix(C_ICE_G * 0.6, C_ICE_R * 0.8, 0.6), stress * (0.3 + 0.4 * fract(lh * 11.1)));
    c = mix(c, C_ICE_R * 0.8, tip);
    c *= 0.9 + 0.2 * fract(lh * 29.0);
    // Lower layers sit in the canopy's shade: darker and yellower.
    c = mix(c * vec3(0.8, 0.85, 0.65), c, layer);
    o.rough = 0.5;
    o.coat = 0.45 + 0.2 * layer + 0.05 * fract(lh * 5.3);
    o.coatRough = 0.3 + 0.08 * fract(lh * 13.7);
    o.f0 = 0.04;
  }
  o.albedo = c;
  o.ao = layer < -0.75 ? 0.45 : mix(0.55, 1.0, txSat(layer));
}
#endif
`,jv={name:"iceplant",description:"Ice plant mat (Carpobrotus): overlapping triangular finger leaves, red tips and stressed patches, dead leaves and litter beneath",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.025,curvRadius:.004,glsl:$v}});var td={};Jt(td,{default:()=>Kv});var ed,Kv,ad=Y(()=>{ya();qt();ed=`
${lt}
#define C_KELP ${le("#4E3F1E")}
#define C_KELP_DARK ${le("#2C2414")}
#define C_KELP_EDGE ${le("#7A6A30")}
#define C_KELP_BLEACH ${le("#8E8256")}
#define C_SCUFF ${le("#8A7A58")}

float edgeDist(vec2 uv) { return min(uv.y, 1.0 - uv.y); }   // 0 at the blade edges

// Sand grains stuck to the surface: mask and grain id.
float stuckSand(vec2 uv, vec2 cells, float amount, out float id) {
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  id = c.id;
  float patchy = txSat(0.5 + txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 62));
  return step(c.id, amount * patchy) * smoothstep(0.42, 0.25, c.f1);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float sid;
#ifdef STIPE
  float stri = txFbm(uv, vec2(3.0, 40.0), 3, 0.5, 11) * 0.00012;
  float und = txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 12) * 0.0004;
  float sand = stuckSand(uv, vec2(600.0, 60.0), 0.025, sid);
  return vec4(0.5 + (stri + und + sand * 0.0005) / uHeightScale, sand, sid, 0.0);
#else
  float e = edgeDist(uv);
  float edgeF = 1.0 - smoothstep(0.0, 0.3, e);
  // Margins: soft, irregular ruffles that die out toward the middle.
  float ruffle = txFbm(uv, vec2(14.0, 2.0), 3, 0.5, 13) * edgeF * edgeF * 0.0035;
  // Bullate surface: low, irregular blisters (Voronoi domes, smoothed by a
  // warp) and fine longitudinal striation.
  TxCell bc = txVoronoi(txWarp(uv, vec2(8.0, 2.0), 0.02, 2, 16), vec2(36.0, 9.0), 0.9, 17);
  float blister = smoothstep(0.85, 0.1, bc.f1) * (0.5 + 0.5 * fract(bc.id * 7.3)) * 0.0006;
  float rib = txFbm(uv, vec2(3.0, 60.0), 3, 0.5, 14) * 0.00012;
  float bump = txFbm(uv, vec2(16.0, 4.0), 3, 0.5, 15) * 0.0003;
  float sand = stuckSand(uv, vec2(500.0, 125.0), 0.02, sid);
  return vec4(0.5 + (ruffle + blister + rib + bump + sand * 0.0005) / uHeightScale, sand, sid, edgeF);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float sand = g.aux.x, sid = g.aux.y;
  float tone = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21);
  vec3 sandC = C_SAND_DRY * (0.7 + 0.5 * fract(sid * 37.0));
#ifdef STIPE
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.5 + tone));
  c *= 1.0 + 0.12 * txFbm(uv, vec2(4.0, 30.0), 2, 0.5, 22);
  float scuff = smoothstep(0.45, 0.75, txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 23));
  c = mix(c, C_SCUFF, scuff * 0.3);
  float rough = mix(0.3, 0.5, scuff);
  c *= 1.3;            // dark brown, luminance ~0.05
  float dry = scuff * 0.5;
#else
  float edgeF = g.aux.z;
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.55 + 1.2 * tone));
  // Thinner, paler margins; streaks along the blade.
  c = mix(c, C_KELP_EDGE, edgeF * 0.6);
  c *= 1.0 + 0.15 * txFbm(uv, vec2(3.0, 20.0), 3, 0.5, 24);
  // Drying patches bleach to a pale straw colour and lose their gloss.
  float dry = smoothstep(0.4, 0.7, txFbm(uv, vec2(3.0, 1.0), 4, 0.5, 25) + 0.2 * edgeF);
  c = mix(c, C_KELP_BLEACH, dry * 0.55);
  float rough = mix(0.32, 0.62, dry);
#endif
  c = mix(c, sandC, sand);
  o.albedo = c;
  o.rough = mix(rough, 0.85, sand);
  // Wet kelp: a mucilage water film (clearcoat) over a striated surface whose
  // highlight stretches across the fibres (anisotropy along u, the blade's
  // length), plus a soft sheen; drying patches and stuck sand lose the film.
  o.f0 = 0.04;
  o.coat = mix(0.95, 0.25, dry) * (1.0 - sand);
  o.coatRough = mix(0.06, 0.2, dry);
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = mix(0.6, 0.3, dry) * (1.0 - sand);
  o.sheen = mix(0.35, 0.1, dry) * (1.0 - sand);
  o.sparkle = sand * 0.6;
}
#endif
`,Kv=[{name:"kelp",description:"Bull kelp blade strip: u along the blade, v across it (edges at v = 0/1); olive-brown, soft ruffled pale margins, bullate surface, drying patches",size:[1,.25],res:[1024,256],heightScale:.01,aoRadius:.006,curvRadius:.003,aoStrength:.6,glsl:ed,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}},{name:"kelp-stipe",description:"Bull kelp stipe strip: u along the stipe, v around it (0.1 m); glossy dark brown, striations, scuffs, sand",size:[1,.1],res:[1024,128],heightScale:.002,aoRadius:.002,curvRadius:.001,aoStrength:.5,defines:{STIPE:1},glsl:ed,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}}]});var od={};Jt(od,{default:()=>Yv});var Xv,Yv,sd=Y(()=>{qt();Bn();ya();Xv=`
${lt}
#define C_SILVER ${le("#BAB7B1")}
#define C_BROWN ${le("#9C8873")}
#define C_CHECK ${le("#2F2923")}
#define C_LICHEN_G ${le("#B2B8A2")}
#define C_LICHEN_Y ${le("#C9A23A")}
${yr}
const float RING_W = 0.0032;   // growth ring width, metres
const float N_CHECK_LINES = 100.0;

// Ring coordinate on the sawn face (whole numbers are ring boundaries).
float rings(vec2 uv) {
  float y = uSize.y / TX_TAU * sin(TX_TAU * (uv.y - 0.25)) + 0.006 * txFbm(uv, vec2(3.0, 4.0), 3, 0.5, 3);
  float d = 0.045 + 0.022 * sin(TX_TAU * (uv.x + 0.13)) + 0.012 * txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 4);
  float r = sqrt(y * y + d * d);
  return r / RING_W + 1.2 * txFbm(vec2(r * 8.0, 0.4), vec2(12.0, 1.0), 3, 0.5, 5);
}

float checkPsi(vec2 uv) {
  return uv.y * N_CHECK_LINES + txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 6) * 2.0;
}

// Crustose lichen colonies: lobed patches of varied size with an areolate
// (finely cracked) crust and a paler growing rim. Returns coverage; kind
// 0 = grey-green, 1 = yellow-orange; areole = crack lines inside the crust.
float lichen(vec2 uv, out float kind, out float rim, out float areole) {
  float cov = 0.0; kind = 0.0; rim = 0.0; areole = 0.0;
  vec2 cells = vec2(10.0, 5.0);
  vec2 cellM = uSize / cells;
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  float cl = txRemap(txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 62), -0.2, 0.4);
  if (c.id < 0.25 + 0.45 * cl) {
    float sz = fract(c.id * 53.3);
    float r = 0.006 + 0.026 * sz * sz;
      vec2 rel = c.toF1 * cellM;
    float lobes = 0.35 * txFbm(uv, vec2(24.0, 12.0), 2, 0.5, 63) + 0.15 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 68);
    float d = length(rel) / r + lobes;
    cov = smoothstep(1.0, 0.88, d);
    rim = smoothstep(0.65, 0.92, d) * cov;
    kind = step(0.78, fract(c.id * 91.7));
    TxCell a = txVoronoi(uv, vec2(260.0, 130.0), 0.9, 65);
    areole = (1.0 - smoothstep(0.04, 0.14, a.edge)) * cov * (1.0 - rim);
  }
  // Scattered small satellite colonies.
  TxCell s2 = txVoronoi(uv, vec2(40.0, 20.0), 0.9, 66);
  if (s2.id < 0.06 + 0.12 * cl) {
    float d = length(s2.toF1 * uSize / vec2(40.0, 20.0)) / (0.002 + 0.003 * fract(s2.id * 17.0)) + 0.3 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 67);
    float c2 = smoothstep(1.0, 0.85, d);
    if (c2 > cov) { kind = step(0.7, fract(s2.id * 33.1)); rim = 0.0; }
    cov = max(cov, c2);
  }
  return cov;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float R = rings(uv);
  float ph = fract(R);
  float late = smoothstep(0.6, 0.76, ph) * (1.0 - smoothstep(0.88, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 2), 11);
  // Weathering has eroded the earlywood; the latewood stands proud.
  float weather = txRemap(txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 21), -0.4, 0.4);
  float grain = (late * (0.5 + 0.5 * lh) - 0.45) * (0.0004 + 0.0008 * weather);
  float fib = txFbm(uv, vec2(8.0, 220.0), 3, 0.55, 31) * 0.00012;
  // Faint saw marks across the face.
  float saw = sin(TX_TAU * (uv.x * 260.0 + 0.6 * txFbm(uv, vec2(2.0, 2.0), 2, 0.5, 32))) * 0.00004 * (1.0 - weather);
  float und = txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 41) * 0.0006;
  float ck = 0.0;
  float psi = checkPsi(uv);
  float d = txChecks(uv, psi, N_CHECK_LINES, 2.0, 10.0, 0.4, 0.0045, 0.006, 71, ck);
  d = max(d, txChecks(uv, psi, N_CHECK_LINES, 7.0, 4.0, 0.3, 0.001, 0.0015, 72, ck));
  float kind, rim, areole;
  float lc = lichen(uv, kind, rim, areole);
  float h = grain + fib + saw + und - d;
  h = mix(h, max(h, 0.0) + 0.0003 + 0.00012 * txFbm(uv, vec2(120.0, 60.0), 2, 0.5, 64) - 0.00015 * areole, lc);
  return vec4(0.5 + h / uHeightScale, ck, lc, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, lc = g.aux.y, late = g.aux.z;
  float tone = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 51);
  float streak = txFbm(vec2(uv.x, checkPsi(uv) / N_CHECK_LINES), vec2(3.0, 30.0), 3, 0.5, 52);
  // Silvered surface; brown survives in the eroded earlywood and patches.
  float exposed = txSat(0.5 + g.convex * 3.0);
  vec3 c = mix(C_BROWN, C_SILVER, txSat(0.65 + 0.35 * exposed + 0.6 * tone));
  c *= (1.0 + 0.12 * streak) * mix(1.03, 0.8, late);
  // Water-stain darkening in places, as on posts in the fog belt.
  c *= 1.0 - 0.18 * smoothstep(0.1, 0.5, txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 53));
  c = mix(c, C_CHECK, ck * 0.85);
  float kind, rim, areole;
  lichen(uv, kind, rim, areole);
  vec3 lic = kind > 0.5 ? C_LICHEN_Y : C_LICHEN_G;
  lic *= (0.8 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 30.0), 2, 0.5, 54))) * (1.0 + 0.12 * rim) * (1.0 - 0.35 * areole);
  c = mix(c, lic, lc);
  o.albedo = c;
  o.rough = mix(0.86, 0.76, late * exposed);
  o.rough = mix(o.rough, 0.95, max(ck, lc));
  o.ao = 1.0 - 0.55 * ck;
  // Specular: a weak sheen along the sawn grain (u), strongest on the
  // weathered-proud latewood; lichen crust is matte, low F0 and isotropic.
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = (0.12 + 0.25 * late * exposed) * (1.0 - ck) * (1.0 - lc);
  o.sheen = 0.12 * late * (1.0 - lc);
  o.f0 = mix(0.04, 0.03, lc);
  o.sparkle = 0.0;
}
#endif
`,Yv={name:"post",description:"Weathered sawn post: flat-sawn cathedral grain, silvering, checks, crustose lichen, faint saw marks",size:[1,.5],res:[1024,512],heightScale:.008,aoRadius:.006,curvRadius:.002,anisotropy:!0,glsl:Xv}});var rd={};Jt(rd,{default:()=>Zv});var Qv,Zv,nd=Y(()=>{qt();ya();Qv=`
${lt}
#define C_RED ${le("#8E5A43")}
#define C_RED_LIGHT ${le("#9E6849")}
#define C_SILVER ${le("#B6AFA6")}
#define C_FURROW ${le("#3E2A20")}

// Braided ridges: furrows run along grain lines psi = const that wander
// toward and away from each other; each furrow fades in and out along its
// length, and where it fades the two ridges beside it merge. Returns the
// furrow depth factor (0 on ridge crowns, 1 at a furrow's bottom).
const float N_FURROWS = 18.0;
float furrowField(vec2 uv, out float psi) {
  psi = uv.y * N_FURROWS + txFbm(uv, vec2(2.0, 6.0), 4, 0.5, 11) * 1.4 + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 12) * 1.5;
  float k = floor(psi + 0.5);
  float d = abs(psi - k);
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 0), 13);
  float presence = smoothstep(-0.45, -0.05, txPerlin(vec2(uv.x, (k + 0.5) / N_FURROWS), vec2(2.0, N_FURROWS), 14) + 0.2 * h.x);
  float wf = 0.18 + 0.2 * h.y;
  return presence * pow(txSat(1.0 - d / wf), 1.3);
}

// Per-ridge wear along the ridge (ridges lie between furrows, index
// floor(psi)): x = abraded (crown worn smooth and flat), y = broken (crown
// chipped away in steps), z = fraying (strands lifting).
vec3 ridgeWearAt(vec2 uv, float k) {
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 1), 15);
  vec2 q = vec2(uv.x, (k + 0.5) / N_FURROWS);
  float abr = smoothstep(-0.1, 0.35, txPerlin(q, vec2(3.0, N_FURROWS), 16) + 0.3 * (h.x - 0.5));
  float brk = smoothstep(0.1, 0.4, txPerlin(q, vec2(9.0, N_FURROWS), 17)) * step(0.45, h.y);
  float fray = smoothstep(0.0, 0.4, txPerlin(q, vec2(4.0, N_FURROWS), 18)) * (1.0 - abr) * step(0.35, h.z);
  return vec3(abr, brk, fray);
}
// Blended across neighbouring ridges, so merged ridges show no step.
vec3 ridgeWear(vec2 uv, float psi) {
  float t = psi - 0.5, k = floor(t);
  return mix(ridgeWearAt(uv, k), ridgeWearAt(uv, k + 1.0), smoothstep(0.0, 1.0, t - k));
}

// Strands of fibre: thin raised strings along u, with lifted loose ends.
float strands(vec2 uv, float fray, out float lift) {
  const float N = 260.0;
  float v = uv.y * N + txFbm(uv, vec2(3.0, 6.0), 3, 0.5, 41) * 6.0 + txFbm(uv, vec2(8.0, 30.0), 2, 0.5, 42) * 1.2;
  float line = floor(v), ph = v - line;
  vec3 h = txHash3(ivec2(int(mod(line, N)), 0), 43);
  float s = smoothstep(0.5, 0.0, abs(ph - 0.5) / (0.25 + 0.3 * h.x));
  // Each strand comes and goes along its length; some lift free of the bark.
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N), vec2(6.0, N), 44);
  lift = smoothstep(0.35, 0.7, along) * step(0.7 - 0.45 * fray, h.y);
  return s * (0.4 + 0.6 * h.z) * smoothstep(-0.3, 0.3, along);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi;
  float f = furrowField(uv, psi);
  float ridge = 1.0 - f;
  // Deep furrows between broad, slightly crowned ridges.
  float crown = 1.0 - pow(abs(fract(psi) - 0.5) * 2.0, 2.0);
  vec3 wear = ridgeWear(uv, psi);
  float h = 0.016 * (1.0 - f) + 0.003 * crown * (1.0 - 0.7 * wear.x);
  // Abraded crowns are planed flat; broken ones chipped down in steps.
  h = mix(h, min(h, 0.016), wear.x * 0.8);
  h -= 0.004 * wear.y * crown;
  // Long, thin secondary fissures on the ridges (Voronoi borders of cells
  // stretched ~20:1 along the grain).
  vec2 w = txWarp(uv, vec2(2.0, 8.0), 0.012, 3, 25);
  TxCell c2 = txVoronoiEdge(w, vec2(4.0, 40.0), 0.95, 21);
  float e2 = c2.edge * uSize.y / 40.0;
  h -= 0.004 * exp(-e2 / 0.0012) * ridge;
  // Fibrous surface: fine stretched noise and raised strands.
  float lift;
  float st = strands(uv, wear.z, lift);
  h += (0.0022 * st * ridge + 0.0025 * lift * st) * (1.0 - 0.75 * wear.x);
  h += txFbm(uv, vec2(6.0, 220.0), 3, 0.6, 31) * 0.0011 * (0.4 + 0.6 * ridge) * (1.0 - 0.6 * wear.x);
  h += txFbm(uv, vec2(2.0, 3.0), 3, 0.5, 32) * 0.003;
  return vec4(0.12 + h / uHeightScale, ridge, st, lift);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ridge = g.aux.x, st = g.aux.y, lift = g.aux.z;
  float tone = txFbm(uv, vec2(3.0, 4.0), 4, 0.5, 51);
  vec3 red = mix(C_RED, C_RED_LIGHT, txSat(0.5 + tone * 1.4));
  red *= 0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(8.0, 160.0), 2, 0.5, 52));
  // Weathering: exposed ridges and the tops of strands silver over.
  float psi;
  furrowField(uv, psi);
  vec3 wear = ridgeWear(uv, psi);
  // Weathering: the exposed ridges are silver-grey like the driftwood;
  // abraded crowns are paler and smoother, broken ones show fresher red.
  float exposed = txSat(smoothstep(0.35, 0.8, ridge) * (0.75 + 0.5 * txSat(0.5 + g.convex * 2.0)) + 0.2 * tone);
  exposed *= 1.0 - 0.35 * wear.y;
  vec3 silver = C_SILVER * (0.82 + 0.25 * st + 0.12 * wear.x) * (1.0 + 0.12 * txFbm(uv, vec2(3.0, 24.0), 3, 0.5, 55));
  vec3 c = mix(red, silver, exposed * 0.95);
  // Furrows: dark, with soil and sand packed in.
  float furrow = 1.0 - smoothstep(0.15, 0.6, ridge);
  // Furrow walls keep the fresh red-brown; the bottoms are dark.
  float wall = smoothstep(0.1, 0.45, furrow) * (1.0 - smoothstep(0.75, 1.0, furrow));
  c = mix(c, red * 1.05, wall * 0.7);
  c = mix(c, C_FURROW, smoothstep(0.6, 1.0, furrow) * 0.7);
  float soilN = txFbm(uv, vec2(5.0, 10.0), 3, 0.5, 53);
  float soil = smoothstep(0.45, 0.95, furrow) * smoothstep(-0.25, 0.2, soilN);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(240.0, 120.0), 2, 0.6, 54));
  c = mix(c, mix(C_DIRT * 0.65, C_SAND_DRY * 0.9, smoothstep(-0.1, 0.3, soilN)) * (0.7 + 0.5 * grains), soil * 0.8);
  // Fraying strands: grey on top, a little red where they lift free.
  c = mix(c, mix(silver * 1.08, C_RED_LIGHT, 0.35), lift * st * 0.5);
  o.albedo = c;
  o.rough = mix(0.84, 0.94, max(furrow, soil)) - 0.08 * lift * st;
  o.ao = 1.0 - 0.35 * furrow;
  // Specular: fibrous, so anisotropic along the fibres (tangent to the
  // furrow streamlines psi = const); lifted strands carry a sheen; sand in
  // the furrows glints a little.
  vec2 e = vec2(1.0 / uRes.x, 0.0), e2 = vec2(0.0, 1.0 / uRes.y);
  float p1, p2, p3, p4;
  furrowField(uv + e, p1); furrowField(uv - e, p2); furrowField(uv + e2, p3); furrowField(uv - e2, p4);
  vec2 gp = vec2(p1 - p2, p3 - p4) / uSize;
  o.aniso = normalize(vec2(gp.y, -gp.x) * sign(gp.y + 1e-6));
  o.anisoStrength = (0.2 + 0.4 * ridge) * (1.0 - soil);
  o.sheen = txSat(0.6 * lift * st + 0.1 * st * ridge);
  o.f0 = 0.04;
  o.sparkle = soil * smoothstep(-0.1, 0.3, soilN) * 0.4;
}
#endif
`,Zv={name:"redwood-root",description:"Redwood root wad / bark remnant: braided fibrous ridges weathered silver-grey, red-brown on furrow walls, abraded, broken and fraying crowns, sand in furrows",size:[1,.5],res:[1024,512],heightScale:.025,aoRadius:.012,curvRadius:.004,anisotropy:!0,glint:{coverage:.25},glsl:Qv}});var ld={};Jt(ld,{default:()=>Jv});var id,Jv,cd=Y(()=>{qt();ya();id=`
${lt}
#define C_QUARTZ ${le("#D2C29E")}
#define C_QUARTZ_IRON ${le("#C09A6A")}
#define C_FELD_PINK ${le("#DCC0A8")}
#define C_FELD_WHITE ${le("#E2DCCC")}
#define C_LITHIC ${le("#8E877C")}
#define C_MAGNETITE ${le("#2A2826")}
#define C_GARNET ${le("#8A3A34")}

struct Grain { float h; float id; };
// One grain population: rounded domes centred on the Voronoi feature points,
// pinched apart where cells touch. h is 0 in the gaps.
Grain grainLayer(vec2 uv, vec2 cells, int seed) {
  TxCell c = txVoronoi(uv, cells, 0.9, seed);
  float sz = 0.7 + 0.6 * fract(c.id * 17.31);
  float d = c.f1 / (0.62 * sz);
  float dome = sqrt(txSat(1.0 - d * d)) * smoothstep(0.0, 0.1, c.edge);
  Grain g;
  g.h = dome * sz * (0.75 + 0.5 * fract(c.id * 91.7));
  g.id = c.id;
  return g;
}

Grain sandGrains(vec2 uv) {
#ifdef RIPPLE
  return grainLayer(uv, vec2(420.0), 11);
#else
  Grain a = grainLayer(uv, vec2(170.0), 11);
  Grain b = grainLayer(uv, vec2(390.0), 12);
  b.h *= 0.5;
  b.id = fract(b.id + 0.37);
  if (a.h >= b.h) return a;
  return b;
#endif
}

#ifdef RIPPLE
const float N_RIPPLE = 11.0;
// Ripple phase: crests are lines of constant phase, gently meandering, with
// pairs of dislocations (opposite winding) that insert a short extra crest
// between two Y-junctions. Each pair's branch cut is the segment between its
// two defects (a one-cycle jump, invisible); the pair fades out inside a
// window well clear of that segment, so the phase stays periodic.
float ripplePhase(vec2 uv) {
  float ph = uv.y * N_RIPPLE + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 21) * 0.9
           + txFbm(uv, vec2(4.0, 6.0), 2, 0.5, 22) * 0.12;
  vec2 gc = vec2(2.0, 3.0);
  ivec2 c = ivec2(floor(uv * gc));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 31);
    if (h.x > 0.75) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 32);
    vec2 p = uv - (vec2(cc) + 0.35 + 0.3 * h.yz) / gc;
    float ang = (h2.x - 0.5) * 0.5;
    vec2 dir = vec2(cos(ang), sin(ang));
    float sep = 0.14 + 0.14 * h2.y;
    vec2 pa = p + 0.5 * sep * dir, pb = p - 0.5 * sep * dir;
    float ta = atan(dir.x * pa.y - dir.y * pa.x, -dot(dir, pa));
    float tb = atan(dir.x * pb.y - dir.y * pb.x, -dot(dir, pb));
    float w = 1.0 - smoothstep(0.16, 0.3, length(p * vec2(1.0, 1.6)));
    ph += (h.x < 0.37 ? 1.0 : -1.0) * w * (ta - tb) / TX_TAU;
  }
  return ph;
}
// Peaked crest, broad trough; returns 1 at the crest, 0 in the trough.
float rippleProfile(float ph) {
  float t = fract(ph);
  float x = t < 0.58 ? (0.58 - t) / 0.58 : (t - 0.58) / 0.42;
  return pow(1.0 - x, 1.7);
}
#endif

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Grain g = sandGrains(uv);
#ifdef RIPPLE
  float ph = ripplePhase(uv);
  float amp = 0.75 + 0.35 * txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 23);
  float r = rippleProfile(ph) * amp;
  float hm = 0.0085 * r + 0.0007 * g.h;
  return vec4(0.2 + hm / uHeightScale, g.id, r, 0.0);
#else
  float hm = 0.0011 * g.h;
  return vec4(0.15 + hm / uHeightScale, g.id, g.h, 0.0);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
// Mineral by grain id, with its roughness, F0 and glint (sparkle) density:
// clear quartz faces and feldspar cleavage planes glint, magnetite is
// near-metallic (high F0, kept <= 0.08), garnet n ~1.75, lithics dull.
struct Min { vec3 c; float rough; float f0; float sparkle; };
Min mineral(float id, float heavy) {
  float v = fract(id * 53.7);
  Min m; m.rough = 0.6; m.f0 = 0.045; m.sparkle = 0.0;
  if (id < heavy) {
    if (id < heavy * 0.85) { m.c = C_MAGNETITE; m.rough = 0.35; m.f0 = 0.075; m.sparkle = 0.7; }
    else { m.c = C_GARNET; m.rough = 0.3; m.f0 = 0.07; m.sparkle = 0.6; }
  }
  else if (id < 0.47) { m.c = C_QUARTZ; m.rough = 0.4; m.sparkle = 0.9; }
  else if (id < 0.58) { m.c = C_QUARTZ_IRON; m.rough = 0.5; m.sparkle = 0.4; }
  else if (id < 0.72) { m.c = C_FELD_PINK; m.rough = 0.55; m.sparkle = 0.75; }
  else if (id < 0.84) { m.c = C_FELD_WHITE; m.rough = 0.55; m.sparkle = 0.75; }
  else { m.c = C_LITHIC * (0.7 + 0.5 * v); m.rough = 0.75; m.f0 = 0.04; m.sparkle = 0.15; }
  m.c *= 0.82 + 0.3 * v;
  return m;
}
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float id = g.aux.x;
#ifdef RIPPLE
  // Heavy minerals settle in the troughs, in streaky laminae.
  float trough = 1.0 - g.aux.y;
  float streak = txSat(0.5 + txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 41));
  float heavy = 0.04 + 0.5 * smoothstep(0.55, 0.95, trough) * streak;
  float grainH = 1.0;
#else
  float heavy = 0.065;
  float grainH = g.aux.y;
#endif
  Min m = mineral(id, heavy);
  vec3 c = m.c;
  // Gaps between grains: darker (finer grains and shadowed pores), no glints.
  float gap = 1.0 - smoothstep(0.0, 0.25, grainH);
  c = mix(c, c * 0.55, gap * 0.6);
#ifdef RIPPLE
  // At this scale a texel spans a grain or two: soften the speckle.
  c = mix(c, C_SAND_DRY * 0.82, 0.3);
#endif
  // Dry coarse granitic sand: mean luminance ~0.4 (linear).
  o.albedo = c * vec3(0.92, 0.9, 0.82);
  o.rough = mix(m.rough, 0.92, gap * 0.7);
  o.f0 = m.f0;
  o.sparkle = m.sparkle * (1.0 - gap);
}
#endif
`,Jv=[{name:"sand",description:"Coarse granitic sand grains 0.5-2 mm: quartz, feldspar, lithics, magnetite and garnet flecks",size:[.25,.25],res:[1024,1024],heightScale:.0015,aoRadius:.0012,curvRadius:4e-4,aoStrength:.8,glsl:id,glint:{facets:.12,spread:.35,tolerance:.03,coverage:.3,f0:.045}},{name:"sand-ripple",description:"Coarse sand on wave ripples (~9 cm), bifurcating crests, heavy minerals in the troughs; v across the crests",size:[1,1],res:[1024,1024],heightScale:.012,aoRadius:.012,curvRadius:.004,aoStrength:.7,defines:{RIPPLE:1},glsl:id,glint:{facets:.35,spread:.35,tolerance:.03,coverage:.3,f0:.045}}]});var e1,bl=Y(()=>{e1=v0({"./asphalt.js":()=>Promise.resolve().then(()=>(Oh(),Bh)),"./bluff.js":()=>Promise.resolve().then(()=>(wl(),Uh)),"./driftwood.js":()=>Promise.resolve().then(()=>(qh(),Vh)),"./driftwoodEnd.js":()=>Promise.resolve().then(()=>(jh(),$h)),"./granite.js":()=>Promise.resolve().then(()=>(Xh(),Kh)),"./grass.js":()=>Promise.resolve().then(()=>(Qh(),Yh)),"./iceplant.js":()=>Promise.resolve().then(()=>(Jh(),Zh)),"./index.js":()=>yl().then(()=>hd),"./kelp.js":()=>Promise.resolve().then(()=>(ad(),td)),"./post.js":()=>Promise.resolve().then(()=>(sd(),od)),"./redwoodRoot.js":()=>Promise.resolve().then(()=>(nd(),rd)),"./sand.js":()=>Promise.resolve().then(()=>(cd(),ld)),"./util.js":()=>Promise.resolve().then(()=>(ya(),Gh)),"./wood.glsl.js":()=>Promise.resolve().then(()=>(Bn(),Ih))})});var hd={};Jt(hd,{SET_DEFS:()=>Hs,SET_LOAD_ERRORS:()=>dd});var Sl,t1,dd,Hs,yl=Y(async()=>{bl();Sl=["driftwood","driftwoodEnd","redwoodRoot","post","granite","bluff","iceplant","sand","asphalt","kelp","grass"],t1=await Promise.allSettled(Sl.map(t=>e1(`./${t}.js`))),dd=[],Hs=t1.flatMap((t,e)=>t.status==="fulfilled"?[t.value.default].flat():(dd.push({file:`${Sl[e]}.js`,error:String(t.reason)}),console.error(`texture set module ${Sl[e]}.js failed to load; its sets are skipped:`,t.reason),[]))});function On(t,e){return e?t.replace(/\bsampler2D (\w+)/g,"sampler2DArray $1, float $1Layer").replace(/\btexture(|Grad|Lod)\(@(\w+), /g,"txTex$1($2, $2Layer, ").replace(/@(\w+)/g,"$1, $1Layer"):t.replace(/@(\w+)/g,"$1")}var a1,fd,o1,ud,pd,s1,El,ts,_l=Y(()=>{a1=`
#ifndef TX_SAMPLE_CORE
#define TX_SAMPLE_CORE
struct TxSample {
  vec3 albedo; float ao; vec3 n; float rough; float height;
  float f0; float sparkle; float coat; float coatRough; vec2 anisoDir; float aniso; float sheen;
};
TxSample txDecode(vec4 a, vec4 b) {
  TxSample s;
  s.albedo = a.rgb; s.ao = a.a;
  vec2 nxy = b.rg * 2.0 - 1.0;
  s.n = vec3(nxy, sqrt(max(0.0, 1.0 - dot(nxy, nxy))));
  s.rough = b.b; s.height = b.a;
  s.f0 = 0.04; s.sparkle = 0.0; s.coat = 0.0; s.coatRough = 0.1;
  s.anisoDir = vec2(1.0, 0.0); s.aniso = 0.0; s.sheen = 0.0;
  return s;
}
void txAddC(inout TxSample s, vec4 c) { s.coat = c.r; s.coatRough = c.g; s.sparkle = c.b; s.f0 = 0.08 * c.a; }
void txAddD(inout TxSample s, vec4 d) {
  vec2 v = d.rg * 2.0 - 1.0;
  float l = length(v);
  s.anisoDir = l > 1e-3 ? v / l : vec2(1.0, 0.0);
  s.aniso = d.b; s.sheen = d.a;
}

float txSeedHash(float s) { return fract(sin(s * 12.9898 + 4.1414) * 43758.5453); }
float txSeedFromMatrix(mat4 m) { return fract(dot(m[3].xyz, vec3(0.1031, 0.1030, 0.0973)) * 17.0 + dot(m[0].xyz, vec3(3.3, 1.7, 2.9))); }

struct TxXform { mat2 rot; vec2 off; };
TxXform txInstanceXform(float seed, int mode) {
  TxXform x;
  float h0 = txSeedHash(seed), h1 = txSeedHash(seed + 17.31), h2 = txSeedHash(seed + 41.7);
  x.off = vec2(h0, h1);
  float a = 0.0;
  if (mode == 1) a = h2 < 0.5 ? 0.0 : 3.14159265;
  else if (mode == 2) a = floor(h2 * 4.0) * 1.5707963;
  else if (mode == 3) a = h2 * 6.2831853;
  float c = cos(a), s = sin(a);
  x.rot = mat2(c, s, -s, c);
  return x;
}
// The dominant triplanar projection: its uv and its right-handed tangent
// frame (T, B, axis), for effects that need one coherent parameterisation
// (glints).
vec2 txTriplanarDominant(vec3 p, vec3 N, float tile, out mat3 frame) {
  vec3 a = abs(N), q = p / tile;
  if (a.x >= a.y && a.x >= a.z) { float sg = N.x < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(0.0, 0.0, -sg), vec3(0.0, 1.0, 0.0), vec3(sg, 0.0, 0.0)); return vec2(-sg * q.z, q.y); }
  if (a.y >= a.z) { float sg = N.y < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sg), vec3(0.0, sg, 0.0)); return vec2(q.x, -sg * q.z); }
  float sg = N.z < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(sg, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, sg)); return vec2(sg * q.x, q.y);
}

// ---- Glints ------------------------------------------------------------
// A population of small mirror-like facets (mica flakes, quartz faces, salt
// crystals, wet grains) with Beckmann-distributed slopes of spread
// glint.y. A facet sends the sun to the eye when its slope lies within
// glint.z (sun disc + facet flatness) of the slope that maps L to V.
// The surface is divided into cells about one pixel footprint in size (2^l
// texels, l from the uv derivatives, blended between two levels); each cell
// holds sparkle x glint.x x cellArea facets, and the number aligned with the
// half vector is drawn from its binomial law (Poisson / normal approximation)
// with a hash of the cell and of the half vector's slope cell (bilinearly
// blended so glints fade rather than pop as the sun or eye moves). The count
// divided by its expectation is the glint NDF over the expected one: up close
// single facets flash; as the footprint covers more facets the estimate's
// variance falls as 1/N and it converges to the smooth Beckmann lobe, so there
// is no shimmer at distance. The sparkle density comes from C's mip at the
// cell level, i.e. averaged over the cell.
uvec4 txPcg4(uvec4 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  v ^= v >> 16u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  return v;
}
float txGlintCount(float N, float p, vec2 u) {
  float m = N * p;
  if (m < 8.0) {
    float P = exp(-m), F = P, k = 0.0;
    for (int i = 0; i < 24; i++) { if (u.x <= F) break; k += 1.0; P *= m / k; F += P; }
    return k;
  }
  float g = sqrt(-2.0 * log(max(u.x, 1e-7))) * cos(6.2831853 * u.y);
  return max(0.0, m + sqrt(m * (1.0 - p)) * g);
}

vec2 txApply(TxXform x, vec2 uv) { return x.rot * uv + x.off; }
vec3 txUnrotate(TxXform x, vec3 n) { return vec3(transpose(x.rot) * n.xy, n.z); }

// Wet surfaces (after Lagarde 2013): porous materials darken as water fills
// the pores, and a water film lowers roughness.
void txWet(inout vec3 albedo, inout float rough, float wet, float porosity) {
  albedo *= mix(1.0, mix(0.85, 0.35, porosity), wet);
  rough = mix(rough, mix(0.08, 0.35, porosity), wet * 0.85);
}

// One map read, from a sampler2D or from a layer of a sampler2DArray.
vec4 txTex(sampler2D T, vec2 uv) { return texture(T, uv); }
vec4 txTexGrad(sampler2D T, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, uv, dx, dy); }
vec4 txTexLod(sampler2D T, vec2 uv, float lod) { return textureLod(T, uv, lod); }
vec4 txTex(sampler2DArray T, float layer, vec2 uv) { return texture(T, vec3(uv, layer)); }
vec4 txTexGrad(sampler2DArray T, float layer, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, vec3(uv, layer), dx, dy); }
vec4 txTexLod(sampler2DArray T, float layer, vec2 uv, float lod) { return textureLod(T, vec3(uv, layer), lod); }
`,fd=`
TxSample txSample(sampler2D A, sampler2D B, vec2 uv) { return txDecode(texture(@A, uv), texture(@B, uv)); }

TxSample txSampleGrad(sampler2D A, sampler2D B, vec2 uv, vec2 dx, vec2 dy) {
  return txDecode(textureGrad(@A, uv, dx, dy), textureGrad(@B, uv, dx, dy));
}
vec4 txTriplanarTex(sampler2D T, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  return texture(@T, vec2(-sg.x * q.z, q.y)) * w.x + texture(@T, vec2(q.x, -sg.y * q.z)) * w.y + texture(@T, vec2(sg.z * q.x, q.y)) * w.z;
}
// glint = (facets per texel at sparkle 1, slope spread, slope tolerance, unused).
float txGlintD(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, vec3 Hts, vec4 glint) {
  if (Hts.z <= 0.05) return 0.0;
  vec2 px = dx * res, py = dy * res;
  float area = max(abs(px.x * py.y - px.y * py.x), 1e-10);
  float l = clamp(0.5 * log2(area), -4.0, 10.0);
#ifdef TX_GLINT_NAIVE
  l = 0.0;   // test control: fixed texel-sized cells, no footprint filtering
#endif
  float l0 = floor(l), t = l - l0;
  vec2 slope = -Hts.xy / Hts.z;
  float a2 = glint.y * glint.y, rc = glint.z, disc = 3.14159265 * rc * rc;
  float p = min(exp(-dot(slope, slope) / a2) / (3.14159265 * a2) * disc, 1.0);
  vec2 q = slope / rc - 0.5;
  vec2 qi = floor(q), qf = q - qi;
  qf = qf * qf * (3.0 - 2.0 * qf);
  float D = 0.0;
  for (int i = 0; i < 2; i++) {
    float li = l0 + float(i);
    float sz = exp2(li);
    ivec2 cells = ivec2(max(floor(res / sz + 0.5), 1.0));
    ivec2 c = (ivec2(floor(uv * vec2(cells))) + cells * 8192) % cells;   // % is undefined for negatives
    float dens = textureLod(@C, uv, max(li, 0.0)).b;
    float N = dens * glint.x * sz * sz;
    if (N < 1e-5) continue;
    float cnt = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2 o = vec2(float(k & 1), float(k >> 1));
      ivec2 sq = ivec2(qi + o) + 32768;
      uvec4 h = txPcg4(uvec4(uvec2(c), uint(sq.x) ^ (uint(int(li) + 16) << 20), uint(sq.y)));
      vec2 u = vec2(h.xy) * (1.0 / 4294967296.0);
      vec2 w = mix(1.0 - qf, qf, o);
      cnt += w.x * w.y * txGlintCount(N, p, u);
    }
    // count / (facets x disc) estimates the slope density; x sparkle density.
    D += (i == 0 ? 1.0 - t : t) * dens * cnt / (N * disc);
  }
  float z2 = Hts.z * Hts.z;
  return D / (z2 * z2);
}
// Radiance factor of the glints for one light: multiply by the light colour
// (three's directLight.color, shadow already applied). tbn: orthonormal
// frame (T, B, N) in the space of L and V; coverage: share of the surface the
// glint facets cover at sparkle 1; f0g: their F0. Clamped against fireflies.
vec3 txGlint(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, mat3 tbn, vec3 L, vec3 V, vec4 glint, float coverage, float f0g) {
  vec3 N = tbn[2];
  float NL = dot(N, L), NV = dot(N, V);
  if (NL <= 0.0 || NV <= 0.0) return vec3(0.0);
  vec3 H = normalize(L + V);
  vec3 Hts = vec3(dot(H, tbn[0]), dot(H, tbn[1]), dot(H, N));
  float D = txGlintD(@C, uv, dx, dy, res, Hts, glint);
  float F = f0g + (1.0 - f0g) * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  return vec3(min(coverage * F * D / (4.0 * max(NV, 0.2)), 40.0));
}
TxSample txSampleInstanced(sampler2D A, sampler2D B, vec2 uv, float seed, int mode) {
  TxXform x = txInstanceXform(seed, mode);
  TxSample s = txSample(@A, @B, txApply(x, uv));
  s.n = txUnrotate(x, s.n);
  return s;
}
// Triplanar with per-axis tangent frames chosen right-handed about the face
// normal, so bumps light the same way on every side; normals blend by adding
// each projection's tangent offset to the geometric normal (UDN).
TxSample txTriplanar(sampler2D A, sampler2D B, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  TxSample sx = txSample(@A, @B, vec2(-sg.x * q.z, q.y));
  TxSample sy = txSample(@A, @B, vec2(q.x, -sg.y * q.z));
  TxSample sz = txSample(@A, @B, vec2(sg.z * q.x, q.y));
  TxSample o;
  o.albedo = sx.albedo * w.x + sy.albedo * w.y + sz.albedo * w.z;
  o.ao = sx.ao * w.x + sy.ao * w.y + sz.ao * w.z;
  o.rough = sx.rough * w.x + sy.rough * w.y + sz.rough * w.z;
  o.height = sx.height * w.x + sy.height * w.y + sz.height * w.z;
  vec3 tx = vec3(0.0, 0.0, -sg.x) * sx.n.x + vec3(0.0, 1.0, 0.0) * sx.n.y;
  vec3 ty = vec3(1.0, 0.0, 0.0) * sy.n.x + vec3(0.0, 0.0, -sg.y) * sy.n.y;
  vec3 tz = vec3(sg.z, 0.0, 0.0) * sz.n.x + vec3(0.0, 1.0, 0.0) * sz.n.y;
  o.n = normalize(N + tx * w.x + ty * w.y + tz * w.z);
  return o;
}
float txDisplace(sampler2D B, vec2 uv, float heightScale) {
  return (textureLod(@B, uv, 0.0).a - 0.5) * heightScale;
}
`,o1=`
#ifndef TX_SAMPLE_FRAG
#define TX_SAMPLE_FRAG

vec3 txDetail(vec3 macroTint, vec3 detailAlbedo, vec3 detailMean, float amount) {
  return macroTint * mix(vec3(1.0), detailAlbedo / max(detailMean, vec3(1e-3)), amount);
}

mat3 txCotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv), duv2 = dFdy(uv);
  vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 Bt = dp2perp * duv1.y + dp1perp * duv2.y;
  float m = max(dot(T, T), dot(Bt, Bt));
  float inv = m > 0.0 ? inversesqrt(m) : 0.0;
  return mat3(T * inv, Bt * inv, N);
}
vec3 txPerturb(mat3 tbn, vec3 nTS, float strength) {
  return normalize(tbn * vec3(nTS.xy * strength, nTS.z));
}
`,ud=`
vec2 txParallax(sampler2D B, vec2 uv, vec3 viewTS, float depthUv, int steps) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  float n = float(steps);
  vec2 delta = -viewTS.xy / max(viewTS.z, 0.15) * depthUv / n;
  float layer = 1.0 / n, cur = 0.0;
  vec2 p = uv;
  float depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  float prevDepth = depth;
  for (int i = 0; i < 64; i++) {
    if (i >= steps || cur >= depth) break;
    p += delta; cur += layer;
    prevDepth = depth;
    depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  }
  // Linear refinement between the last two layers.
  float after = depth - cur, before = prevDepth - (cur - layer);
  float t = after / min(after - before, -1e-5);
  return p - delta * clamp(t, 0.0, 1.0);
}
`;pd=a1+On(fd,!1)+On(fd,!0)+`#endif
`,s1=o1+On(ud,!1)+On(ud,!0)+`#endif
`,El=pd,ts=pd+s1});import*as Ma from"./vendor/three-0.187.0/three.module.js";function n1(t,e){if(!t)throw new Error(`${e}: no texture set (got ${t}); call it after bakeTextureSets() has resolved, with a name from TEXTURE_SET_NAMES`);for(let a of r1)if(t[a]==null)throw new Error(`${e}: texture set '${t.name??"?"}' has no '${a}'`);if(t.size.length!==2||t.res.length!==2)throw new Error(`${e}: texture set '${t.name}' needs size and res as [u, v]`)}function Tl(t,e,a={}){n1(e,"applyTextureSet");let o={mapping:"uv",uvMetres:null,vertexPars:"",repeat:[1,1],seed:null,rotation:0,tile:e.size[0],sharpness:4,displacement:0,pom:0,pomScale:1,normalScale:1,aoIntensity:1,aoDirect:.3,glints:1,grey:null,glintOnly:!1,glintNaive:!1},s={};for(let u of Object.keys(o))s[u]=a[u]??o[u];if(!Array.isArray(s.repeat)||s.repeat.length!==2)throw new Error(`applyTextureSet('${e.name}'): repeat must be [u, v], got ${JSON.stringify(a.repeat)}`);let r=s.mapping==="triplanar",n=!!t.isMeshPhysicalMaterial,i=n&&!!e.D&&!r;t.roughness=1,n&&(t.clearcoat=1,i&&(t.anisotropy=1)),t.defines=Object.assign(t.defines||{},{TX_ROT:s.rotation|0,...r?{TX_TRIPLANAR:""}:{},...s.displacement?{TX_DISPLACE:""}:{},...s.pom&&!r?{TX_POM:s.pom|0}:{},...e.D?{TX_HAS_D:""}:{},...s.glints>0?{TX_GLINTS:""}:{},...s.grey!=null?{TX_GREY:Number(s.grey).toFixed(4)}:{},...s.glintOnly?{TX_GLINT_ONLY:""}:{},...s.glintNaive?{TX_GLINT_NAIVE:""}:{},...s.seed==="attribute"?{TX_SEED_ATTR:""}:s.seed==="matrix"?{TX_SEED_MATRIX:""}:{}});let l=e.glint,h={txMapA:{value:e.A},txMapB:{value:e.B},txMapC:{value:e.C},txMapD:{value:e.D||e.C},txTile:{value:new Ma.Vector2(e.size[0],e.size[1])},txRes:{value:new Ma.Vector2(e.res[0],e.res[1])},txRepeat:{value:new Ma.Vector2(s.repeat[0],s.repeat[1])},txTriTile:{value:s.tile},txSharp:{value:s.sharpness},txDisp:{value:s.displacement*e.heightScale},txPomDepth:{value:s.pomScale*e.heightScale/e.size[0]},txNormalScale:{value:s.normalScale},txAo:{value:s.aoIntensity},txAoDirect:{value:s.aoDirect},txSpecColor:{value:new Ma.Color().fromArray(e.specularColor)},txGlintP:{value:new Ma.Vector4(l.facets,l.spread,l.tolerance,0)},txGlintK:{value:new Ma.Vector3(l.coverage,l.f0,s.glints)}},c=s.uvMetres?`(${s.uvMetres}) / txTile`:"uv * txRepeat";t.userData.txBase||(t.userData.txBase={onBeforeCompile:t.onBeforeCompile,key:t.customProgramCacheKey});let d=t.userData.txBase.onBeforeCompile,f=t.userData.txBase.key;return t.onBeforeCompile=(u,p)=>{d&&d.call(t,u,p),Object.assign(u.uniforms,h),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${s.vertexPars}
uniform sampler2D txMapA, txMapB;
uniform vec2 txTile, txRepeat;
uniform float txDisp, txTriTile, txSharp;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
#ifdef TX_SEED_ATTR
attribute float aTexSeed;
#endif
${El}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vTxUv = ${c};
#if defined(TX_SEED_ATTR)
  vTxSeed = aTexSeed;
#elif defined(TX_SEED_MATRIX) && defined(USE_INSTANCING)
  vTxSeed = txSeedFromMatrix(instanceMatrix);
#else
  vTxSeed = 0.0;
#endif
  mat4 txM = modelMatrix;
#ifdef USE_INSTANCING
  txM = txM * instanceMatrix;
#endif
  vTxPos = (txM * vec4(transformed, 1.0)).xyz;
  vTxNrm = normalize(mat3(txM) * objectNormal);
#ifdef TX_DISPLACE
#ifdef TX_TRIPLANAR
  float txH = txTriplanar(txMapA, txMapB, vTxPos, vTxNrm, txTriTile, txSharp).height;
#else
  float txH = textureLod(txMapB, txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv), 0.0).a;
#endif
  transformed += normalize(objectNormal) * (txH - 0.5) * txDisp;
#endif
}`);let m=u.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D txMapA, txMapB, txMapC, txMapD;
uniform vec2 txRes;
uniform float txTriTile, txSharp, txPomDepth, txNormalScale, txAo, txAoDirect;
uniform vec3 txSpecColor, txGlintK;
uniform vec4 txGlintP;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
${ts}`).replace("#include <map_fragment>",`
TxSample txs;
vec2 txuv = vec2(0.0);
vec3 txGlintAcc = vec3(0.0);
mat3 txGF = mat3(1.0);     // glint / anisotropy frame (view space), set with the normal
vec2 txGuv = vec2(0.0), txGdx = vec2(0.0), txGdy = vec2(0.0);
{
#ifdef TX_TRIPLANAR
  vec3 txNw = normalize(vTxNrm);
  txs = txTriplanar(txMapA, txMapB, vTxPos, txNw, txTriTile, txSharp);
  txAddC(txs, txTriplanarTex(txMapC, vTxPos, txNw, txTriTile, txSharp));
#else
  txuv = txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv);
#ifdef TX_POM
  vec3 txN0 = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  mat3 txF = txCotangentFrame(txN0, -vViewPosition, txuv);
  vec3 txV = normalize(vViewPosition);
  vec3 txVts = vec3(dot(txV, normalize(txF[0])), dot(txV, normalize(txF[1])), dot(txV, txN0));
  txuv = txParallax(txMapB, txuv, txVts, txPomDepth, TX_POM);
#endif
  txs = txSample(txMapA, txMapB, txuv);
  txAddC(txs, texture(txMapC, txuv));
#ifdef TX_HAS_D
  txAddD(txs, texture(txMapD, txuv));
#endif
#endif
  diffuseColor.rgb *= txs.albedo;
#ifdef TX_GREY
  diffuseColor.rgb = vec3(TX_GREY);
#endif
}
#include <map_fragment>`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness * txs.rough;
#ifndef USE_CLEARCOAT
roughnessFactor = mix(roughnessFactor, max(txs.coatRough, 0.06), txs.coat * 0.85);
#endif`).replace("#include <normal_fragment_maps>",`
#ifdef TX_TRIPLANAR
  {
    vec3 txNw = normalize(mix(normalize(vTxNrm), txs.n, txNormalScale));
    normal = normalize((viewMatrix * vec4(txNw, 0.0)).xyz) * (gl_FrontFacing ? 1.0 : -1.0);
    mat3 fw;
    txGuv = txTriplanarDominant(vTxPos, normalize(vTxNrm), txTriTile, fw);
    vec3 T = mat3(viewMatrix) * fw[0];
    T = normalize(T - normal * dot(normal, T));
    txGF = mat3(T, cross(normal, T), normal);
  }
#else
  {
    mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, txuv);
    normal = txPerturb(tbn0, txs.n, txNormalScale);
    vec3 T = normalize(tbn0[0] - normal * dot(normal, tbn0[0]));
    vec3 B = cross(normal, T);
    if (dot(B, tbn0[1]) < 0.0) B = -B;   // keep +v along the texture's +y
    txGF = mat3(T, B, normal);
    txGuv = txuv;
  }
#endif
  txGdx = dFdx(txGuv); txGdy = dFdy(txGuv);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
{
  vec3 txF0 = vec3(txs.f0) * txSpecColor;
  material.specularColor = txF0;
  material.specularColorBlended = mix(txF0, diffuseColor.rgb, metalnessFactor);
  material.specularF90 = 1.0;
#ifdef USE_CLEARCOAT
  material.clearcoat = clamp(txs.coat, 0.0, 1.0);
  material.clearcoatRoughness = clamp(txs.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  material.sheenColor *= txs.sheen;
#endif
#ifdef USE_ANISOTROPY
  {
    vec2 av = txs.anisoDir;
    material.anisotropy = clamp(txs.aniso * length(anisotropyVector), 0.0, 1.0);
    material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
    material.anisotropyT = txGF[0] * av.x + txGF[1] * av.y;
    material.anisotropyB = txGF[1] * av.x - txGF[0] * av.y;
  }
#endif
}`).replace("#include <aomap_fragment>",`
{
  float txA = mix(1.0, txs.ao, txAo);
  reflectedLight.indirectDiffuse *= txA;
  reflectedLight.indirectSpecular *= txA;
  reflectedLight.directDiffuse *= mix(1.0, txA, txAoDirect);
#ifdef TX_GLINT_ONLY
  reflectedLight.directDiffuse = reflectedLight.indirectDiffuse = reflectedLight.indirectSpecular = vec3(0.0);
  reflectedLight.directSpecular = txGlintAcc;
#endif
}
#include <aomap_fragment>`);m=m.replace("#include <lights_fragment_begin>",Ma.ShaderChunk.lights_fragment_begin),m=m.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		#ifdef TX_GLINTS
		txGlintAcc += directLight.color * txGlintK.z * txGlint(txMapC, txGuv, txGdx, txGdy, txRes, txGF, directLight.direction, geometryViewDir, txGlintP, txGlintK.x, txGlintK.y);
		#endif`),m=m.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += txGlintAcc;`),u.fragmentShader=m},t.customProgramCacheKey=()=>`${f?f.call(t):""}|tx-${s.mapping}-${s.uvMetres||"uv"}`,t.needsUpdate=!0,t.userData.txUniforms=h,t}var r1,md=Y(()=>{_l();r1=["A","B","C","size","res","heightScale","glint","specularColor"]});import*as vd from"./vendor/three-0.187.0/three.module.js";async function In(t,{quality:e="high",names:a=null,progressive:o=!1,between:s=null}={}){let r=i=>!a||a.includes(i.name)||(i.variants||[]).some(l=>a.includes(l.name)),n=Hs.filter(i=>r(i)&&!Un.has(i.name)&&!Rl.has(i.name));if(n.length){for(let i of n)Rl.add(i.name);try{let{stats:i}=await Ph(t,n,{quality:e,progressive:o,between:s,onSet:l=>Un.set(l.name,l)});i1=i}finally{for(let i of n)Rl.delete(i.name)}}return Un}var Un,Rl,i1,J3,Vn,Ds=Y(async()=>{Nh();await yl();vl();_l();md();wl();Un=new Map,Rl=new Set,i1=null,J3=Hs.flatMap(t=>[t.name,...(t.variants||[]).map(e=>e.name)]);Vn=t=>Un.get(t)||null});import*as Ft from"./vendor/three-0.187.0/three.module.js";function gd(t,e){let a=new Ft.DataArrayTexture(new Uint8Array(t.flatMap(o=>c1[o.map])),1,1,t.length);return a.colorSpace=e?Ft.SRGBColorSpace:Ft.NoColorSpace,a.wrapS=a.wrapT=Ft.RepeatWrapping,a.needsUpdate=!0,a}function jn(t){return`uniform float uTxOn;
`+[...new Set(t.map(a=>{if(!qn[a])throw new Error(`worldTexGLSL: '${a}' is not a world texture array set`);return qn[a].group}))].map(a=>`uniform sampler2DArray ${a.srgb}, ${a.linear};
`).join("")+t.map(a=>{let o=qn[a],s=o.group;return`#define ${a}A ${s.srgb}, ${o.A}.0
`+["B","C","D"].map(r=>`#define ${a}${r} ${s.linear}, ${o[r]}.0
`).join("")+`uniform vec2 ${a}Size, ${a}Res;
uniform float ${a}HScale;
uniform vec3 ${a}Mean, ${a}GlintK;
uniform vec4 ${a}GlintP;`}).join(`
`)}function wd(t){Cl?t():Ml.push(t)}function h1(t,e,a){let o=a.get(e[0].name),[s,r]=o.res,n=o[e[0].map],i=new Ft.DataArrayTexture(null,s,r,e.length);i.colorSpace=n.colorSpace,i.wrapS=n.wrapS,i.wrapT=n.wrapT,i.magFilter=n.magFilter,i.minFilter=n.minFilter,i.anisotropy=n.anisotropy,i.generateMipmaps=!0,i.mipmapsAutoUpdate=!1,i.source.dataReady=!1,i.needsUpdate=!0,t.initTexture(i);let l=Math.floor(Math.log2(Math.max(s,r)))+1,h=new Ft.Box2,c=new Ft.Vector3;return e.forEach(({name:d,map:f},u)=>{let p=a.get(d),m=p[f];if(p.res[0]!==s||p.res[1]!==r||m.colorSpace!==i.colorSpace)throw new Error(`world texture arrays: ${d}.${f} (${p.res.join("x")}, ${m.colorSpace}) does not match its array (${s}x${r}, ${i.colorSpace})`);for(let v=0;v<l;v++)h.min.set(0,0),h.max.set(Math.max(1,s>>v),Math.max(1,r>>v)),t.copyTextureToTexture(m,i,h,c.set(0,0,u),v,v)}),i}function xd(t){let e=Object.keys(Do).map(Vn);if(e.some(n=>!n))return!1;let a=new Map(e.map(n=>[n.name,n])),o=t.getRenderTarget(),s=t.getActiveCubeFace(),r=t.getActiveMipmapLevel();for(let n of $n){for(let[i,l]of[[n.srgb,n.srgbLayers],[n.linear,n.linearLayers]]){let h=Lt[i].value;Lt[i].value=h1(t,l,a),h.dispose()}for(let{name:i}of n.srgbLayers){let l=a.get(i);l.renderTarget.dispose(),l.A=l.B=l.C=l.D=null}}for(t.setRenderTarget(o,s,r),Object.entries(Do).forEach(([n,i])=>{let l=a.get(n);Lt[`${i}Size`].value.set(l.size[0],l.size[1]),Lt[`${i}HScale`].value=l.heightScale,Lt[`${i}Mean`].value.copy(l.mean),l.res&&Lt[`${i}Res`].value.set(l.res[0],l.res[1]),l.glint&&(Lt[`${i}GlintP`].value.set(l.glint.facets,l.glint.spread,l.glint.tolerance,0),Lt[`${i}GlintK`].value.set(l.glint.coverage,l.glint.f0,1))}),Lt.uTxOn.value=1,Cl=!0;Ml.length;)Ml.shift()();return!0}function Kn(t){Cl||Al||xd(t)||++d1<f1||(Al=!0,In(t,{names:Object.keys(Do)}).then(()=>{Al=!1,xd(t)}).catch(e=>{console.error("world texture bake failed",e)}))}var Do,l1,c1,$n,qn,Lt,Ml,Cl,d1,Al,f1,zs=Y(async()=>{await Ds();Do={driftwood:"txWood","driftwood-damp":"txWoodDamp","driftwood-end":"txWoodEnd","redwood-root":"txRoot",post:"txPost",granite:"txGranite","granite-wet":"txGraniteWet",bluff:"txBluff",iceplant:"txIce"},l1=Object.keys(Do).filter(t=>t!=="post"),c1={A:[255,255,255,255],B:[128,128,255,128],C:[0,26,0,128],D:[255,128,0,0]},$n=[],qn={};for(let t of l1){let e=Hs.find(n=>n.name===t||(n.variants||[]).some(i=>i.name===t));if(!e)throw new Error(`world texture set '${t}' has no definition`);let a=`${e.res[0]}x${e.res[1]}`,o=$n.find(n=>n.key===a);o||$n.push(o={key:a,srgb:`txArr${a}Srgb`,linear:`txArr${a}Lin`,srgbLayers:[],linearLayers:[]});let s=(n,i)=>n.push({name:t,map:i})-1,r={group:o,A:s(o.srgbLayers,"A"),B:s(o.linearLayers,"B"),C:s(o.linearLayers,"C")};r.D=e.anisotropy?s(o.linearLayers,"D"):r.C,qn[Do[t]]=r}Lt={uTxOn:{value:0}};for(let t of $n)Lt[t.srgb]={value:gd(t.srgbLayers,!0)},Lt[t.linear]={value:gd(t.linearLayers,!1)};for(let t of Object.values(Do))Lt[`${t}Res`]={value:new Ft.Vector2(1,1)},Lt[`${t}GlintP`]={value:new Ft.Vector4(1,.1,.1,0)},Lt[`${t}GlintK`]={value:new Ft.Vector3(0,.04,1)},Lt[`${t}Size`]={value:new Ft.Vector2(1,1)},Lt[`${t}HScale`]={value:0},Lt[`${t}Mean`]={value:new Ft.Color(.5,.5,.5)};Ml=[],Cl=!1;d1=0,Al=!1,f1=120});import*as oe from"./vendor/three-0.187.0/three.module.js";function _d(){let t={type:oe.HalfFloatType,format:oe.RGBAFormat,colorSpace:oe.NoColorSpace,minFilter:oe.NearestFilter,magFilter:oe.NearestFilter,generateMipmaps:!1,depthBuffer:!1},e=new oe.WebGLRenderTarget(1,1,{...t,samples:4}),a=new oe.WebGLRenderTarget(1,1,t),o=new oe.WebGLRenderTarget(1,1,t),s={uGrassShadowPass:{value:new oe.Vector4},uGrassEye:{value:new oe.Vector3}},r=new oe.ShaderMaterial({name:"grass-shadow-blur",uniforms:{tSrc:{value:null},uStep:{value:new oe.Vector2},uMpp:{value:1},uPacked:{value:1}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:m1,depthTest:!1,depthWrite:!1}),n=new Ut(r),i=new oe.ShaderMaterial({name:"grass-shadow-pack",glslVersion:oe.GLSL3,uniforms:{tSrc:{value:o.texture},uSize:{value:new oe.Vector2},uBlock:{value:new oe.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tSrc;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oP;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 a = texelFetch(tSrc, ivec2(2 * b.x, b.y), 0), c = texelFetch(tSrc, ivec2(min(2 * b.x + 1, uSize.x - 1), b.y), 0);
  oP = vec4(a.r, a.a, c.r, c.a);
}`,depthTest:!1,depthWrite:!1,blending:oe.NoBlending,toneMapped:!1}),l=new oe.Mesh(new oe.BufferGeometry().setAttribute("position",new oe.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),i);l.frustumCulled=!1;let h=new oe.OrthographicCamera(-1,1,1,-1,0,1),c=new oe.Scene;c.matrixWorldAutoUpdate=!1;let d=new Map,f=new oe.Vector2,u=new oe.Color,p=new Set;function m(y,T,E="grass-shadow"){return new oe.ShaderMaterial({name:E,uniforms:{...y,uGrassShadowPass:s.uGrassShadowPass,uTime:N.uTime,uSunDir:N.uSunDir,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds},defines:{GRASS_SHADOW:""},vertexShader:T,fragmentShader:yd,side:oe.DoubleSide,depthTest:!1,depthWrite:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.ZeroFactor,blendDst:oe.OneMinusSrcColorFactor,blendEquationAlpha:oe.MinEquation,blendSrcAlpha:oe.OneFactor,blendDstAlpha:oe.OneFactor})}function v(y,T,E,_,R){r.uniforms.tSrc.value=T.texture,r.uniforms.uStep.value.copy(_),r.uniforms.uPacked.value=R,y.setRenderTarget(E),n.render(y)}let x=new Map,g=(()=>{let y=N.uHeightMap.value,T=N.uHeightBounds.value;if(!y)return()=>0;let{data:E,width:_,height:R}=y.image,L=(H,W)=>oe.DataUtils.fromHalfFloat(E[Math.min(R-1,Math.max(0,W))*_+Math.min(_-1,Math.max(0,H))]);return(H,W)=>{let U=(H-T.x)/(T.z-T.x)*_-.5,P=(W-T.y)/(T.w-T.y)*R-.5,Z=Math.floor(U),B=Math.floor(P),j=U-Z,se=P-B;return(L(Z,B)*(1-j)+L(Z+1,B)*j)*(1-se)+(L(Z,B+1)*(1-j)+L(Z+1,B+1)*j)*se}}),b=new oe.Sphere;function S(y,{range:T=u1,maxAlong:E=40}={}){let _=g();y.updateMatrixWorld(!0);let R=y.geometry;if(y.isInstancedMesh){let W=new Float32Array(y.count),U=new oe.Matrix4,P=new oe.Vector3;for(let Z=0;Z<y.count;Z++)y.getMatrixAt(Z,U),P.setFromMatrixPosition(U).applyMatrix4(y.matrixWorld),W[Z]=Ve(P.x,P.z)-_(P.x,P.z);R.setAttribute("aContactAnchor",new oe.InstancedBufferAttribute(W,1))}else{let W=R.attributes.position,U=new Float32Array(W.count),P=new oe.Vector3;for(let Z=0;Z<W.count;Z++)P.fromBufferAttribute(W,Z).applyMatrix4(y.matrixWorld),U[Z]=Ve(P.x,P.z)-_(P.x,P.z);R.setAttribute("aContactAnchor",new oe.BufferAttribute(U,1))}let L=new oe.ShaderMaterial({name:"contact-shadow",uniforms:{uContact:{value:new oe.Vector4(T?T[0]:0,T?T[1]:0,E,0)},uGrassEye:s.uGrassEye,uSunDir:N.uSunDir,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds},vertexShader:p1,fragmentShader:yd,side:oe.DoubleSide,depthTest:!1,depthWrite:!1,blending:oe.CustomBlending,blendEquation:oe.AddEquation,blendSrc:oe.ZeroFactor,blendDst:oe.OneMinusSrcColorFactor,blendEquationAlpha:oe.MinEquation,blendSrcAlpha:oe.OneFactor,blendDstAlpha:oe.OneFactor}),H;y.isInstancedMesh?(H=new oe.InstancedMesh(R,L,y.count),H.instanceMatrix=y.instanceMatrix):H=new oe.Mesh(R,L),H.matrixAutoUpdate=!1,H.matrixWorld.copy(y.matrixWorld),H.frustumCulled=!1,H.name=`${y.name}-shadow`,c.add(H),T||(y.castShadow=!1),R.boundingSphere||R.computeBoundingSphere(),x.set(y,{proxy:H,range:T})}let w=new oe.Vector2;return{target:o,makeMaterial:m,addContact:S,range:Ll,render(y,T,E){y.getDrawingBufferSize(f);let _=Math.max(1,Math.ceil(f.x/2)),R=Math.max(1,Math.ceil(f.y/2));if(e.width!==_||e.height!==R)for(let B of[e,a,o])B.setSize(_,R);let L=2*Math.tan(T.fov*Math.PI/360)/R;s.uGrassShadowPass.value.x=L,s.uGrassEye.value.copy(T.position);for(let[B,j]of x){let se=B.visible&&(!B.parent||B.parent.visible);se&&j.range&&(b.copy(B.isInstancedMesh&&B.boundingSphere?B.boundingSphere:B.geometry.boundingSphere).applyMatrix4(B.matrixWorld),se=b.distanceToPoint(T.position)<j.range[1]),j.proxy.visible=se,B.isInstancedMesh&&(j.proxy.count=B.count)}r.uniforms.uMpp.value=L;let H=Math.max(.02,N.uSunDir.value.y)/Math.max(.05,Math.hypot(N.uSunDir.value.x,N.uSunDir.value.z));Ca.uGrassShadowFar.value.x=1-.14*Math.min(1.5,Math.max(.25,.09/H));let W=new Set;for(let B of E){let j=d.get(B);j||(j=new oe.InstancedMesh(B.geometry,B.material.userData.shadow,B.count),j.instanceMatrix=B.instanceMatrix,j.matrixAutoUpdate=!1,j.boundingSphere=B.boundingSphere.clone(),j.boundingSphere.radius+=Xn,d.set(B,j),c.add(j)),j.count=B.count,W.add(B)}for(let B of p)W.has(B)||(c.remove(d.get(B)),d.delete(B));p=W;let U=y.getRenderTarget(),P=y.getClearAlpha();y.getClearColor(u),y.setRenderTarget(e),y.setClearColor(16777215,1),y.clear(!0,!1,!1),y.render(c,T),v(y,e,a,w.set(1/_,0),1),v(y,a,o,w.set(0,1/R),0);let Z=Ct.block("grass-shadow",Math.ceil(_/2),R);i.uniforms.uSize.value.set(_,R),i.uniforms.uBlock.value.copy(Z),Ct.draw(y,l,h,Z),y.setRenderTarget(U),y.setClearColor(u,P),Ca.uGrassShadow.value.set(Z.x,Z.y,_,R),Ca.uGrassShadowView.value.set(1/f.x,1/f.y,1,4)},enable(y){Ca.uGrassShadowView.value.z=y?1:0}}}var Ll,Er,Xn,Sr,kl,bd,Yn,u1,Ca,zo,Sd,Ed,p1,yd,m1,Ps=Y(()=>{Na();Mt();Xo();kt();Ga();Ll=[26,38],Er=2e3,Xn=16,Sr=256,kl=6,bd=[40,52],Yn=`gPCSSWeight = smoothstep(${bd[0].toFixed(1)}, ${bd[1].toFixed(1)}, vViewPosition.z);`,u1=[44,56],Ca={uGrassShadow:{value:new oe.Vector4(0,0,1,1)},uDataAtlas:Ct.uniform,uGrassShadowView:{value:new oe.Vector4(1,1,0,4)},uGrassShadowFar:{value:new oe.Vector4(1,Ll[0]-4,Ll[1],0)}},zo=wo+`
#ifndef BEACH_GRASS_SHADOW_READ
#define BEACH_GRASS_SHADOW_READ
uniform ivec4 uGrassShadow;
uniform vec4 uGrassShadowView;
uniform vec4 uGrassShadowFar;
// Sun transmittance through the grass shadows at this pixel, for a surface
// at view depth 'depth' (m) under a grass canopy of the given amount (0..1).
// Bilinear over the half-resolution target, each texel counted only where
// its nearest shadow lies on this surface; easing to the canopy's mean
// shading where the casters end.
// The blurred target's red and alpha at texel ij, clamped to its edge.
vec2 grassShadowTexel(ivec2 ij) {
  ij = clamp(ij, ivec2(0), uGrassShadow.zw - 1);
  vec4 t = texelFetch(uDataAtlas, uGrassShadow.xy + ivec2(ij.x >> 1, ij.y), 0);
  return (ij.x & 1) == 0 ? t.xy : t.zw;
}
float grassShadowAt(float depth, float canopy) {
  if (uGrassShadowView.z < 0.5) return 1.0;
  vec2 size = vec2(uGrassShadow.zw);
  vec2 p = gl_FragCoord.xy * uGrassShadowView.xy * size - 0.5;
  vec2 f = fract(p), b = floor(p) + 0.5;
  // (Loose enough for the blur, which spreads a shadow's depth a few pixels
  // over ground whose depth changes fast at a grazing view.)
  float tolF = 0.2 + 0.02 * depth, tolB = 0.4 + 0.04 * depth;
  float sum = 0.0;
  for (int k = 0; k < int(uGrassShadowView.w); k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    vec2 s = grassShadowTexel(ivec2(floor(b + o)));   // (red, alpha)
    float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y);
    float sd = s.y * ${Er.toFixed(1)};
    float off = s.y < 0.999 ? max(smoothstep(tolF, 2.0 * tolF, sd - depth), smoothstep(tolB, 2.0 * tolB, depth - sd)) : 1.0;
    sum += w * mix(s.x, 1.0, off);
  }
  // Beyond the blades' casting range, a grass canopy takes their mean shade.
  float far = mix(1.0, uGrassShadowFar.x, canopy * smoothstep(uGrassShadowFar.y, uGrassShadowFar.z, depth));
  return max(sum, 0.15) * far;
}
#endif
`,Sd=ga,Ed=`
{
  // Where the sun ray through the vertex meets the ground: first the plane
  // through the clump's root with its slope, then two Newton steps on the
  // terrain heightmap (held to the root's exact height), so shadows bend
  // over hollows and rises instead of running into them.
  vec3 L = normalize(uSunDir);
  vec3 g0 = origin + vec3(0.0, 0.02, 0.0);
  vec3 P = vGrassWPos;
  float above = (P.y - g0.y) - aInst.x * (P.x - g0.x) - aInst.y * (P.z - g0.z);
  float rate = L.y - aInst.x * L.x - aInst.y * L.z;
  float along = clamp(above / max(rate, 0.01), 0.0, ${Xn.toFixed(1)});
  float dh = g0.y - terrainHeightAt(g0.xz);
  for (int i = 0; i < 2; i++) {
    vec2 q = P.xz - L.xz * along;
    float f = P.y - L.y * along - terrainHeightAt(q) - dh;
    vec2 e = vec2(0.5, 0.0);
    vec2 grad = vec2(terrainHeightAt(q + e.xy) - terrainHeightAt(q - e.xy), terrainHeightAt(q + e.yx) - terrainHeightAt(q - e.yx));
    float df = -L.y + dot(grad, L.xz);
    along = clamp(along - f / min(df, -0.01), 0.0, ${Xn.toFixed(1)});
  }
  vec3 Pg = P - L * along;
  Pg.y = max(Pg.y, terrainHeightAt(Pg.xz) + dh);
  // At least ~1.8 target pixels wide at its base, the opacity cut to match,
  // and tapering with the blade (to nothing at its tip): a thin shadow fades
  // rather than breaking up and crawling.
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float depth = -vp.z;
  float sx = widen * length(im[0]);
  float realHalf = aBlade.w * sx;
  float wantHalf = max(realHalf, 0.9 * depth * uGrassShadowPass.x);
  if (aSide.z >= 0.0) Pg += normalize(im * vec3(aSide.x, 0.0, aSide.y) + vec3(1e-6, 0.0, 0.0)) * (wantHalf - realHalf) * aSide.z / max(aBlade.w, 1e-6);
  // Solids (aBlade.w 0: scrub mounds) cast whole. Long grazing shadows (the
  // ground nearly along the ray) fade out.
  float coverage = aBlade.w > 0.0 ? realHalf / wantHalf : 1.0;
  vShadowOp = coverage * fade * lodW * (1.0 - smoothstep(uGrassCast.x, uGrassCast.y, dist)) * (1.0 - smoothstep(11.0, ${Xn.toFixed(1)}, along));
  vShadowDepth = depth;
  vShadowAlong = along;
  gl_Position = projectionMatrix * viewMatrix * vec4(Pg, 1.0);
}
`,p1=`
uniform vec3 uSunDir;
uniform vec3 uGrassEye;
uniform vec4 uContact;           // fade start, end (m from the camera; 0: never), longest shadow (m)
attribute float aContactAnchor;  // exact ground height minus the heightmap's, where it stands
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
${ga}
void main() {
  vec4 lp = vec4(position, 1.0);
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
#endif
  vec3 P = (modelMatrix * lp).xyz;
  vec3 L = normalize(uSunDir);
  float dh = aContactAnchor;
  // Height of the ray above the ground, stepped out (the gap closes at
  // about L.y per metre on level ground), then secant steps to the crossing.
  float t = 0.0, f = P.y - terrainHeightAt(P.xz) - dh;
  float tPrev = 0.0, fPrev = f;
  bool hit = f <= 0.0;
  for (int i = 0; i < 28; i++) {
    if (hit || t >= uContact.z) break;
    tPrev = t; fPrev = f;
    t = min(uContact.z, t + max(0.12, f / max(L.y, 0.02) * 0.6));
    vec3 Q = P - L * t;
    f = Q.y - terrainHeightAt(Q.xz) - dh;
    hit = f <= 0.0;
  }
  if (hit && t > 0.0) {
    float a = tPrev, b = t, fa = fPrev, fb = f;
    for (int k = 0; k < 4; k++) {
      float m = a + (b - a) * fa / max(fa - fb, 1e-5);
      vec3 Q = P - L * m;
      float fm = Q.y - terrainHeightAt(Q.xz) - dh;
      if (fm > 0.0) { a = m; fa = fm; } else { b = m; fb = fm; }
    }
    t = a + (b - a) * fa / max(fa - fb, 1e-5);
  }
  vec3 Pg = P - L * t;
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float dist = length(P - uGrassEye);
  vShadowOp = (hit ? 1.0 : 0.0) * step(0.0, L.y)
    * (uContact.y > 0.0 ? 1.0 - smoothstep(uContact.x, uContact.y, dist) : 1.0)
    * (1.0 - smoothstep(0.85 * uContact.z, uContact.z, t));
  vShadowDepth = -vp.z;
  vShadowAlong = t;
  gl_Position = projectionMatrix * vp;
}
`,yd=`
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
void main() {
  // A faded-out shadow leaves no depth either.
  if (vShadowOp < 0.004) discard;
  float op = min(vShadowOp, 1.0);
  gl_FragColor = vec4(op, op * vShadowAlong / ${Sr.toFixed(1)}, 1.0, clamp(vShadowDepth / ${Er.toFixed(1)}, 0.0, 0.998));
}
`,m1=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uStep;          // one texel along the blur direction, in uv
uniform float uMpp;          // metres per texel per metre of depth
uniform float uPacked;       // 1: green holds prod(1 - op * d / ALONG_ENC)
varying vec2 vUv;
// Whether a texel holds a shadow, and its depth (m). Out of the multisampled
// pass, blue is the uncovered fraction and alpha the resolved mix of the
// nearest depth with the clear value, so a stroke's edge texels are undone.
bool shadowDepth(vec4 s, out float depth) {
  if (uPacked > 0.5) {
    float cov = 1.0 - s.b;
    depth = cov > 0.02 ? (s.a - (1.0 - cov)) / cov * ${Er.toFixed(1)} : 0.0;
    return cov > 0.02;
  }
  depth = s.a * ${Er.toFixed(1)};
  return s.a < 0.999;
}
float along(vec4 s) {
  // (A faint shadow's ratio is ill-conditioned: ease it to a typical 3 m.)
  float d = 1.0 - s.r;
  float a = uPacked > 0.5 ? (1.0 - s.g) / max(d, 1e-3) * ${Sr.toFixed(1)} : s.g * ${Sr.toFixed(1)};
  return mix(3.0, clamp(a, 0.0, ${Sr.toFixed(1)}), smoothstep(0.02, 0.1, d));
}
void main() {
  vec4 c = texture(tSrc, vUv);
  float cDepth;
  bool cIn = shadowDepth(c, cDepth);
  float dark = 0.0, wSum = 0.0, sAlong = 0.0, sDepth = 0.0;
  for (int i = -${kl}; i <= ${kl}; i++) {
    vec4 s = texture(tSrc, vUv + uStep * float(i));
    float d = 1.0 - s.r, depth;
    if (!shadowDepth(s, depth) || d <= 0.0) continue;
    // Not across a depth step (blade against hill), but along the ground,
    // whose depth changes fast from pixel to pixel at a grazing view.
    if (cIn && abs(depth - cDepth) > 0.5 + 0.12 * cDepth) continue;
    // The penumbra of the sun's disc, 0.93 cm wide per metre of d (a
    // Gaussian of a quarter of that, plus a touch), in texels.
    float a = along(s);
    float sigma = clamp((0.0023 * a + 0.002) / (depth * uMpp), 0.35, ${(kl/2).toFixed(1)});
    float x = float(i);
    float g = exp(-x * x / (2.0 * sigma * sigma)) / max(1.0, 2.5066 * sigma);
    dark += d * g;
    sAlong += d * g * a; sDepth += d * g * depth; wSum += d * g;
  }
  // Distance down the ray and depth: the means of what spread here.
  gl_FragColor = wSum > 1e-4 ? vec4(1.0 - min(dark, 0.95), sAlong / wSum / ${Sr.toFixed(1)}, 0.0, min(sDepth / wSum / ${Er.toFixed(1)}, 0.998)) : vec4(1.0);
}
`});function v1(t,e){let a=Be(t*.9+5.3,e*.9+5.3),o=Be(t*.9+1.7,e*.9+1.7);return It(t+.8*(a-.5),e+.8*(o-.5),3)}function w1(t,e,a){if(a.headland>.2||a.rock>.05||a.canyon>.55)return[0,0];let o=a.n-a.crestN,s=x1(e,o);if(s<=0)return[1,0];let r=s*g1(t,e);return[1-r,r]}function b1(t,e,a,o,s){let r=1/Math.sqrt(1+o*o+s*s);if(r<.74)return null;let n=Math.abs(a.roadDist),i=1-sa(5,6.5,n)*(1-sa(16,24,n))*sa(.95,.8,r);if(i<.05)return null;let l=_r(s*1.5),h=_r((-s*.7+o*.5)*1.5),c=_r(.08+.6*(It(t/380,e/380,3)-.5)*2+.18*h-.3*l-.5*a.canyon),d=It(t/41,e/41,3),f=sa(.45,.8,c),u=Be(t/60,e/60),p=.98+.12*(Be(t/9,e/9)-.5),m=R=>{let L=ja.GRASS_G1[R]+(ja.GRASS_G2[R]-ja.GRASS_G1[R])*d,H=ja.GRASS_GOLD[R]+(ja.GRASS_TAN[R]-ja.GRASS_GOLD[R])*u;return(L+(H-L)*f)*p},v=1-sa(60,260,a.y),x=.55*It(t/45+5,e/45+5,4)+.5*a.canyon+.22*l-.18*h+.12*v+.25*(It(t/11+3,e/11+3,2)-.5)*v+Fl*sa(8,30,a.roadDist),g=sa(.5,.6,x);i*=1-.75*g;let b=m("r"),S=m("g"),w=m("b");b+=(ja.SCRUB.r*.9-b)*g*.6,S+=(ja.SCRUB.g*.9-S)*g*.6,w+=(ja.SCRUB.b*.9-w)*g*.6;let y=a.n-a.crestN,T=a.roadDist<-6?sa(2,6,y):0,E=_r(1.6*a.canyon+.7*T+.2*l-.25*h+.35*(It(t/25+9,e/25,2)-.5)),_=1-sa(1,18,y);return{weight:i,dryness:c,moisture:E,exposure:_,scrub:g,r:b,g:S,b:w}}var ja,Fl,_r,sa,g1,x1,Td,Qn,Hl=Y(()=>{Xt();kt();qt();ja={};for(let t of["GRASS_G1","GRASS_G2","GRASS_GOLD","GRASS_TAN","SCRUB"])ja[t]=Rs(t);Fl=.3,_r=t=>t<0?0:t>1?1:t,sa=(t,e,a)=>{let o=_r((a-t)/(e-t));return o*o*(3-2*o)};g1=(t,e)=>sa(.38,.52,v1(t/5+2,e/5+2)),x1=(t,e)=>1-sa(1,6+4*Be(t/12,2),e);Td=["y","nCrest","road","cover","ice","weight","dryness","moisture","exposure","scrub","r","g","b","straw","hx","hz"],Qn=class{constructor(e,a,o,s){this.x0=e,this.z0=a,this.n=s,this.res=o/s;let r=s+1,n=r*r;for(let l of Td)this[l]=new Float32Array(n);let i={};for(let l=0;l<r;l++)for(let h=0;h<r;h++){let c=e+h*this.res,d=a+l*this.res,f=l*r+h;bt(c,d,i),this.y[f]=i.y,this.nCrest[f]=i.n-i.crestN,this.road[f]=i.roadDist,[this.cover[f],this.ice[f]]=w1(c,d,i),this.straw[f]=It(c/14+4,d/14,2)}for(let l=0;l<r;l++)for(let h=0;h<r;h++){let c=l*r+h,d=Math.max(0,h-1),f=Math.min(s,h+1),u=Math.max(0,l-1),p=Math.min(s,l+1),m=(this.y[l*r+f]-this.y[l*r+d])/((f-d)*this.res),v=(this.y[p*r+h]-this.y[u*r+h])/((p-u)*this.res);this.hx[c]=m,this.hz[c]=v;let x=e+h*this.res,g=a+l*this.res;bt(x,g,i);let b=b1(x,g,i,m,v);b&&(this.weight[c]=b.weight,this.dryness[c]=b.dryness,this.moisture[c]=b.moisture,this.exposure[c]=b.exposure,this.scrub[c]=b.scrub,this.r[c]=b.r,this.g[c]=b.g,this.b[c]=b.b)}}sample(e,a,o){let s=this.n+1,r=Math.min(this.n-1e-6,Math.max(0,(e-this.x0)/this.res)),n=Math.min(this.n-1e-6,Math.max(0,(a-this.z0)/this.res)),i=r|0,l=n|0,h=r-i,c=n-l,d=l*s+i,f=(1-h)*(1-c),u=h*(1-c),p=(1-h)*c,m=h*c;for(let v of Td){let x=this[v];o[v]=x[d]*f+x[d+1]*u+x[d+s]*p+x[d+s+1]*m}return o}}});import*as Ad from"./vendor/three-0.187.0/three.module.js";function Md(){let t=new Ad.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});return t.name="terrain",t.userData.debug={value:0},t.onBeforeCompile=e=>{Object.assign(e.uniforms,Et,xa(),vr,nt,es,Lt,Ca,{uTime:N.uTime,uTerrainDebug:t.userData.debug}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${y1}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${S1}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${E1}`).replace("#include <color_fragment>",`#include <color_fragment>
terrainSurface();
diffuseColor.rgb = gAlbedo;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gNrmW, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Yn}
${ba("gSunVis","gDirN")}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${t.userData.debug.value?_1:""}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${_n("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Tn("gMirrorW","vWPos","gNrmW")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",Rn),da(e)},t.customProgramCacheKey=()=>`beach-terrain-v7${t.userData.debug.value?"-debug":""}`,t}var Rd,y1,S1,E1,_1,Cd=Y(async()=>{Mt();qa();co();uo();qt();kt();gn();wn();fo();An();mo();Mn();Fs();await Ds();await zs();Ps();Hl();Rd={tone:.82,shade:.8},y1=`
attribute vec4 aGeo0;
attribute vec4 aGeo1;
attribute float aShoreT;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
`,S1=`
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);
vGeo0 = aGeo0;
vGeo1 = aGeo1;
vShoreT = aShoreT;
`,E1=`
${lt}
uniform int uTerrainDebug;
${As}
${xn}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
${yt}
${wa}
${zo}
${ts}
${Gn}
${jn(["txGranite","txGraniteWet","txBluff","txIce"])}
${pr}
${Zo}
${Jo}

float tSat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size 'scale' (m) spans several pixels, 0 once it is
// smaller than a pixel: fades detail out instead of letting it alias.
float tLod(float foot, float scale) { return 1.0 - smoothstep(0.3, 1.2, foot / scale); }
// Antialiased band lo..hi of a coordinate x with screen derivative w.
float tBand(float x, float lo, float hi, float w) {
  return tSat((x - lo) / w + 0.5) * tSat((hi - x) / w + 0.5);
}

// Bump the normal by a scalar height field h (m) using screen derivatives.
vec3 tBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}


// Domain-warped fractal noise: rounded, organic patches with no trace of the
// value-noise lattice (which shows as soft squares when magnified).
float tWarped(vec2 p) {
  p += 0.8 * (vec2(vnoise2(p * 0.9 + 5.3), vnoise2(p * 0.9 + 1.7)) - 0.5);
  return fbm2(p, 3);
}

// Value noise on rotated axes: hides the lattice cheaply for low-contrast tones.
float tRotNoise(vec2 p) { return vnoise2(mat2(0.8, -0.6, 0.6, 0.8) * p); }

// Ice-plant mat mask (bluff edge band) from tWarped(xz / 5 + 2); grass.js
// mirrors this exactly.
float tIcePatch(float warped) { return smoothstep(0.38, 0.52, warped); }

// The zones' fractal noise. The driver inlines every call site in full
// before it optimises, and the program link (a stall on the GPU thread)
// grows faster than the code, so these come from one fbm call site each, in
// a loop over a table:
//   fb[k]  = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w))
//   fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k])
const int FB_ROCK = 0, FB_FACE = 1, FB_DRY = 2, FB_GRASS = 3, FB_SCRUB = 4, FB_SCRUB_FINE = 5,
  FB_SAGE = 6, FB_CUT = 7, FB_CUT_ICE = 8, FB_DIRT = 9, FB_ASPHALT = 10,
  FB_MND_TONE = 11, FB_MND_BROWN = 12, FB_MND_DRY = 13, FB_MND_CROWN = 14, FB_MND_GROUP = 15, FB_MND_GROUP2 = 16, T_NFB = 17;
const vec4 T_FB[T_NFB] = vec4[T_NFB](
  vec4(28.0, 0.0, 0.0, 3.0),     // FB_ROCK: rock patches on steep ground
  vec4(3.0, 7.0, 7.0, 3.0),      // FB_FACE: ice plant on the bluff face
  vec4(380.0, 0.0, 0.0, 3.0),    // FB_DRY: dry and green hillsides
  vec4(41.0, 0.0, 0.0, 3.0),     // FB_GRASS: grass tone
  vec4(45.0, 5.0, 5.0, 4.0),     // FB_SCRUB: coyote brush
  vec4(11.0, 3.0, 3.0, 2.0),     // FB_SCRUB_FINE
  vec4(18.0, 13.0, 13.0, 3.0),   // FB_SAGE
  vec4(6.0, 0.0, 0.0, 3.0),      // FB_CUT: road cut regolith and rock
  vec4(4.0, 0.0, 0.0, 3.0),      // FB_CUT_ICE: ice plant on the cut and fill
  vec4(0.8, 0.0, 0.0, 3.0),      // FB_DIRT: shoulder gravel
  vec4(0.6, 0.0, 0.0, 3.0),      // FB_ASPHALT
  // The scrub mounds' aggregate (single octaves):
  vec4(3.1, 7.0, 7.0, 1.0),      // FB_MND_TONE: per-mound tone
  vec4(8.0, 3.0, 3.0, 1.0),      // FB_MND_BROWN: brown patches
  vec4(23.0, 9.0, 9.0, 1.0),     // FB_MND_DRY: dry gold patches
  vec4(1.4, 5.0, 5.0, 1.0),      // FB_MND_CROWN: crowns, with tRotNoise(xz / 2.2)
  vec4(9.0, 13.0, 13.0, 1.0),    // FB_MND_GROUP: groups of mounds
  vec4(4.3, 2.0, 2.0, 1.0));     // FB_MND_GROUP2
// Bluff (always) and granodiorite (only where there is rock).
const int FB3_TONE = 0, FB3_COBBLE = 1, FB3_BIG = 2, FB3_MED = 3, FB3_LICHEN_O = 4, FB3_LICHEN_B = 5, T_NFB3 = 6;
const vec4 T_FB3[T_NFB3] = vec4[T_NFB3](
  vec4(0.2, 0.5, 0.2, 0.0), vec4(6.0, 6.0, 6.0, 0.0),
  vec4(0.045, 0.045, 0.045, 0.0), vec4(0.33, 0.33, 0.33, 0.0), vec4(0.8, 0.8, 0.8, 2.0), vec4(0.7, 0.7, 0.7, 7.0));
const int T_FB3_OCT[T_NFB3] = int[T_NFB3](3, 2, 3, 4, 3, 3);

// Worley cell in an anisotropic, rotated frame: x = distance to the nearest
// feature, yz = offset to it, w = its random id.
vec4 tCell(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec4 best = vec4(8.0, 0.0, 0.0, 0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    vec2 o = vec2(hash2i(c), hash3i(ivec3(c, 7)));
    vec2 r = vec2(x, y) + o - f;
    float d = dot(r, r);
    if (d < best.x) best = vec4(d, r, hash3i(ivec3(c, 13)));
  }
  best.x = sqrt(best.x);
  return best;
}

// Ice plant (Carpobrotus) up close: a jumble of fleshy finger leaves 5-9 cm
// long, green with reddened tips, in two overlapping layers at different
// angles, warped so they wander. Returns (leaf body 0..1, tip redness, leaf height m, gap shade).
vec4 tIceLeaves(vec2 xz) {
  vec4 outv = vec4(0.0, 0.0, 0.0, 1.0);
  float gap = 1.0;
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    // Fixed direction per layer (a rotation that varied with position would
    // spin the far-from-origin coordinates into noise); a few-centimetre
    // warp makes the leaves wander.
    float ang = 0.7 + 2.0 * fl;
    float ca = cos(ang), sa = sin(ang);
    vec2 q = mat2(ca, -sa, sa, ca) * xz + 0.05 * (vec2(vnoise2(xz * 9.0 + fl * 7.0), vnoise2(xz * 9.0 + 3.3)) - 0.5);
    vec4 c = tCell(q * vec2(1.0 / 0.075, 1.0 / 0.024) + fl * 31.0);
    float body = 1.0 - smoothstep(0.22, 0.52, c.x);
    gap = min(gap, smoothstep(0.35, 0.75, c.x));
    if (body > outv.x) outv = vec4(body, smoothstep(-0.1, 0.45, -c.y) * step(0.45, c.w), 0.0006 * body, 0.0);
  }
  outv.w = gap;
  return outv;
}

// Wind-shorn fescue and seedling sod up close: fine tufts streaked downwind,
// with dark gaps between them, each octave faded by its own scale. Returns
// (tone multiplier averaging 1, height m).
vec2 tSod(vec2 xz, float foot) {
  vec2 q = mat2(0.94, 0.34, -0.34, 0.94) * xz;
  float la = tLod(foot, 0.06), lb = tLod(foot, 0.025);
  float a = mix(0.5, vnoise2(q * vec2(55.0, 14.0)), la);
  float b = lb > 0.0 ? mix(0.5, vnoise2(q * vec2(120.0, 30.0) + 3.0), lb) : 0.5;
  float tuft = 0.6 * a + 0.4 * b;
  // Tone averages 1, so the sod fades into the plain grass colour.
  // Very little relief: at a 5 degree sun even a millimetre of bump on
  // centimetre tufts tilts the normal enough to glitter.
  return vec2(1.0 + 0.5 * (tuft - 0.5), 0.0003 * a);
}

// The ground's normal from the heightmap, smooth (C1) across texels: the
// gradient of its cubic B-spline over the 4x4 texels around xz. Where the
// polar mesh is coarse (long thin triangles far from its centre) its vertex
// normals show facet lines under a raking sun; this does not.
vec3 terrainSmoothNormal(vec2 xz) {
  ivec2 ts = textureSize(uHeightMap, 0);
  vec2 cell = (uHeightBounds.zw - uHeightBounds.xy) / vec2(ts);
  vec2 p = (xz - uHeightBounds.xy) / cell - 0.5;
  vec2 fl = floor(p), f = p - fl;
  vec2 g = 1.0 - f;
  vec4 wx = vec4(g.x * g.x * g.x, 3.0 * f.x * f.x * f.x - 6.0 * f.x * f.x + 4.0, -3.0 * f.x * f.x * f.x + 3.0 * f.x * f.x + 3.0 * f.x + 1.0, f.x * f.x * f.x) / 6.0;
  vec4 wz = vec4(g.y * g.y * g.y, 3.0 * f.y * f.y * f.y - 6.0 * f.y * f.y + 4.0, -3.0 * f.y * f.y * f.y + 3.0 * f.y * f.y + 3.0 * f.y + 1.0, f.y * f.y * f.y) / 6.0;
  vec4 dx = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, -3.0 * f.x * f.x + 2.0 * f.x + 1.0, f.x * f.x) * 0.5;
  vec4 dz = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, -3.0 * f.y * f.y + 2.0 * f.y + 1.0, f.y * f.y) * 0.5;
  vec2 grad = vec2(0.0);
  ivec2 i0 = ivec2(fl) - 1;
  for (int k = 0; k < 16; k++) {
    int a = k & 3, b = k >> 2;
    float h = texelFetch(uHeightMap, clamp(i0 + ivec2(a, b), ivec2(0), ts - 1), 0).r;
    grad += vec2(dx[a] * wz[b], wx[a] * dz[b]) * h;
  }
  grad /= cell;
  return normalize(vec3(-grad.x, 1.0, -grad.y));
}

vec3 gAlbedo; float gRough; vec3 gNrmW; float gSunVis; float gSkyVis; vec3 gDirN;
float gMirrorW; float gF0;   // weight of the planar mirror in the specular; Fresnel F0

void terrainSurface() {
  vec3 P = vWPos;
  vec3 Ng = normalize(vWNrm);
  // Past ~120 m from the mesh's centre its rings are further apart than the
  // heightmap's texels (radial spacing ~2% of the radius): take the smooth
  // heightmap normal there.
  float wSmooth = smoothstep(2.5, 6.0, 0.02 * length(P.xz - vec2(${$t.x.toFixed(2)}, ${$t.z.toFixed(2)})));
  if (wSmooth > 0.0) Ng = normalize(mix(Ng, terrainSmoothNormal(P.xz), wSmooth));
  float foot = max(length(fwidth(P)), 1e-4);
  float nToe = vGeo0.x, nCrest = vGeo0.y, roadD = vGeo0.z, nShore = vGeo0.w;
  float headland = vGeo1.x, rockW = vGeo1.y, canyon = vGeo1.z, bluffH = vGeo1.w;
  float up = Ng.y;
  // World-space normal offset from the baked texture sets (added after the
  // procedural bump), and their ambient occlusion.
  vec3 txOff = vec3(0.0); float txAO = 1.0;
  // The displaced near-field sand patch (sandPatch.js) draws the sand here.
  if (sandPatchOwns(P, nToe, headland, rockW)) discard;
  vec2 sdDx = dFdx(P.xz), sdDy = dFdy(P.xz);
  gMirrorW = 0.0; gF0 = 0.04;
  float fb[T_NFB];
  for (int k = 0; k < T_NFB; k++) fb[k] = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w));

  // ---- zone weights ----
  // Headland ground above the splash zone is land, whatever the shore
  // coordinates say.
  float wHead = smoothstep(0.3, 0.6, headland) * smoothstep(0.5, 2.0, P.y);
  float wBeach = (1.0 - smoothstep(-0.25, 0.35, nToe)) * (1.0 - wHead);
  float wFace = (1.0 - wBeach) * (1.0 - smoothstep(-0.4, 0.5, nCrest)) * (1.0 - wHead);
  float wLand = 1.0 - wBeach - wFace;
  float ad = abs(roadD);
  float wRoad = wLand * (1.0 - smoothstep(3.95, 4.15, ad));
  float wShoulder = wLand * smoothstep(3.9, 4.2, ad) * (1.0 - smoothstep(5.0, 6.2 + 1.5 * vnoise2(P.xz / 3.0), ad));

  // Rock: headlands and stacks on steep ground, steep hill outcrops, and the
  // tall southern bluff, which is granitic rather than terrace deposits.
  float steep = smoothstep(0.82, 0.62, up);
  float rockPatch = smoothstep(0.45, 0.65, fb[FB_ROCK]);
  float wRock = max(rockW, headland * max(steep, max(smoothstep(0.93, 0.78, up) * rockPatch, 1.0 - smoothstep(5.0, 14.0, P.y + 6.0 * rockPatch))));
  wRock = max(wRock, wLand * smoothstep(0.72, 0.5, up) * (0.4 + 0.6 * rockPatch) * (1.0 - wRoad));
  wRock = max(wRock, wFace * smoothstep(11.0, 22.0, bluffH));
  wRock = tSat(wRock) * (1.0 - wRoad);
  float fb3[T_NFB3];   // the rock's only where there is rock
  for (int k = 0; k < (wRock > 0.003 ? T_NFB3 : FB3_BIG); k++) fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k]);

  vec3 alb; float rough; float h = 0.0;

  // ---- sand ----
  // Shared with the near-field patch (src/world/sand/sand.glsl.js). Sand
  // banked against driftwood (contact.js) tilts the normal it is shaded on.
  vec2 contact = wBeach > 0.0 ? contactAt(P.z, nShore) : vec2(0.0);
  vec4 foam = sandFoam(vec3(P.x, sandSwashGround(P), P.z), Ng, vShoreT, foot);   // foam left by the backwash (waves)
  vec3 sandNt = tBump(P, Ng, contact.y + sandFoamHeight(foam));
  vec3 sand = C_SAND_DRY; float sandRough = 0.93; vec3 sandN = sandNt; float sandShadow = 1.0;
  if (wBeach > 0.001) {
    SandOut so = sandSurfaceD(P, sdDx, sdDy, foot, Ng, sandNt, P.y, nToe, nShore, vShoreT, foam);
    sand = so.albedo; sandRough = so.rough; sandN = so.N; sandShadow = so.shadow;
    gMirrorW = so.mirror * wBeach; gF0 = mix(0.04, so.f0, wBeach);
  }

  // ---- bluff face ----
  // Weathered granitic regolith under terrace deposits: pale grey-buff
  // grus low down, orange-tan deposits with a cobble layer above, and a dark
  // topsoil band under the crest. Rills run down the face.
  vec3 bluff; float bluffRough = 0.95; float bluffH0;
  {
    float tFace = tSat(nToe / max(nToe - nCrest, 0.5));
    float f = tFace * tFace * (3.0 - 2.0 * tFace);
    vec3 q = vec3(P.x * 1.1, P.y * 0.09, P.z * 1.1);
    float rill = vnoise3(q) * 0.6 + vnoise3(q * 2.7 + 3.1) * 0.4;
    float wav = 0.08 * (vnoise2(P.xz / 6.0) - 0.5);
    float tone = fb3[FB3_TONE];
    vec3 grus = mix(C_ROCK_WARM, C_BLUFF_PALE, 0.5 + 0.5 * tone);
    vec3 deposit = mix(C_BLUFF_DARK, C_BLUFF, 0.35 + 0.65 * smoothstep(0.3, 0.7, tone));
    bluff = mix(grus, deposit, smoothstep(0.3, 0.5, f + wav));
    // Cobble lag layer near the base of the deposits.
    float cob = smoothstep(0.84, 0.9, fb3[FB3_COBBLE]) * exp(-pow((f + wav - 0.45) / 0.07, 2.0));
    bluff = mix(bluff, mix(C_ROCK_GREY, C_ROCK_DARK, vnoise3(P * 3.0)) * 0.85, 0.6 * cob * tLod(foot, 0.1));
    // Thin bedding in the deposits.
    float strata = sin(P.y * 7.0 + 2.0 * vnoise3(P * 0.3)) * 0.5 + 0.5;
    bluff *= 1.0 - 0.08 * strata * smoothstep(0.4, 0.6, f) * tLod(foot, 0.2);
    // Dark topsoil and roots under the crest.
    float soil = smoothstep(0.8, 0.9, f + wav);
    bluff = mix(bluff, C_DIRT * 0.5, soil * 0.8);
    bluff *= 0.72 + 0.42 * rill;
    // Damp, darker foot where sand banks against it.
    bluff *= mix(0.85, 1.0, smoothstep(0.0, 0.12, f));
    // Ice plant draping over the crest and patches on gentler parts of the face.
    float drape = smoothstep(0.75, 0.97, f + 0.15 * vnoise2(P.xz / 2.0)) * smoothstep(0.35, 0.55, vnoise2(P.xz / 4.0 + 1.3));
    float facePatch = smoothstep(0.66, 0.8, fb[FB_FACE]) * smoothstep(0.55, 0.85, up);
    float ice = max(drape, facePatch);
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.7 * smoothstep(0.55, 0.85, vnoise2(P.xz / 6.0 + 9.0)));
    bluff = mix(bluff, iceC * (0.8 + 0.3 * tRotNoise(P.xz * 3.0)), ice);
    bluffRough = mix(0.95, 0.7, ice);
    bluffH0 = 0.06 * rill * tLod(foot, 0.3) + 0.03 * cob + 0.04 * ice * vnoise2(P.xz * 4.0) * tLod(foot, 0.2);
    // Baked bluff set: sediment beds, cobbles, rills and the topsoil band
    // at the crest, mapped by distance along the face and depth below the
    // crest. The procedural colour stays the macro tone.
    float txL = tLod(foot, 0.25) * uTxOn;
    if (txL > 0.0 && wFace > 0.0) {
      float depth = bluffH * (1.0 - f);
      vec2 g = vec2(P.z, -depth) / 4.0;
      vec2 uv = bluffUV(P.z, depth);
      TxSample t = txSampleGrad(txBluffA, txBluffB, uv, dFdx(g), dFdy(g));
      float k = txL * (1.0 - ice);
      bluff = mix(bluff, txDetail(bluff, t.albedo, txBluffMean, 0.9), k);
      bluffRough = mix(bluffRough, t.rough, k);
      // Tangent frame: u along the shore (+z), v up the face.
      vec3 T = normalize(vec3(0.0, 0.0, 1.0) - Ng * Ng.z);
      vec3 Bv = normalize(cross(T, Ng)); Bv *= sign(Bv.y + 1e-4);
      txOff += (T * t.n.x + Bv * t.n.y) * k * wFace;
      txAO = mix(txAO, t.ao, k * wFace);
    }
  }

  // ---- land: terrace, bluff top, hills ----
  vec3 land; float landRough = 0.95; float landH = 0.0;
  // How much of the land is a grass or scrub canopy (rather than soil,
  // gravel, asphalt or a low ice-plant mat), for the canopy lighting below.
  float landCanopy = 1.0;
  float scrubShade = 1.0;   // the scrub mounds' gaps: sky and sun
  {
    vec2 xz = P.xz;
    // Aspect: north-facing slopes hold moisture (greener, more scrub);
    // south and west faces dry out first.
    vec2 g2 = Ng.xz / max(up, 0.2);
    float northness = tSat(-g2.y * 1.5);
    float sunny = tSat((g2.y * 0.7 - g2.x * 0.5) * 1.5);
    float dryness = tSat(0.08 + 0.6 * (fb[FB_DRY] - 0.5) * 2.0 + 0.18 * sunny - 0.3 * northness - 0.5 * canyon);
    float gv = fb[FB_GRASS];
    vec3 grass = mix(C_GRASS_G1, C_GRASS_G2, gv);
    grass = mix(grass, mix(C_GRASS_GOLD, C_GRASS_TAN, vnoise2(xz / 60.0)), smoothstep(0.45, 0.8, dryness));
    // Fine mottling of tufts and bare soil, faded with distance.
    grass *= 0.86 + 0.12 * (tRotNoise(xz / 9.0) - 0.5) + 0.24 * tRotNoise(xz / 1.7) * tLod(foot, 2.0);
    // Within a few tens of metres: the sod's own tufts and gaps.
    if (foot < 0.072) {
      vec2 sod = tSod(xz, foot);
      grass *= sod.x;
      landH += sod.y;
    }

    // Coastal scrub: coyote brush and sagebrush in drainages, on north faces,
    // the lower slopes and most of the hillsides inland of the road; open
    // grass on the ridges and sunny faces. (grassSite.js is the twin; the
    // instanced mounds stand where this paints scrub.)
    float lowSlope = 1.0 - smoothstep(60.0, 260.0, P.y);
    float sp = 0.55 * fb[FB_SCRUB] + 0.5 * canyon + 0.22 * northness - 0.18 * sunny + 0.12 * lowSlope + 0.25 * (fb[FB_SCRUB_FINE] - 0.5) * lowSlope
      + ${Fl.toFixed(2)} * smoothstep(8.0, 30.0, roadD);
    float bush = tRotNoise(xz / 2.2 + 1.0);
    float scrub = smoothstep(0.5, 0.6, sp + 0.1 * (bush - 0.5) * tLod(foot, 2.0));
    vec3 scrubC = C_SCRUB * (0.75 + 0.45 * bush * tLod(foot, 1.5) + 0.12 * (1.0 - tLod(foot, 1.5)));
    // Inland of the road the scrub is the instanced mounds (grass.js), out to
    // ~470 m; here is what they average to, under them and beyond, so the
    // hills carry them all the way out: a tone per ~3 m (olive, grey-green,
    // brown) and dry gold over ~20 m patches, lit mound crowns and dark gaps
    // (bush, ~2 m), the gaps shut to the sky and the low sun, each scale
    // giving way to its mean where it is finer than a pixel.
    float mounds = scrub * smoothstep(6.0, 10.0, roadD);
    float lodM = tLod(foot, 1.5), lodH = tLod(foot, 4.0);
    vec3 aggC = mix(C_SCRUB_OLIVE, C_SCRUB_GREY, smoothstep(0.3, 0.7, mix(0.5, fb[FB_MND_TONE], lodH)));
    aggC = mix(aggC, C_SCRUB_BROWN, smoothstep(0.55, 0.85, fb[FB_MND_BROWN]) * 0.6);
    aggC = mix(aggC, C_SCRUB_GOLD, smoothstep(0.5, 0.85, fb[FB_MND_DRY]) * (0.25 + 0.5 * dryness));
    float crown = mix(0.5, smoothstep(0.25, 0.75, 0.6 * bush + 0.4 * fb[FB_MND_CROWN]), lodM);
    // The mounds stand in groups ~10 m across with darker lanes between:
    // what still shows of their texture from the far hills.
    float lodG = tLod(foot, 10.0);
    float grp = mix(0.5, smoothstep(0.3, 0.72, fb[FB_MND_GROUP] * 0.7 + fb[FB_MND_GROUP2] * 0.3), lodG);
    crown = mix(crown, crown * mix(0.6, 1.2, grp), 1.0 - 0.5 * lodM);
    aggC = mix(aggC, vec3(dot(aggC, vec3(0.3, 0.55, 0.15))), 0.15) * ${Rd.tone.toFixed(3)} * mix(0.55, 1.25, crown);
    scrubC = mix(scrubC, aggC, mounds);
    landCanopy *= 1.0 - 0.8 * mounds;
    scrubShade = mix(1.0, mix(0.55, 1.0, crown) * ${Rd.shade.toFixed(3)}, mounds);
    // Grey-green sage patches on the lower slopes and terrace.
    float sage = smoothstep(0.62, 0.7, fb[FB_SAGE]) * (1.0 - scrub);
    vec3 veg = mix(grass, C_SAGE * (0.85 + 0.3 * bush), sage * 0.8);
    veg = mix(veg, scrubC, scrub);
    landH += (0.6 * scrub + 0.12 * sage + 0.5 * mounds) * (bush - 0.3) * tLod(foot, 1.5) + 1.2 * mounds * (grp - 0.5) * tLod(foot, 6.0);

    // Canyon floors: oak, bay and redwood, dark and green.
    float cany = smoothstep(0.35, 0.85, canyon);
    float trees = smoothstep(0.4, 0.6, vnoise2(xz / 7.0) + 0.3 * cany);
    veg = mix(veg, C_CANYON * (0.7 + 0.45 * vnoise2(xz / 3.0)), cany * (0.55 + 0.45 * trees));
    landH += cany * 0.6 * (vnoise2(xz / 4.0) - 0.4) * tLod(foot, 1.5);

    // Bluff-top band: ice plant mats at the edge, then low scrub and bare
    // trampled soil to the road shoulder.
    float edge = 1.0 - smoothstep(1.0, 6.0 + 4.0 * vnoise2(vec2(P.z / 12.0, 2.0)), nCrest);
    float bareLod = tLod(foot, 0.15);
    bool bareOn = bareLod > 0.0 && nCrest < 16.0;
    // The band's domain-warped masks, from one tWarped call site: the
    // ice-plant mats (k = 0) and the path and scuffs (1, 2), where they show.
    vec3 warped = vec3(0.0);
    for (int k = 0; k < 3; k++) {
      if (k == 0 ? edge <= 0.0 : !bareOn) continue;
      float v = tWarped(k == 0 ? xz / 5.0 + 2.0 : k == 1 ? xz / 9.0 + 4.0 : xz / 1.2 + 6.0);
      warped += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * v;
    }
    float iceAmt = 0.0;
    vec3 iceTxN = vec3(0.0); float iceTxAO = 1.0, iceTxK = 0.0;
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.45 * smoothstep(0.6, 0.9, tRotNoise(xz / 7.0 + 9.0)));
    if (edge > 0.0) {
      iceAmt = edge * tIcePatch(warped.x);
      float nearIce = tLod(foot, 0.04);
      float iceH = 0.0;
      if (iceAmt > 0.01 && nearIce > 0.0) {
        vec4 lv = tIceLeaves(xz);
        vec3 leafC = mix(iceC, C_ICE_R * 1.1, lv.y * 0.6);
        leafC *= 0.75 + 0.45 * lv.x;
        vec3 closeC = mix(leafC * 0.6, leafC * 1.1, max(lv.x, 1.0 - lv.w));
        iceC = mix(iceC, closeC, nearIce);
        iceH = lv.z * tLod(foot, 0.12);
      }
      // Baked ice-plant set near the camera: leaf clusters with their own
      // relief and occlusion, rotated per patch to hide the tiling.
      float txI = tLod(foot, 0.02) * uTxOn * iceAmt;
      if (txI > 0.0) {
        float patchId = floor(tRotNoise(xz / 7.0) * 8.0);
        TxXform xf = txInstanceXform(patchId + 3.0, 3);
        TxSample t = txSample(txIceA, txIceB, txApply(xf, xz / 1.0));
        vec3 nT = txUnrotate(xf, t.n);
        iceC = mix(iceC, txDetail(iceC, t.albedo, txIceMean, 0.85), txI / max(iceAmt, 1e-3));
        iceTxN = vec3(nT.x, 0.0, nT.y); iceTxAO = t.ao; iceTxK = txI * wLand;
      }
      veg = mix(veg, iceC, iceAmt);
      landCanopy *= 1.0 - 0.5 * iceAmt;
      landRough = mix(0.95, 0.6, iceAmt);
      landH = mix(landH, iceH, iceAmt);
    }
    // Bare soil only in a narrow path along the bluff top and small scuffs.
    if (bareOn) {
      float path = (1.0 - smoothstep(0.012, 0.03, abs(warped.y - 0.5))) * (1.0 - smoothstep(4.0, 16.0, nCrest));
      float scuff = smoothstep(0.82, 0.88, warped.z) * (1.0 - iceAmt);
      float bare = max(path, scuff * 0.6) * bareLod;
      veg = mix(veg, C_DIRT * (0.75 + 0.3 * tRotNoise(xz * 4.0)), bare);
      iceTxK *= 1.0 - bare;
      landCanopy *= 1.0 - bare;
      landH -= 0.01 * bare;
    }
    txOff += iceTxN * iceTxK;
    txAO = mix(txAO, iceTxAO, iceTxK);
    // Road cut (uphill, landward side): bare weathered regolith and rock with
    // a little ice plant. Fill (seaward side): mostly ice plant.
    float roadSlope = smoothstep(5.0, 6.5, ad) * (1.0 - smoothstep(16.0, 24.0, ad)) * smoothstep(0.95, 0.8, up);
    float cut = roadSlope * step(0.0, roadD);
    float fill = roadSlope * (1.0 - step(0.0, roadD));
    vec3 cutC = mix(C_BLUFF, C_ROCK_WARM, smoothstep(0.4, 0.6, fb[FB_CUT])) * (0.8 + 0.3 * vnoise2(xz * 1.5));
    float cutIce = smoothstep(0.55, 0.7, fb[FB_CUT_ICE]);
    veg = mix(veg, mix(cutC, iceC, cutIce), cut);
    landCanopy *= 1.0 - cut * (1.0 - 0.5 * cutIce);
    veg = mix(veg, iceC, fill * smoothstep(0.3, 0.45, fb[FB_CUT_ICE]));

    // Gravel and dirt shoulder.
    vec3 dirt = C_DIRT * (0.8 + 0.35 * fb[FB_DIRT] * tLod(foot, 0.3) + 0.1 * vnoise2(xz / 5.0));
    land = mix(veg, dirt, wShoulder / max(wLand, 1e-3));
    landCanopy *= 1.0 - wShoulder / max(wLand, 1e-3);

    // Asphalt with patches and the paint: double yellow centre, white edges.
    float ww = max(fwidth(roadD), 1e-4);
    vec3 asphalt = C_ASPHALT * (0.75 + 0.35 * fb[FB_ASPHALT] * tLod(foot, 0.2) + 0.2 * (vnoise2(xz / 11.0) - 0.5));
    // Tyre-polished lanes are a little darker and smoother.
    float wheel = tBand(ad, 0.9, 1.6, ww) + tBand(ad, 2.4, 3.1, ww);
    asphalt *= 1.0 - 0.1 * wheel;
    float paintW = 0.8 + 0.2 * vnoise2(xz * 2.0);
    float yellow = (tBand(roadD, 0.06, 0.17, ww) + tBand(roadD, -0.17, -0.06, ww)) * paintW;
    float white = tBand(ad, 3.55, 3.67, ww) * paintW;
    // Lines narrower than a pixel average into the asphalt instead of shimmering.
    float lw = smoothstep(0.08, 0.02, ww);
    yellow *= mix(0.5, 1.0, lw); white *= mix(0.5, 1.0, lw);
    asphalt = mix(asphalt, C_LINE_Y * 0.85, yellow);
    asphalt = mix(asphalt, C_LINE_W * 0.85, white);
    float roadMix = wRoad / max(wLand, 1e-3);
    land = mix(land, asphalt, roadMix);
    landRough = mix(landRough, mix(0.82, 0.65, max(yellow, white)), roadMix);
    landH *= 1.0 - roadMix;
    landCanopy *= 1.0 - roadMix;
    landH += roadMix * 0.003 * vnoise2(xz * 20.0) * tLod(foot, 0.02);
  }

  // ---- granodiorite ----
  vec3 rock; float rockRough; float rockH = 0.0;
  if (wRock > 0.003) {
    float big = fb3[FB3_BIG];
    float med = fb3[FB3_MED];
    float fine = vnoise3(P * 2.3);
    rock = mix(C_ROCK_GREY, C_ROCK_WARM, smoothstep(0.35, 0.68, big));
    rock *= 0.6 + 0.4 * med + 0.12 * (fine - 0.5) * tLod(foot, 0.4);
    // Joints: dark cracks in two families.
    float j1 = abs(vnoise3(P * vec3(0.11, 0.05, 0.11) + 4.0) - 0.5);
    float j2 = abs(vnoise3(P * vec3(0.05, 0.13, 0.07) + 9.0) - 0.5);
    float crack = (1.0 - smoothstep(0.0, 0.035, j1)) + (1.0 - smoothstep(0.0, 0.03, j2));
    crack = tSat(crack) * tLod(foot, 0.6);
    rock = mix(rock, C_ROCK_DARK * 0.45, crack * 0.65 + 0.15 * (1.0 - tLod(foot, 0.6)));
    // Lichens: orange on the upper, sunnier surfaces; black in the splash zone.
    float lichO = smoothstep(0.66, 0.78, fb3[FB3_LICHEN_O]) * smoothstep(3.0, 8.0, P.y) * smoothstep(0.2, 0.7, up + 0.3);
    rock = mix(rock, C_LICHEN_O, lichO * 0.75 * tLod(foot, 0.5) + lichO * 0.4 * (1.0 - tLod(foot, 0.5)));
    float splash = smoothstep(7.0, 2.5, P.y + 2.0 * vnoise2(P.xz / 9.0));
    float lichB = smoothstep(0.42, 0.6, fb3[FB3_LICHEN_B]) * splash;
    rock = mix(rock, C_LICHEN_B, lichB * 0.7);
    // Wet dark rock and algae at the bottom.
    float wetR = smoothstep(2.2, 0.6, P.y + 0.8 * vnoise2(P.xz / 4.0));
    rock = mix(rock, C_ROCK_DARK * 0.55, wetR * 0.8);
    rock = mix(rock, C_ALGAE * 0.6, smoothstep(0.7, -0.2, P.y) * 0.7);
    rockRough = mix(0.88, 0.4, wetR);
    // Scrub and grass ledges on headland tops and on flatter rock.
    float ledge = smoothstep(0.82, 0.93, up) * smoothstep(0.4, 0.6, vnoise2(P.xz / 9.0)) * smoothstep(6.0, 15.0, P.y);
    rock = mix(rock, mix(C_SCRUB, C_GRASS_GOLD, vnoise2(P.xz / 21.0)) * 0.9, ledge);
    rockH = 0.5 * med * tLod(foot, 1.0) + 0.06 * fine * tLod(foot, 0.3) - 0.15 * crack;
    // Baked granodiorite, triplanar at two scales (2.5 m and 0.92 m) to break
    // the repeat, wet and algae-covered in the intertidal band. Fades out
    // where its detail is sub-pixel.
    float txR = tLod(foot, 0.3) * uTxOn;
    if (txR > 0.0) {
      TxSample a = txTriplanar(txGraniteA, txGraniteB, P, Ng, 2.5, 4.0);
      TxSample b = txTriplanar(txGraniteA, txGraniteB, P + 7.3, Ng, 0.92, 4.0);
      float wetB = smoothstep(2.6, 0.8, P.y + 0.8 * vnoise2(P.xz / 4.0));
      float film = 0.0, filmRough = 1.0;
      if (wetB > 0.01) {
        TxSample w = txTriplanar(txGraniteWetA, txGraniteWetB, P, Ng, 2.5, 4.0);
        a.albedo = mix(a.albedo, w.albedo, wetB); a.rough = mix(a.rough, w.rough, wetB);
        // A glassy water film pooled in the hollows of the intertidal rock:
        // the set's clearcoat amount and roughness, kept to the low points.
        // (Standard material: the film pulls roughness toward its own.)
        vec4 wc = txTriplanarTex(txGraniteWetC, P, Ng, 2.5, 4.0);
        float hollow = 1.0 - smoothstep(0.38, 0.6, w.height);
        film = wc.r * wetB * mix(0.35, 1.0, hollow);
        filmRough = max(wc.g, 0.04);
      }
      vec3 det = a.albedo * (b.albedo / max(txGraniteMean, vec3(1e-3)));
      rock = mix(rock, txDetail(rock, det, txGraniteMean, 0.8), txR);
      rockRough = mix(rockRough, a.rough, txR);
      rockRough = mix(rockRough, filmRough, film * 0.9 * txR);
      txOff += ((a.n - Ng) + 0.5 * (b.n - Ng)) * txR * wRock;
      txAO = mix(txAO, a.ao * mix(1.0, b.ao, 0.5), txR * wRock);
    }
  } else {
    rock = vec3(0.0); rockRough = 0.9;
  }

  alb = sand * wBeach + bluff * wFace + land * wLand;
  rough = sandRough * wBeach + bluffRough * wFace + landRough * wLand;
  h = bluffH0 * wFace + landH * wLand;
  alb = mix(alb, rock, wRock);
  rough = mix(rough, rockRough, wRock);
  h = mix(h, rockH, wRock);

  // Driftwood contact (sampled in the sand block): sand banked against the
  // logs, shaded as relief, and the sky they hide (applied below).
  h += contact.y * wBeach;

  gAlbedo = alb;
  gRough = rough;
  gNrmW = normalize(mix(tBump(P, Ng, h), sandN, wBeach * (1.0 - wRock)) + txOff);
  gMirrorW *= 1.0 - wRock;

  // ---- light visibility ----
  // Sky visibility from the heightfield, plus the bluff hiding the sky from
  // the back beach at its toe.
  float sky = terrainSkyVisibility(P);
  float toeOcc = wBeach * bluffH / (bluffH + 2.0 * max(-nToe, 0.0) + 1.0);
  sky *= 1.0 - 0.45 * toeOcc;
  sky *= 1.0 - contact.x * wBeach;
  // Crevices in rock and under scrub.
  sky *= 1.0 - 0.35 * wRock * tSat(0.5 - rockH * 2.0);
  sky *= txAO;
  gSkyVis = tSat(sky) * mix(1.0, scrubShade, wLand * (1.0 - wRock));

  float sun = cloudShadow(P);
  // The heightmap march shadows slopes facing away from the sun softly; a
  // hard cutoff on the normal broke into spikes on the long far triangles.
  if (sun > 0.0) sun *= terrainShadow(P, Ng, uSunDir);
  sun *= mix(1.0, scrubShade, wLand * (1.0 - wRock));
  // The projected shadows (grassShadow.js): the plants, and near the camera
  // the small things on the ground in place of the shadow map.
  sun *= grassShadowAt(vViewPosition.z, wLand * landCanopy * (1.0 - wRock));

  // Canopy lighting. Seen from near the ground, a meadow is a layer of
  // near-vertical blades: at a low sun their sunward sides take almost the
  // full beam (a flat surface takes only sin(elevation) of it), and they see
  // less of the sky than open ground. So sunlit grass glows and shadows on it
  // read strongly. From above, the canopy looks like ordinary ground again.
  // grass.js lights its blades the same way, so the two match where blades fade.
  vec3 V = normalize(cameraPosition - P);
  float canopy = wLand * landCanopy * (1.0 - wRock) * (1.0 - smoothstep(0.25, 0.75, dot(V, Ng)));
  vec3 bladeN = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0));
  gDirN = normalize((viewMatrix * vec4(normalize(mix(gNrmW, bladeN, canopy)), 0.0)).xyz);
  gSunVis = sun * mix(1.0, CANOPY_SUN, canopy) * mix(1.0, sandShadow, wBeach);
  gSkyVis *= mix(1.0, CANOPY_SKY, canopy);
}
`,_1=`
if (uTerrainDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uTerrainDebug == 2) gl_FragColor = vec4(vec3(gSkyVis), 1.0);
if (uTerrainDebug == 3) gl_FragColor = vec4(gAlbedo, 1.0);
if (uTerrainDebug == 4) gl_FragColor = vec4(gNrmW * 0.5 + 0.5, 1.0);
if (uTerrainDebug == 5) gl_FragColor = vec4(reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
if (uTerrainDebug == 6) gl_FragColor = vec4(reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if (uTerrainDebug == 7) gl_FragColor = vec4(vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0])), 1.0);
#endif
`});import*as as from"./vendor/three-0.187.0/three.module.js";function Ns(t,e){let a=t.attributes.position.count,o=new Float32Array(a*3);for(let s=0;s<a;s++)o[s*3]=e.r,o[s*3+1]=e.g,o[s*3+2]=e.b;return t.setAttribute("color",new as.BufferAttribute(o,3)),t}function Dl(t){let e=0,a=0;for(let h of t)e+=h.attributes.position.count,a+=h.index?h.index.count:h.attributes.position.count;let o=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(a),n=0,i=0;for(let h of t){let c=h.attributes.position,d=h.attributes.color;for(let f=0;f<c.count;f++)o[(n+f)*3]=c.getX(f),o[(n+f)*3+1]=c.getY(f),o[(n+f)*3+2]=c.getZ(f),s[(n+f)*3]=d.getX(f),s[(n+f)*3+1]=d.getY(f),s[(n+f)*3+2]=d.getZ(f);if(h.index)for(let f=0;f<h.index.count;f++)r[i++]=n+h.index.getX(f);else for(let f=0;f<c.count;f++)r[i++]=n+f;n+=c.count}let l=new as.BufferGeometry;return l.setAttribute("position",new as.BufferAttribute(o,3)),l.setAttribute("color",new as.BufferAttribute(s,3)),l.setIndex(new as.BufferAttribute(r,1)),l}var zl=Y(()=>{});import*as vt from"./vendor/three-0.187.0/three.module.js";function Pl(t,e,a,o,s,r,n,i,l){let h=new vt.IcosahedronGeometry(1,2),c=h.attributes.position;for(let d=0;d<c.count;d++){let f=c.getX(d),u=c.getY(d),p=c.getZ(d),m=.8+.4*Be(f*2.3+i,p*2.3+u*1.7);c.setXYZ(d,e+f*s*m,a+u*r*m,o+p*n*m)}return Ns(h,l)}function Zn(t,e,a,o,s,r,n,i,l){let h=Math.hypot(o-t,s-e,r-a),c=new vt.CylinderGeometry(i,n,h,7,1,!0);c.translate(0,h/2,0);let d=new vt.Vector3(o-t,s-e,r-a).normalize();return c.applyQuaternion(new vt.Quaternion().setFromUnitVectors(new vt.Vector3(0,1,0),d)),c.translate(t,e,a),Ns(c,l)}function T1(t){let e=Ke(t*17+3),a=new vt.Color("#4A3C30"),o=[],s=.25+.2*e(),r=2+Math.floor(e()*2),n=[];for(let h=0;h<r;h++){let c=e()*Ld,d=4+2.5*e(),f=Math.cos(c)*1.5+s*d+1.5,u=Math.sin(c)*2.5;o.push(Zn(0,-.5,0,f*.5,d*.6,u*.5,.45,.3,a)),o.push(Zn(f*.5,d*.6,u*.5,f,d,u,.3,.15,a)),n.push([f,d,u])}let i=9+Math.floor(e()*5);for(let h=0;h<i;h++){let[c,d,f]=n[h%n.length],u=e(),p=c+(u-.35)*7,m=f+(e()-.5)*7,v=d+.5+2.2*e()-.08*Math.abs(m-f)*2+.25*(p-c),x=.75+.35*e(),g=new vt.Color("#2F3E2A").multiplyScalar(x);o.push(Pl(e,p,v,m,2.2+1.6*e(),.9+.7*e(),2+1.5*e(),t+h,g))}let l=Dl(o);return l.computeVertexNormals(),l}function R1(t){let e=Ke(t*29+11),a=[],o=new vt.Color("#3E3228");if(t%2===0){let r=22+12*e();a.push(Zn(0,-1,0,0,r,0,.9,.2,o));for(let n=0;n<7;n++){let i=r*(.3+.1*n),l=(1-i/r)*4.5+.8;a.push(Pl(e,e()-.5,i,e()-.5,l,r*.09,l,t+n,new vt.Color("#26331F").multiplyScalar(.8+.3*e())))}}else{a.push(Zn(0,-1,0,.5,4,0,.6,.35,o));for(let r=0;r<6;r++)a.push(Pl(e,(e()-.5)*7,6+3*e(),(e()-.5)*7,3+2*e(),2.2+e(),3+2*e(),t+r,new vt.Color("#34422A").multiplyScalar(.75+.35*e())))}let s=Dl(a);return s.computeVertexNormals(),s}function kd(t,e,a,o,s){let r=[],n=new vt.Matrix4,i=new vt.Quaternion,l=new vt.Vector3,h=new vt.Vector3,c=t.map(()=>[]);return a.forEach((d,f)=>c[f%t.length].push(d)),t.forEach((d,f)=>{let u=c[f];if(!u.length)return;let p=new vt.InstancedMesh(d,e,u.length);u.forEach((m,v)=>{i.setFromAxisAngle(new vt.Vector3(0,1,0),m.yaw??s()*Ld),l.setScalar(m.scale),h.set(m.x,m.y,m.z),n.compose(h,i,l),p.setMatrixAt(v,n)}),p.name=o,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),r.push(p)}),r}function Fd({seed:t=3}={}){let e=Ke(t),a=new vt.Group;a.name="trees";let o={},s=[],r=[[-1180,60,9],[-1020,90,7],[-870,40,5],[-1300,120,6],[-200,50,4],[-120,70,3]];for(let[l,h,c]of r)for(let d=0;d<c;d++){let f=l+(e()-.5)*70,u=h+(e()-.5)*40,p=100;for(let m=0;m<4;m++)bt(p,f,o),p+=u-o.roadDist;bt(p,f,o),!(o.headland>.3||Math.abs(o.roadDist)<9)&&s.push({x:p,y:o.y,z:f,scale:.8+.5*e(),yaw:(e()-.5)*.5})}let n=mr({name:"cypress",roughness:.9});a.add(...kd([0,1,2].map(T1),n,s,"cypress",e));let i=[];for(let l=0;l<6e4&&i.length<900;l++){let h=60+e()*2600,c=-2200+e()*3600;if(bt(h,c,o),o.canyon<.6||o.roadDist<25||o.y<15||o.y>520||o.headland>.2||e()>(o.canyon-.55)*2.5)continue;let d=o.y,f=0;for(let[u,p]of[[70,0],[-70,0],[0,70],[0,-70]])f+=bt(h+u,c+p,{}).y;f/4-d<6||i.push({x:h,y:d,z:c,scale:.7+.6*e()})}return a.add(...kd([0,1,2,3].map(R1),n,i,"canyon-trees",e)),a.userData.counts={cypress:s.length,canyon:i.length},a}var Ld,Hd=Y(()=>{Xt();kt();zl();uo();Ld=Math.PI*2});import*as pt from"./vendor/three-0.187.0/three.module.js";function A1(){let t=mr({name:"post",roughness:.9});return t.color.set("#8E877C"),wd(()=>{Tl(t,Vn("post"),{uvMetres:"vec2(uv.y * 1.1, uv.x * 0.16)",seed:"matrix",rotation:1}),t.color.set(16777215)}),t}function M1(t){let e=Ke(t*13+1),a=new pt.BoxGeometry(.15,1.1,.15,1,10,1).translate(0,.45,0),o=a.attributes.position,s=1,r=[(e()-.5)*.12,(e()-.5)*.12];for(let n=0;n<o.count;n++){let i=o.getX(n),l=o.getY(n),h=o.getZ(n),c=(l+.1)*.04;i+=.006*Math.sin(l*5+1.3),h+=.006*Math.cos(l*4),[i,h]=[i*Math.cos(c)-h*Math.sin(c),i*Math.sin(c)+h*Math.cos(c)],l>s-1e-4&&(l+=r[0]*i/.075*.25+r[1]*h/.075*.25+.008*Math.sin(i*70+h*40)),o.setXYZ(n,i,l,h)}return Ns(a,new pt.Color(1,1,1)),a.computeVertexNormals(),a}function C1(t,e,a){let o=100;for(let s=0;s<5;s++)bt(o,t,a),o+=e-a.roadDist;return o}function Dd({seed:t=5}={}){let e=Ke(t),a={},o=new pt.Group;o.name="roadside";let s=[];for(let d=380;d<1010;d+=2.6)s.push([d,-5.4]);for(let d=-48;d<44;d+=2.2)s.push([d,-10.5]);let r=new pt.InstancedMesh(M1(t),A1(),s.length),n=new pt.Matrix4,i=new pt.Quaternion,l=new pt.Vector3(1,1,1),h=new pt.Vector3,c=[];if(s.forEach(([d,f],u)=>{let p=C1(d,f,a),m=Ve(p,d);i.setFromAxisAngle(new pt.Vector3(0,1,0),(e()-.5)*.3),l.set(1,.85+.3*e(),1),h.set(p,m,d),n.compose(h,i,l),r.setMatrixAt(u,n),d>590&&f===-5.4&&c.push(new pt.Vector3(p+.12,m+.72,d))}),r.name="road-posts",r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),c.length>1){let d=[],f=[],u=[[0,.17],[.05,.11],[0,.05],[.05,-.01],[0,-.07]];for(let g of c)for(let[b,S]of u)d.push(g.x-b,g.y+S,g.z);let p=u.length;for(let g=0;g<c.length-1;g++)for(let b=0;b<p-1;b++){let S=g*p+b,w=S+1,y=S+p,T=y+1;f.push(S,w,y,w,T,y)}let m=new pt.BufferGeometry;m.setAttribute("position",new pt.Float32BufferAttribute(d,3)),m.setIndex(f),Ns(m,new pt.Color("#A4A6A2")),m.computeVertexNormals();let v=mr({name:"guardrail",roughness:.45,side:pt.DoubleSide}),x=new pt.Mesh(m,v);x.name="guardrail",x.castShadow=x.receiveShadow=!0,o.add(x)}return o}var zd=Y(async()=>{Xt();kt();zl();uo();await Ds();await zs()});import*as Rt from"./vendor/three-0.187.0/three.module.js";function F1(t){let e=Ke(t),a=new vo;for(let o=0;o<6;o++){let[s,r,n]=La(e,.12);a.strip({rx:s,rz:r,len:.14+.14*e(),a0:.2+.5*e(),bend:.4*e(),az:n+(e()-.5),w:.012,segs:2,part:Yt.CARPET,rand:e()})}return a.geometry()}function Nd(t,{stalks:e,segs:a,heads:o,widthMul:s}){let r=Ke(t),n=new vo;for(let i=0;i<e;i++){let[l,h]=La(r,.14),c=r()<.28,d=.4+.4*r(),f=r()*ka,u=r(),p=c?.8+.6*r():.05+.3*r(),m=n.strip({rx:l,rz:h,len:d,a0:p,bend:.15+.45*r(),az:f,w:.0013*s,segs:a,part:Yt.STRAW,rand:u,profile:"stem"});if(o&&r()<.6){let v=r()<.55,x=v?3+Math.floor(r()*3):2+Math.floor(r()*3);for(let g=0;g<x;g++){let b=v?r()*ka:f+(r()-.5)*1.2;n.strip({rx:l,rz:h,y0:Math.max(.02,m[1]-.02*g),len:v?.02+.012*r():.03+.02*r(),a0:v?2.3+.5*r():1.6+.6*r(),bend:.2,az:b,w:v?.0028:.002,segs:2,profile:"spindle",part:Yt.HEAD,rand:r(),t0:.95,t1:1});let S=6,w=n.pos,y=w.length;for(let T=y-S*3;T<y;T+=3)w[T]+=m[0]-l,w[T+2]+=m[2]-h}}}for(let i=0;i<Math.ceil(e/2);i++){let[l,h,c]=La(r,.12);n.strip({rx:l,rz:h,len:.1+.12*r(),a0:.6+.5*r(),bend:.6,az:c,w:.002*s,segs:Math.max(1,a-2),part:Yt.STRAW,rand:r(),fold:s>1?0:.8})}return n.geometry()}function Wd(t,{leaves:e,skirt:a,panicles:o,segs:s,widthMul:r}){let n=Ke(t),i=new vo;for(let l=0;l<e;l++){let[h,c,d]=La(n,.2);i.strip({rx:h,rz:c,len:.55+.45*n(),a0:.15+.45*n(),bend:.8+.9*n(),az:d+(n()-.5)*.8,w:(.005+.002*n())*r,segs:s,part:Yt.REED,rand:n(),fold:r>1?0:.9})}for(let l=0;l<a;l++){let[h,c,d]=La(n,.24);i.strip({rx:h,rz:c,len:.4+.3*n(),a0:1+.45*n(),bend:.4,az:d,w:.005*r,segs:Math.max(1,s-1),part:Yt.REED_DEAD,rand:n(),fold:r>1?0:.6})}for(let l=0;l<o;l++){let[h,c]=La(n,.12);i.strip({rx:h,rz:c,len:.95+.4*n(),a0:.05+.2*n(),bend:.15+.3*n(),az:n()*ka,w:.0018*r,segs:s,part:Yt.PANICLE,rand:n(),profile:"panicle"})}return i.geometry()}function H1(t){let e=Ke(t),a=new vo;for(let o=0;o<14;o++){let[s,r,n]=La(e,.07);a.strip({rx:s,rz:r,len:.18+.15*e(),a0:.2+.5*e(),bend:.6+.5*e(),az:n,w:.0016,segs:3,part:Yt.NEEDLE,rand:e(),fold:1.2})}for(let o=0;o<4;o++){let[s,r]=La(e,.05),n=e()*ka,i=a.strip({rx:s,rz:r,len:.32+.16*e(),a0:.1+.25*e(),bend:.3+.3*e(),az:n,w:.0011,segs:3,part:Yt.NEEDLE,rand:e(),profile:"stem"});for(let l=0;l<4;l++){a.strip({rx:s,rz:r,y0:i[1],len:.08+.05*e(),a0:.9+.8*e(),bend:.8,az:n+(e()-.5)*2,w:8e-4,segs:2,part:Yt.AWN,rand:e(),profile:"stem",t0:.9,t1:1});let h=a.pos,c=h.length;for(let d=c-18;d<c;d+=3)h[d]+=i[0]-s,h[d+2]+=i[2]-r}}return a.geometry()}function D1(t){let e=Ke(t),a=new vo;for(let o=0;o<22;o++){let[s,r,n]=La(e,.08);a.strip({rx:s,rz:r,len:.08+.12*e(),a0:.1+.6*e(),bend:.3+.5*e(),az:n,w:.0013,segs:2,part:Yt.FESCUE,rand:e()})}return a.geometry()}function z1(t){let e=Ke(t),a=new vo;for(let o=0;o<16;o++){let[s,r,n]=La(e,.13);a.strip({rx:s,rz:r,len:.05+.04*e(),a0:.9+.5*e(),bend:-.5-.4*e(),az:n+(e()-.5)*1.5,w:.0045,segs:2,part:Yt.ICE,rand:e(),profile:"stem",fold:1.6})}return a.geometry()}function Gd(t,{seg:e,rings:a,cards:o=0}){let s=Ke(t),r=Array.from({length:7},()=>{let T=s()*ka,E=.15+s()*1.1;return[Math.cos(T)*Math.cos(E),Math.sin(E),Math.sin(T)*Math.cos(E),.1+.14*s()]}),n=(T,E,_)=>{let R=1+.2*(ua(T*3.5+5,E*3.5,_*3.5)-.5)+.1*(ua(T*8+9,E*8,_*8)-.5);for(let[L,H,W,U]of r)R+=U*Math.exp(-((T-L)**2+(E-H)**2+(_-W)**2)*5);return R},i=[],l=[],h=[],c=[],d=[],f=[],u=(T,E,_,R,L=0,H=0,W=0)=>{i.push(T,E,_),l.push(R,Yt.SCRUB,s(),0),h.push(0,0),c.push(0,0,-1),d.push(L,H,W)},p=.78;for(let T=0;T<e;T++){let E=T/e*ka;u(Math.cos(E)*1.04,-.12,Math.sin(E)*1.04,0)}for(let T=0;T<a;T++){let E=T/a*Math.PI*.5;for(let _=0;_<e;_++){let R=(_+.5*T)/e*ka,L=Math.cos(E)*Math.cos(R),H=Math.sin(E),W=Math.cos(E)*Math.sin(R),U=n(L,H,W);u(L*U,H*U*p,W*U,Math.max(0,H*U*p))}}{let T=n(0,1,0);u(0,T*p,0,T*p)}let m=a+1;for(let T=0;T<m-1;T++)for(let E=0;E<e;E++){let _=T*e+E,R=T*e+(E+1)%e,L=_+e,H=R+e;f.push(_,L,R,R,L,H)}let v=m*e,x=(m-1)*e;for(let T=0;T<e;T++)f.push(x+T,v,x+(T+1)%e);let g=i.length/3,b=[];for(let T=0;T<o;T++){let E=s()*ka,_=Math.sqrt(s())*.97+.03,R=Math.sqrt(1-_*_),L=R*Math.cos(E),H=R*Math.sin(E),W=n(L,_,H)*(.93+.05*s()),U=L*W,P=_*W*p,Z=H*W,B=new Rt.Vector3(L,_/p,H).normalize(),j=new Rt.Vector3(-H,0,L).normalize();j.lengthSq()<.5&&j.set(1,0,0);let se=new Rt.Vector3().crossVectors(B,j),ye=s()*ka,M=j.clone().multiplyScalar(Math.cos(ye)).addScaledVector(se,Math.sin(ye)).clone().multiplyScalar(.4+.6*s()).addScaledVector(B,.25+.6*s()).add(new Rt.Vector3(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)).normalize(),z=new Rt.Vector3().crossVectors(M,B);z.lengthSq()<1e-4&&z.copy(j),z.normalize().applyAxisAngle(M,(s()-.5)*1.2);let C=.28+.16*s(),V=C,I=i.length/3,O=Math.max(0,P);for(let[F,A]of[[0,0],[1,0],[0,1],[1,1]]){let k=new Rt.Vector3(U,P,Z).addScaledVector(M,(A-.15)*C).addScaledVector(z,(F-.5)*V);u(k.x,k.y,k.z,O+A*C*M.y,F,A,1),b.push(B)}f.push(I,I+1,I+2,I+1,I+3,I+2)}let S=0;for(let T=0;T<l.length;T+=4)S=Math.max(S,l[T]);for(let T=0;T<l.length;T+=4)l[T]=Math.min(1,l[T]/S);let w=new Rt.BufferGeometry;w.setAttribute("position",new Rt.Float32BufferAttribute(i,3)),w.setAttribute("aBlade",new Rt.Float32BufferAttribute(l,4)),w.setAttribute("aRoot",new Rt.Float32BufferAttribute(h,2)),w.setAttribute("aSide",new Rt.Float32BufferAttribute(c,3)),w.setAttribute("aCard",new Rt.Float32BufferAttribute(d,3)),w.setIndex(f),w.computeVertexNormals();let y=w.attributes.normal.array;return b.forEach((T,E)=>{let _=(g+E)*3;y[_]=T.x,y[_+1]=T.y,y[_+2]=T.z}),w}function P1(t){let e=Ke(t),a=new vo;for(let s=0;s<46;s++){let[r,n,i]=La(e,.3);a.strip({rx:r,rz:n,len:.9+.6*e(),a0:.25+.5*e(),bend:1.2+.9*e(),az:i+(e()-.5)*.6,w:.006,segs:4,part:Yt.REED,rand:e(),fold:.7})}let o=6+Math.floor(e()*4);for(let s=0;s<o;s++){let[r,n]=La(e,.15),i=e()*ka,l=a.strip({rx:r,rz:n,len:1.9+.8*e(),a0:.03+.12*e(),bend:.08+.1*e(),az:i,w:.004,segs:4,part:Yt.HEAD,rand:e(),profile:"stem"}),h=e();for(let c=0;c<5;c++){let d=a.pos.length;a.strip({rx:r,rz:n,y0:l[1]-.1,len:.38+.15*h,a0:.04+.1*e(),bend:.06,az:i+c*ka/5,w:.022,segs:3,part:Yt.PLUME,rand:h,profile:"spindle"});for(let f=d;f<a.pos.length;f+=3)a.pos[f]+=l[0]-r,a.pos[f+2]+=l[2]-n}}return a.geometry()}function Bd(t,e="high"){let a=e!=="low";return{tuft:F1(t+9),strawNear:Nd(t+2,{stalks:5,segs:a?4:3,heads:!0,widthMul:1}),strawFar:Nd(t+3,{stalks:4,segs:2,heads:!1,widthMul:2.2}),reedNear:Wd(t+4,{leaves:a?26:20,skirt:10,panicles:5,segs:a?4:3,widthMul:1}),reedFar:Wd(t+5,{leaves:12,skirt:4,panicles:2,segs:2,widthMul:1.8}),needle:H1(t+6),fescue:D1(t+7),ice:z1(t+8),scrubNear:Gd(t+10,{seg:a?14:10,rings:a?6:4,cards:a?340:200}),scrubFar:Gd(t+10,{seg:9,rings:3}),pampas:P1(t+11)}}var ka,Yt,Nl,k1,L1,Po,Pd,Wl,vo,La,Gl=Y(()=>{Xt();ka=Math.PI*2,Yt={CARPET:0,STRAW:1,HEAD:2,REED:3,REED_DEAD:4,PANICLE:5,NEEDLE:6,AWN:7,FESCUE:8,ICE:9,SCRUB:10,PLUME:11},Nl=[["#86A84E","#9AB45C"],["#A8946C","#948263"],["#B0A07A","#9C8C6A"],["#506048","#5E6A55"],["#8E8068","#7A6E5A"],["#9C8870","#8C7870"],["#52573F","#5E5E45"],["#A68474","#8E7268"],["#425235","#4E5A3A"],["#45572C","#506232"],["#000000","#000000"],["#CFC3AA","#C2B196"]],k1=[.4,1,1.1,.55,.35,1.2,.9,1.4,.5,.05,.05,.8],L1=[1,.45,.6,.8,.35,.5,.7,.6,.9,.5,.15,.55],Po=Nl.length,Pd=t=>{let e=new Rt.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},Wl=`
const vec3 PART_A[${Po}] = vec3[${Po}](${Nl.map(t=>Pd(t[0])).join(", ")});
const vec3 PART_B[${Po}] = vec3[${Po}](${Nl.map(t=>Pd(t[1])).join(", ")});
const float PART_STIFF[${Po}] = float[${Po}](${k1.map(t=>t.toFixed(2)).join(", ")});
const float PART_TRANS[${Po}] = float[${Po}](${L1.map(t=>t.toFixed(2)).join(", ")});
`,vo=class{constructor(){this.pos=[],this.blade=[],this.root=[],this.side=[],this.idx=[]}strip(e){let{rx:a,rz:o,len:s,a0:r,bend:n,az:i,w:l,segs:h,part:c,rand:d}=e,f=e.profile||"leaf",u=e.t0??0,p=e.t1??1,m=Math.cos(i),v=Math.sin(i),x=-v,g=m,b=a,S=e.y0??0,w=o,y=this.pos.length/3,T=[];for(let R=0;R<=h;R++){let L=R/h,H=r+n*(L+.5/h);T.push([b,S,w,L,H]);let W=s/h;b+=Math.sin(H)*m*W,w+=Math.sin(H)*v*W,S=Math.max(.01,S+Math.cos(H)*W)}let E=e.fold||0,_=E?3:2;for(let[R,L,H,W,U]of T){let P;W>=1?P=0:f==="stem"?P=l:f==="spindle"?P=l*Math.sin(Math.PI*W):f==="panicle"?P=W<.62?l:l*(1+3.2*Math.sin(Math.PI*Math.min(1,(W-.62)/.38))*(1.15-W)):P=l*Math.pow(1-W,.65)+4e-4;let Z=u+(p-u)*W;if(this.pos.push(R-x*P,L,H-g*P),this.side.push(-x,-g,P),E){let B=Math.sin(U)*m,j=Math.cos(U),se=Math.sin(U)*v,ye=-g*j,ve=g*B-x*se,M=x*j,z=P*E;this.pos.push(R+ye*z,L+ve*z,H+M*z),this.side.push(x,g,-1)}this.pos.push(R+x*P,L,H+g*P),this.side.push(x,g,P);for(let B=0;B<_;B++)this.blade.push(Z,c,d,l),this.root.push(a,o)}for(let R=0;R<h;R++){let L=y+R*_;for(let H=0;H<_-1;H++){let W=L+H,U=W+1,P=W+_,Z=P+1;this.idx.push(W,U,P,U,Z,P)}}return T[T.length-1]}geometry(){let e=new Rt.BufferGeometry;return e.setAttribute("position",new Rt.Float32BufferAttribute(this.pos,3)),e.setAttribute("aBlade",new Rt.Float32BufferAttribute(this.blade,4)),e.setAttribute("aRoot",new Rt.Float32BufferAttribute(this.root,2)),e.setAttribute("aSide",new Rt.Float32BufferAttribute(this.side,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}},La=(t,e)=>{let a=t()*ka,o=e*Math.sqrt(t());return[Math.cos(a)*o,Math.sin(a)*o,a]}});import*as Xe from"./vendor/three-0.187.0/three.module.js";function Ud(t){return{...t,...Ol,uTime:N.uTime,uGrassEye:Bl,uGrassEyeVel:Vd}}function ql(t,{density:e,lod:a,widen:o=1.5,shadows:s=null,cast:r=[26,38],bush:n=!1}){let i=new Xe.MeshStandardMaterial({color:16777215,roughness:n?.9:.75,metalness:0,side:n?Xe.FrontSide:Xe.DoubleSide});i.name=t,n&&(i.defines={GRASS_BUSH:""},i.side=Xe.DoubleSide);let l={uGrassDensity:{value:new Xe.Vector4(e.d0,e.floor,e.reach[0],e.reach[1])},uGrassLod:{value:new Xe.Vector4(a?a.band[0]:0,a?a.band[1]:1,a?a.mode==="far"?2:1:0,o)},uGrassCast:{value:new Xe.Vector2(r[0],r[1])}};return i.userData.lod=l.uGrassLod,s&&(i.userData.shadow=s.makeMaterial(Ud(l),G1)),i.onBeforeCompile=h=>{Object.assign(h.uniforms,xa(),Ud(l),Ca,{uSunColor:N.uSunColor,uScrubPaint:W1}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${$d}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${jd}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${B1}`).replace("#include <color_fragment>",`#include <color_fragment>
${n?O1:U1}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 1.0, gGrassFar);").replace("#include <normal_fragment_maps>",n?`#include <normal_fragment_maps>
// Lit with the dome's normal, so the shrub shades as a volume (the leaf
// cards too, whichever way they face), the dome bumped by its leaf clusters.
normal = normalize((viewMatrix * vec4(gBushLeaf, 0.0)).xyz);
if (vCard.z < 0.5 && gl_FrontFacing) {
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dFdx(gBushH) * r1 + dFdy(gBushH) * r2);
  vec3 nb = abs(det) * normal - grad;
  normal = dot(nb, nb) > 1e-20 ? normalize(nb) : normal;
}
gGrassDirN = normal;
gGrassCanopy = 0.0;`:`#include <normal_fragment_maps>
// Sky light: a normal bent about 60% of the way to the zenith, so thin faces
// do not flip between bright and black and the sward reads soft. Sun: each
// blade is lit as a thin cylinder along its own direction, which is how a
// canopy takes a low sun (see canopy.js and the terrain's matching canopy
// term). Looking steeply down the canopy reads as ground again, as the
// terrain does.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 Lv = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
  vec3 Tv = normalize((viewMatrix * vec4(vGrassTan, 0.0)).xyz);
  vec3 cyl = Lv - Tv * dot(Tv, Lv);
  cyl = dot(cyl, cyl) > 1e-6 ? normalize(cyl) : skyN;
  vec3 V = normalize(cameraPosition - vGrassWPos);
  gGrassCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gGrassDirN = normalize(mix(skyN, cyl, gGrassCanopy));
  gGrassSun *= mix(1.0, CANOPY_SUN, gGrassCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",ba("gGrassSun","gGrassDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gGrassCanopy)${n?" * gBushAO":""};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Light through the leaves: forward scattering toward the low sun and
  // diffuse transmission from behind.
  vec3 V = normalize(cameraPosition - vGrassWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  float trans = (0.3 + 1.5 * fwd) * smoothstep(0.1, 0.8, vGrassBlade.x) * PART_TRANS[int(vGrassBlade.y + 0.5)] * (1.0 - gGrassFar) * (1.0 - gGrassBlend);
  // Low sward: little light gets through a dense mat.
  if (int(vGrassBlade.y + 0.5) == 0 || int(vGrassBlade.y + 0.5) == 8) trans *= 0.4;
#ifdef GRASS_BUSH
  // Shrubs: the low sun through the thin leafy edges, seen against it.
  trans = (0.15 + 2.2 * pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0)) * gBushRim * gBushRim;
#endif
  totalEmissiveRadiance += uSunColor * gGrassAlb * vec3(0.7, 1.0, 0.55) * trans * 0.5 * gGrassSun / PI;
}`),da(h)},i.customProgramCacheKey=()=>n?"beach-grass-bush-v5":"beach-grass-v12",i}function Xd(t){let e=performance.now()/1e3,a=Math.min(.25,e-Od);if(a>1e-4){let o=N1.subVectors(t,Bl.value);o.length()>5?o.set(0,0,0):o.divideScalar(a),Vd.value.lerp(o,1-Math.exp(-a/.25)).clampLength(0,8)}Od=e,Bl.value.copy(t)}function Yd(){let t=new Xe.WebGLRenderTarget(Id,Id,{type:Xe.UnsignedByteType,format:Xe.RGBAFormat,colorSpace:Xe.NoColorSpace,minFilter:Xe.LinearFilter,magFilter:Xe.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),e=new Xe.ShaderMaterial({name:"grass-sun-bake",uniforms:{uBounds:{value:new Xe.Vector4},uSun:{value:new Xe.Vector3},uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:I1,depthTest:!1,depthWrite:!1}),a=new Ut(e),o=new Xe.Vector3(0,-2,0),s=new Xe.Vector2(1e9,1e9);return{update(r,n){let i=N.uSunDir.value,l=Math.max(Math.abs(n.x-s.x),Math.abs(n.z-s.y))>Tr/4;if(!l&&o.y>-1.5&&i.angleTo(o)<.005)return;l&&s.set(Math.round(n.x/64)*64,Math.round(n.z/64)*64),o.copy(i);let h=e.uniforms.uBounds.value.set(s.x-Tr/2,s.y-Tr/2,s.x+Tr/2,s.y+Tr/2);e.uniforms.uSun.value.copy(i);let c=r.getRenderTarget();r.setRenderTarget(t),a.render(r),r.setRenderTarget(c),Ol.uGrassSunMap.value=t.texture,Ol.uGrassSunBounds.value.copy(h)},invalidate(){o.set(0,-2,0)}}}var Ul,Bl,Vd,N1,Od,qd,Il,Ol,W1,Vl,$d,jd,G1,B1,Kd,O1,U1,Id,Tr,I1,$l=Y(()=>{Na();Mt();qa();kt();qt();uo();gn();fo();Xo();Gl();Ps();Ul={value:new Xe.Vector3($t.x,0,$t.z)},Bl=Ul,Vd={value:new Xe.Vector3},N1=new Xe.Vector3,Od=0,qd=new Xe.DataTexture(new Uint8Array([255,255,255,255]),1,1);qd.needsUpdate=!0;Il={uGrassSunMap:{value:qd},uGrassSunBounds:{value:new Xe.Vector4(-1,-1,1,1)}},Ol=Il,W1={value:Rs("SCRUB").clone().multiplyScalar(.95)},Vl=`
#ifndef BEACH_GRASS_GUST
#define BEACH_GRASS_GUST
const vec3 GRASS_WIND = vec3(0.9397, 0.0, -0.3420);
float grassGust(vec2 xz, float time) {
  vec2 gp = (xz - GRASS_WIND.xz * time * 4.5) / 14.0;
  return vnoise2(gp) * 0.65 + vnoise2(gp * 2.3 + 7.1) * 0.35;
}
#endif
`,$d=`
attribute vec4 aBlade;    // t, part, random, base half width
attribute vec2 aRoot;
attribute vec4 aInst;     // dh/dx, dh/dz, wind exposure, random
attribute vec4 aInstCol;  // terrain grass colour (linear), rank (distance thinning)
attribute vec3 aSide;     // side direction (x, z), half width here (-1: midrib)
uniform float uTime;
uniform vec3 uGrassEye;         // the viewing camera
uniform vec3 uGrassEyeVel;      // its velocity (m/s, smoothed)
uniform vec4 uGrassDensity;     // fall-off distance d0, floor, reach start, reach end
uniform vec4 uGrassLod;         // band start, band end, mode (0 none, 1 near, 2 far), widest widening
#ifdef GRASS_SHADOW
uniform vec3 uSunDir;
uniform vec4 uGrassShadowPass;  // metres per target pixel per metre of depth
uniform vec2 uGrassCast;        // casting fade start, end (m from the camera)
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
#else
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
#endif
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;        // fade, dry/green patch
varying vec2 vGrassLod;         // near level's share of the hand-over, 1 on the far level
#ifdef GRASS_BUSH
attribute vec3 aCard;
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${yt}
${Vl}
${Wl}
`,jd=`
{
  mat3 im = mat3(instanceMatrix);
  vec3 origin = instanceMatrix[3].xyz;
  float dist = length(origin - uGrassEye);
  // Density fraction here: rho / rho0 = 1 / (1 + (d/d0)^2), never below the
  // floor, to nothing over the reach band. The clump stands while it exceeds
  // the clump's rank, shrinking away just before.
  float q = dist / uGrassDensity.x;
  float frac = max(uGrassDensity.y, 1.0 / (1.0 + q * q)) * (1.0 - smoothstep(uGrassDensity.z, uGrassDensity.w, dist));
  float rank = aInstCol.a;
  float fade = smoothstep(rank, rank + 0.06, frac);
  // The detail-level hand-over is not a shrink but a dither (see
  // GRASS_LOD_DITHER): over the band both levels draw, complementary.
  float lodW = 1.0;
  if (uGrassLod.z > 1.5) lodW = smoothstep(uGrassLod.x, uGrassLod.y, dist);
  else if (uGrassLod.z > 0.5) lodW = 1.0 - smoothstep(uGrassLod.x, uGrassLod.y, dist);
  // Thinned-out clumps spread wider, so the cover holds.
  float widen = clamp(inversesqrt(max(frac, 0.01)), 1.0, uGrassLod.w);
#ifdef GRASS_BUSH
  // A shrub the camera stands on sinks away, keeping the view clear, and
  // springs back up as the camera leaves it, with a damped bounce (as if
  // rolled over). Keep this: it is liked, even if not realistic.
  {
    vec2 toBush = origin.xz - uGrassEye.xz;
    float x = length(toBush) / max(length(im[0]), 0.3);
    float recede = clamp(dot(uGrassEyeVel.xz, -toBush) / max(length(toBush), 1e-3) / 1.2, 0.0, 1.0);
    float u = clamp((x - 1.25) / 2.2, 0.0, 1.0);
    float bounce = sin(u * 9.42) * (1.0 - u) * (1.0 - u) * 0.3 * recede;
    fade *= smoothstep(1.0, 1.7, x) * (1.0 + bounce);
  }
#endif
  int part = int(aBlade.y + 0.5);
  vec3 local = transformed;
  local.xz *= widen;
  local.xz = aRoot * widen + (local.xz - aRoot * widen) * mix(0.6, 1.0, fade);
  local.y *= fade;
  // Shrubs: each a shape of its own, its surface heaved in sub-clumps. The
  // far dome stands out to where the near one's leaf sprays reach.
  if (part == 10) {
    if (uGrassLod.z > 1.5) local *= vec3(1.1, 1.08, 1.1);
    vec3 wp = origin + im * local;
    float heave = (vnoise3(wp * 1.1 + 3.0) - 0.5) * 0.7 + (vnoise3(wp * 2.6 + 11.0) - 0.5) * 0.3;
    local += normal * heave * 0.55 * min(length(im[0]), 1.6) / max(length(im[0]), 0.3) * smoothstep(0.05, 0.3, aBlade.x);
  }
  // Blade roots follow the ground plane under the clump.
  vec3 wRoot = im * vec3(aRoot.x * widen, 0.0, aRoot.y * widen);
  float dyRoot = dot(aInst.xy, wRoot.xz);
  vec3 wDir = GRASS_WIND;
  float gust = grassGust(origin.xz, uTime);
  float hW = local.y * length(im[1]);
  float t = aBlade.x;
  float stiff = PART_STIFF[part];
  float flutter = sin(uTime * (5.0 + 3.0 * aBlade.z) + aBlade.z * 40.0 + origin.x * 0.7) * 0.06;
  float bend = ((0.1 + 0.45 * gust * gust) + flutter) * stiff;
  // Wind-pruned plants at the bluff edge lean permanently downwind.
  float lean = 0.5 * aInst.z;
  vec3 side = vec3(-wDir.z, 0.0, wDir.x);
  vec3 off = (wDir * (bend * t * t + lean * t) + side * flutter * 0.5 * t * t) * hW;
  off.y = -0.5 * dot(off.xz, off.xz) / max(hW, 0.02) + dyRoot;
  // Shrubs sit in the slope: the base follows the ground plane under the
  // shrub (the crown half as much), the skirt tucked well under it, so no
  // side hovers over the downhill ground.
  if (part == 10) {
    vec3 wl = im * local;
    off.y += dot(aInst.xy, wl.xz) * (1.0 - 0.5 * clamp(t, 0.0, 1.0)) - (t < 0.001 ? 0.3 + 0.5 * length(aInst.xy) * length(im[0]) : 0.0);
  }
  transformed = local + inverse(im) * off;
  vGrassWPos = origin + im * local + off;
  // Blade direction from its root, for the cylinder lighting.
  vec3 rootW = origin + wRoot + vec3(0.0, dyRoot, 0.0);
  vec3 tb = vGrassWPos - rootW;
  vGrassTan = dot(tb, tb) > 1e-6 ? normalize(tb) : vec3(0.0, 1.0, 0.0);
  vGrassBlade = aBlade;
  vGrassBlade.w = aInst.w;
#ifdef GRASS_BUSH
  vGrassNrm = normalize(im * (normal / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]))));
  vCard = aCard;
#endif
  vGrassCol = aInstCol;
#ifndef GRASS_SHADOW
  vec2 suv = (origin.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  vGrassCol.a = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
#endif
  vGrassFade = vec2(fade, vnoise2(origin.xz / 23.0 + 3.1));
  vGrassLod = vec2(uGrassLod.z > 1.5 ? 1.0 - lodW : lodW, uGrassLod.z > 1.5 ? 1.0 : 0.0);
#ifdef GRASS_SHADOW
${Ed}
#endif
}
`,G1=`
${$d}
${Sd}
void main() {
  vec3 transformed = vec3(position);
${jd}
}
`,B1=`
uniform vec3 uSunColor;
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;
varying vec2 vGrassLod;
#ifdef GRASS_BUSH
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${wa}
${zo}
${Wl}
${As}
#ifdef GRASS_BUSH
${yt}
uniform vec3 uScrubPaint;
vec3 gBushLeaf;
float gBushAO;
float gBushH;     // leaf-cluster height (m, for the bump)
vec3 gBushTilt;   // a leaf's own tilt (world)
float gBushRim;   // 1 at the silhouette
#endif
float gGrassSun;
float gGrassFar;
float gGrassBlend;
vec3 gGrassAlb;
vec3 gGrassDirN;
float gGrassCanopy;
`,Kd=`
if (vGrassLod.x < 0.999 || vGrassLod.y > 0.5) {
  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  ivec2 bp = ivec2(gl_FragCoord.xy) & 3;
  float thr = fract((BAYER[bp.y * 4 + bp.x] + 0.5) / 16.0 + vGrassBlade.w * 7.31);
  if ((vGrassLod.y > 0.5) == (thr < vGrassLod.x)) discard;
}
`,O1=`
{
${Kd}
  float t = vGrassBlade.x;
  vec3 P = vGrassWPos;
  vec3 c = vGrassCol.rgb;
  float lit = 1.0;
  float dist = length(cameraPosition - P);
  gBushH = 0.5;
  gBushRim = 0.0;
  gBushTilt = vec3(0.0);
  if (vCard.z > 0.5) {
    // A leafy spray (coyote brush, sagebrush): a twig with a few side
    // shoots and many small narrow leaves at loose angles, each its own
    // shade with a darker midrib, lighter toward its tip and with its own
    // tilt. Where the leaves shrink below a pixel they widen and then give
    // way to the spray's mass, so it fills in instead of sparkling.
    vec2 uv = vCard.xy;
    float fw = length(fwidth(uv));
    const float NC = 10.0;
    float sub = fw * NC;
    int seed = int(vGrassBlade.w * 9973.0);
    float halfW = 0.46 * (1.0 - 0.55 * uv.y);
    float env = step(abs(uv.x - 0.5), halfW) * step(0.02, uv.y) * step(uv.y, 0.98);
    float a = 0.0, leafH = 0.5, across = 1.0, alongT = 0.0;
    if (sub < 0.75) {
      vec2 g = uv * NC, gi = floor(g);
      float grow = 1.0 + 1.6 * smoothstep(0.2, 0.75, sub);
      float best = 9.0;
      for (int k = 0; k < 9; k++) {
        ivec2 cell = ivec2(gi) + ivec2(k % 3 - 1, k / 3 - 1);
        float h1 = hash3i(ivec3(cell, seed)), h2 = hash3i(ivec3(cell, seed + 17)), h3 = hash3i(ivec3(cell, seed + 31));
        vec2 ctr = vec2(cell) + 0.2 + 0.6 * vec2(h1, h2);
        vec2 cu = ctr / NC;
        if (abs(cu.x - 0.5) > halfW * (1.0 - 0.55 * cu.y + 0.55 * uv.y) || cu.y < 0.03) continue;
        float ang = (h3 - 0.5) * 1.5 + sign(cu.x - 0.5) * 0.55;
        vec2 dir = vec2(sin(ang), cos(ang));
        vec2 d = g - ctr;
        float al = dot(d, dir), ac = dot(d, vec2(dir.y, -dir.x));
        float L = 0.6 + 0.35 * h2, W = 0.15 * grow;
        float e = length(vec2(al / L, ac / W));
        if (e < best) { best = e; leafH = h1; across = ac / W; alongT = al / L; }
      }
      float aa = max(sub * 1.5, 0.08);
      a = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, best);
    } else {
      // Below a pixel: the spray's mass, half covering, in soft clusters.
      a = step(0.42, vnoise2(uv * 5.0 + float(seed & 255)));
    }
    // Twigs: the stem up the middle and two side shoots, while they are
    // wider than about half a pixel.
    float stem = abs(uv.x - 0.5 - 0.03 * sin(uv.y * 7.0 + float(seed & 63)));
    vec2 b1 = uv - vec2(0.5, 0.25), b2 = uv - vec2(0.5, 0.42);
    float s1 = length(b1 - vec2(-0.22, 0.4) * clamp(dot(b1, vec2(-0.22, 0.4)) / 0.2084, 0.0, 1.0));
    float s2 = length(b2 - vec2(0.22, 0.38) * clamp(dot(b2, vec2(0.22, 0.38)) / 0.1928, 0.0, 1.0));
    float tw = min(stem * step(uv.y, 0.9), min(s1, s2));
    float twW = 0.0035 * (1.0 - 0.5 * uv.y);
    float twig = twW > 0.35 * fw && twW < 4.0 * fw ? 1.0 - step(twW, tw) : 0.0;
    if (max(a * env, twig * step(0.02, uv.y)) < 0.5) discard;
    if (a * env >= 0.5) {
      c *= (0.7 + 0.55 * leafH) * mix(0.85, 1.12, vnoise3(P * 3.2 + 5.0));
      c *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, 0.3, abs(across)));
      c *= 0.88 + 0.22 * clamp(alongT * 0.5 + 0.5, 0.0, 1.0);
      // Each leaf tilts its own way.
      gBushTilt = (vec3(leafH, fract(leafH * 7.3), fract(leafH * 13.1)) - 0.5) * 0.9;
    } else {
      c = vec3(0.07, 0.05, 0.035);
    }
    // Deeper in the shrub (toward the card's root) is darker.
    c *= mix(0.5, 1.0, smoothstep(0.0, 0.55, uv.y));
  } else {
    // Leaf clusters at ~6 px (8 cm and up, by octaves), sub-clumps of 20 cm.
    float foot = max(length(fwidth(P)), 1e-4);
    float lev = log2(max(foot * 6.0 / 0.08, 1.0));
    float l0 = floor(lev);
    float s0 = 0.08 * exp2(l0);
    float cl = mix(vnoise3(P / s0), vnoise3(P / (2.0 * s0) + 17.0), fract(lev));
    float subLod = 1.0 - smoothstep(0.06, 0.2, foot);
    float sub = mix(0.5, vnoise3(P * 5.0 + 3.0), subLod);
    float h = 0.6 * sub + 0.4 * cl;
    vec3 Nw = normalize(vGrassNrm);
    vec3 V = normalize(cameraPosition - P);
    float rim = 1.0 - abs(dot(Nw, V));
    // Broken outline: the gaps toward the silhouette and the skirt cut out.
    float cut = 0.42 * rim * rim * rim + 0.3 * (1.0 - smoothstep(0.0, 0.18, t));
    float aaH = fwidth(h);
    if (gl_FrontFacing && smoothstep(cut - aaH, cut + aaH, h) < 0.5) discard;
    // Within each mound: olive, grey-green, dry gold, brown dead patches.
    float gg = smoothstep(0.45, 0.75, vnoise3(P * 0.9 + 21.0));
    float dry = smoothstep(0.55, 0.85, vnoise3(P * 1.3 + 7.0));
    float dead = smoothstep(0.62, 0.88, vnoise3(P * 0.8 + 33.0));
    c = mix(c, c * vec3(0.92, 1.04, 1.08) * 1.08, gg * 0.55);
    c = mix(c, c * vec3(1.38, 1.16, 0.74), dry * 0.55);
    c = mix(c, vec3(0.105, 0.075, 0.05), dead * 0.5);
    // A few twigs through the gaps.
    float tw = abs(vnoise3(P * vec3(5.0, 1.6, 5.0) + 41.0) - 0.5);
    float twig = (1.0 - smoothstep(0.012, 0.03, tw)) * smoothstep(0.45, 0.3, sub) * subLod;
    c = mix(c, vec3(0.09, 0.07, 0.055), twig * 0.7);
    // Lit leafy tops, dark gaps between the sub-clumps.
    float ao = smoothstep(0.22, 0.62, h);
    c *= mix(0.42, 1.12, ao);
    lit = mix(0.35, 1.0, ao);
    // On the near level, under the leaf sprays, this is the shade inside the
    // shrub: dark and even, no spots.
    if (vGrassLod.y < 0.5) {
      c = vGrassCol.rgb * 0.42 * mix(0.85, 1.15, cl);
      lit = 0.4;
    }
    // Far off, toward the terrain's painted scrub.
    float far = smoothstep(220.0, 440.0, dist);
    c = mix(c, mix(vGrassCol.rgb, uScrubPaint, 0.5) * 0.85, far * 0.6);
    lit = mix(lit, 0.8, far * 0.6);
    gBushH = (0.6 * sub * 0.3 + 0.4 * cl * s0 * 3.0) * (1.0 - far);
    gBushRim = rim;
  }
  if (!gl_FrontFacing && vCard.z < 0.5) { c *= 0.45; lit = 0.25; }
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.5, t));
  diffuseColor.rgb = c;
  gGrassAlb = c;
  gGrassFar = 0.0;
  gGrassBlend = 0.0;
  gBushAO = lit * mix(0.45, 1.0, smoothstep(0.0, 0.6, t));
  // Foliage scatters: the mound's own normal half bent to the sky, so it
  // does not take a stone's hard terminator.
  gBushLeaf = normalize(mix(normalize(vGrassNrm), vec3(0.0, 1.0, 0.0), vCard.z > 0.5 ? 0.0 : 0.45) + gBushTilt);
  gGrassSun = cloudShadow(P) * vGrassCol.a * lit * grassShadowAt(vViewPosition.z, 0.0);
}
`,U1=`
{
${Kd}
  float t = vGrassBlade.x, br = vGrassBlade.z, ir = vGrassBlade.w;
  int part = int(vGrassBlade.y + 0.5);
  vec3 terrainC = vGrassCol.rgb;
  vec3 c;
  if (part == 0) {
    // New-season seedlings: the terrain's green, a little more sap green,
    // the tips catching yellow-green.
    c = terrainC * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * br);
    c = mix(c, c * vec3(1.55, 1.45, 0.6), smoothstep(0.35, 1.0, t) * 0.75);
  } else {
    c = mix(PART_A[part], PART_B[part], fract(br * 3.7 + ir));
    c *= 0.82 + 0.3 * fract(br * 13.1 + ir * 7.0);
    // Leaf tips of the living species bleach and dry.
    if (part == 3 || part == 6 || part == 8) c = mix(c, PART_A[1] * 0.9, smoothstep(0.75, 1.0, t) * 0.5);
    // Ice plant: fleshy leaves reddening toward the tips, more on some plants.
    if (part == 9) c = mix(c, vec3(0.32, 0.075, 0.045), smoothstep(0.6, 1.0, t) * smoothstep(0.55, 0.95, fract(ir * 5.1)) * 0.8);
  }
  // Living leaves in dry and green patches some 20 m across.
  if (part == 0 || part == 3 || part == 6 || part == 8) {
    float patchV = vGrassFade.y;
    c = mix(c, PART_A[1] * 0.85, smoothstep(0.55, 0.85, patchV) * 0.3);
    c *= mix(vec3(1.0), vec3(0.88, 1.06, 0.82), smoothstep(0.45, 0.15, patchV) * 0.6);
  }
  // Far off, the blades and the ground between them average out: over a
  // wide band every contrast (dark roots, canopy shade, light through the
  // leaves, tint) eases into the terrain's painted grass, which they meet
  // where they thin out.
  gGrassBlend = smoothstep(30.0, 220.0, length(cameraPosition - vGrassWPos));
  // Dense bases: thatch and shade inside the clump.
  // (Low layers sit in their own thatch; keep their bases closer to the ground tone.)
  c *= mix(mix(part == 0 ? 0.35 : part == 8 ? 0.5 : 0.3, 1.0, gGrassBlend), 1.0, smoothstep(0.0, 0.7, t));
  // Toward the fade distance the plants take on the terrain's own colour.
  c = mix(terrainC, c, smoothstep(0.0, 0.6, vGrassFade.x));
  // Stems, seed heads and awns are a few millimetres wide: once a pixel
  // covers several centimetres they alias into bright specks, so they fold
  // into the terrain's colour (which already carries the dry patches) and
  // lose their sheen, leaving the hillside a soft texture.
  float foot = length(fwidth(vGrassWPos));
  bool thinPart = part == 1 || part == 2 || part == 5 || part == 7;
  gGrassFar = thinPart ? smoothstep(0.012, 0.05, foot) : smoothstep(0.03, 0.12, foot);
  // Leafy clumps keep a hint of their darker mass, until they blend in.
  c = mix(c, thinPart ? terrainC : terrainC * mix(0.85, 1.0, gGrassBlend), gGrassFar * (thinPart ? 1.0 : 0.85));
  c = mix(c, terrainC, gGrassBlend);
  diffuseColor.rgb = c;
  gGrassAlb = c;
  // The sun reaches the lower blades through the canopy above them (near
  // by; far off the terrain's canopy lighting carries it), and the shadows
  // of the tussocks and stalks around.
  float canopyShade = mix(part == 0 ? 0.5 : 0.65, 1.0, smoothstep(0.0, 0.75, t));
  gGrassSun = cloudShadow(vGrassWPos) * vGrassCol.a * mix(canopyShade, 1.0, max(gGrassFar, gGrassBlend)) * grassShadowAt(vViewPosition.z, 1.0);
}
`;Id=512,Tr=1024,I1=`
precision highp float;
precision highp int;
precision highp sampler2D;
${ga}
uniform vec4 uBounds;
uniform vec3 uSun;
varying vec2 vUv;
void main() {
  vec2 xz = mix(uBounds.xy, uBounds.zw, vUv);
  float v = terrainShadow(vec3(xz.x, terrainHeightAt(xz), xz.y), vec3(0.0, 1.0, 0.0), uSun);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`});import*as ra from"./vendor/three-0.187.0/three.module.js";function tf({groundAt:t}){let e=(Dt+1)*(Dt+1),a=new Uint32Array(Dt*Dt*6);for(let f=0,u=0;f<Dt;f++)for(let p=0;p<Dt;p++){let m=f*(Dt+1)+p,v=m+1,x=m+Dt+1,g=x+1;a[u++]=m,a[u++]=x,a[u++]=v,a[u++]=v,a[u++]=x,a[u++]=g}let o=new ra.BufferAttribute(a,1),s=new ra.InstancedBufferAttribute(Float32Array.from({length:jl},(f,u)=>u/(jl-1)),1),r=new ra.MeshStandardMaterial({color:16777215,roughness:.85,metalness:0,transparent:!0,depthWrite:!0});r.name="grass-shell",r.onBeforeCompile=f=>{Object.assign(f.uniforms,xa(),Il,Ca,{uTime:N.uTime,uGrassEye:Ul,uSunColor:N.uSunColor}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
${$1}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${j1}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
${K1}`).replace("#include <color_fragment>",`#include <color_fragment>
${X1}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
// As the terrain's canopy: a sky normal bent up, and toward a low sun each
// blade takes the beam side-on.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 bladeN = normalize((viewMatrix * vec4(normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0)), 0.0)).xyz);
  vec3 V = normalize(cameraPosition - vShellW);
  gShellCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gShellDirN = normalize(mix(skyN, bladeN, gShellCanopy));
  gShellSun *= mix(1.0, CANOPY_SUN, gShellCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",ba("gShellSun","gShellDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gShellCanopy) * mix(0.6, 1.0, vShell.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // A little light through the blades toward the low sun.
  vec3 V = normalize(cameraPosition - vShellW);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  totalEmissiveRadiance += uSunColor * gShellAlb * vec3(0.7, 1.0, 0.55) * (0.15 + 0.6 * fwd) * vShell.z * 0.2 * gShellSun / PI;
}`),da(f)},r.customProgramCacheKey=()=>"beach-grass-shell-v1";let n=new ra.Mesh(new ra.InstancedBufferGeometry,r);n.name="grass-shell",n.frustumCulled=!1,n.receiveShadow=!0,n.visible=!1,n.renderOrder=1;let i=null,l=null,h={};function c(f,u){i={cx:f,cz:u,row:0,pos:new Float32Array(e*3),nrm:new Float32Array(e*3),shell:new Float32Array(e*4),col:new Float32Array(e*3)}}function d(f){let u=i,p=u.cx-Xl,m=u.cz-Xl;for(;u.row<=Dt;u.row++){if(performance.now()>f)return!1;let b=m+u.row*os;for(let S=0;S<=Dt;S++){let w=p+S*os,y=u.row*(Dt+1)+S;u.pos[y*3]=w,u.pos[y*3+1]=Ve(w,b),u.pos[y*3+2]=b,t(w,b,h);let T=Jd(5.6,6.6,Math.abs(h.road))*Jd(.4,1.2,h.nCrest),E=ef(T*h.cover*Math.min(1,h.weight/.6)*(1-.5*h.scrub));u.shell[y*4]=E,u.shell[y*4+1]=(1-.45*h.exposure)*(.85+.35*h.moisture),u.col[y*3]=h.r,u.col[y*3+1]=h.g,u.col[y*3+2]=h.b}}let v=u.pos;for(let b=0;b<=Dt;b++)for(let S=0;S<=Dt;S++){let w=b*(Dt+1)+S,y=b*(Dt+1)+Math.max(0,S-1),T=b*(Dt+1)+Math.min(Dt,S+1),E=Math.max(0,b-1)*(Dt+1)+S,_=Math.min(Dt,b+1)*(Dt+1)+S,R=(v[T*3+1]-v[y*3+1])/(v[T*3]-v[y*3]),L=(v[_*3+1]-v[E*3+1])/(v[_*3+2]-v[E*3+2]),H=1/Math.hypot(R,1,L);u.nrm[w*3]=-R*H,u.nrm[w*3+1]=H,u.nrm[w*3+2]=-L*H}let x=new ra.InstancedBufferGeometry;x.setIndex(o),x.setAttribute("position",new ra.BufferAttribute(u.pos,3)),x.setAttribute("normal",new ra.BufferAttribute(u.nrm,3)),x.setAttribute("aShell",new ra.BufferAttribute(u.shell,4)),x.setAttribute("aShellCol",new ra.BufferAttribute(u.col,3)),x.setAttribute("aLayer",s),x.instanceCount=jl;let g=n.geometry;return n.geometry=x,g.deleteAttribute("aLayer"),g.setIndex(null),g.dispose(),n.visible=!0,l=[u.cx,u.cz],i=null,!0}return{mesh:n,update(f,u=q1){let p=f.position;if(p.y-Ve(p.x,p.z)>Kl[1]){n.visible=!1;return}n.visible=!!l,(!l||Math.max(Math.abs(p.x-l[0]),Math.abs(p.z-l[1]))>Qd)&&(!i||Math.max(Math.abs(p.x-i.cx),Math.abs(p.z-i.cz))>Qd)&&c(Math.round(p.x/os)*os,Math.round(p.z/os)*os),i&&d(l?performance.now()+u:1/0)},pending:()=>i?1:0}}var jl,V1,Kl,Xl,os,Dt,Qd,q1,Zd,ef,Jd,$1,j1,K1,X1,af=Y(()=>{Mt();kt();qa();uo();gn();fo();$l();Ps();jl=12,V1=.15,Kl=[26,38],Xl=54,os=.5,Dt=Math.round(2*Xl/os),Qd=12,q1=3,Zd=.017,ef=t=>t<0?0:t>1?1:t,Jd=(t,e,a)=>{let o=ef((a-t)/(e-t));return o*o*(3-2*o)},$1=`
attribute vec4 aShell;      // cover, height scale, patch noise, 0
attribute vec3 aShellCol;   // terrain grass colour (linear)
attribute float aLayer;     // 0 (root) .. 1 (tip)
uniform float uTime;
uniform vec3 uGrassEye;
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
varying vec3 vShellW;
varying vec2 vShellP;       // blade-field lookup, drifted downwind
varying vec4 vShell;        // cover * fade, height (m), layer, sun over the heightfield
varying vec3 vShellCol;
${yt}
${Vl}
`,j1=`
{
  float h = aLayer;
  float H = ${V1.toFixed(3)} * aShell.y * aShell.x;
  float dist = length(position - uGrassEye);
  float fade = 1.0 - smoothstep(${Kl[0].toFixed(1)}, ${Kl[1].toFixed(1)}, dist);
  float gust = grassGust(position.xz, uTime);
  float sway = ((0.1 + 0.45 * gust * gust) * 0.5 + 0.03 * sin(uTime * 6.0 + position.x * 0.9 + position.z * 0.4)) * H * h * h;
  vShellP = position.xz - GRASS_WIND.xz * sway;
  transformed = position + vec3(0.0, 0.012 + H * h * fade, 0.0);
  vShellW = transformed;
  vec2 suv = (position.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  float sunV = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
  vShell = vec4(aShell.x * fade, H, h, sunV);
  vShellCol = aShellCol;
}
`,K1=`
uniform vec3 uSunColor;
varying vec3 vShellW;
varying vec2 vShellP;
varying vec4 vShell;
varying vec3 vShellCol;
${yt}
${wa}
${zo}
${As}
float gShellSun;
vec3 gShellDirN;
float gShellCanopy;
vec3 gShellAlb;
`,X1=`
{
  float cover = vShell.x, h = vShell.z;
  if (cover <= 0.003) discard;
  // The blade field: one blade per cell, of random length (clumped by a
  // low noise), tapering to its tip.
  vec2 cp = mat2(0.866, 0.5, -0.5, 0.866) * vShellP / ${Zd.toFixed(4)};
  vec2 ci = floor(cp), f = cp - ci;
  ivec2 ii = ivec2(ci);
  float rb = hash2i(ii);
  vec2 ctr = vec2(0.22 + 0.56 * hash3i(ivec3(ii, 7)), 0.22 + 0.56 * hash3i(ivec3(ii, 11)));
  float clump = vnoise2(vShellP * 3.1) * 0.6 + vnoise2(vShellP * 0.8 + 3.0) * 0.4;
  float len = (0.35 + 0.65 * rb) * mix(0.55, 1.15, clump);
  float rad = 0.55 * max(0.0, 1.0 - h / len);
  float foot = length(fwidth(vShellP)) / ${Zd.toFixed(4)};
  float r = length(f - ctr);
  float aa = 0.5 * foot + 0.03;
  float mask = 1.0 - smoothstep(rad - aa, rad + aa, r);
  // Where blades are finer than a pixel, their mean coverage at this height.
  float mean = 0.85 * pow(max(0.0, 1.0 - h / mix(0.55, 1.15, clump)), 2.0);
  float a = mix(mask, mean, smoothstep(0.35, 1.2, foot));
  // The thatch at the root closes the ground.
  if (h < 0.01) a = 0.9;
  a *= cover;
  if (a < 0.01) discard;
  // Dark root to a yellow-green tip, a little per blade, dry and green patches.
  vec3 c = vShellCol * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * fract(rb * 7.31));
  c = mix(c, c * vec3(1.5, 1.42, 0.62), smoothstep(0.3, 1.0, h) * 0.7);
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.75, h));
  diffuseColor = vec4(c, a);
  gShellAlb = c;
  // The sun through the canopy above, clouds, the hills, and the projected
  // shadows of the tussocks and shrubs around.
  gShellSun = cloudShadow(vShellW) * vShell.w * mix(0.6, 1.0, h) * grassShadowAt(vViewPosition.z, 1.0);
}
`});import*as ht from"./vendor/three-0.187.0/three.module.js";function sf({quality:t="high",seed:e=9}={}){let a=performance.now(),o=t==="low",s=Object.entries(Q1).map(([F,A],k)=>({id:F,k,...A,rho0:A.rho0*(o?.45:1),reach:o?A.reach.map(K=>K*.75):A.reach})),r=Bd(e,t),n=["position","normal","aBlade","aRoot","aSide","aCard"],i=_d(),l={};for(let F of s){let A={density:{d0:F.d0,floor:F.floor,reach:F.reach},widen:F.widen,shadows:F.casts?i:null,cast:F.cast,bush:!!F.bush};F.lod&&F.lod.geos.forEach((k,K)=>{l[`${F.id}:${k}`]=ql(`grass-${k}`,{...A,lod:{band:F.lod.band,mode:K?"far":"near"}})});for(let k of F.geos||[])l[`${F.id}:${k}`]=ql(`grass-${k}`,{...A,lod:F.fadeIn?{band:F.fadeIn,mode:"far"}:null})}let h=(F,A)=>l[`${F.id}:${A}`],c=new ht.Group;c.name="grass";let d=Yd(),f=new Map,u=(F,A,k)=>{let K=`${F}:${A},${k}`,X=f.get(K);return X||f.set(K,X={grid:new Qn(A*F,k*F,F,J1),users:0,size:F,tx:A,tz:k}),X},p=tf({groundAt:(F,A,k)=>u(32,Math.floor(F/32),Math.floor(A/32)).grid.sample(F,A,k)});c.add(p.mesh);let m=s.map(()=>new Map),v={tiles:0,meshes:0,buildMs:0,built:0},x=[],g=null,b=new ht.Vector3(1e9,0,0),S=new ht.Vector3,w=new ht.Vector3,y=new ht.Frustum,T=new ht.Matrix4,E=new ht.Sphere,_=!0;function R(F){for(let A of F.meshes){c.remove(A);for(let k of n)A.geometry.getAttribute(k)&&A.geometry.deleteAttribute(k);A.geometry.setIndex(null),A.geometry.dispose()}v.meshes-=F.meshes.length,F.meshes=[]}function L(F,A,k){R(k);let K=k.hasGrid&&f.get(`${F.tile}:${A}`);K&&--K.users<=0&&f.delete(`${F.tile}:${A}`),m[F.k].delete(A),v.tiles--}function H(F,A,k){let K=F.tile,X=F.rho0*K*K;return{sp:F,tile:A,level:k,size:K,nMax:X,n:Math.ceil(X*k),i:0,r:Ke(Kt(A.tx,A.tz,F.k*7919+e)*4294967296),grid:null,out:{},s:{}}}function W(F,A){let{sp:k,tile:K,size:X,r:ne,out:ae,s:ce}=F;if(!F.grid){let ge=u(X,K.tx,K.tz);if(K.hasGrid||(ge.users++,K.hasGrid=!0),F.grid=ge.grid,performance.now()>A)return!1}let we=K.tx*X,ue=K.tz*X,Te=k.cover==="ice";for(;F.i<F.n;F.i++){if((F.i&127)===0&&performance.now()>A)return!1;let ge=we+ne()*X,be=ue+ne()*X,q=(F.i+.5)/F.nMax,J=ne()*Y1,Re=ne(),Ie=ne();if(F.grid.sample(ge,be,ce),Math.abs(ce.road)<6||ce.nCrest<(Te?.3:.4)||Ie>(Te?ce.ice:k.gate?k.gate(ce):ce.cover*ce.weight))continue;let Me=k.pick(ce,ne,ge,be);if(!Me)continue;let de=ae[Me.geo]||=[],[Se,it,zt]=Me.col||[ce.r,ce.g,ce.b];de.push(ge,Ve(ge,be)-.02,be,J,Me.sx,Me.sy,ce.hx,ce.hz,ce.exposure,Re,Se,it,zt,q)}return ye(F),!0}let U=new ht.Matrix4,P=new ht.Quaternion,Z=new ht.Vector3,B=new ht.Vector3,j=new ht.Vector3(0,1,0),se=14;function ye(F){let{sp:A,tile:k,out:K}=F;R(k),k.level=F.level;let X=0;for(let[ne,ae]of Object.entries(K)){let ce=ae.length/se;X+=ce;let we=new Float32Array(ce*16),ue=new Float32Array(ce*4),Te=new Float32Array(ce*4),ge=1/0,be=-1/0;for(let Me=0;Me<ce;Me++){let de=Me*se;P.setFromAxisAngle(j,ae[de+3]),Z.set(ae[de+4],ae[de+5],ae[de+4]),B.set(ae[de],ae[de+1],ae[de+2]),U.compose(B,P,Z).toArray(we,Me*16),ue.set([ae[de+6],ae[de+7],ae[de+8],ae[de+9]],Me*4),Te.set([ae[de+10],ae[de+11],ae[de+12],ae[de+13]],Me*4),ge=Math.min(ge,ae[de+1]),be=Math.max(be,ae[de+1])}let q=new ht.InstancedBufferAttribute(we,16),J=new ht.InstancedBufferAttribute(ue,4),Re=new ht.InstancedBufferAttribute(Te,4),Ie=A.lod&&ne===A.id?A.lod.geos:[ne];for(let Me of Ie){let de=r[Me],Se=new ht.BufferGeometry;for(let ia of n)de.getAttribute(ia)&&Se.setAttribute(ia,de.getAttribute(ia));Se.setIndex(de.index),Se.setAttribute("aInst",J),Se.setAttribute("aInstCol",Re);let it=new ht.InstancedMesh(Se,h(A,Me),ce);it.instanceMatrix=q;let zt=A.tile/2;it.boundingSphere=new ht.Sphere(new ht.Vector3(k.tx*A.tile+zt,(ge+be)/2,k.tz*A.tile+zt),zt*Math.SQRT2+(be-ge)/2+2.5),it.receiveShadow=!0,it.name=`grass-${Me}`,it.userData.lod=A.lod?A.lod.geos.indexOf(Me):-1,it.userData.casts=!!A.casts,it.userData.tile=k,it.userData.sp=A,c.add(it),k.meshes.push(it)}}v.meshes+=k.meshes.length,v.built++,k.count=X,ve(A,k)}function ve(F,A){if(!F.lod)return;let[k,K]=z(F,A);for(let X of A.meshes)X.visible=X.userData.lod===0?k<F.lod.band[1]+2:K>F.lod.band[0]-2}let M=0;function z(F,A){let k=A.tx*F.tile,K=A.tz*F.tile,X=k+F.tile,ne=K+F.tile,ae=Math.max(k-b.x,0,b.x-X),ce=Math.max(K-b.z,0,b.z-ne),we=Math.max(Math.abs(b.x-k),Math.abs(b.x-X)),ue=Math.max(Math.abs(b.z-K),Math.abs(b.z-ne));return[Math.hypot(ae,ce,M),Math.hypot(we,ue,M)]}function C(F){b.copy(F.position),M=Math.max(0,b.y-Ve(b.x,b.z)-3),F.getWorldDirection(S),T.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),y.setFromProjectionMatrix(T),x=[];for(let A of s){let k=A.tile,K=A.reach[1],X=Math.floor((b.x-K)/k),ne=Math.floor((b.x+K)/k),ae=Math.floor((b.z-K)/k),ce=Math.floor((b.z+K)/k),we=m[A.k],ue=new Set;for(let Te=ae;Te<=ce;Te++)for(let ge=X;ge<=ne;ge++){let be=`${ge},${Te}`,q=we.get(be)||{tx:ge,tz:Te,level:0,meshes:[]},[J]=z(A,q);if(J>K)continue;E.center.set(ge*k+k/2,Ve(ge*k+k/2,Te*k+k/2),Te*k+k/2),E.radius=k*.75+40;let Re=y.intersectsSphere(E);if(A.inView&&!Re&&J>k&&!we.has(be))continue;ue.add(be);let Ie=tg(A,Math.max(0,J-8)),Me=Z1.find(de=>de>=Ie-1e-6)??1;we.has(be)||(we.set(be,q),v.tiles++),ve(A,q),q.level<Me&&x.push({sp:A,tile:q,level:Me,prio:J+(Re?0:1e3)})}for(let[Te,ge]of we)ue.has(Te)||z(A,ge)[0]>K+k*.5&&L(A,Te,ge)}for(let[A,k]of f){if(k.users>0)continue;let K=(k.tx+.5)*k.size,X=(k.tz+.5)*k.size;Math.hypot(K-b.x,X-b.z)>150&&f.delete(A)}x.sort((A,k)=>A.prio-k.prio),g&&!m[g.sp.k].has(`${g.tile.tx},${g.tile.tz}`)&&(g=null),g&&(x=x.filter(A=>A.tile!==g.tile))}function V(F,A){Xd(A.position),d.update(F,A.position),(_||A.position.distanceTo(b)>2||A.getWorldDirection(w).dot(S)<.995)&&C(A);let k=performance.now();for(;g||x.length;){if(!g){let X=x.shift();if(X.tile.level>=X.level)continue;g=H(X.sp,X.tile,X.level),g.inView=X.prio<1e3}let K=_&&g.inView?1/0:k+eg;if(!W(g,K))break;g=null}p.update(A),v.buildMs+=performance.now()-k,_=!1}let I=[];function O(F,A){if(I.length=0,c.userData.castShadows!==!1)for(let k of c.children)!k.visible||!k.userData.casts||!k.count||z(k.userData.sp,k.userData.tile)[0]<(k.userData.sp.cast||i.range)[1]&&I.push(k);i.render(F,A,I)}return c.userData.update=V,c.userData.renderShadows=O,c.userData.addContact=(F,A)=>i.addContact(F,A),c.userData.shadowsOff=()=>i.enable(!1),c.userData.shadowTarget=i.target,c.userData.pending=()=>x.length+(g?1:0)+p.pending(),c.userData.invalidate=()=>d.invalidate(),c.userData.stats=v,c.userData.counts=()=>{let F={};for(let A of c.children)A.visible&&A.isInstancedMesh&&(F[A.name]=(F[A.name]||0)+A.count);return F},v.setupMs=performance.now()-a,c}var Y1,of,Rr,Q1,Z1,J1,eg,tg,rf=Y(()=>{Xt();kt();qt();Gl();Hl();$l();Ps();af();Y1=Math.PI*2,of=t=>t<0?0:t>1?1:t,Rr=["SCRUB_OLIVE","SCRUB_BROWN","SCRUB_GOLD","SCRUB_GREY","SCRUB_DARK"].map(Rs),Q1={sod:{tile:32,rho0:2.5,d0:18,floor:.3,reach:[35,50],widen:1.5,geos:["fescue"],pick:(t,e)=>e()>.35+.65*t.exposure?null:{geo:"fescue",sx:1.1+.5*e(),sy:(1-.45*t.exposure)*(.7+.4*e())}},ice:{tile:32,rho0:18,d0:15,floor:.3,reach:[22,32],widen:1.4,geos:["ice"],cover:"ice",pick:(t,e)=>({geo:"ice",sx:.9+.5*e(),sy:(1-.3*t.exposure)*(.8+.4*e())})},tuft:{tile:128,rho0:.6,d0:60,floor:.25,reach:[420,520],fadeIn:[26,44],widen:2,geos:["tuft"],inView:!0,pick:(t,e)=>({geo:"tuft",sx:1+.4*e(),sy:1.1*(1-.4*t.exposure)*(.8+.5*t.moisture)})},straw:{tile:64,rho0:3,d0:40,floor:.2,reach:[200,260],widen:3,casts:!0,lod:{geos:["strawNear","strawFar"],band:[35,60]},pick:(t,e)=>{let a=sa(.2,.5,t.dryness+.45*(t.straw-.5));return e()>a*(1-.6*t.moisture)?null:{geo:"straw",sx:1,sy:(1-.5*t.exposure)*(1+.25*t.moisture)*(.8+.4*e())}}},reed:{tile:64,rho0:1.2,d0:120,floor:.35,reach:[270,340],widen:1.5,casts:!0,lod:{geos:["reedNear","reedFar"],band:[25,45]},pick:(t,e)=>{if(e()>of(-.08+1.15*t.moisture)*(1-.35*t.exposure))return null;let a=1.3*(.75+.5*e())*(1-.35*t.exposure)*(1+.25*t.moisture);return{geo:"reed",sx:a*(.9+.3*e()),sy:a}}},native:{tile:64,rho0:1.8,d0:45,floor:.3,reach:[140,180],widen:1.5,casts:!0,geos:["needle","fescue"],pick:(t,e)=>{let a=.15+.85*t.exposure,o=.35*of(1-1.5*t.moisture)*(1-t.exposure),s=e()*1.2;return s<a?{geo:"fescue",sx:1.2*(.9+.4*e()),sy:1.2*(1-.4*t.exposure)*(.8+.4*e())}:s<a+o?{geo:"needle",sx:1.6*(.9+.3*e()),sy:1.5*(.8+.4*e())}:null}},scrub:{tile:64,rho0:.55,d0:160,floor:.38,reach:[380,470],widen:1.35,inView:!0,casts:!0,cast:[32,46],bush:!0,lod:{geos:["scrubNear","scrubFar"],band:[16,32]},gate:t=>t.cover*t.scrub*sa(6,10,t.road),pick:(t,e)=>{let a=e()<.04+.3*t.moisture,o=e(),s=a?Rr[4].clone():Rr[0].clone().lerp(Rr[1],o).lerp(Rr[2],Math.max(0,t.dryness-.3)*e()).lerp(Rr[3],.35*e());s.multiplyScalar(.85+.3*e());let r=a?1+.6*e():.55+1*e()**1.5;return{geo:"scrub",sx:r,sy:(a?1.1:.62+.15/r)*r*(.8+.4*e())*(1-.3*t.exposure),col:[s.r,s.g,s.b]}}},pampas:{tile:64,rho0:.06,d0:200,floor:.5,reach:[260,320],widen:1,casts:!0,geos:["pampas"],gate:t=>t.cover,pick:(t,e,a,o)=>{let s=Math.abs(t.road);return s<6.3||s>10||Be(a/45,o/45+7)<.55?null:{geo:"pampas",sx:.9+.3*e(),sy:.9+.25*e()}}}},Z1=[.2,.35,.55,.8,1],J1=16,eg=4,tg=(t,e)=>{let a=e/t.d0;return Math.max(t.floor,1/(1+a*a))*(1-sa(t.reach[0],t.reach[1],e))}});import*as gt from"./vendor/three-0.187.0/three.module.js";function ag(t){let e=Math.min(1,Math.max(0,(t-218)/16)),a=Math.min(1,Math.max(0,(t-322)/16)),o=r=>r*r*(3-2*r);return 1-.72*(o(e)*(1-o(a)))}function lf({quality:t="high"}={}){let e=nf[t]||nf.high,a=performance.now(),o=Xc({cx:$t.x,cz:$t.z,bounds:Yl,nTheta:e.nTheta,nR:e.nR,s0:e.s0,density:ag}),{nTheta:s,nR:r}=o,n=r+1,i=s*n,l=new Float32Array(i*3),h=new Float32Array(i),c=new Float32Array(i*4),d=new Float32Array(i*4),f={};for(let M=0;M<s;M++){let z=o.cos[M],C=o.sin[M];for(let V=0;V<=r;V++){let I=o.radius(M,V),O=o.cx+z*I,F=o.cz+C*I;bt(O,F,f);let A=M*n+V;l[A*3]=O,l[A*3+1]=f.y,l[A*3+2]=F,h[A]=f.y,c[A*4]=f.n-f.toeN,c[A*4+1]=f.n-f.crestN,c[A*4+2]=f.roadDist,c[A*4+3]=f.n,d[A*4]=f.headland,d[A*4+1]=f.rock,d[A*4+2]=f.canyon,d[A*4+3]=f.bluffH}}let u=performance.now(),p=new Float32Array(i*3);for(let M=0;M<s;M++){let z=(M+1)%s*n,C=(M-1+s)%s*n,V=M*n;for(let I=1;I<=r;I++){let O=V+I,F=V+Math.min(r,I+1),A=V+I-1,k=l[F*3]-l[A*3],K=l[F*3+1]-l[A*3+1],X=l[F*3+2]-l[A*3+2],ne=z+I,ae=C+I,ce=l[ne*3]-l[ae*3],we=l[ne*3+1]-l[ae*3+1],ue=l[ne*3+2]-l[ae*3+2],Te=we*X-ue*K,ge=ue*k-ce*X,be=ce*K-we*k;ge<0&&(Te=-Te,ge=-ge,be=-be);let q=Math.hypot(Te,ge,be)||1;p[O*3]=Te/q,p[O*3+1]=ge/q,p[O*3+2]=be/q}}{let z=o.cx,C=o.cz,V=(Ve(z+.25,C)-Ve(z-.25,C))/(2*.25),I=(Ve(z,C+.25)-Ve(z,C-.25))/(2*.25),O=Math.hypot(V,1,I);for(let F=0;F<s;F++){let A=F*n;p[A*3]=-V/O,p[A*3+1]=1/O,p[A*3+2]=-I/O}}let m=new Uint32Array(s*r*6),v=0;for(let M=0;M<s;M++){let z=M*n,C=(M+1)%s*n;for(let V=0;V<r;V++){let I=z+V,O=z+V+1,F=C+V,A=C+V+1;m[v++]=I,m[v++]=F,m[v++]=O,m[v++]=O,m[v++]=F,m[v++]=A}}let x=new gt.BufferGeometry;x.setAttribute("position",new gt.BufferAttribute(l,3)),x.setAttribute("normal",new gt.BufferAttribute(p,3)),x.setAttribute("aGeo0",new gt.BufferAttribute(c,4)),x.setAttribute("aGeo1",new gt.BufferAttribute(d,4)),x.setIndex(new gt.BufferAttribute(m,1)),x.computeBoundingSphere();let g=performance.now();Kc(x);let b=performance.now(),[S,w,y,T]=Yl,E=e.mapW,_=e.mapH,R=new Uint16Array(E*_);Yc(o,h,Yl,E,_,(M,z)=>{R[M]=sg(z)});let L=new gt.DataTexture(R,E,_,gt.RedFormat,gt.HalfFloatType);L.minFilter=gt.LinearFilter,L.magFilter=gt.LinearFilter,L.wrapS=L.wrapT=gt.ClampToEdgeWrapping,L.generateMipmaps=!1,L.colorSpace=gt.NoColorSpace,L.needsUpdate=!0;let H=new gt.Vector4(S,w,y,T);N.uHeightMap.value=L,N.uHeightBounds.value.copy(H);let W=performance.now(),U=new gt.Mesh(x,Md());U.name="terrain",U.receiveShadow=!0,U.castShadow=!1,U.frustumCulled=!1,U.onBeforeRender=(M,z)=>{vn(M,z),Kn(M)};let P=performance.now(),Z=Fd(),B=Dd(),j=performance.now(),se=sf({quality:t}),ye=performance.now();U.add(Z,B,se),Z.traverse(M=>{M.isMesh&&se.userData.addContact(M,{range:null,maxAlong:320})}),B.traverse(M=>{M.isMesh&&M.castShadow&&se.userData.addContact(M)});let ve={vertices:i,triangles:m.length/3,sampleMs:u-a,meshMs:g-u,shoreMs:b-g,heightMapMs:W-b,propsMs:j-P,grassMs:ye-j,totalMs:W-a+(ye-P),trees:Z.userData.counts,grass:se.userData.stats};return{mesh:U,heightMap:L,bounds:H,grid:o,stats:ve,grass:se}}function sg(t){cf[0]=t;let e=og[0],a=e>>>16&32768,o=(e>>>23&255)-112;return o<=0?a:o>30?a|31744:a|(o<<10)+((e&8388607)+4096>>>13)}var Yl,nf,cf,og,hf=Y(async()=>{Mt();kt();co();Qc();await Cd();Hd();await zd();rf();fo();await zs();Yl=[-3500,-7e3,6e3,13e3],nf={high:{nTheta:2048,nR:511,s0:.4,mapW:2048,mapH:4096},low:{nTheta:1024,nR:255,s0:.6,mapW:1024,mapH:2048}};cf=new Float32Array(1),og=new Uint32Array(cf.buffer)});import*as dt from"./vendor/three-0.187.0/three.module.js";function Jn(t,e,a,o,s,r,n){let i=[],l=s/r;for(let h=0;h<=r;h++)i.push([e,a,o]),o+=(t()-.5)*.6+n,e+=Math.cos(o)*l,a+=Math.sin(o)*l;return i}function ng(t,e,a,o,s,r){let n=a.length-1,i=8,l=t.pos.length/3;for(let c=0;c<=n;c++){let d=c/n,f=.008+.012*Math.pow(d,1.3),[u,p,m]=a[c],v=-Math.sin(m),x=Math.cos(m),g=o.stipe.clone().lerp(o.stipeTop,d),b=f*.85+.001+r(u,p)*.6;for(let S=0;S<=i;S++){let w=S/i*ss,y=Math.cos(w)*f,T=Math.sin(w)*f*.85,E=T<-f*.3&&e()<s?g.clone().lerp(df,.6):g;t.v(u+v*y,b+T,p+x*y,E,0)}}let h=i+1;for(let c=0;c<n;c++)for(let d=0;d<i;d++){let f=l+c*h+d,u=f+1,p=f+h,m=p+1;t.idx.push(f,u,p,u,m,p)}}function ig(t,e,a,o,s,r,n){let i=new dt.SphereGeometry(r,12,8);i.scale(1.5,.85,1),i.rotateY(-s),i.translate(e,a+r*.6,o);let l=i.attributes.position,h=t.pos.length/3;for(let c=0;c<l.count;c++)t.v(l.getX(c),l.getY(c),l.getZ(c),n.bulb,.3);for(let c=0;c<i.index.count;c++)t.idx.push(h+i.index.getX(c))}function Ql(t,e,a,o,s,r,n,i,l,h,c){let d=a.length-1,f=t.pos.length/3,u=e()*ss,p=30+25*e(),m=e()*ss,v=3+4*e();for(let x=0;x<=d;x++){let g=x/d,[b,S,w]=a[x],y=-Math.sin(w),T=Math.cos(w),E=o(g)/2,_=i*Math.max(0,Math.sin(g*v+m))**2,R=i*.6*Math.sin(g*v*.7+m),L=.003+r+n(b,S)+_,H=g*p,W=l*Math.sin(H+u),U=l*Math.sin(H*1.13+u+1.7),P=e()<c?s.clone().lerp(df,.5):s;t.v(b-y*E,L+Math.max(0,W)-R*E*4,S-T*E,P,h),t.v(b,L+l*.15,S,P,h),t.v(b+y*E,L+Math.max(0,U)+R*E*4,S+T*E,P,h)}for(let x=0;x<d;x++){let g=f+x*3;t.idx.push(g,g+3,g+1,g+1,g+3,g+4,g+1,g+4,g+2,g+2,g+4,g+5)}}function lg(t,e){let a=Ke(t*37+11),o=new Zl,s=0,r=[],n=(c,d)=>{let f=0;for(let[u,p,m,v]of r)f=Math.max(f,v*Math.exp(-(((c-u)**2+(d-p)**2)/(m*m))));return f},i=1+Math.floor(a()*2.6),l=[];for(let c=0;c<i;c++){let d=(a()-.5)*.8,f=(a()-.5)*.8;r.push([d+(a()-.5)*.3,f+(a()-.5)*.3,.35+.35*a(),.1+.18*a()]),l.push([d,f])}for(let[c,d]of l){let f=2.5+3.5*a(),u=Jn(a,c,d,a()*ss,f,40,(a()-.5)*.3).reverse().map(([v,x,g])=>[v,x,g+Math.PI]);ng(o,a,u,e,.35,n);let p=u[u.length-1][2],m=14+Math.floor(a()*12);for(let v=0;v<m;v++){let x=1+2*a(),g=.1+.1*a(),b=p+(a()-.5)*3,S=Jn(a,c+Math.cos(b)*.05,d+Math.sin(b)*.05,b,x,22,(a()-.5)*.35);s+=.004,Ql(o,a,S,w=>g*(.3+.7*Math.sin(Math.PI*Math.min(1,.15+w*.95))),e.blade[v%3],s,n,.02+.06*a(),.008+.016*a(),1,.25)}ig(o,c,n(c,d)+s,d,p,.04+.025*a(),e)}for(let c=0;c<3;c++){let d=Jn(a,a()-.5,a()-.5,a()*ss,1+1.5*a(),18,(a()-.5)*.3);s+=.003,Ql(o,a,d,()=>.016,e.boa,s,n,.03,.003,.4,.3)}let h=4+Math.floor(a()*5);for(let c=0;c<h;c++){let d=Jn(a,(a()-.5)*1.5,(a()-.5)*1.5,a()*ss,.5+.8*a(),10,(a()-.5)*.4);s+=.002,Ql(o,a,d,()=>.006,e.eel,s,n,.01,.002,1,.2)}return o.geometry()}function cg(t){let e=new dt.MeshPhysicalMaterial({color:16777215,vertexColors:!0,side:dt.DoubleSide,metalness:0,roughness:t?.5:.75,clearcoat:t?.6:.15,clearcoatRoughness:t?.16:.4});e.name=t?"kelp-fresh":"kelp-dry";let a=t?1:.25;return e.onBeforeCompile=o=>{Object.assign(o.uniforms,xa(),{uSunColor:N.uSunColor}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aThin;
varying float vThin;
varying vec3 vKelpWPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
#endif
  vKelpWPos = (modelMatrix * wp).xyz;
  vThin = aThin;
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunColor;
varying float vThin;
varying vec3 vKelpWPos;
${wa}
float gKelpSun;`).replace("#include <color_fragment>",`#include <color_fragment>
gKelpSun = cloudShadow(vKelpWPos) * terrainShadow(vKelpWPos, vec3(0.0, 1.0, 0.0), uSunDir);`).replace("#include <lights_fragment_begin>",ba("gKelpSun")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Thin blades glow amber when the low sun shines through them.
  vec3 V = normalize(cameraPosition - vKelpWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += uSunColor * diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * vThin * (0.12 + 0.5 * fwd) * ${a.toFixed(2)} * 0.5 * gKelpSun / PI;
}`),da(o)},e.customProgramCacheKey=()=>`beach-kelp-${t?"f":"d"}-v4`,e}function hg(t){let e=tr(t);return{x:e.x,nx:e.nx,nz:e.nz}}function ff({seed:t=1}={}){let e=new dt.Group;e.name="kelp-wrack";let a=Ke(t*211+3),o=[];for(let c=0;c<26;c++){let d=c===0?$t.z-7:a()<.5?$t.z+(a()-.5)*420:Vt[0]+40+a()*(Vt[1]-Vt[0]-80);o.push({z:d,count:2+Math.floor(a()*4)})}let s={fresh:[],dry:[]};for(let c of o)for(let d=0;d<c.count;d++){let f=a()<.55,u=c.z+(a()-.5)*5,p=hg(u),m=f?1.45+.3*a():1.75+.35*a(),v=4;for(let x=0;x<80&&!(Ve(p.x+p.nx*v,u+p.nz*v)>m);x++)v+=.5;v+=(a()-.5)*1.5,s[f?"fresh":"dry"].push({x:p.x+p.nx*v,z:u+p.nz*v,yaw:a()*ss,sc:.8+.4*a()})}let r=new dt.Matrix4,n=new dt.Quaternion,i=new dt.Vector3,l=new dt.Vector3,h=new dt.Vector3(0,1,0);for(let[c,d]of Object.entries(s)){let f=c==="fresh",u=cg(f),p=[0,1,2,3].map(m=>lg(t*10+m+(f?0:50),rg[c]));p.forEach((m,v)=>{let x=d.filter((b,S)=>S%p.length===v);if(!x.length)return;let g=new dt.InstancedMesh(m,u,x.length);x.forEach((b,S)=>{let w=Ve(b.x,b.z),y=Ve(b.x+.5,b.z)-Ve(b.x-.5,b.z),T=Ve(b.x,b.z+.5)-Ve(b.x,b.z-.5);n.setFromUnitVectors(h,new dt.Vector3(-y,1,-T).normalize()),n.multiply(new dt.Quaternion().setFromAxisAngle(h,b.yaw)),i.set(b.sc,1,b.sc),l.set(b.x,w,b.z),g.setMatrixAt(S,r.compose(l,n,i))}),g.name=`kelp-${c}`,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g)})}return e}var ss,jt,rg,df,Zl,uf=Y(()=>{Mt();Xt();kt();uo();fo();ss=Math.PI*2,jt=t=>new dt.Color(t),rg={fresh:{stipe:jt("#3E3018"),stipeTop:jt("#56421E"),bulb:jt("#634C24"),blade:[jt("#5A4620"),jt("#6A5224"),jt("#4E3E1C")],boa:jt("#33281A"),eel:jt("#4E5228")},dry:{stipe:jt("#33281A"),stipeTop:jt("#3E3020"),bulb:jt("#4A3A22"),blade:[jt("#2E2416"),jt("#3A2C18"),jt("#2A2014")],boa:jt("#241C12"),eel:jt("#4A4630")}},df=jt("#B8A27A"),Zl=class{constructor(){this.pos=[],this.col=[],this.thin=[],this.idx=[]}v(e,a,o,s,r){return this.pos.push(e,a,o),this.col.push(s.r,s.g,s.b),this.thin.push(r),this.pos.length/3-1}geometry(){let e=new dt.BufferGeometry;return e.setAttribute("position",new dt.Float32BufferAttribute(this.pos,3)),e.setAttribute("color",new dt.Float32BufferAttribute(this.col,3)),e.setAttribute("aThin",new dt.Float32BufferAttribute(this.thin,1)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}});import*as De from"./vendor/three-0.187.0/three.module.js";function xf(t){let e=Math.abs(t.y)<.9?new De.Vector3(0,1,0):new De.Vector3(1,0,0),a=new De.Vector3().crossVectors(t,e).normalize(),o=new De.Vector3().crossVectors(a,t).normalize();return[a,o]}function Jl(t,e){let{nu:a,nt:o,length:s,seed:r}=e,n=e.kind??ns.WOOD,i=t.count,l=new De.Vector3,h=new De.Vector3,c=null,d=null,f=[],u=e.unitWrap?1:Math.max(1,Math.round(is*e.radius(.5,0)/dg[n]));for(let v=0;v<=a;v++){let x=v/a;e.centre(x,l),e.tangent(x,h),c?(c.addScaledVector(h,-c.dot(h)).normalize(),d.crossVectors(c,h).normalize()):[c,d]=xf(h),f.push([c.clone(),d.clone()]);let g=x*s,b=e.plate?-1:e.tipOnly?(s-g)*4:Math.min(g,s-g);for(let S=0;S<=o;S++){let w=S/o*is,y=e.radius(x,w);rs.copy(l).addScaledVector(c,Math.cos(w)*y).addScaledVector(d,Math.sin(w)*y),t.vert(rs,g,w*e.radius(x,0),r,b,[S/o*u,0,0,n])}}let p=o+1;for(let v=0;v<a;v++)for(let x=0;x<o;x++){let g=i+v*p+x,b=g+1,S=g+p,w=S+1;t.idx.push(g,S,b,b,S,w)}let m=(v,x)=>{e.centre(v,l),e.tangent(v,h);let g=Math.round(v*a),b=i+g*p,[S,w]=f[g],y=e.radius(v,0),T=n===ns.ROOT?n:ns.END;pf.copy(l).addScaledVector(h,(x?1:-1)*-.25*y);let E=t.vert(pf,v*s,0,r,0,[0,0,0,T]),_=t.count;for(let R=0;R<=o;R++){let L=(b+R)*3;rs.set(t.pos[L],t.pos[L+1],t.pos[L+2]);let H=rs.x-l.x,W=rs.y-l.y,U=rs.z-l.z,P=(H*S.x+W*S.y+U*S.z)/(2*y),Z=(H*w.x+W*w.y+U*w.z)/(2*y);t.vert(rs,v*s,0,r,0,[0,P,Z,T])}for(let R=0;R<o;R++)x?t.idx.push(E,_+R+1,_+R):t.idx.push(E,_+R,_+R+1)};e.capStart&&m(0,!1),e.capEnd&&m(1,!0)}function wf(t,{p0:e,dir:a,L:o,R:s,seed:r,taper:n,bow:i,rootWad:l,unitWrap:h=!1}){let c=Ke(r*7919+13),[d,f]=xf(a),u=i*o,p=c()*is,m=[],v=Math.floor(o/1.8*c());for(let E=0;E<v;E++)m.push([.1+.8*c(),c()*is,.18+.25*c()]);let x=c()*100,g=l?1.2:.25*c(),b=(E,_)=>{let R=1-(1-n)*Math.pow(E,1.3);R*=1+g*Math.exp(-(E*o)/(1.6*s+.3)),R*=1+.1*Math.cos(2*_+3*Be(E*o*.3+x,1))+.08*(Be(E*o*.8+x,_*1.6)-.5)+.06*(Be(E*o*3+x,_*3)-.5);for(let[L,H,W]of m){let U=(E-L)*o/s,P=Math.atan2(Math.sin(_-H),Math.cos(_-H));R+=W*Math.exp(-(U*U)*2.5-P*P*6)}return E>.97&&(R*=1-.25*Be(_*3+x,5)),s*R},S=(E,_)=>_.copy(e).addScaledVector(a,E*o).addScaledVector(d,u*Math.sin(Math.PI*E)*Math.cos(p)).addScaledVector(f,u*Math.sin(Math.PI*E)*Math.sin(p)),w=(E,_)=>{let R=new De.Vector3,L=new De.Vector3;return S(Math.max(0,E-.01),R),S(Math.min(1,E+.01),L),_.subVectors(L,R).normalize()},y=Math.min(48,Math.max(10,Math.round(o/.3))),T=s>.35?18:14;Jl(t,{nu:y,nt:T,length:o,seed:r,centre:S,tangent:w,radius:b,capStart:!l,capEnd:!0,unitWrap:h}),l&&fg(t,{p0:e,dir:a,R:s,seed:r,r:c,e1:d,e2:f})}function fg(t,{p0:e,dir:a,R:o,seed:s,r,e1:n,e2:i}){let l=o*(2.6+.8*r())+.3,h=o*2,c=r()*50;Jl(t,{nu:6,nt:30,length:h,seed:s+.11,plate:!0,kind:ns.ROOT,centre:(p,m)=>m.copy(e).addScaledVector(a,(p-.7)*h),tangent:(p,m)=>m.copy(a),radius:(p,m)=>l*(.6+.5*Be(m*2.2+c,p*2)+.25*Be(m*6+c,p*4+2)+.1*Be(m*15+c,p*6))*(.45+.55*Math.sin(Math.PI*Math.min(1,.25+p*1.1)*.62+.3)),capStart:!0,capEnd:!1});let d=26+Math.floor(r()*12),f=1.3*o+.5,u=(p,m,v,x,g,b,S)=>{let w=r()*is,y=[];for(let E=0;E<=8;E++){let _=E/8;y.push(p.clone().addScaledVector(m,v*_).addScaledVector(a,-v*g*_*_*.5).addScaledVector(n,.12*v*Math.sin(_*5+w)*_).addScaledVector(i,.12*v*Math.cos(_*4+w)*_))}let T=new De.CatmullRomCurve3(y);if(Jl(t,{nu:9,nt:S?5:7,length:v,seed:b,centre:(E,_)=>_.copy(T.getPoint(E)),tangent:(E,_)=>_.copy(T.getTangent(E)),radius:E=>x*Math.pow(1-.9*E,1.4)+.01,capStart:!1,capEnd:!0,tipOnly:!0,kind:ns.ROOT}),!S){let E=1+Math.floor(r()*3);for(let _=0;_<E;_++){let R=.35+.5*r(),L=T.getPoint(R),H=T.getTangent(R),U=new De.Vector3().crossVectors(H,a).normalize().multiplyScalar(r()<.5?1:-1).addScaledVector(H,.8).normalize();u(L,U,v*(.3+.3*r()),x*(.35+.2*r())*(1-.8*R),g*.5,b+.5+_,1)}}};for(let p=0;p<d;p++){let m=p/d*is+r()*.4,v=new De.Vector3().addScaledVector(n,Math.cos(m)).addScaledVector(i,Math.sin(m)).addScaledVector(a,(r()-.6)*.5).normalize(),x=e.clone().addScaledVector(v,l*(.3+.5*r())).addScaledVector(a,-.45*h);u(x,v,f*(.4+.6*r()),o*(.18+.22*r()),.2+.6*r(),s+p*.37,0)}}function bf(t){let e=tr(t);return{x:e.x,z:t,nx:e.nx,nz:e.nz,tx:-e.nz,tz:e.nx}}function ug(t){let e=Math.exp(-((t/140)**2)),a=Math.exp(-(((t+165)/35)**2)),o=Math.exp(-(((t-520)/70)**2)),s=Math.exp(-(((t+820)/90)**2));return .06+.22*e+.45*a+.12*o+.1*s}function yf(t,e,a,o){let s=(c,d,f)=>{let u=f[0]-d[0],p=f[1]-d[1],m=Math.max(0,Math.min(1,((c[0]-d[0])*u+(c[1]-d[1])*p)/(u*u+p*p||1)));return Math.hypot(c[0]-d[0]-u*m,c[1]-d[1]-p*m)},r=(c,d,f)=>(d[0]-c[0])*(f[1]-c[1])-(d[1]-c[1])*(f[0]-c[0]),n=r(t,e,a),i=r(t,e,o),l=r(a,o,t),h=r(a,o,e);return n*i<0&&l*h<0?0:Math.min(s(t,a,o),s(e,a,o),s(a,t,e),s(o,t,e))}function pg(t=1){let e=Ke(t),a=[],o={},s=Vt[0]+25;for(;s<Vt[1]-15;){s+=-Math.log(1-e())/ug(s);let r=bf(s);bt(r.x+r.nx*10,s,o);let n=o.toeN;if(n<6)continue;let i=3+12*Math.pow(e(),2),l=Math.min(1.2,Math.max(.3,.22+i*.05+(e()-.3)*.3)),h=l/2,c=i>6&&l>.6&&e()<.3,d=n-1-h-Math.min(n*.45,12)*Math.pow(e(),1.7),f=(e()-.5)*.7;e()<.18&&(f=(e()<.5?1:-1)*(.9+.6*e()));let u=Math.cos(f),p=Math.sin(f),m=r.tx*u+r.nx*p,v=r.tz*u+r.nz*p,x=r.x+r.nx*d,g=s+r.nz*d,b=[x-m*i/2,g-v*i/2],S=[x+m*i/2,g+v*i/2],w=bt(b[0],b[1],{}),y=bt(S[0],S[1],{});if(w.n>w.toeN-.3-h||y.n>y.toeN-.3-h||w.n<8||y.n<8)continue;let T=null,E=!1;for(let _ of a){let R=yf(b,S,_.a,_.b);if(R<h+_.R+.1)if(!T&&R===0&&e()<.65&&!_.support)T=_;else{E=!0;break}}E||a.push({a:b,b:S,L:i,R:h,rootWad:c,support:T,seed:a.length+1,taper:.55+.3*e(),bow:.01+.03*e()})}return a}function mf(t,e){let{a,b:o,L:s,R:r}=e,n=[a,o].map(([u,p])=>Ve(u,p)),i=n[0]+r*.55,l=n[1]+r*.55*(1-.3),h=0;for(let u=1;u<8;u++){let p=u/8,m=Ve(a[0]+(o[0]-a[0])*p,a[1]+(o[1]-a[1])*p)+r*.5*(1-.3*p);h=Math.max(h,m-(i+(l-i)*p))}if(i+=h,l+=h,e.support){let u=e.support,p=vf(a,o,u.a,u.b),m=u.y0+(u.y1-u.y0)*vf(u.a,u.b,a,o)+u.R*.85+r;if(p<.5){let v=(m-l)/Math.max(.15,1-p);i=l+v}else{let v=(m-i)/Math.max(.15,p);l=i+v}}e.y0=i,e.y1=l,e.ground0=n[0],e.ground1=n[1];let c=new De.Vector3(a[0],i,a[1]),d=new De.Vector3(o[0]-a[0],l-i,o[1]-a[1]),f=d.length();d.divideScalar(f),wf(t,{p0:c,dir:d,L:f,R:r,seed:e.seed,taper:e.taper,bow:e.bow,rootWad:e.rootWad})}function vf(t,e,a,o){let s=e[0]-t[0],r=e[1]-t[1],n=o[0]-a[0],i=o[1]-a[1],l=s*i-r*n;return Math.abs(l)<1e-9?.5:Math.max(0,Math.min(1,((a[0]-t[0])*i-(a[1]-t[1])*n)/l))}function vg(){return ba("gWoodSun").replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		if (gWoodRough >= 0.0 && gWoodKind < 0.5) gWoodGlint += directLight.color * txGlint(txWoodC, gWoodUV, gWoodDx, gWoodDy, txWoodRes, gWoodTBN, directLight.direction, geometryViewDir, txWoodGlintP, txWoodGlintK.x, txWoodGlintK.y);`)}function gf({instanced:t,grounded:e=!1}){let a=new De.MeshPhysicalMaterial({color:16777215,roughness:.85,metalness:0,clearcoat:1,clearcoatRoughness:.2,anisotropy:1,sheen:1,sheenRoughness:.45,sheenColor:new De.Color(.8,.8,.76)});return a.name=t?"driftwood-instanced":"driftwood",a.onBeforeCompile=o=>{Object.assign(o.uniforms,xa(),Lt),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLog;
attribute vec4 aTex;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
#ifdef WOOD_GROUNDED
attribute float aGround;
#endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  // Inverse transpose of a rotation with per-axis scale.
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vWPos = (modelMatrix * wp).xyz;
  vWNrm = normalize(mat3(modelMatrix) * wn);
  vLog = aLog;
  vTex = aTex;
#ifdef WOOD_GROUNDED
  vGround = aGround;
#else
  vGround = 10.0;
#endif
#ifdef USE_INSTANCING
  // Instances share one unit geometry: scale the grain coordinates to metres
  // and offset them by the instance origin.
  vLog.x *= length(instanceMatrix[0].xyz);
  vLog.y *= length(instanceMatrix[1].xyz);
  vLog.w *= length(instanceMatrix[0].xyz);
  vLog.z += dot(instanceMatrix[3].xyz, vec3(0.37, 0.11, 0.53));
  // Unit geometry wraps one tile around: make it whole tiles at this size.
  vTex.x *= max(1.0, floor(6.2832 * length(instanceMatrix[1].xyz) / 0.8 + 0.5));
#endif
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${mg}`).replace("#include <normal_fragment_begin>",`#define vUv gWoodUV
#include <normal_fragment_begin>
#undef vUv`).replace("#include <color_fragment>",`#include <color_fragment>
float woodH;
{
  float along = vLog.x, around = vLog.y, seed = vLog.z, endD = vLog.w;
  vec2 q = vec2(along, around) + seed * 17.0;
  // Weathered grain: streaks along the axis at several scales, and
  // patches where the surface has eroded to a rougher, darker texture.
  float g = vnoise2(q * vec2(0.5, 7.0)) * 0.5 + vnoise2(q * vec2(1.7, 22.0)) * 0.3 + vnoise2(q * vec2(5.0, 60.0)) * 0.2;
  float weather = smoothstep(0.35, 0.75, vnoise2(q * vec2(0.25, 1.2) + 9.0));
  // Checks: deep dark splits along the grain, and finer cracks.
  float ck = abs(vnoise2(q * vec2(0.2, 2.6) + 5.0) - 0.5);
  float check = 1.0 - smoothstep(0.0, 0.03 + 0.02 * weather, ck);
  float fck = abs(vnoise2(q * vec2(0.9, 11.0) + 2.0) - 0.5);
  float fineCheck = (1.0 - smoothstep(0.0, 0.05, fck)) * 0.6;
  float hs = fract(sin(seed * 12.9898) * 43758.5453);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, hs);
  // A few logs are fresher, browner.
  c = mix(c, C_WOOD_BROWN, smoothstep(0.8, 0.95, hs) * 0.85);
  c *= 0.55 + 0.45 * g - 0.12 * weather;
  c = mix(c, C_WOOD_DARK * 0.35, max(check * 0.85, fineCheck * 0.5));
  // Darker end grain and broken ends, and undersides stained by damp sand.
  if (endD < 0.0) {
    // Root plate: tangled roots packed with sand and soil.
    float soil = smoothstep(0.35, 0.65, vnoise2(q * vec2(3.0, 3.0)));
    c = mix(c * 0.8, C_SAND_STAIN * 0.45, 0.35 + 0.4 * soil);
  } else {
    c = mix(c, C_WOOD_DARK * 0.7, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.7);
  }
  float under = smoothstep(0.15, -0.75, vWNrm.y);
  c = mix(c, C_SAND_STAIN * 0.5, under * 0.55);
  // Damp sand caked on where the log sits in the beach.
  c = mix(c, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
  float fw = clamp(0.004 / max(fwidth(along) + fwidth(around), 1e-4), 0.0, 1.0);
  woodH = 0.006 * g + 0.004 * weather * g - (0.007 * check + 0.002 * fineCheck) * fw;
  gWoodAO = 1.0; gWoodRough = -1.0;
  if (uTxOn > 0.5) {
    // Baked sets: weathered driftwood (damp on the underside, same relief),
    // end grain on the caps, redwood root fibre on root wads.
    int kind = int(vTex.w + 0.5);
    TxSample t;
    gWoodKind = float(kind);
    if (kind == 1) {
      float zoom = 0.7 + 0.3 * fract(seed * 7.13);
      gWoodUV = vTex.yz * zoom + 0.5;
      t = txSample(txWoodEndA, txWoodEndB, gWoodUV);
      txAddC(t, txTex(txWoodEndC, gWoodUV));
    } else if (kind == 2) {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txRootSize.x, vTex.x));
      t = txSample(txRootA, txRootB, gWoodUV);
      txAddC(t, txTex(txRootC, gWoodUV));
      txAddD(t, txTex(txRootD, gWoodUV));
    } else {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txWoodSize.x, vTex.x));
      t = txSample(txWoodA, txWoodB, gWoodUV);
      txAddC(t, txTex(txWoodC, gWoodUV));
      txAddD(t, txTex(txWoodD, gWoodUV));
      TxSample dmp = txSample(txWoodDampA, txWoodDampB, gWoodUV);
      txAddC(dmp, txTex(txWoodDampC, gWoodUV));
      t.albedo = mix(t.albedo, dmp.albedo, under);
      t.rough = mix(t.rough, dmp.rough, under);
      // Damp undersides carry a thin water film.
      t.coat = mix(t.coat, max(dmp.coat, 0.6), under);
      t.coatRough = mix(t.coatRough, min(dmp.coatRough, 0.15), under);
      t.f0 = mix(t.f0, dmp.f0, under);
    }
    gWoodTx = t;
    // Per-log hue and the stains, as multipliers on the baked albedo.
    vec3 tint = mix(vec3(1.0), C_SILVER_WARM / C_SILVER, hs);
    tint = mix(tint, C_WOOD_BROWN / C_SILVER, smoothstep(0.8, 0.95, hs) * 0.6);
    vec3 tc = t.albedo * tint;
    if (kind == 0) tc *= mix(1.0, 0.75, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.6);
    if (endD < 0.0) tc = mix(tc * 0.85, C_SAND_STAIN * 0.45, 0.3);
    tc = mix(tc, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
    c = tc;
    gWoodAO = t.ao;
    gWoodRough = t.rough;
    gWoodN = t.n;
  }
  diffuseColor.rgb = c;
  gWoodSun = cloudShadow(vWPos);
  if (gWoodSun > 0.0) gWoodSun *= terrainShadow(vWPos, normalize(vWNrm), uSunDir);
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gWoodRough >= 0.0 ? gWoodRough : 0.82 + 0.12 * smoothstep(-0.01, 0.008, woodH);").replace("#include <normal_fragment_maps>",`
// Derivatives in uniform control flow, for the glints.
gWoodDx = dFdx(gWoodUV); gWoodDy = dFdy(gWoodUV);
if (gWoodRough >= 0.0) {
  mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, gWoodUV);
  normal = txPerturb(tbn0, gWoodN, 1.0);
  // Degenerate uv derivatives (cap centres, silhouettes) give no tangent:
  // fall back to any perpendicular, so nothing downstream turns NaN.
  vec3 T = tbn0[0] - normal * dot(normal, tbn0[0]);
  if (dot(T, T) < 1e-12) T = cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  T = normalize(T);
  vec3 Bt = cross(normal, T);
  if (dot(Bt, tbn0[1]) < 0.0) Bt = -Bt;
  gWoodTBN = mat3(T, Bt, normal);
} else {
  // Bump from the grain height through screen derivatives (view space).
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(woodH) * r1 + dFdy(woodH) * r2);
  vec3 nn = abs(det) * normal - grad;
  if (dot(nn, nn) > 1e-20) normal = normalize(nn);
}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
if (gWoodRough >= 0.0) {
  material.specularColor = vec3(gWoodTx.f0);
  material.specularColorBlended = vec3(gWoodTx.f0);
}
#ifdef USE_CLEARCOAT
  material.clearcoat = gWoodRough >= 0.0 ? clamp(gWoodTx.coat, 0.0, 1.0) : 0.0;
  material.clearcoatRoughness = clamp(gWoodTx.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  // Weathered fibres give bleached wood a silvery grazing sheen: the set's
  // sheen channel (raised latewood crests, none in checks).
  float woodSheen = gWoodKind == 1.0 ? 0.2 : gWoodTx.sheen;
  material.sheenColor *= gWoodRough >= 0.0 ? woodSheen : 0.0;
#endif
#ifdef USE_ANISOTROPY
{
  vec2 av = gWoodTx.anisoDir;
  material.anisotropy = gWoodRough >= 0.0 && gWoodKind != 1.0 ? clamp(gWoodTx.aniso, 0.0, 1.0) : 0.0;
  material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
  material.anisotropyT = gWoodTBN[0] * av.x + gWoodTBN[1] * av.y;
  material.anisotropyB = gWoodTBN[1] * av.x - gWoodTBN[0] * av.y;
}
#endif`).replace("#include <lights_fragment_begin>",vg()).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += gWoodGlint;`).replace("#include <aomap_fragment>",`
{
  // Undersides and the gaps between piled logs see little sky (vertical
  // faces see the full sky and ground through the IBL).
  float occ = mix(1.0, 0.45, smoothstep(-0.2, -0.9, vWNrm.y));
  // Close to the sand the log sees mostly sand: a dark contact band.
  occ *= mix(0.3, 1.0, smoothstep(0.0, 0.35, vGround));
  occ *= gWoodAO;
  reflectedLight.indirectDiffuse *= occ;
  reflectedLight.indirectSpecular *= occ;
}`),da(o)},a.defines={},e&&(a.defines.WOOD_GROUNDED=""),a.customProgramCacheKey=()=>`beach-driftwood-${t?"i":"s"}${e?"c":""}-v4`,a}function gg(t){let e=new ei;return wf(e,{p0:new De.Vector3(0,0,0),dir:new De.Vector3(1,0,0),L:1,R:1,seed:1e3+t,taper:.5,bow:.04,rootWad:!1,unitWrap:!0}),e.geometry()}function Sf({seed:t=1}={}){let e=new De.Group;e.name="driftwood";let a=pg(t),o=new ei;for(let m of a)m.support||mf(o,m);for(let m of a)m.support&&mf(o,m);let s=o.geometry();{let m=s.attributes.position,v=new Float32Array(m.count);for(let x=0;x<m.count;x++)v[x]=m.getY(x)-Ve(m.getX(x),m.getZ(x));s.setAttribute("aGround",new De.BufferAttribute(v,1))}nh(a);let r=new De.Mesh(s,gf({instanced:!1,grounded:!0}));r.name="driftwood-logs",r.castShadow=r.receiveShadow=!0,r.onBeforeRender=(m,v)=>{vn(m,v),Kn(m)},e.add(r);let n=Ke(t*101+5),i=[0,1,2,3].map(gg),l=gf({instanced:!0}),h=160,c=new De.Matrix4,d=new De.Quaternion,f=new De.Vector3,u=new De.Vector3,p=new De.Euler;for(let m of i){let v=new De.InstancedMesh(m,l,h);for(let x=0;x<h;x++){let g,b;if(n()<.6&&a.length){let U=a[Math.floor(n()*a.length)],P=n();g=U.a[0]+(U.b[0]-U.a[0])*P+(n()-.5)*5,b=U.a[1]+(U.b[1]-U.a[1])*P+(n()-.5)*5}else{b=Vt[0]+30+n()*(Vt[1]-Vt[0]-60),n()<.5&&(b=$t.z+(n()-.5)*300);let U=bf(b),P=bt(U.x+U.nx*10,b,{}),Z=P.toeN-.5-Math.min(P.toeN*.6,16)*n();g=U.x+U.nx*Z,b=b+U.nz*Z}let S=bt(g,b,{});if(S.n>S.toeN-.3||S.n<6){c.makeScale(0,0,0),v.setMatrixAt(x,c);continue}let w=.4+2.6*Math.pow(n(),1.5),y=.02+.07*Math.pow(n(),1.5)+w*.01,T=n()*is,E=g-Math.cos(T)*w/2,_=b+Math.sin(T)*w/2,R=g+Math.cos(T)*w/2,L=b-Math.sin(T)*w/2;if(a.some(U=>yf([E,_],[R,L],U.a,U.b)<U.R*1.6+y)){c.makeScale(0,0,0),v.setMatrixAt(x,c);continue}let H=Ve(E,_),W=Ve(R,L);p.set(0,T,Math.atan2(W-H,w),"YZX"),d.setFromEuler(p),f.set(w,y,y),u.set(E,H+y*.4,_),c.compose(u,d,f),v.setMatrixAt(x,c)}v.name="driftwood-sticks",v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),e.add(v)}return e.add(ff({seed:t})),e.userData.logs=a.map(({a:m,b:v,L:x,R:g,rootWad:b,y0:S,y1:w})=>({a:m,b:v,L:x,R:g,rootWad:b,y0:S,y1:w})),e}var is,Ar,ns,dg,ei,rs,pf,mg,Ef=Y(async()=>{Xt();qa();kt();uo();uf();wn();fo();await Ds();await zs();is=Math.PI*2,Ar=t=>{let e=new De.Color(t);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},ns={WOOD:0,END:1,ROOT:2},dg={[ns.WOOD]:.8,[ns.ROOT]:.5},ei=class{constructor(){this.pos=[],this.log=[],this.tex=[],this.idx=[]}get count(){return this.pos.length/3}vert(e,a,o,s,r,n=[0,0,0,0]){return this.pos.push(e.x,e.y,e.z),this.log.push(a,o,s,r),this.tex.push(n[0],n[1],n[2],n[3]),this.count-1}geometry(){let e=new De.BufferGeometry;return e.setAttribute("position",new De.Float32BufferAttribute(this.pos,3)),e.setAttribute("aLog",new De.Float32BufferAttribute(this.log,4)),e.setAttribute("aTex",new De.Float32BufferAttribute(this.tex,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}},rs=new De.Vector3,pf=new De.Vector3;mg=`
#define C_SILVER ${Ar("#A8A29A")}
#define C_SILVER_WARM ${Ar("#B4A994")}
#define C_WOOD_DARK ${Ar("#6E665C")}
#define C_WOOD_BROWN ${Ar("#7A6650")}
#define C_SAND_STAIN ${Ar("#A89676")}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
${yt}
${wa}
${ts}
${jn(["txWood","txWoodDamp","txWoodEnd","txRoot"])}
float gWoodSun;
float gWoodAO;
float gWoodRough;
vec2 gWoodUV;
vec3 gWoodN;
// Specular layer from the sets' C and D textures: F0, sparkle (glints),
// clearcoat film, anisotropy along the grain, sheen.
TxSample gWoodTx;
mat3 gWoodTBN = mat3(1.0);
vec2 gWoodDx, gWoodDy;
vec3 gWoodGlint = vec3(0.0);
float gWoodKind;
`});import*as xt from"./vendor/three-0.187.0/three.module.js";function Sg(t,e){let a=Math.round(2*e/t)+1,o=new Float32Array(a*a*3);for(let i=0;i<a;i++)for(let l=0;l<a;l++){let h=(i*a+l)*3;o[h]=(l-(a-1)/2)*t,o[h+2]=(i-(a-1)/2)*t}let s=new Uint32Array((a-1)*(a-1)*6),r=0;for(let i=0;i<a-1;i++)for(let l=0;l<a-1;l++){let h=i*a+l,c=h+1,d=h+a,f=d+1;s[r++]=h,s[r++]=d,s[r++]=c,s[r++]=c,s[r++]=d,s[r++]=f}let n=new xt.BufferGeometry;return n.setAttribute("position",new xt.BufferAttribute(o,3)),n.setIndex(new xt.BufferAttribute(s,1)),n}function Eg(t,e){let a=Math.round(2*e/t),o=[];for(let r=0;r<a;r++)for(let n=0;n<a;n++){let i=(n-a/2+.5)*t,l=(r-a/2+.5)*t;Math.hypot(i,l)<=e+t&&o.push(i,0,l)}let s=new xt.BufferGeometry;return s.setAttribute("position",new xt.Float32BufferAttribute(o,3)),s}function Mf(t,{quality:e="high",shed:a=!0}={}){let o=_f[e]||_f.high;lo(t);let s=t.gpu(),r={...Et,...s.uniforms,uWaveGrid:{value:s.grid},uWaveGridN:{value:s.gridN},uWaveFarGrid:{value:s.farGrid},uWaveFarN:{value:s.farN},uWaveDir:{value:s.dir},uWaveBeachGrid:{value:s.beachGrid},uSunDir:N.uSunDir,uSunColor:N.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds,uHasHeightMap:{value:0}},n=new xt.Group;n.name="foam-3d";let i=[],[l,h,c,d]=o.blob,f=(v,x,g)=>{let b={...r,uGrid:{value:new xt.Vector4(0,0,v,x)},uRing:{value:g}},S=new xt.Mesh(Sg(v,x),new xt.ShaderMaterial({name:"foam-blobs",uniforms:b,vertexShader:xg,fragmentShader:wg}));S.frustumCulled=!1,n.add(S),i.push({u:b,spacing:v,key:"uGrid"})};l&&f(l,h,new xt.Vector3(0,h-.15,d)),f(c,d,new xt.Vector3(l?h-.45:0,d-.1,d));let u=null;if(a&&o.shed[0]){u={...r,...nt,uShed:{value:new xt.Vector4(0,0,o.shed[0],o.shed[1])},uProjScale:{value:500}};let v=new xt.Points(Eg(o.shed[0],o.shed[1]),new xt.ShaderMaterial({name:"foam-shed-bubbles",uniforms:u,vertexShader:bg,fragmentShader:yg}));v.frustumCulled=!1,n.add(v),i.push({u,spacing:o.shed[0],key:"uShed"})}let p=new xt.Vector2,m=(v,x,g)=>{for(let S of i){let w=S.u[S.key].value;w.x=Math.round(g.position.x/S.spacing)*S.spacing,w.y=Math.round(g.position.z/S.spacing)*S.spacing}if(u){let S=v.getRenderTarget();u.uProjScale.value=.5*(S?S.height:v.getDrawingBufferSize(p).y)*g.projectionMatrix.elements[5]}let b=N.uSkyCube.value;r.uSkyCube.value=b,r.uHasSky.value=b?1:0,r.uSkyFlip.value=b&&b.isRenderTargetTexture?1:-1,r.uHasHeightMap.value=N.uHeightMap.value?1:0};return n.children[0].onBeforeRender=m,n.update=()=>{},n}var _f,Tf,Rf,Af,xg,wg,bg,yg,Cf=Y(()=>{Mt();qo();co();Ko();Xo();An();mo();qt();_f={low:{blob:[0,0,.07,9],shed:[0,0]},medium:{blob:[.025,4,.06,10],shed:[.03,3]},high:{blob:[.02,4,.05,11],shed:[.025,3.5]}},Tf=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Rf=Tf+ma+ln+va+ga+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;

float fb_shoreT(vec2 p) {
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  return inside > 0.5 && abs(p.x - sh.w) < 60.0 ? sh.x : -1.0;
}

vec3 fb_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh;
}
`,Af=Tf+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 fb_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float fb_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Foam / bubble film shading: white multiple scattering (greying and
// yellowing with age), sharp sun glints, thin-film tint on fresh foam,
// light through thin edges. thin: 0 thick foam .. 1 a single film.
vec3 fb_shade(vec3 P, vec3 N, vec3 sun, float fresh, float thin, float tintPhase) {
  vec3 V = normalize(cameraPosition - P);
  vec3 L = normalize(uSunDir);
  float NdV = max(dot(N, V), 1e-3);
  float NdL = dot(N, L);
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * tintPhase * (1.2 + 0.8 * NdV) + vec3(0.0, 2.1, 4.2));
  vec3 tint = mix(vec3(1.0), irid, 0.3 * fresh);
  float F = 0.04 + 0.96 * pow(1.0 - NdV, 5.0);
  vec3 refl = fb_sky(reflect(-V, N)) * F * tint;
  vec3 Hv = normalize(L + V);
  float a2 = 0.003;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  float Fh = 0.04 + 0.96 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * Fh * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0)) * tint;
  vec3 Esky = 3.14159 * fb_sky(vec3(0.0, 1.0, 0.0));
  vec3 alb = mix(vec3(0.52, 0.49, 0.42), vec3(0.84, 0.84, 0.82), fresh) * (1.0 - 0.35 * thin);
  vec3 diff = alb / 3.14159 * (sun * (max(NdL, 0.0) * 0.7 + 0.25) + Esky * (0.6 + 0.4 * N.y));
  vec3 rim = sun * fb_hg(dot(-V, L), 0.6) * (0.25 + 0.75 * thin) * (1.0 - 0.5 * NdV) * 0.5 * tint;
  return diff + refl + rim + spec;
}
`,xg=Rf+`
uniform vec4 uGrid;         // origin x, z, spacing, half-size
uniform vec3 uRing;         // this level covers horizontal distances [x, y]; foam fades out by 3D distance z
varying vec3 vWorld;
varying vec4 vFoam;         // coverage, freshness, density, height
varying vec3 vSun;

void main() {
  vec2 p = uGrid.xy + position.xz;
  float g = wv_ground(p);
  vec3 P = vec3(p.x, g - 0.004, p.y);
  vFoam = vec4(0.0);
  vSun = vec3(0.0);
  // Round footprints (the grids are squares): levels meet on a circle with
  // a small overlap, and the foam fades out by distance from the eye, so
  // there is none at all from high viewpoints.
  float dh = length(p - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uRing.z - 2.5, uRing.z, distance(vec3(p.x, g, p.y), cameraPosition));
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  bool visible = clip.w > 0.0 && all(lessThan(abs(clip.xy), vec2(clip.w * 1.2)));
  if (dh >= uRing.x && dh <= uRing.y && fade > 0.0 && visible) {
    // A slightly soft lace edge (2 cm) keeps mound sides gentler than the grid.
    vec4 f = wv_foamAt(vec3(p.x, g, p.y), fb_shoreT(p), 0.02, true);
    if (f.x > 0.0) {
      // Rounded mound: steep soft rim, domed top (0-3 cm), on the film while
      // it drains; just over the sand (and over the sand's own foam
      // displacement) so the base never z-fights.
      float h = 0.03 * (1.0 - (1.0 - f.x) * (1.0 - f.x)) * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y)
              * smoothstep(0.08, 0.45, f.x) * fade;   // rim feathers to zero thickness
      // Lumpy mounds: thicker and thinner clumps across the lace.
      h *= 0.45 + 1.1 * vnoise3(vec3(p * 14.0, 3.0));
      P.y = g + f.w + h + 0.001 - 0.005 * (1.0 - smoothstep(0.0, 0.15, f.x));
      vFoam = vec4(f.x * smoothstep(0.0, 0.3, fade), f.yz, h);
      vSun = fb_sun(P);
    }
  }
  vWorld = P;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}
`,wg=Af+`
varying vec3 vWorld;
varying vec4 vFoam;
varying vec3 vSun;

float fb_hash(vec2 c, float s) { return fract(sin(dot(c, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }

// Bubble caps of cell size sz: (dx, dz, height) of the nearest cap.
vec3 fb_caps(vec2 p, float sz, float seed) {
  vec2 q = p / sz, i = floor(q), f = q - i;
  float best = 9.0;
  vec2 bd = vec2(0.0);
  float br = 0.5;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(x, y);
    vec2 o = vec2(fb_hash(c, seed), fb_hash(c, seed + 1.0));
    float r = 0.45 + 0.4 * fb_hash(c, seed + 2.0);
    vec2 d = c + o - q;
    float e = dot(d, d) / (r * r);
    if (e < best) { best = e; bd = d / r; br = r; }
  }
  return vec3(-bd, sqrt(max(1.0 - best, 0.0)));
}

void main() {
  if (vFoam.x < 0.02) discard;
  vec3 dpx = dFdx(vWorld), dpy = dFdy(vWorld);
  vec3 N = normalize(cross(dpy, dpx));
  if (N.y < 0.0) N = -N;
  float fw = max(length(dpx), length(dpy));
  // Bubble-scale caps, three sizes, faded where the pixel cannot hold them.
  vec3 b0 = fb_caps(vWorld.xz + 0.71, 0.012, 1.0);
  vec3 b1 = fb_caps(vWorld.xz, 0.005, 3.0), b2 = fb_caps(vWorld.xz + 0.37, 0.0018, 9.0);
  float d0 = 1.0 - smoothstep(0.004, 0.01, fw);
  float d1 = 1.0 - smoothstep(0.0015, 0.004, fw), d2 = 1.0 - smoothstep(0.0006, 0.0015, fw);
  N = normalize(N + vec3(b0.x, 0.0, b0.y) * 0.9 * d0 + vec3(b1.x, 0.0, b1.y) * 1.2 * d1 + vec3(b2.x, 0.0, b2.y) * 0.8 * d2);
  float thin = 1.0 - smoothstep(0.002, 0.012, vFoam.w);
  vec3 col = fb_shade(vWorld, N, vSun, vFoam.y, thin, 1.3 + 2.0 * fb_hash(floor(vWorld.xz / 0.005), 5.0));
  // Recesses between caps and the low rim against the sand are darker.
  col *= (0.8 + 0.2 * mix(1.0, b0.z, d0)) * (0.8 + 0.2 * mix(1.0, b1.z, d1)) * (0.6 + 0.4 * smoothstep(0.0, 0.008, vFoam.w));
  gl_FragColor = vec4(col, 1.0);
}
`,bg=Rf+`
#define SAND_VERTEX
#ifndef C_SAND_DRY
${lt}
#endif
`+Zo+`
uniform vec4 uShed;         // origin x, z, spacing, radius
uniform float uProjScale;
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vec2 cell = uShed.xy + position.xz;
  ivec2 ci = ivec2(floor(cell / uShed.z + 0.5));
  float h1 = hash3i(ivec3(ci, 31)), h2 = hash3i(ivec3(ci, 37)), h3 = hash3i(ivec3(ci, 41));
  float h4 = hash3i(ivec3(ci, 43)), h5 = hash3i(ivec3(ci, 47));
  if (h5 > 0.55) return;                          // not every cell sheds
  vec2 p = cell + (vec2(h1, h2) - 0.5) * uShed.z * 0.9;
  if (length(p - cameraPosition.xz) > uShed.w) return;
  float g = wv_ground(p);
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  if (clip.w <= 0.0 || any(greaterThan(abs(clip.xy), vec2(clip.w * 1.1)))) return;
  // Born as the receding foam leaves this point (coverage falling through a
  // low threshold, where the mound has thinned to nothing).
  float age = wv_shedAge(vec3(p.x, g, p.y), fb_shoreT(p), 0.06 + 0.24 * h3);
  float life = 1.0 + 5.0 * h4;
  if (age < 0.0 || age > life) return;
  // Most bubbles hold their size (draining slightly) and pop at the end of
  // life; one in five settles into the wet sand instead.
  float x = age / life;
  bool sinker = h1 > 0.8;
  float R = h2 > 0.88 ? 0.005 + 0.005 * h3 : 0.002 + 0.0035 * h3;   // 4-11 mm, some to 2 cm across
  float s = sinker ? 1.0 - 0.5 * x : 1.0 - 0.12 * x;
  float sink = sinker ? 1.4 * x : 0.15 * x;
  R *= s;
  // Sit on the near sand patch's relief (dips in the swash zone).
  float inside;
  float nShore = p.x - wv_shore(p.y, inside).w;
  float relief = sandReliefHeight(vec3(p.x, g, p.y), nShore);
  vec3 c = vec3(p.x, g + relief + 0.0015 + R * (0.75 - sink), p.y);
  vec4 cc = projectionMatrix * viewMatrix * vec4(c, 1.0);
  float px = 2.0 * R * uProjScale / cc.w;
  if (px < 1.0) return;
  gl_Position = cc;
  gl_PointSize = min(px, 96.0);
  vCenter = c;
  vRadius = R;
  vSeed = h3 * 31.0 + h4;
  vSun = fb_sun(c);
}
`,yg=Af+`
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  q.y = -q.y;
  float r2 = dot(q, q);
  if (r2 >= 1.0) discard;
  vec3 nv = vec3(q, sqrt(1.0 - r2));
  vec3 N = normalize(transpose(mat3(viewMatrix)) * nv);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 P = vCenter + (right * q.x + up * q.y) * vRadius;
  vec3 col = fb_shade(P, N, vSun, 1.0, 0.8, 1.3 + fract(vSeed));
  col *= 0.6 + 0.4 * smoothstep(-0.7, 0.3, N.y);   // contact shade at the base
  gl_FragColor = vec4(col, 1.0);
}
`});var Fa,na,e0,kf,Lf,Ff,Hf,Df,zf,Pf=Y(()=>{qo();qa();Ko();Xo();Vo();Fa={JET:[.35,.55],RISE:[.45,.35],THICK:[.12,.22],ABSORB:"vec3(0.55, 0.085, 0.12)",SCATTER:8,OPAQUE:20,EXTINCT:2.5,BODY:2.5,GLOW:3},na=t=>Number.isInteger(t)?t.toFixed(1):String(t),e0=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,kf=ma+va+ga+`
attribute vec4 iA0, iA1, iA2, iB0, iB1, iB2;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;
uniform float uProjScale;    // pixels per metre at clip w = 1

const float BR_G = ${na(9.81)};

struct BrLip {
  vec2 pc;      // the crest now (x, z)
  float yc;     // its top (m)
  vec2 k;       // propagation direction
  float c;      // phase speed (m/s)
  float H;      // crest height at the break (m); 0 where this crest does not break
  float P;      // plunging 1 .. spilling 0
  float phi;    // s since the break started here
  float Te;     // s the crest throws its lip for
  vec2 v;       // release velocity beyond the crest's: forward, up (m/s)
  float ti;     // flight time of a released particle to the water ahead (s)
  float a, m;   // position along the crest (m), crest index: noise keys
  float level, Hw, delta, sharp, mean, L;   // the wave here now (wv_wave)
};

// Water surface xi m ahead of the crest (the front face, wv_wave's shape).
float br_face(BrLip l, float xi) {
  return l.level + l.Hw * (wv_shape(fract(1.0 - xi / l.L), l.delta, l.sharp).x - l.mean);
}

// A particle released tau s ago: (metres ahead of the crest, metres above its top).
vec2 br_fly(BrLip l, float tau) { return vec2(l.v.x * tau, (l.v.y - 0.5 * BR_G * tau) * tau); }

// Seconds since the break at a point of the segment (no lip before 0).
float br_since(float a) { return uWaveTime - mix(iA0.z, iB0.z, a); }

BrLip br_lip(float a) {
  vec4 e0 = mix(iA0, iB0, a), e1 = mix(iA1, iB1, a), e2 = mix(iA2, iB2, a);
  BrLip l;
  float t = uWaveTime;
  WvField f = wv_field(e0.xy);
  WvWave w = wv_wave(f, e0.xy, t);
  l.k = w.k; l.L = max(w.L, 1.0); l.level = w.level; l.Hw = w.H; l.delta = w.delta; l.sharp = w.sharp;
  l.mean = inversesqrt(WV_PI * (w.sharp + 0.25));
  // Onto the crest along the ray (the rows' crest points are interpolated).
  l.pc = e0.xy + w.k * (w.v * w.L);
  l.yc = w.level + w.H * (1.0 - l.mean);
  l.c = e1.z; l.P = e1.w; l.m = e2.x;
  l.a = dot(l.pc, vec2(-w.k.y, w.k.x));
  l.H = w.h > 0.02 ? e0.w * smoothstep(0.0, 1.0, e2.y) : 0.0;
  l.phi = t - e0.z;
  // The throw varies along the crest (+-20 % over ~7 m).
  float n = vnoise3(vec3(l.a / 7.0, l.m, 5.3));
  // Thrown for the crest's first CURL crest heights of travel.
  l.Te = mix(${na(ie.CURL[0])}, ${na(ie.CURL[1])}, l.P) * l.H / max(l.c, 0.5) * (0.8 + 0.4 * n);
  l.v = vec2(mix(${na(Fa.JET[0])}, ${na(Fa.JET[1])}, l.P) * l.c * (0.8 + 0.4 * n),
             mix(${na(Fa.RISE[0])}, ${na(Fa.RISE[1])}, l.P) * sqrt(BR_G * l.H));
  // Flight time to the water ahead: bisection on (lip height - surface).
  float vy = l.v.y;
  float lo = 0.0, hi = (vy + sqrt(vy * vy + 2.6 * BR_G * l.Hw + 1e-4)) / BR_G;
  for (int i = 0; i < 9; i++) {
    float tm = 0.5 * (lo + hi);
    vec2 q = br_fly(l, tm);
    if (l.yc + q.y > br_face(l, q.x)) lo = tm; else hi = tm;
  }
  l.ti = hi;
  return l;
}

// Direct sun at p: cloud and terrain shadow.
vec3 br_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh * smoothstep(-0.01, 0.02, normalize(uSunDir).y);
}
`,Lf=e0+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 br_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float br_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}
`,Ff=e0+kf+`
attribute vec2 aSheet;   // along the segment (0..1), particle (0 newest, at the crest .. 1 oldest, at the tip)
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;       // along-crest coordinate (m), release time since the break (s), flight fraction (1 + age / foam life once absorbed), thickness (m; once absorbed, metres ahead of the impact line)
varying vec4 vLight;     // direct sun (rgb), plunging
varying vec2 vMisc;      // opacity, lip height H (m)
varying float vFoam;     // foam whiteness (its patterns cover about that): in flight, a spilling lip's whitewater; once absorbed, on the water

void main() {
  // Before the break, and once the last particle's foam is gone (Te +
  // flight < 7.5 sqrt(H / g), and the foam at most a plunging plume's rise,
  // FOAM_T H), the sheet has collapsed onto the crest. When that holds at
  // both ends of the segment, skip the wave lookups and drop the whole
  // segment (every vertex of it takes this branch).
  const float FOAM_T = ${na(.5*Ze.PLUME[1]/Ze.RISE)};
  float lifeA = 7.5 * sqrt(max(iA0.w, 1e-3) / BR_G) + FOAM_T * iA0.w + 0.1, lifeB = 7.5 * sqrt(max(iB0.w, 1e-3) / BR_G) + FOAM_T * iB0.w + 0.1;
  float sA = br_since(0.0), sB = br_since(1.0);
  if ((sA < 0.0 && sB < 0.0) || (sA > lifeA && sB > lifeB)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vMisc = vec2(0.0); vFoam = 0.0; vWorld = vec3(0.0); vNormal = vec3(0.0, 1.0, 0.0); vLip = vec4(0.0); vLight = vec4(0.0);
    return;
  }
  BrLip l = br_lip(aSheet.x);
  // Particles released over [0, Te] after the break fly for ti, then their
  // foam rides on the water ahead of the crest for Tf, while the air the
  // impact entrains rises out (the impact line and the bore's leading foam;
  // the ocean's trail of the same plume takes over). Where there are none,
  // the rows collapse to one point.
  vec2 plume = wv_entrainedAir(l.H, max(l.c * l.c / BR_G, 0.05), l.P);
  float Tf = plume.y;
  float tNew = max(l.phi - l.Te, 0.0);
  float tOld = max(min(l.phi, l.ti + Tf), tNew);
  float tau = mix(tNew, tOld, aSheet.y);
  vec3 k3 = vec3(l.k.x, 0.0, l.k.y);
  vec3 along = vec3(-l.k.y, 0.0, l.k.x);
  vec3 P;
  float fl, th;
  // In flight: a spilling lip is the roller forming (1.5 H long), as white
  // as its air.
  vFoam = wv_foamWhite(wv_rollerAir(l.H, l.P, 1.5));
  if (tau <= l.ti) {
    vec2 q = br_fly(l, tau);
    P = vec3(l.pc.x, l.yc + q.y, l.pc.y) + k3 * q.x;
    vNormal = normalize(cross(along, k3 * l.v.x + vec3(0.0, l.v.y - BR_G * tau, 0.0)));
    fl = tau / max(l.ti, 1e-3);
  } else {
    // Absorbed: the splash pushes its foam a little further ahead, just
    // over the water (and over the roller's lumps as it fades).
    float u = (tau - l.ti) / Tf;
    float xi = l.v.x * (l.ti + 0.35 * (tau - l.ti));
    P = vec3(l.pc.x, br_face(l, xi) + l.H * (0.04 + 0.08 * (1.0 - u)), l.pc.y) + k3 * xi;
    vNormal = vec3(0.0, 1.0, 0.0);
    fl = 1.0 + u;
    th = xi - l.v.x * l.ti;   // (for the foam: metres ahead of the impact line)
    // As white as its air, fading out as the ocean's trail takes over.
    vFoam = wv_foamWhite(plume.x * exp(-u)) * (1.0 - u);
  }
  // The jet thins as it stretches; a spilling lip is a thin feather.
  if (fl <= 1.0) th = l.H * mix(${na(Fa.THICK[0])}, ${na(Fa.THICK[1])}, l.P) * (1.0 - 0.65 * fl);
  vLip = vec4(l.a, l.phi - tau, fl, th);
  vWorld = P;
  vLight = vec4(br_sun(P), l.P);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
  // Fade out where the lip is under a couple of pixels tall, and at the
  // crest, where the sheet leaves the wave's own surface.
  float px = l.H * uProjScale / max(gl_Position.w, 1e-3);
  vMisc = vec2(smoothstep(0.8, 2.5, px) * (tNew > 0.0 ? 1.0 : smoothstep(0.0, 0.12, fl)) * step(0.005, tOld - tNew), l.H);
}
`,Hf=Lf+yt+`
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;
varying vec4 vLight;
varying vec2 vMisc;
varying float vFoam;

void main() {
  if (vMisc.x < 0.003) discard;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 N = normalize(vNormal);
  float outer = dot(N, V) >= 0.0 ? 1.0 : -1.0;   // the lip's top / front, or the tube side
  N *= outer;
  vec3 L = normalize(uSunDir);
  vec3 sun = vLight.rgb;
  float P = vLight.w, fl = vLip.z;
  vec3 Esky = 3.14159 * (0.5 * br_sky(vec3(0.0, 1.0, 0.0)) + 0.5 * br_sky(vec3(-V.x, 0.3, -V.z)));
  if (fl > 1.0) {
    // The absorbed lip's foam on the water: dense at the impact line,
    // thinning ahead of it, its leading edge torn into lobes and tongues
    // along the crest (a metre or two, ragged at the decimetre scale).
    float u = fl - 1.0;
    vec2 q = vec2(vLip.x, vLip.w);   // along the crest, ahead of the impact line (m)
    float lobe = 0.6 * vnoise3(vec3(q.x / 1.6, q.y / 1.6, 13.0)) + 0.4 * vnoise3(vec3(q / 0.35, 17.0));
    float pat = 0.5 * vnoise3(vec3(q * 2.4, 19.0)) + 0.3 * vnoise3(vec3(q * 6.0, 23.0)) + 0.2 * vnoise3(vec3(q * 15.0, 29.0));
    float dens = vFoam * smoothstep(0.0, 0.3, 1.0 - u - 0.9 * lobe + 0.35);
    float cov = smoothstep(1.0 - dens - 0.1, 1.0 - dens + 0.1, pat) * smoothstep(0.0, 0.1, dens);
    if (cov < 0.01) discard;
    vec3 foamA = vec3(0.92, 0.9, 0.86) * ((sun * (max(L.y, 0.0) * 0.8 + 0.3) + Esky) / 3.14159 + sun * br_hg(dot(-V, L), 0.6) * 0.8);
    float a = vMisc.x * cov;
    gl_FragColor = vec4(foamA * a, a);
    return;
  }
  // The jet is uneven: thicker and thinner streaks along its flight.
  float th = vLip.w * (0.45 + 1.1 * vnoise3(vec3(vLip.x * 1.3, vLip.y * 5.0, 2.0)));
  float NdV = max(dot(N, V), 1e-3);

  // Foam: the paper's lifetime / along-line texture. Streaks along the
  // flight (keyed on release time and the along-crest coordinate), the tip
  // tearing into fingers; a spilling lip is whitewater nearly throughout.
  vec2 q = vec2(vLip.x * 3.0, vLip.y * 3.5);
  float n = 0.6 * vnoise3(vec3(q, 1.0)) + 0.4 * vnoise3(vec3(q * vec2(2.7, 1.3), 4.0));
  float dens = (1.0 - smoothstep(0.1, 0.7, P)) * vFoam + smoothstep(0.6, 1.0, fl) * (0.5 + 0.5 * P);
  dens = clamp(dens + 0.3 * smoothstep(0.0, 0.6, vLip.y) * (1.0 - P), 0.0, 1.0);
  float soft = 0.08 + 0.4 * smoothstep(0.0, 0.05, fwidth(vLip.x));
  float foam = smoothstep(1.0 - dens - soft, 1.0 - dens + soft, n) * smoothstep(0.0, 0.15, dens);
  // Tip fingers: the leading edge tears into strands.
  float rag = smoothstep(0.82, 1.0, fl) * smoothstep(0.45, 0.75, vnoise3(vec3(vLip.x * 3.5, vLip.y * 3.0, 9.0)));
  float keep = 1.0 - rag;

  // Thin water: Fresnel reflection of the sky, the sun's glint, and the sun
  // through the sheet and the crest behind it. Its colour follows the path
  // in the water and the sun's colour: a thin lip passes a low sun's amber
  // and gold, the long path through the crest toward the tip turns green.
  // The tube side, under the lip and facing the wave, sees little sky.
  float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  vec3 skyR = br_sky(R) * (outer > 0.0 ? 1.0 : 0.15);
  vec3 Hv = normalize(L + V);
  float NdL = dot(N, L);
  float a2 = 0.006;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * F * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0));
  float turb = 0.8;
  vec3 sigA = ${Fa.ABSORB} * (1.0 + turb);
  float behind = smoothstep(-0.05, 0.25, -NdL);          // sun on the other side of the sheet
  // Path of the sun's ray in the water: through the sheet, and for a low sun
  // behind the wave through the crest it comes over.
  // The low sun reaches the middle of the falling curtain through the crest
  // behind it, so the curtain is dark and green-tinted; it reaches the lip's
  // top edge and its thinning tip almost directly, so those glow amber.
  float path = th / max(abs(NdL), 0.2) + behind * ${na(Fa.BODY)} * vMisc.y * smoothstep(0.05, 0.45, fl) * (1.0 - smoothstep(0.7, 1.0, fl));
  vec3 trans = exp(-(sigA + ${na(Fa.EXTINCT)}) * path);
  float scat = 1.0 - exp(-${na(Fa.SCATTER)} * th / NdV);
  // Sand and bubbles scatter all colours alike: part of the light keeps the sun's colour.
  // Ripples on the jet focus the light it passes into streaks along the flight.
  float streak = 0.5 + vnoise3(vec3(vLip.x * 2.2, vLip.y * 6.0, 7.0));
  vec3 glow = sun * mix(trans, vec3(dot(trans, vec3(0.3, 0.5, 0.2))), 0.3) * br_hg(dot(-V, L), 0.75) * scat * mix(0.35, 1.0, behind) * streak * ${na(Fa.GLOW)};
  vec3 Rrs = vec3(0.0070, 0.0165, 0.0135);
  vec3 tauV = exp(-(sigA + ${na(Fa.OPAQUE)}) * th / NdV);
  float tauM = dot(tauV, vec3(0.25, 0.45, 0.3));
  vec3 body = (sun * max(L.y, 0.0) + Esky) * Rrs * (1.0 - tauM) * 3.0;
  // Rim: the thin edge of a backlit lip lights up along its silhouette.
  vec3 rim = sun * trans * br_hg(dot(-V, L), 0.85) * pow(1.0 - NdV, 3.0) * behind * 1.5;
  if (outer < 0.0) { spec *= 0.3; body *= 0.4; }
  vec3 water = spec + F * skyR + (1.0 - F) * (body + glow) + rim;
  float alphaW = 1.0 - (1.0 - F) * tauM;

  // Foam: white volume scattering, glowing with the sun behind it.
  float foamNL = max(NdL, 0.0) * 0.8 + 0.3;
  vec3 foamC = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * N.y)) / 3.14159 + sun * br_hg(dot(-V, L), 0.6) * 0.8) + glow * 0.5;
  vec3 col = mix(water, foamC, foam);
  float alpha = mix(alphaW, 1.0, foam);
  float a = vMisc.x * keep;
  gl_FragColor = vec4(col * a, alpha * a);
}
`,Df=e0+kf+`
attribute vec4 aDrop;    // along the segment (0..1), which particle of the lip (0..1), two seeds
varying vec4 vDrop;      // direct sun (rgb), opacity
varying vec3 vDir;       // view direction (eye to drop)

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vDrop = vec4(0.0);
  vDir = vec3(0.0, 0.0, 1.0);
  // Spray flies from the first impact (> 0.5 sqrt(H / g) after the break)
  // until the last drop is down.
  float H = max(mix(iA0.w, iB0.w, aDrop.x), 1e-3), since = br_since(aDrop.x);
  if (since < 0.5 * sqrt(H / BR_G) || since > 7.5 * sqrt(H / BR_G) + 1.6 * sqrt(H / 0.3)) return;
  BrLip l = br_lip(aDrop.x);
  if (l.H < 0.02) return;
  // The lip particle released at aDrop.y Te hits the water ti later; a drop
  // of spray leaves the impact then.
  float age = l.phi - (aDrop.y * l.Te + l.ti);
  float s1 = aDrop.z, s2 = aDrop.w, s3 = fract(s1 * 7.31 + s2 * 3.7);
  float life = (0.45 + 0.9 * s2) * sqrt(l.H / 0.3) * mix(0.6, 1.0, l.P);
  if (age < 0.0 || age > life) return;
  vec3 k3 = vec3(l.k.x, 0.0, l.k.y), along = vec3(-l.k.y, 0.0, l.k.x);
  float U = sqrt(BR_G * l.H);
  // Impact point: v.x ti ahead of the crest as it was then.
  float xi = br_fly(l, l.ti).x;
  vec3 hit = vec3(l.pc.x, br_face(l, xi), l.pc.y) + k3 * (xi - l.c * age);
  // Splash-up: forward with the jet, up, spread along the crest; drag
  // slows the drop (exponential, 0.6 s).
  vec3 v0 = k3 * l.c * (0.5 + 0.7 * s1) + along * (s3 - 0.5) * U * 0.8 + vec3(0.0, U * (0.4 + 1.3 * s2) * mix(0.45, 1.0, l.P), 0.0);
  float dr = 0.6 * (1.0 - exp(-age / 0.6));
  vec3 p = hit + v0 * dr - vec3(0.0, 0.5 * BR_G * age * age, 0.0);
  if (p.y < l.level - 0.05 * l.H) return;
  // Drops (a few mm to cm), spreading as they fly, fading as they fall.
  float x = age / life;
  float R = l.H * mix(0.015, 0.06, s3 * s3) * (1.0 + x);
  vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float px = 2.0 * R * uProjScale / cp.w;
  if (cp.w <= 0.0 || px < 0.15) return;
  gl_Position = cp;
  gl_PointSize = clamp(px, 1.5, 6.0);
  // Sub-pixel drops keep their energy spread over the minimum size.
  float cover = min(1.0, px * px / 2.25) * min(1.0, 36.0 / (px * px));
  vDrop = vec4(br_sun(p), (1.0 - x) * cover * smoothstep(0.0, 0.05, age) * mix(0.5, 0.85, l.P));
  vDir = normalize(p - cameraPosition);
}
`,zf=Lf+`
varying vec4 vDrop;
varying vec3 vDir;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 >= 1.0 || vDrop.a < 0.002) discard;
  vec3 L = normalize(uSunDir);
  // A drop forward-scatters strongly (backlit spray shines) and is lit by
  // the sky and the sun from the side.
  vec3 Esky = 3.14159 * br_sky(vec3(0.0, 1.0, 0.0));
  float fwd = br_hg(dot(vDir, L), 0.7);
  vec3 col = vec3(0.95, 0.95, 0.93) * ((vDrop.rgb * 0.6 + Esky * 0.8) / 3.14159 + vDrop.rgb * fwd * 1.5);
  float a = vDrop.a * (1.0 - r2 * r2);
  gl_FragColor = vec4(col * a, a);
}
`});import*as We from"./vendor/three-0.187.0/three.module.js";function Tg(t){let e=Math.sqrt(t/ie.G);return 1.2*ie.CURL[1]*t/1.5+2.5*e+Math.max(.5*Ze.PLUME[1]*t/Ze.RISE,1.35*Math.sqrt(t/.3))}function Gf(t,{quality:e="high"}={}){let a=Nf[e]||Nf.high;lo(t);let o=t.gpu(),s={...Et,...o.uniforms,uWaveGrid:{value:o.grid},uWaveGridN:{value:o.gridN},uWaveFarGrid:{value:o.farGrid},uWaveFarN:{value:o.farN},uWaveDir:{value:o.dir},uWaveBeachGrid:{value:o.beachGrid},uSunDir:N.uSunDir,uSunColor:N.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds,uHasHeightMap:{value:0},uProjScale:{value:500}},r=["iA0","iA1","iA2","iB0","iB1","iB2"],n=r.map(()=>new We.InstancedBufferAttribute(new Float32Array(a.seg*4),4).setUsage(We.DynamicDrawUsage)),i=new We.InstancedBufferGeometry;{let C=a.along+1,V=a.rows+1,I=new Float32Array(C*V*2);for(let F=0;F<V;F++)for(let A=0;A<C;A++)I[(F*C+A)*2]=A/a.along,I[(F*C+A)*2+1]=F/a.rows;let O=[];for(let F=0;F<a.rows;F++)for(let A=0;A<a.along;A++){let k=F*C+A,K=k+1,X=k+C,ne=X+1;O.push(k,X,K,K,X,ne)}i.setAttribute("position",new We.BufferAttribute(new Float32Array(C*V*3),3)),i.setAttribute("aSheet",new We.BufferAttribute(I,2)),i.setIndex(O)}let l=new We.InstancedBufferGeometry;{let C=new Float32Array(a.drops*4),V=2654435769,I=()=>(V^=V<<13,V^=V>>>17,V^=V<<5,(V>>>0)/4294967296);for(let O=0;O<a.drops;O++)C[O*4]=I(),C[O*4+1]=I(),C[O*4+2]=I(),C[O*4+3]=I();l.setAttribute("position",new We.BufferAttribute(new Float32Array(a.drops*3),3)),l.setAttribute("aDrop",new We.BufferAttribute(C,4))}r.forEach((C,V)=>{i.setAttribute(C,n[V]),l.setAttribute(C,n[V])}),i.instanceCount=l.instanceCount=0;let h={uniforms:s,transparent:!0,premultipliedAlpha:!0,depthWrite:!1},c=new We.ShaderMaterial({name:"breaker-lips",vertexShader:Ff,fragmentShader:Hf,side:We.DoubleSide,...h}),d=new We.ShaderMaterial({name:"breaker-spray",vertexShader:Df,fragmentShader:zf,...h});c.blending=d.blending=We.CustomBlending;for(let C of[c,d])C.blendSrc=We.OneFactor,C.blendDst=We.OneMinusSrcAlphaFactor,C.blendSrcAlpha=We.OneFactor,C.blendDstAlpha=We.OneMinusSrcAlphaFactor;let f=new We.Mesh(i,c),u=new We.Points(l,d);f.name="breaker-lips",u.name="breaker-spray",f.renderOrder=2,u.renderOrder=3;for(let C of[f,u])C.frustumCulled=!1;let p=new We.Group;p.name="breakers",p.add(f,u),p.visible=!1;let m=new We.Vector2;f.onBeforeRender=(C,V,I)=>{let O=C.getRenderTarget();s.uProjScale.value=.5*(O?O.height:C.getDrawingBufferSize(m).y)*I.projectionMatrix.elements[5];let F=N.uSkyCube.value;s.uSkyCube.value=F,s.uHasSky.value=F?1:0,s.uSkyFlip.value=F&&F.isRenderTargetTexture?1:-1,s.uHasHeightMap.value=N.uHeightMap.value?1:0};let v=t,x=v.sea,g=v.profiles,b=g.rows,S=b.map(()=>new Map),w="",y=0,T=0,E=1.5;function _(C,V){return v.crestInfo(b[C].s,V).breaks.map(I=>({m:V,tB:I.tBreak,x:I.brk.x,z:I.brk.z,H:I.Hb,P:I.P,end:I.tBreak+Tg(I.Hb)}))}function R(){let C=performance.now()+E;for(let V=0;V<b.length;V++){let I=(T+V)%b.length;for(let[O,F]of S[I])if(F.gen!==y){if(performance.now()>C){T=I;return}F.ev=_(I,O),F.gen=y}}}let L={},H=b.map(C=>g.pk[C.o*ut+3]),W=b.map(C=>g.pk[(C.o+C.n-1)*ut+3]);function U(C,V){let I=S[C].get(V);if(I)return I.ev;let O=_(C,V);return S[C].set(V,{ev:O,gen:y}),O}let P=n.map(C=>C.array),Z=new We.Frustum,B=new We.Matrix4,j=new We.Sphere(new We.Vector3,g.ds+7),se=0,ye=[],ve=[];function M(C,V,I,O,F){let A=C*4,k=V*3;P[k][A]=O.x,P[k][A+1]=O.z,P[k][A+2]=I.tB,P[k][A+3]=I.H,P[k+1][A]=O.kx,P[k+1][A+1]=O.kz,P[k+1][A+2]=O.c,P[k+1][A+3]=I.P,P[k+2][A]=I.m,P[k+2][A+1]=F,P[k+2][A+2]=0,P[k+2][A+3]=0}function z(C,V){let I=-C.kz,O=C.kx;return O*V<0&&(I=-I,O=-O),{x:C.x+I*g.ds,z:C.z+O*g.ds,kx:C.kx,kz:C.kz,c:C.c}}return p.enabled=!0,p.update=(C,V)=>{if(!p.enabled){se=0,p.visible=!1;return}let I=`${v.epoch}|${v.tideMode}|${v.tideOffset}|${v.sea.energy}|${v.sea.clock.v}`;I!==w&&(w=I,y++),R();let O=V.position.x,F=V.position.z;V.updateMatrixWorld(),Z.setFromProjectionMatrix(B.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse)),j.center.y=v.tide(C),ye.length=0;for(let A=0;A<b.length;A++){let k=b[A];if(Math.abs(k.s-F)>t0||Math.abs(k.xs-O)>t0+250){S[A].size&&S[A].clear();continue}let K=Math.floor(Ao(x,C-8-H[A])),X=Math.floor(Ao(x,C+Wf-W[A]))+1;for(let ae of S[A].keys())ae<K&&S[A].delete(ae);let ne=[];for(let ae=K;ae<=X;ae++)for(let ce of U(A,ae)){if(C<ce.tB-Wf||C>ce.end)continue;let we=Math.hypot(ce.x-O,ce.z-F);if(we>Math.min(t0,150*Math.sqrt(ce.H/.1)))continue;let ue=v.crestOnRay(k.s,ae,C,{});ue&&(j.center.x=ue.x,j.center.z=ue.z,Z.intersectsSphere(j)&&ne.push({e:ce,pc:ue,d:we,left:!1}))}ye.push({ri:A,here:ne})}ve.length=0;for(let A=0;A<ye.length;A++){let k=ye[A],K=ye[A+1]&&ye[A+1].ri===k.ri+1?ye[A+1]:null;for(let X of k.here){let ne=null,ae=_g;if(K)for(let ce of K.here){if(ce.e.m!==X.e.m)continue;let we=Math.hypot(ce.e.x-X.e.x,ce.e.z-X.e.z);we<ae&&(ae=we,ne=ce)}ne&&(ne.left=!0),(C>=X.e.tB||ne&&C>=ne.e.tB)&&ve.push({a:X,b:ne,d:Math.min(X.d,ne?ne.d:X.d)})}}for(let A of ye)for(let k of A.here)!k.left&&C>=k.e.tB&&ve.push({a:null,b:k,d:k.d});ve.sort((A,k)=>A.d-k.d),se=Math.min(ve.length,a.seg);for(let A=0;A<se;A++){let{a:k,b:K}=ve[A];k&&K?(M(A,0,k.e,k.pc,1),M(A,1,K.e,K.pc,1)):k?(M(A,0,k.e,k.pc,1),M(A,1,k.e,z(k.pc,1),0)):(M(A,0,K.e,z(K.pc,-1),0),M(A,1,K.e,K.pc,1))}for(let A of n)A.clearUpdateRanges(),A.addUpdateRange(0,se*4),A.needsUpdate=!0;i.instanceCount=l.instanceCount=se,p.visible=se>0},p.programs=C=>[[new We.Mesh(i,c),C,null],[new We.Points(l,d),C,null]],Object.defineProperty(p,"count",{get:()=>se}),p}var Nf,Wf,_g,t0,Bf=Y(()=>{Mt();Vo();co();ur();Pf();Nf={low:{seg:48,along:3,rows:10,drops:12},medium:{seg:72,along:4,rows:14,drops:24},high:{seg:96,along:5,rows:18,drops:96}},Wf=1.5,_g=20,t0=650});import*as He from"./vendor/three-0.187.0/three.module.js";function Vf(t,e,{quality:a="high"}={}){let{n:o,dx:s,env:r}=Of[a]||Of.high,n=o*s,l={type:t.extensions.has("OES_texture_float_linear")?He.FloatType:He.HalfFloatType,format:He.RGFormat,minFilter:He.LinearFilter,magFilter:He.LinearFilter,wrapS:He.ClampToEdgeWrapping,wrapT:He.ClampToEdgeWrapping,depthBuffer:!1,generateMipmaps:!1},h=[new He.WebGLRenderTarget(o,o,l),new He.WebGLRenderTarget(o,o,l)],c=new He.WebGLRenderTarget(r,r,{count:2,type:He.HalfFloatType,minFilter:He.LinearFilter,magFilter:He.LinearFilter,depthBuffer:!1}),d=new He.WebGLRenderTarget(o,o,{type:He.HalfFloatType,minFilter:He.LinearMipmapLinearFilter,magFilter:He.LinearFilter,generateMipmaps:!0,depthBuffer:!1});d.texture.name="ripples";let f=e.gpu(),u=new He.Vector4(0,0,n,s),p={value:0},m=(M,z)=>new He.ShaderMaterial({glslVersion:He.GLSL3,vertexShader:Uc,fragmentShader:M,uniforms:z,depthTest:!1,depthWrite:!1,toneMapped:!1});lo(e);let v=m(Ic(ma+Cs+Es),{...Et,uWaveTime:p,uRpTile:{value:u},uRpSpacing:{value:Eh(a)},...sn(qe.WIND.toward),...f.uniforms,uWaveGrid:{value:f.grid},uWaveGridN:{value:f.gridN},uWaveFarGrid:{value:f.farGrid},uWaveFarN:{value:f.farN},uWaveDir:{value:f.dir},uWaveBeachGrid:{value:f.beachGrid}});v.name="ripples-env";let x={uState:{value:null},uEnvA:{value:c.textures[0]},uEnvB:{value:c.textures[1]},uRpTile:{value:u},uRpStep:{value:new He.Vector4},uRpGain:{value:If.clone()},uRpParams:{value:Ag.clone()},uRpBody:{value:new He.Vector4},uRpSteps:{value:[0,1,2,3].map(()=>new He.Vector4)}},g=m(Vc,x);g.name="ripples-step";let b={uState:{value:null},uEnvA:{value:c.textures[0]},uRpTile:{value:u}},S=m(qc,b);S.name="ripples-out";let w=new He.Mesh(new He.PlaneGeometry(2,2),v);w.frustumCulled=!1;let y=new He.Scene;y.add(w);let T=new He.OrthographicCamera(-1,1,1,-1,0,1),E=(M,z)=>{w.material=M,t.setRenderTarget(z),t.render(y,T)},_=new He.Color,[R,L]=ms,H=0,W=0,U=0,P=!0,Z=0,B=0,j=!0,se=[],ye=(M,z)=>{if(z<R-20||z>L+20)return!1;let C=e.shoreAt(z)[3];return M<C+22&&M+n>C-150},ve={target:d,env:c.textures[1],envMargin:c.textures[0],tile:u,body:x.uRpBody.value,gain:x.uRpGain.value,params:x.uRpParams.value,lastMs:0,active:!1,steps:0,step(M,z,C=.012){se.length>=4&&se.shift(),se.push([M,z,C])},get enabled(){return j},set enabled(M){j=M,M||(Aa.uRippleTile.value.w=0,P=!0)},update(M,z,C){let V=performance.now(),I=Aa.uRippleTile.value,O=z.position,F=O.x,A=O.z,k=Math.round(F/s)-o/2,K=Math.round(A/s)-o/2,X=O.y,ne=Ra();if(x.uRpGain.value.w=If.w*(ne/io)*Math.min(Math.max((ne-1)/1.2,0),1),ve.active=j&&X<30&&(ye(k*s,A)||X<e.tide(C)+3),!ve.active){I.w=0,P=!0,Z=C,ve.steps=0,se.length=0,ve.lastMs=performance.now()-V;return}let ae=k-W,ce=K-U;W=k,U=K,u.set(W*s,U*s,n,s);let we=C-Z;Z=C;let ue,Te,ge=M.getRenderTarget();if(P||we<0||we>.5||Math.abs(ae)>=o/2||Math.abs(ce)>=o/2){M.getClearColor(_);let J=M.getClearAlpha();M.setClearColor(0,0);for(let Re of h)M.setRenderTarget(Re),M.clear(!0,!1,!1);M.setClearColor(_,J),P=!1,B=0,ae=ce=0,ue=Uf,Te=C-(Uf-1)*Ws}else B+=we,ue=Math.min(Math.floor(B/Ws),a0),B=ue===a0?0:B-ue*Ws,Te=C-(ue-1)*Ws;let be=ue>a0;p.value=be?Te:C,E(v,c);let q=x.uRpSteps.value;for(let J=0;J<ue;J++){let Re=Te+J*Ws;be&&J>0&&J%Rg===0&&(p.value=Re,E(v,c));for(let Ie=0;Ie<4;Ie++){let Me=se[Ie];Me?q[Ie].set(Me[0],Me[1],0,Me[2]):q[Ie].set(0,0,0,0)}se.length=0,x.uState.value=h[H].texture,x.uRpStep.value.set(Ws,Re,J===0?ae:0,J===0?ce:0),H^=1,E(g,h[H])}ue===0&&(ae||ce)&&(x.uState.value=h[H].texture,x.uRpStep.value.set(0,C,ae,ce),H^=1,E(g,h[H])),b.uState.value=h[H].texture,E(S,d),M.setRenderTarget(ge),Aa.uRippleTex.value=d.texture,I.set(W*s,U*s,n,1-He.MathUtils.smoothstep(X,12,30)),ve.steps=ue,ve.lastMs=performance.now()-V},dispose(){for(let M of[...h,c,d])M.dispose();for(let M of[v,g,S])M.dispose();w.geometry.dispose(),Aa.uRippleTile.value.w=0}};return ve}var Of,Ws,a0,Uf,Rg,If,Ag,qf=Y(()=>{kt();qo();Ls();Pn();Mo();ho();co();Lo();Of={high:{n:1024,dx:.035,env:192},medium:{n:768,dx:.045,env:160},low:{n:512,dx:.06,env:128}},Ws=1/60,a0=3,Uf=60,Rg=10,If=new He.Vector4(6,12,6,1.4),Ag=new He.Vector4(12e-7,.0012,0,40)});import*as st from"./vendor/three-0.187.0/three.module.js";function Dg(t,e){let a=(t-1)/2,o=e*a,s=5;for(let i=0;i<50;i++)s=Math.asinh(Mg*s/o);let r=o/s,n=new Float32Array(t);for(let i=0;i<t;i++)n[i]=r*Math.sinh(s*(i/a-1));return{v:n,A:r}}function zg(t,e){let{v:a,A:o}=Dg(t,e),s=new Float32Array(t*t*3),r=new Float32Array(t*t);for(let l=0;l<t;l++)for(let h=0;h<t;h++){let c=l*t+h;s[c*3]=a[h],s[c*3+2]=a[l];let d=Math.max(Math.abs(a[h]),Math.abs(a[l]))/o;r[c]=e*Math.sqrt(1+d*d)}let n=[];for(let l=0;l<t-1;l++)for(let h=0;h<t-1;h++){let c=Math.max(a[h],Math.min(0,a[h+1])),d=Math.max(a[l],Math.min(0,a[l+1]));if(Math.hypot(c,d)>Cg)continue;let f=l*t+h,u=f+1,p=f+t,m=p+1;n.push(f,p,u,u,p,m)}let i=new st.BufferGeometry;return i.setAttribute("position",new st.BufferAttribute(s,3)),i.setAttribute("aSpacing",new st.BufferAttribute(r,1)),i.setIndex(new st.BufferAttribute(new Uint32Array(n),1)),{geometry:i,A:o}}function Kf(t,e,{quality:a="high"}={}){let[o,s]=$f[a]||$f.high,{geometry:r,A:n}=zg(o,s),i=e.material.uniforms,l={uNearOrigin:{value:new st.Vector2},uNearWarp:{value:new st.Vector2(s,n)},uNearLensTile:{value:new st.Vector4(0,0,Bs,0)}},h=new st.ShaderMaterial({name:"ocean-near",uniforms:{...i,...l},vertexShader:Fn,fragmentShader:Hn,defines:{OCEAN_NEAR:""},transparent:e.material.transparent,premultipliedAlpha:!0,blending:e.material.blending,blendSrc:e.material.blendSrc,blendDst:e.material.blendDst,blendSrcAlpha:e.material.blendSrcAlpha,blendDstAlpha:e.material.blendDstAlpha,depthWrite:!0}),c=new st.Mesh(r,h);c.name="ocean-near",c.frustumCulled=!1,c.visible=!1,c.renderOrder=e.renderOrder-1,c.onBeforeRender=(...S)=>e.onBeforeRender(...S);let d=new st.WebGLRenderTarget(Gs,Gs,{type:st.FloatType,format:st.RGBAFormat,minFilter:st.NearestFilter,magFilter:st.NearestFilter,depthBuffer:!1,generateMipmaps:!1});d.texture.name="ocean-near-lens";let f=Ct.block("near-lens",Gs,Gs),u=new st.ShaderMaterial({name:"ocean-near-lens",uniforms:{...i,...l},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Sh,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=new st.BufferGeometry;p.setAttribute("position",new st.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let m=new st.Mesh(p,u);m.frustumCulled=!1;let v=new st.OrthographicCamera(-1,1,1,-1,0,1),x=i.uNearPatch.value,g=2*s,b={mesh:c,geometry:r,uniforms:l,lensRegion:f,lensTile:l.uNearLensTile.value,enabled:!0,get active(){return x.w>.5},get weight(){return x.z},update(S,w){let y=S.position,T=y.y-w,E=b.enabled?jf(Fg,Hg,T)*(1-jf(Lg,kg,T)):0;if(x.set(y.x,y.z,E,E>0?1:0),c.visible=E>0,l.uNearLensTile.value.w=0,E<=0)return;l.uNearOrigin.value.set(Math.round(y.x/g)*g,Math.round(y.z/g)*g),l.uNearLensTile.value.set((Math.round(y.x/Bs)-Gs/2)*Bs,(Math.round(y.z/Bs)-Gs/2)*Bs,Bs,1);let _=t.getRenderTarget();t.setRenderTarget(d),t.render(m,v),t.setRenderTarget(_),Ct.copy(t,d.texture,f)},programs:()=>[[m,v,null]],dispose(){d.dispose(),r.dispose(),p.dispose(),h.dispose(),u.dispose()}};return b}var $f,Mg,Cg,Gs,Bs,kg,Lg,Fg,Hg,jf,Xf=Y(()=>{Ls();Ga();$f={high:[257,.025],medium:[193,.035],low:[129,.05]},Mg=7.5,Cg=7.2,Gs=128,Bs=.0125,kg=1.2,Lg=.6,Fg=-6,Hg=-4,jf=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)}});var Ha,Os,o0,Yf,Pg,Qf,Zf,Ka,Jf,eu,tu,s0,au,ou,su,ru,nu,iu,lu=Y(()=>{Lo();Ko();qa();Ls();hl();Ha=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Os=yn+`
uniform vec3 uUwC;        // beam attenuation c (1/m)
uniform vec3 uUwB;        // scattering b (1/m)
uniform vec3 uUwKd;       // diffuse attenuation Kd of the downwelling light (1/m)
uniform vec3 uUwSun;      // the sun's beam just under the surface (irradiance across the beam)
uniform vec3 uUwSunDir;   // the refracted beam's direction (downward)
uniform float uUwLevel;   // mean water level (m) where the surface tile has no data: the tide with the shore's setup and surf beat
uniform float uUwTide;    // the tide alone (m): ground above it, outside the tile, may be dry
uniform sampler2D uUwEnv; // ripple environment: water surface y in .x
uniform vec4 uUwEnvTile;  // its corner x, z (m), edge (m), 1 = valid
uniform samplerCube uSkyCube;
uniform float uUwSkyLod;  // the sky cube's mip with a few texels per face
uniform float uUwNear;    // the camera's near plane (m)
uniform ivec4 uUwLensRegion; // the near patch's surface y (m) in .x over a square about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uUwLensTile;    // its corner x, z (m), texel (m), 1 = valid

// Water surface height at xz: the ripple tile's copy of the ocean mesh
// near the camera, the level elsewhere.
float uw_surfaceAt(vec2 xz) {
  vec2 uv = (xz - uUwEnvTile.xy) / uUwEnvTile.z;
  if (uUwEnvTile.w < 0.5 || any(lessThan(uv, vec2(0.002))) || any(greaterThan(uv, vec2(0.998)))) return uUwLevel;
  // Handed over to the level over a ring about the tile's centre (the
  // camera), 0.3-0.45 of its edge: no straight edges to sweep across the
  // water as the tile follows the camera.
  return mix(uUwLevel, texture(uUwEnv, uv).x, 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
}

// The water surface as drawn: within 0.7 m of the camera the near patch's
// own height, short waves and ripples included (its lens tile, the function
// its vertices take), handed over to the grid's copy by the tile's edge at
// 0.8 m; the grid's copy elsewhere, and while no patch is drawn. Every
// underwater reader of the surface takes it from here.
float uw_surfaceTrue(vec2 xz) {
  return wv_lensSurface(uUwLensRegion, uUwLensTile, xz, uw_surfaceAt(xz));
}

// Gain on the water at the waterline (a photographer's split filter): the
// water there is a few stops darker than the sky over it, so it is lifted
// by up to uUwGradMax, fading out over the first 0.6 m of the camera's depth.
// From the surface this frame's tile holds, so it never lags the camera.
uniform float uUwGradMax;
float uw_grad(vec3 cam) {
  float depth = uw_surfaceTrue(cam.xz) - cam.y;
  return 1.0 + (uUwGradMax - 1.0) * (1.0 - smoothstep(0.0, 0.6, depth));
}

// Diffuse irradiance on a level surface just under the water: the sky
// (its cube's upper face, averaged) through the surface.
vec3 uw_skyE() {
  return 0.93 * 3.14159 * textureLod(uSkyCube, vec3(0.0, 1.0, 0.0), uUwSkyLod).rgb;
}

float uw_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Light scattered toward the eye along a ray that starts z metres under the
// surface and runs d metres along rd: single scattering of the sun's beam
// and of the diffuse light, both dimming with depth along the way (closed
// form for a depth that changes linearly along the ray). Esky: uw_skyE().
vec3 uw_inscatter(vec3 rd, float z, float d, vec3 Esky) {
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  vec3 k1 = max(uUwC - Ks * rd.y, vec3(0.03));
  vec3 k2 = max(uUwC - uUwKd * rd.y, vec3(0.03));
  float mu = dot(rd, -uUwSunDir);
  float ps = 0.5 * uw_hg(mu, 0.9) + 0.4 * uw_hg(mu, 0.5) + 0.1 / 12.566;
  // Diffuse light comes from above: forward-scattered toward an eye that
  // looks up, back-scattered toward one that looks down.
  float up = 0.5 + 0.5 * rd.y;
  float pd = (0.03 + 0.6 * up * up * up) / 3.14159;
  // Light scattered many times: mostly still travelling down, and greened
  // by the absorption along the few metres it wandered.
  vec3 ms = (uUwSun * -uUwSunDir.y + Esky) * exp(-2.5 * (uUwC - uUwB)) * ((0.12 + 0.3 * up) / 3.14159);
  vec3 sun = uUwSun * exp(-Ks * z) * ps * (1.0 - exp(-k1 * d)) / k1;
  vec3 dif = (Esky * pd + ms) * exp(-uUwKd * z) * (1.0 - exp(-k2 * d)) / k2;
  return uUwB * (sun + dif);
}
`,o0=`
uniform sampler2D uUwCurv;   // surface curvature over the caustic tile: d2h/dx2, d2h/dxdz, d2h/dz2
uniform vec4 uUwCurvTile;    // its corner x, z (m), edge (m), texel (m)
uniform vec4 uUwFocusA;      // d(beam offset per metre of depth)/d(surface slope), 2x2 column-major
uniform vec2 uUwFocusO;      // from a point under water back up the beam: xz per metre of depth
uniform sampler2D uUwFocusMean;  // mean of uw_focusRaw per depth bin: at the seabed's blur (r), the shafts' (g)

const float UW_SHAFT_LOD = 4.5;

// The map from the surface to depth z, at tile uv: the beam through the
// curved surface focuses under convex water and spreads under concave, and
// the irradiance there is 1 / det of the map (relative to flat water). lod:
// the curvature map's mip. Past the first focus the map folds and 1 / det
// counts one of its preimages only, so its mean drifts above 1; the users
// below divide the mean out.
float uw_focusDet(vec2 uv, float z, float lod) {
  vec3 h = textureLod(uUwCurv, uv, lod).xyz;
  mat2 J = mat2(1.0) + z * mat2(uUwFocusA.xy, uUwFocusA.zw) * mat2(h.x, h.y, h.y, h.z);
  return determinant(J);
}
// How far (m) a caustic line spreads at depth z: the sun's disc (0.4 degrees
// across in water), small-angle forward scattering by the suspended sand,
// and a floor: even a few centimetres of surf water carry enough sand, and
// the swash enough bubbles, that its caustics are never hairlines.
float uw_causticWidth(float z) { return 0.012 + 0.007 * z + 0.012 * z; }
// 1 / |det| averaged over w metres where det changes by g per metre: the
// fold's 1 / x profile through a box of half-height u in det (L is its
// integral, floored at 0.06 so the fold itself stays finite). Two boxes,
// w and w / 3 wide, make a peaked kernel: a soft band, not a flat tube.
float uw_L(float x) { return x < 0.06 ? x / 0.06 : 1.0 + log(x / 0.06); }
float uw_box(float a, float u) {
  return a < u ? (uw_L(u + a) + uw_L(u - a)) / (2.0 * u) : (uw_L(a + u) - uw_L(a - u)) / (2.0 * u);
}
float uw_focusSoft(float det, float g, float w) {
  float a = abs(det), u = max(0.5 * g * w, 1e-4);
  return min(0.5 * (uw_box(a, u) + uw_box(a, u / 3.0)), 9.0);
}
float uw_focusBin(float z) { return clamp(log2(max(z, 0.03) / 0.03) / 0.321928, 0.0, 31.0); }   // 1.25x per bin
float uw_focusLod(float blur) { return log2(max(blur / uUwCurvTile.w, 1.0)); }
vec2 uw_focusUv(vec2 xz, float z) { return (xz + uUwFocusO * z - uUwCurvTile.xy) / uUwCurvTile.z; }
// Fades the focus out toward the tile's edges, over a round footprint (a
// disc inscribed in the tile, faded across its outer 45 %): a square fade
// leaves the tile's straight edges and corners visible through the water.
float uw_focusEdge(vec2 uv) { return 1.0 - smoothstep(0.27, 0.49, length(uv - 0.5)); }
vec2 uw_focusMean(float z) { return texture(uUwFocusMean, vec2((uw_focusBin(z) + 0.5) / 32.0, 0.5)).rg; }

// The shafts' soft focus at xz, z metres under the surface, mean 1.
float uw_focusShaft(vec2 xz, float z) {
  vec2 uv = uw_focusUv(xz, z);
  float w = uw_focusEdge(uv);
  if (w <= 0.0) return 1.0;
  float I = uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0);
  return mix(1.0, I / max(uw_focusMean(z).g, 0.2), w);
}
`,Yf=`
uniform sampler2D uUwPatch;   // d2h/dx2, d2h/dxdz, d2h/dz2, h over uUwPatchSize, tiled
uniform float uUwPatchSize;
uniform float uUwWindDir;
uniform float uUwCausticGain;  // the layers' curvature for the caustics
uniform float uUwSlopeGain;    // and their slope for the surface seen from below

const vec3 UW_LAYER_ANG = vec3(0.0, 2.2, 4.1);
const vec3 UW_LAYER_SCALE = vec3(1.0, 0.61, 1.7);
const vec3 UW_LAYER_SPEED = vec3(0.31, 0.24, 0.42);
const vec3 UW_LAYER_GAIN = vec3(1.0, 1.0, 0.7);

float uw_gust(vec2 p, float t) { return 0.55 + 0.9 * vnoise3(vec3(p * 0.045 + vec2(0.0, 0.5 * t), 4.0)); }

// Layer i at p: h(p) = s * patch(R (p - v t) / s). Its patch uv, rotation R.
vec2 uw_layerUv(int i, vec2 p, float t, out mat2 R) {
  float ang = UW_LAYER_ANG[i];
  float c = cos(ang), sn = sin(ang);
  R = mat2(c, sn, -sn, c);
  float va = uUwWindDir + ang * 0.3;
  vec2 v = UW_LAYER_SPEED[i] * vec2(sin(va), -cos(va));
  return R * (p - v * t) / (UW_LAYER_SCALE[i] * uUwPatchSize);
}

// Curvature (d2h/dx2, d2h/dxdz, d2h/dz2) of the layers: R^T H R / s each.
vec3 uw_wavesHessian(vec2 p, float t) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec3 h = texture(uUwPatch, uw_layerUv(i, p, t, R)).xyz;
    mat2 H = transpose(R) * mat2(h.x, h.y, h.y, h.z) * R;
    acc += UW_LAYER_GAIN[i] / UW_LAYER_SCALE[i] * vec3(H[0][0], H[0][1], H[1][1]);
  }
  return acc * uUwCausticGain * uw_gust(p, t);
}

// Slope of the layers, filtered to footprint fp (m).
vec2 uw_wavesSlope(vec2 p, float t, float fp) {
  vec2 acc = vec2(0.0);
  float texel = uUwPatchSize / float(textureSize(uUwPatch, 0).x);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec2 uv = uw_layerUv(i, p, t, R);
    float tw = texel * UW_LAYER_SCALE[i];
    float lod = log2(max(fp / tw, 1.0));
    float d = exp2(lod) / float(textureSize(uUwPatch, 0).x);
    vec2 g = vec2(textureLod(uUwPatch, uv + vec2(d, 0.0), lod).w - textureLod(uUwPatch, uv - vec2(d, 0.0), lod).w,
                  textureLod(uUwPatch, uv + vec2(0.0, d), lod).w - textureLod(uUwPatch, uv - vec2(0.0, d), lod).w)
           / (2.0 * d * uUwPatchSize);
    acc += UW_LAYER_GAIN[i] * (transpose(R) * g);
  }
  return acc * uUwSlopeGain * uw_gust(p, t);
}
`,Pg=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Qf=Ha+yt+`
uniform float uUwPatchSize;   // m
uniform float uUwWindDir;     // radians, direction the ripples run (x = sin, z = -cos)
varying vec2 vUv;

void main() {
  vec2 p = vUv * uUwPatchSize;
  float kq = 6.28319 / uUwPatchSize;
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 96; i++) {
    float k = 1.5 * kq * pow(90.0 / (1.5 * kq), (float(i) + hash3i(ivec3(i, 11, 0))) / 96.0);
    float th = uUwWindDir + (hash3i(ivec3(i, 12, 0)) - 0.5) * 4.4;
    vec2 kv = round(k * vec2(sin(th), -cos(th)) / kq) * kq;
    float kk = length(kv);
    if (kk < 0.5 * kq) continue;
    float a = 0.05 * pow(kk / 10.0, -0.75) / kk;
    float s = a * sin(dot(kv, p) + 6.28319 * hash3i(ivec3(i, 13, 0)));
    acc += vec4(-s * vec3(kv.x * kv.x, kv.x * kv.y, kv.y * kv.y), s);
  }
  gl_FragColor = acc;
}
`,Zf=Ha+yt+$a+Yf+`
uniform float uWaveTime;
uniform vec4 uUwCurvTile;
varying vec2 vUv;

void main() {
  vec2 p = uUwCurvTile.xy + vUv * uUwCurvTile.z;
  vec3 h = uw_wavesHessian(p, uWaveTime);
  // The ripple sim, by central differences of its slopes.
  float w = rippleWeight(p, vec2(0.0), vec2(0.0));
  if (w > 0.0) {
    vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
    float e = 1.0 / float(textureSize(uRippleTex, 0).x);
    vec2 sx = textureLod(uRippleTex, uv + vec2(e, 0.0), 0.0).yz - textureLod(uRippleTex, uv - vec2(e, 0.0), 0.0).yz;
    vec2 sz = textureLod(uRippleTex, uv + vec2(0.0, e), 0.0).yz - textureLod(uRippleTex, uv - vec2(0.0, e), 0.0).yz;
    h += w * vec3(sx.x, 0.5 * (sx.y + sz.x), sz.y) / (2.0 * e * uRippleTile.z);
  }
  gl_FragColor = vec4(h, 1.0);
}
`,Ka=Pg,Jf=Ha+o0+`
void main() {
  float z = 0.03 * exp2(floor(gl_FragCoord.x) * 0.321928);
  float w = uw_causticWidth(z);
  float lod = uw_focusLod(w);
  // The seabed's (r) as the caustic pass shades it, its blur from the slope
  // of det between neighbouring texels; the shafts' (g).
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  float dm = du * uUwCurvTile.z;
  vec2 acc = vec2(0.0);
  // 1 / |det| is heavy-tailed (sparse bright lines): 144 samples
  // averaged to well under its mean (the caustics came out ~1.5x too bright
  // on average); 1024 settle it.
  for (int j = 0; j < 32; j++) for (int i = 0; i < 32; i++) {
    vec2 uv = 0.1 + 0.8 * (vec2(float(i), float(j)) + vec2(0.31, 0.67)) / 32.0;
    float d0 = uw_focusDet(uv, z, lod);
    vec2 g = vec2(uw_focusDet(uv + vec2(du, 0.0), z, lod), uw_focusDet(uv + vec2(0.0, du), z, lod)) - d0;
    acc += vec2(uw_focusSoft(d0, length(g) / dm, w), uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0));
  }
  gl_FragColor = vec4(acc / 1024.0, 0.0, 1.0);
}
`,eu=Ha+va+Os+o0+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec2 uRes;
uniform float uFarOk;       // 1: also beyond the surface tile (camera under water)
uniform sampler2D uUwEnvMargin;   // ripple environment: water margin d (m, > 0 wet) in .x
uniform vec3 uCamPos;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 vp = v.xyz / v.w;
  vec3 X = (uCamWorld * vec4(vp, 1.0)).xyz;
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  bool inTile = uUwEnvTile.w > 0.5 && all(greaterThan(tu, vec2(0.0))) && all(lessThan(tu, vec2(1.0)));
  if (!inTile && uFarOk < 0.5) discard;
  // Only under water: below the surface the tile holds, where the wave
  // model has water (its margin; dry ground stores the surface 2 cm under
  // the model's ground, which behind the beach is a placeholder far above
  // the bluff), fading in over the first centimetre, and out 15-30 m from
  // the camera, where caustics are sub-pixel shimmer.
  float z = uw_surfaceTrue(X.xz) - X.y;
  vec4 envA = inTile ? texture(uUwEnvMargin, tu) : vec4(1.0, 0.0, 0.0, 0.0);   // margin, velocity, turbulence
  float foam = inTile ? texture(uUwEnv, tu).y : 0.0;
  float wet = smoothstep(0.0, 0.01, envA.x);
  float near = 1.0 - smoothstep(15.0, 30.0, length(X - uCamPos));
  // Above the water the caustics end with the tile: fade them out over a
  // round footprint inside it, or the tile's square edge shows through the
  // water as a line that steps whenever the tile recentres.
  float edge = uFarOk > 0.5 ? 1.0 : 1.0 - smoothstep(0.3, 0.49, length(tu - 0.5));
  // Focusing needs depth: a surface curved over centimetres focuses the sun
  // some tens of centimetres down, so a film of swash, the run-up's last
  // centimetres or a puddle shows the plain lit sand, and the pattern grows
  // in over the first 25 cm. Foam and turbulent water (the swash sheet, the
  // bore) are smooth or broken, not rippled: they focus little either.
  float depthC = smoothstep(0.03, 0.25, z);
  float calm = (1.0 - smoothstep(0.1, 0.6, foam)) * (1.0 - 0.7 * smoothstep(0.1, 0.6, envA.w));
  float mask = depthC * calm * wet * near * edge;
  if (mask <= 0.0) discard;
  // Footprint of the pixel on the ground. The sun's disc and the turbid
  // water spread each caustic line over uw_causticWidth(z): the curvature
  // map is read blurred over that width (waves shorter than it make no
  // lines there), and the fold's 1 / det is floored where det changes by
  // less than its own value across it.
  // det, its slope and the blur are found exactly as UW_FOCUS_MEAN_FRAG
  // finds them (from neighbouring texels at the same mip, not from the
  // pixel's derivatives), so dividing by that mean leaves the caustics'
  // average at 1: they redistribute the sun, not add to it. (With the
  // pixel's own blur and slope the mean came out near 2, a brighter patch.)
  float fp = length(fwidth(X));
  float cw = uw_causticWidth(z);
  float lod = uw_focusLod(cw);
  vec2 fuv = uw_focusUv(X.xz, z);
  float det = uw_focusDet(fuv, z, lod);
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  vec2 gd = vec2(uw_focusDet(fuv + vec2(du, 0.0), z, lod), uw_focusDet(fuv + vec2(0.0, du), z, lod)) - det;
  float g = length(gd) / (du * uUwCurvTile.z);
  float I = mix(1.0, uw_focusSoft(det, g, cw) / max(uw_focusMean(z).r, 0.2), uw_focusEdge(fuv));
  // Caustics fade to their mean where a pixel spans more than a line's
  // width or two (the pattern's lines are 1-3 cm): smaller, they shimmer.
  float fade = 1.0 - smoothstep(0.6 * cw + 0.01, 2.5 * cw + 0.03, fp);
  // Only the sun's share of the light focuses.
  vec3 Esky = uw_skyE();
  float es = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722)) * max(uSunDir.y, 0.0);
  float share = es / (es + dot(Esky, vec3(0.2126, 0.7152, 0.0722)) + 1e-4) * cloudShadow(X);
  gl_FragColor = vec4(vec3(1.0 + mask * share * fade * (I - 1.0)), 1.0);
}
`,tu=Ha+fl+Os+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uRes;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 X = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
  float z = uw_surfaceTrue(X.xz) - X.y;
  // Outside the surface tile only ground under the tide is surely under
  // water (the swash band above it comes and goes).
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  float inTile = uUwEnvTile.w * (1.0 - smoothstep(0.3, 0.45, length(tu - 0.5)));
  z *= mix(smoothstep(uUwTide + 0.05, uUwTide - 0.15, X.y), 1.0, inTile);
  if (z <= 0.0) discard;
  vec3 V = normalize(uCamPos - X);
  float cosT = sqrt(max(1.0 - (1.0 - V.y * V.y) / 1.77, 0.0));
  vec3 tau = wv_columnTau(smoothstep(7.0, 1.0, z) * 0.75, z, cosT);
  vec3 f = tau / max(wv_columnMean(tau), 1e-4);
  gl_FragColor = vec4(mix(vec3(1.0), min(f, vec3(3.0)), smoothstep(0.0, 0.02, z)), 1.0);
}
`,s0=Ha+yt+va+$a+Os+Yf+ks+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSkyFlip;
uniform float uWaveTime;
uniform sampler2D uUwHorizon;   // per azimuth from the camera: tan of the land's elevation, its distance (m)
varying vec3 vWorld;
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)

// The land above the water in direction d (from the air side), if it rises
// above d there: its radiance in .rgb and coverage in .a.
vec4 uw_land(vec3 d, vec3 Esky, float fp) {
  float u = fract(atan(d.x, -d.z) / 6.28319);
  vec2 hz = texture(uUwHorizon, vec2(u, 0.5)).xy;
  float tanE = d.y / max(length(d.xz), 1e-4);
  float a = 1.0 - smoothstep(-0.004, 0.004, tanE - hz.x);
  if (a <= 0.0) return vec4(0.0);
  // Slopes facing the camera, lit by the low sun and the sky, hazed with
  // distance toward the sky at the horizon.
  vec3 n = normalize(vec3(-d.x, 0.7, -d.z));
  vec3 lit = vec3(0.1, 0.1, 0.08) / 3.14159 * (uSunColor * max(dot(n, normalize(uSunDir)), 0.0) + Esky / 0.93 * 0.6);
  return vec4(lit, a * exp(-hz.y / 9000.0));
}

void main() {
  if (vUnder.w <= 0.0) discard;
  vec2 p = vWorld.xz;
  float t = uWaveTime;
#ifdef OCEAN_NEAR
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#else
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
  // Only a ray that starts under the water sees the surface from below.
  // This pixel's ray starts at the near plane; where that point is above
  // the surface (the one the composite tests, uw_surfaceTrue), a back face
  // here is the far side of a wave, or, with the eye in a trough just above
  // the water, the far field, whose swell the grid flattens to the mean
  // level above the eye: left out, so the composite need not paint over it.
  // (A whole-camera test, the eye more than 25 cm above the water, kept them
  // within that margin, and the composite covered them with the sky
  // mirrored flat.)
  vec3 I = normalize(vWorld - cameraPosition);
  vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 Pn = cameraPosition + I * (uUwNear / max(dot(I, fwd), 1e-3));
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(length(dpx), length(dpy));
  if (Pn.y > uw_surfaceTrue(Pn.xz)) discard;
  // Slope: swell and wind waves from the vertices, the short waves (those
  // the footprint resolves; the rest roughen the sun's image) and the
  // ripple sim per pixel.
  vec2 slope = vUnder.xy + uw_wavesSlope(p, t, fp);
  float var = 0.0015 + 0.006 * smoothstep(0.005, 0.08, fp);
  slope += rippleSample(p, dpx, dpy).yz;
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 Esky = uw_skyE();

  // The water below, as the surface reflects it: the seabed through the
  // water, and the water's own light.
  vec3 R = reflect(I, N);
  R.y = min(R.y, -0.02);
  R = normalize(R);
  float tb = vUnder.w / -R.y;
  vec3 Ed = uUwSun * -uUwSunDir.y + Esky;
  vec3 bed = vec3(0.2, 0.18, 0.14) / 3.14159 * Ed * exp(-uUwKd * vUnder.w * 1.2);
  vec3 below = bed * exp(-uUwC * tb) + uw_inscatter(R, 0.05, tb, Esky);

  // Out through the surface: Fresnel on the air side (reciprocity), zero
  // past the critical angle.
  vec3 T = refract(I, -N, 1.333);
  vec3 col = below;
  if (dot(T, T) > 0.0) {
    float ct = max(dot(T, N), 0.0);
    float F = 0.02 + 0.98 * pow(1.0 - ct, 5.0);
    vec3 d = T;
    d.y = max(d.y, 0.002);
    d = normalize(d);
    vec3 sky = textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
    vec4 land = uw_land(d, Esky, fp);
    sky = mix(sky, land.rgb, land.a);
    // The sun: its half-degree disc, spread by the slopes the pixel cannot
    // resolve, behind the clouds' shadow.
    vec3 L = normalize(uSunDir);
    float w2 = 2.2e-5 + 4.0 * var;
    float c2 = max(2.0 * (1.0 - dot(d, L)), 0.0);
    vec3 sun = uSunColor * cloudShadow(vWorld) * exp(-c2 / w2) / (3.14159 * w2);
    col = mix((sky + min(sun, vec3(30000.0))) * 1.777, below, F);
  }

  // Whitewater seen from below: aerated water glowing with the light it
  // lets through.
  float roller = vUnder.z;
  if (roller > 0.01) {
    float n = vnoise3(vec3(p * 1.3, t * 0.5)) * 0.6 + vnoise3(vec3(p * 3.7, t * 0.8)) * 0.4;
    float cov = smoothstep(0.3, 0.7, roller * (0.6 + 0.8 * n));
    vec3 Eair = uSunColor * max(uSunDir.y, 0.0) + Esky / 0.93;
    col = mix(col, Eair * 0.3 / 3.14159, cov);
  }
  // Alpha 2 marks the surface seen from below for the water composite.
  gl_FragColor = vec4(col, 2.0);
}
`,au=Ha+Os+o0+`
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform float uNear;
uniform float uFar;
uniform float uSubmerged;   // 1: every pixel is under water
uniform float uShafts;      // shaft gain (0 = none)
uniform float uSkyFlip;
varying vec2 vUv;

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, -1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  float tNear = uNear / -vdir.z;
  vec3 Pn = uCamPos + rd * tNear;
  // How far under the surface the ray starts, in pixels: the surface as
  // drawn, short waves and ripples included (the near patch's), so the
  // meniscus follows it across the lens.
  float under = uw_surfaceTrue(Pn.xz) - Pn.y;
  float px = under / max(fwidth(under), 1e-7);

  float dz = texture(tDepth, vUv).r;
  float tHit = dz < 1.0 ? ((uNear * uFar) / ((uFar - uNear) * dz - uFar)) / vdir.z : 1e4;
  float d = max(tHit - tNear, 0.0);
  vec4 C4 = texture(tColor, vUv);
  vec3 C = C4.rgb;
  float zb = 0.0;
  if (dz < 1.0) {
    // The seabed was lit as if in air: dim it by the water above it.
    vec3 X = uCamPos + rd * tHit;
    zb = uw_surfaceTrue(X.xz) - X.y;
    C *= mix(vec3(1.0), 0.85 * exp(-uUwKd * zb * 1.2), smoothstep(0.02, 0.1, zb));
  }
  vec3 Esky = uw_skyE();
  // In the air: the water drawn from above, whose surface is the one
  // tested here, already shows.
  if (uSubmerged < 0.5 && px < -2.5) discard;
  float z0 = max(uw_surfaceTrue(uCamPos.xz) - uCamPos.y, 0.0);
  vec3 col = C * exp(-uUwC * d) + uw_inscatter(rd, z0, d, Esky);

  // Shafts: the beam's in-scattering again, focused by the surface along
  // the first metres of the ray (the mean is already in uw_inscatter).
  float ps = uw_hg(dot(rd, -uUwSunDir), 0.9);
  if (uShafts > 0.0 && ps > 0.02) {
    vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
    float len = min(d, 10.0);
    const int N = 18;
    float ds = len / float(N);
    float j = ign(gl_FragCoord.xy);
    vec3 acc = vec3(0.0);
    for (int i = 0; i < N; i++) {
      float s = (float(i) + j) * ds;
      vec3 P = uCamPos + rd * (tNear + s);
      float z = max(uUwLevel - P.y, 0.0);
      float f = max(uw_focusShaft(P.xz, z) - 1.0, -0.6);
      acc += f * exp(-Ks * z - uUwC * s);
    }
    vec3 col0 = col;
    col += uShafts * uUwB * uUwSun * 0.8 * ps * smoothstep(0.02, 0.06, ps) * acc * ds;
    // Looking straight up the beam every sample of the ray maps to nearly
    // the same point of the surface, so a spot the waves spread left a black
    // hole beside the sun: the shafts darken the water by at most a third.
    col = max(col, 0.67 * col0);
  }

  col *= uw_grad(uCamPos);

  // The meniscus: the water climbing the lens leaves a dark band along the
  // line, lit by a thin bright rim of sky caught in its curve on the air
  // side.
  float a = 1.0;
  if (uSubmerged < 0.5) {
    float band = 1.0 - smoothstep(0.0, 3.0, abs(px - 0.5));
    float rim = exp(-(px + 1.8) * (px + 1.8) / 0.8);
    vec3 skyH = textureLod(uSkyCube, normalize(vec3(uSkyFlip * rd.x, 0.05, rd.z)), 2.0).rgb;
    col = col * (1.0 - 0.75 * band) + 0.6 * rim * skyH;
    if (px < 0.0) { a = max(band * 0.75, rim); col = 0.6 * rim * skyH; }
  }
  gl_FragColor = vec4(col, a);
}
`,ou=Ha+Os+`
attribute vec4 aSeed;        // position in the box (0..1), size and brightness
uniform float uTime;
uniform float uBox;          // edge of the box that wraps around the camera (m)
uniform vec2 uSway;          // orbital sway direction (x, z) times its amplitude (m)
uniform float uSwayW;        // its angular frequency (1/s)
varying vec3 vCol;
varying float vDist;

void main() {
  vec3 p = aSeed.xyz * uBox;
  p.y -= 0.015 * uTime * (0.5 + aSeed.w);
  p.xz += uSway * sin(uSwayW * uTime + p.x * 0.05);
  p += 0.04 * sin(vec3(1.3, 0.9, 1.1) * uTime + aSeed.zxy * 37.0);
  p -= uBox * floor((p - cameraPosition) / uBox + 0.5);
  float surf = uw_surfaceTrue(p.xz);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  vec3 rd = normalize(p - cameraPosition);
  float z = max(surf - p.y, 0.0);
  vec3 Esky = uw_skyE();
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  float ps = 0.8 * uw_hg(dot(rd, -uUwSunDir), 0.8) + 0.2 / 12.566;
  vCol = (uUwSun * exp(-Ks * z) * ps + Esky * exp(-uUwKd * z) * 0.12) * exp(-uUwC * vDist) * (0.3 + aSeed.w);
  vCol *= uw_grad(cameraPosition);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(1.0 + 9.0 * aSeed.w / max(vDist, 0.3), 1.0, 6.0);
  if (p.y > surf || vDist < 0.35) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,su=Ha+`
uniform sampler2D tDepth;
uniform vec2 uRes;
uniform float uNear;
uniform float uFar;
varying vec3 vCol;
varying float vDist;

void main() {
  float dz = texture(tDepth, gl_FragCoord.xy / uRes).r;
  float zScene = dz < 1.0 ? -(uNear * uFar) / ((uFar - uNear) * dz - uFar) : 1e4;
  if (vDist > zScene) discard;
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  if (r > 1.0) discard;
  gl_FragColor = vec4(vCol * (1.0 - r) * 2.0, 0.0);
}
`,ru=Ha+yt+`
#define UW_DROPS 18
uniform sampler2D tDiffuse;
uniform float uAge;      // s since the lens left the water
uniform float uSeed;
uniform vec2 uAspect;    // (width / height, 1)
uniform vec4 uDrops[UW_DROPS];   // centre (x in 0..aspect, y in 0..1), radius, opacity
uniform vec4 uTrails[UW_DROPS];  // where its trail starts (x, y), width, opacity
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 q = uv * uAspect;
  // The draining sheet: a wavy refraction whose lower edge falls off the lens.
  float edge = 1.15 - 1.6 * uAge;
  float sheet = smoothstep(edge - 0.05, edge + 0.08, uv.y) * (1.0 - smoothstep(0.6, 1.2, uAge));
  vec2 off = sheet * 0.012 * vec2(vnoise3(vec3(q * 7.0, uAge * 3.0 + uSeed)) - 0.5, vnoise3(vec3(q * 7.0 + 9.0, uAge * 3.0)) - 0.5);
  float shade = 1.0 - 0.15 * sheet;
  for (int i = 0; i < UW_DROPS; i++) {
    vec4 d = uDrops[i];
    if (d.w <= 0.0) continue;
    // Its trail: a thin wet smear from where it started running.
    vec4 tr = uTrails[i];
    if (tr.w > 0.0) {
      vec2 a = tr.xy, b = d.xy, ab = b - a;
      float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 dv = (q - a - ab * h) / tr.z;
      float w = exp(-dot(dv, dv)) * tr.w * h;
      off += dv * tr.z * 0.15 * w / uAspect;
      shade *= 1.0 - 0.06 * w;
    }
    vec2 dq = (q - d.xy) / d.z;
    float d2 = dot(dq, dq);
    if (d2 < 1.0) {
      // A small ball lens: the view behind it flipped and squeezed, a dark
      // rim where it bends light away, a glint of sky near its top.
      float hh = sqrt(1.0 - d2);
      off += (-dq * d.z * 1.6 * hh - (q - d.xy) * 0.6) * d.w / uAspect;
      float rim = smoothstep(0.55, 1.0, d2);
      shade *= mix(1.0, (0.92 + 0.2 * hh) * (1.0 - 0.45 * rim), d.w);
      vec2 gq = dq - vec2(-0.3, 0.45);
      shade += d.w * 0.5 * exp(-dot(gq, gq) / 0.02);
    }
  }
  vec3 col = texture(tDiffuse, uv + off).rgb;
  gl_FragColor = vec4(col * shade, 1.0);
}
`,nu=Ha+`
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;   // x0, z0, x1, z1
uniform vec3 uCamPos;
uniform float uUwLevel;   // the water level: the land is seen from the surface, and only what stands above it
void main() {
  float az = (floor(gl_FragCoord.x) + 0.5) / 128.0 * 6.28319;
  vec2 dir = vec2(sin(az), -cos(az));
  float best = -1.0, dist = 1e4;
  float t = 10.0;
  for (int i = 0; i < 64; i++) {
    vec2 p = uCamPos.xz + dir * t;
    vec2 uv = (p - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
    float h = textureLod(uHeightMap, uv, 0.0).r - t * t / 1.27e7;
    // (Seabed shallower than a submerged camera is not land: as land it put a
    // dark fringe at the window's rim beside the sun.)
    float e = (h - uUwLevel) / t;
    if (h > uUwLevel + 0.05 && e > best) { best = e; dist = t; }
    t *= 1.12;
  }
  gl_FragColor = vec4(best, dist, 0.0, 1.0);
}
`,iu=Ha+Os+`
uniform vec3 uCamPos;
uniform float uReach;   // m around the camera to sample
void main() {
  float c = uw_surfaceTrue(uCamPos.xz);
  float lo = c, hi = c;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    float s = uw_surfaceTrue(uCamPos.xz + uReach * vec2(cos(a), sin(a)));
    lo = min(lo, s); hi = max(hi, s);
  }
  gl_FragColor = vec4(c, lo, hi, uUwEnvTile.w);
}
`});import*as G from"./vendor/three-0.187.0/three.module.js";function No(t){let e=new G.Mesh(hu,t);return e.frustumCulled=!1,e}function l0(t,e,a,o){let s=Math.hypot(e,1,a),r=-e/s,n=1/s,i=-a/s,l=-t.x,h=-t.y,c=-t.z,d=1/Us,f=r*l+n*h+i*c,u=1-d*d*(1-f*f),p=d*f+Math.sqrt(Math.max(u,0)),m=d*l-p*r,v=d*h-p*n,x=d*c-p*i;return o[0]=m/-v,o[1]=x/-v,o}function du({renderer:t,scene:e,camera:a,ocean:o,near:s,ripples:r,waveField:n,sceneTarget:i,land:l,quality:h="high"}){let c=cu[h]||cu.high,d={uUwC:{value:r0.c.clone()},uUwB:{value:r0.b.clone()},uUwKd:{value:r0.kd.clone()},uUwSun:{value:new G.Vector3},uUwSunDir:{value:new G.Vector3(0,-1,0)},uUwLevel:{value:0},uUwGradMax:{value:Gg},uUwTide:{value:0},uUwEnv:{value:r.env},uUwEnvTile:{value:new G.Vector4(0,0,1,0)},uUwLensRegion:{value:s.lensRegion},uUwLensTile:{value:s.lensTile},uDataAtlas:Ct.uniform,uSkyCube:N.uSkyCube,uSkyFlip:{value:1},uUwSkyLod:{value:6},uUwCurvTile:{value:new G.Vector4(0,0,ti,ti/c.curv)},uUwFocusA:{value:new G.Vector4(1,0,0,1)},uUwFocusO:{value:new G.Vector2}},f=new G.WebGLRenderTarget(512,512,{type:G.HalfFloatType,minFilter:G.LinearMipmapLinearFilter,magFilter:G.LinearFilter,wrapS:G.RepeatWrapping,wrapT:G.RepeatWrapping,generateMipmaps:!0,depthBuffer:!1});f.texture.name="underwater-wave-patch",d.uUwPatch={value:f.texture},d.uUwPatchSize={value:4},d.uUwWindDir={value:qe.WIND.toward*Math.PI/180};let u=1,p=.25;d.uUwCausticGain={value:u},d.uUwSlopeGain={value:p},d.uUwNear={value:.3};let m=new G.ShaderMaterial({name:"underwater-wave-patch",vertexShader:Ka,fragmentShader:Qf,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),v=No(m),x=!1,g=new G.WebGLRenderTarget(c.curv,c.curv,{type:G.HalfFloatType,minFilter:G.LinearMipmapLinearFilter,magFilter:G.LinearFilter,generateMipmaps:!0,depthBuffer:!1});g.texture.name="underwater-curvature",d.uUwCurv={value:g.texture};let b=o.material.uniforms,S=new G.ShaderMaterial({name:"underwater-curvature",vertexShader:Ka,fragmentShader:Zf,uniforms:{...d,...Aa,uWaveTime:b.uWaveTime},depthTest:!1,depthWrite:!1,toneMapped:!1}),w=No(S),y=new G.WebGLRenderTarget(32,1,{type:G.FloatType,depthBuffer:!1});d.uUwFocusMean={value:y.texture};let T=new G.ShaderMaterial({name:"underwater-focus-mean",vertexShader:Ka,fragmentShader:Jf,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),E=No(T),_=new G.WebGLRenderTarget(128,1,{type:G.FloatType,depthBuffer:!1});d.uUwHorizon={value:_.texture};let R=new G.ShaderMaterial({name:"underwater-horizon",vertexShader:Ka,fragmentShader:nu,uniforms:{uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds,uCamPos:{value:new G.Vector3},uUwLevel:d.uUwLevel},depthTest:!1,depthWrite:!1,toneMapped:!1}),L=No(R),H=new G.Vector3(1e9,0,0),W=new G.WebGLRenderTarget(1,1,{type:G.FloatType,depthBuffer:!1}),U=new G.ShaderMaterial({name:"underwater-probe",vertexShader:Ka,fragmentShader:iu,uniforms:{...d,uCamPos:{value:new G.Vector3},uReach:{value:.45}},depthTest:!1,depthWrite:!1,toneMapped:!1}),P=No(U),Z=new Float32Array(4),B={pending:!1,valid:!1,c:0,lo:0,hi:0,at:new G.Vector3(1e9,0,0)},j=new G.ShaderMaterial({name:"ocean-under",vertexShader:Ln,fragmentShader:s0,uniforms:{...b,...d},defines:{OCEAN_UNDER:""},side:G.BackSide}),se=new G.Mesh(o.geometry,j);se.name="ocean-under",se.frustumCulled=!1,se.visible=!1,se.onBeforeRender=(...Q)=>o.onBeforeRender(...Q),e.add(se);let ye=new G.ShaderMaterial({name:"ocean-near-under",vertexShader:Fn,fragmentShader:s0,uniforms:{...b,...s.uniforms,...d},defines:{OCEAN_UNDER:"",OCEAN_NEAR:""},side:G.BackSide}),ve=new G.Mesh(s.geometry,ye);ve.name="ocean-near-under",ve.frustumCulled=!1,ve.visible=!1,ve.onBeforeRender=(...Q)=>o.onBeforeRender(...Q),e.add(ve);let M=new G.WebGLRenderTarget(1,1,{depthTexture:new G.DepthTexture(1,1,G.FloatType)});M.depthTexture.format=G.DepthFormat;let z=new G.Vector2(1,1),C={...d,tDepth:{value:M.depthTexture},uProjInv:{value:new G.Matrix4},uCamWorld:{value:new G.Matrix4},uSunDir:N.uSunDir,uSunColor:N.uSunColor,uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uRes:{value:z},uFarOk:{value:0},uUwEnvMargin:{value:r.envMargin},uCamPos:{value:new G.Vector3}},V=new G.ShaderMaterial({name:"underwater-caustics",vertexShader:Ka,fragmentShader:eu,uniforms:C,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:G.CustomBlending,blendEquation:G.AddEquation,blendSrc:G.DstColorFactor,blendDst:G.ZeroFactor,blendSrcAlpha:G.ZeroFactor,blendDstAlpha:G.OneFactor}),I=No(V);I.name="underwater-caustics",I.renderOrder=-1e6,I.visible=!1;let O=!1,F=Q=>{let ee=Q.getRenderTarget();ee!==i||O||(Q.copyTextureToTexture(i.depthTexture,M.depthTexture),Q.setRenderTarget(ee),O=!0)};I.onBeforeRender=F,e.add(I);let A=new G.ShaderMaterial({name:"underwater-column-tint",vertexShader:Ka,fragmentShader:tu,uniforms:{...d,tDepth:C.tDepth,uProjInv:C.uProjInv,uCamWorld:C.uCamWorld,uCamPos:C.uCamPos,uRes:C.uRes},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:G.CustomBlending,blendEquation:G.AddEquation,blendSrc:G.DstColorFactor,blendDst:G.ZeroFactor,blendSrcAlpha:G.ZeroFactor,blendDstAlpha:G.OneFactor}),k=No(A);k.name="underwater-column-tint",k.renderOrder=-2e6,k.onBeforeRender=F,e.add(k);let K=new G.ShaderMaterial({name:"underwater-composite",vertexShader:Ka,fragmentShader:au,uniforms:{...d,tColor:{value:null},tDepth:{value:null},uProjInv:C.uProjInv,uCamWorld:C.uCamWorld,uCamPos:{value:new G.Vector3},uNear:{value:.3},uFar:{value:1e3},uSubmerged:{value:0},uShafts:{value:1.4}},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:G.CustomBlending,blendEquation:G.AddEquation,blendSrc:G.OneFactor,blendDst:G.OneMinusSrcAlphaFactor,blendSrcAlpha:G.OneFactor,blendDstAlpha:G.OneMinusSrcAlphaFactor}),X=No(K),ne=new G.BufferGeometry;{let Q=c.particles,ee=new Float32Array(Q*4),xe=625341585,Ee=()=>(xe^=xe<<13,xe^=xe>>>17,xe^=xe<<5,(xe>>>0)/4294967296);for(let me=0;me<Q*4;me++)ee[me]=Ee();for(let me=0;me<Q;me++)ee[me*4+3]=Math.pow(ee[me*4+3],3);ne.setAttribute("aSeed",new G.BufferAttribute(ee,4)),ne.setAttribute("position",new G.BufferAttribute(new Float32Array(Q*3),3))}let ae=new G.ShaderMaterial({name:"underwater-particles",vertexShader:ou,fragmentShader:su,uniforms:{...d,tDepth:K.uniforms.tDepth,uRes:{value:new G.Vector2(1,1)},uNear:K.uniforms.uNear,uFar:K.uniforms.uFar,uTime:{value:0},uBox:{value:7},uSway:{value:new G.Vector2},uSwayW:{value:.6}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:G.CustomBlending,blendEquation:G.AddEquation,blendSrc:G.OneFactor,blendDst:G.OneFactor}),ce=new G.Points(ne,ae);ce.frustumCulled=!1;let we=new G.Scene;we.add(ce);let ue=new G.ShaderMaterial({name:"underwater-lens",vertexShader:Ka,fragmentShader:ru,uniforms:{tDiffuse:{value:null},uAge:{value:0},uSeed:{value:1},uAspect:{value:new G.Vector2(1,1)},uDrops:{value:Array.from({length:i0},()=>new G.Vector4)},uTrails:{value:Array.from({length:i0},()=>new G.Vector4)}},depthTest:!1,depthWrite:!1,toneMapped:!1});class Te extends Nt{constructor(){super(),this.enabled=!1,this.quad=new Ut(ue)}render(ee,xe,Ee){ue.uniforms.tDiffuse.value=Ee.texture,ue.uniforms.uAspect.value.set(Ee.width/Ee.height,1),ee.setRenderTarget(this.renderToScreen?null:xe),this.quad.render(ee)}dispose(){this.quad.dispose()}}let ge=new Te,be=Array.from({length:i0},()=>({x:0,y:0,r:0,a:0,vx:0,vy:0,hold:0,grow:0,tx:0,ty:0,ta:0})),q=1,J=()=>(q=q*16807%2147483647,q/2147483647),Re=new G.Quaternion,Ie=new G.Quaternion,Me=new G.Vector3,de=new G.Vector3,Se=new G.Vector3,it={x:0,y:0},zt=Q=>{q=1+Math.floor(Math.random()*1e6);for(let ee of be)ee.x=J()*Q,ee.y=J(),ee.r=.012+.035*J()*J(),ee.a=1,ee.vx=ee.vy=0,ee.hold=.2+1*J(),ee.grow=.006*J(),ee.tx=ee.x,ee.ty=ee.y,ee.ta=0},ia=(Q,ee,xe)=>{Me.set(0,-1,0).applyQuaternion(Ie.copy(a.quaternion).invert());let Ee=Math.hypot(Me.x,Me.y)||1,me=Me.x/Ee,$e=Me.y/Ee;Ie.copy(Re).invert().multiply(a.quaternion);let Le=2*Math.acos(Math.min(1,Math.abs(Ie.w))),Ye=Le>1e-6?1/Math.sin(Le/2):0,Qe=a.fov*Math.PI/180,mt=Q>0?Ie.y*Ye*Le/Q/Qe:0,Gt=Q>0?Ie.x*Ye*Le/Q/Qe:0;de.copy(a.position).sub(Se).applyQuaternion(Ie.copy(a.quaternion).invert());let Xa=Q>0?de.x/Q:0,Wo=1-Math.exp(-Q/.4);it.x+=(.15*mt-.02*Xa-it.x)*Wo,it.y+=(-.15*Gt-it.y)*Wo;for(let _e of be){if(_e.a<=0)continue;_e.r+=_e.grow*Q,_e.hold-=Q;let Pt=_e.hold<=0&&_e.r>.017,Bt=Pt?.08+3*(_e.r-.017):0;Pt&&_e.ta<=0&&(_e.tx=_e.x,_e.ty=_e.y),_e.vx+=(me*Bt-_e.vx)*Math.min(1,Q*6),_e.vy+=($e*Bt-_e.vy)*Math.min(1,Q*6),_e.x+=(_e.vx+it.x)*Q,_e.y+=(_e.vy+it.y)*Q,Pt&&(_e.ta=Math.min(1,_e.ta+Q*2),_e.r-=.004*Bt*Q*10,J()<Q*.8&&(_e.hold=.3+J(),_e.grow=.002*J())),_e.ta=Math.max(0,_e.ta-Q*(Pt?0:.35));let Ya=.0022*(1+2*Math.min(xe,1));_e.r-=Ya*Q,_e.r<.006&&(_e.a=Math.max(0,_e.a-Q*2)),(_e.y<-.1||_e.x<-.1||_e.x>ee+.1||_e.y>1.1)&&(_e.a=0)}let Go=ue.uniforms;be.forEach((_e,Pt)=>{Go.uDrops.value[Pt].set(_e.x,_e.y,Math.max(_e.r,.004),_e.a),Go.uTrails.value[Pt].set(_e.tx,_e.ty,Math.max(_e.r*.35,.003),_e.ta*_e.a)})},Qt=new G.Vector3,la=new G.Vector3,D=[0,0],$=[0,0],te=[],re=0,pe=!1,ke=n0,Fe=null,fe={state:"air",enabled:!0,caustics:!0,get shafts(){return K.uniforms.uShafts.value},set shafts(Q){K.uniforms.uShafts.value=Q},particles:!0,lensPass:ge,surfaceAtCamera:null,get cameraUnder(){return pe},get lensAge(){return ke},uniforms:d,materials:{surface:j,caustics:V,composite:K,particles:ae,curvature:S},setSize(Q,ee){M.setSize(Q,ee),t.initRenderTarget(M),z.set(Q,ee),ae.uniforms.uRes.value.set(Q,ee)},beforeRipples(Q){let ee=a.position;if(Q>0){let me=Math.hypot(ee.x-Qt.x,ee.z-Qt.z)/Q;re+=(Math.min(me,5)-re)*Math.min(1,Q*4)}Qt.copy(ee);let xe=fe.surfaceAtCamera,Ee=fe.enabled&&xe!=null&&ee.y-1.6<xe&&ee.y+.15>xe;r.body.set(ee.x,ee.z,.22,Ee?1.5+6*re:0)},update(Q,ee){let xe=Ra(),Ee=Math.sqrt(xe/io)*Math.min(Math.max((xe-1)/1.2,0),1);d.uUwCausticGain.value=u*Ee,d.uUwSlopeGain.value=p*Ee;let me=a.position,$e=r.active,Le=r.tile;d.uUwEnvTile.value.set(Le.x,Le.y,Le.z,$e?1:0);let Ye=Zs+(Bg-Zs)*s.weight;a.near!==Ye&&(a.near=Ye,a.updateProjectionMatrix()),d.uUwNear.value=a.near;let Qe=n.tide(Q),mt=B.valid&&B.at.distanceTo(me)<.3,Gt;if(!fe.enabled)Gt="air";else if(!$e)Gt=me.y>Qe+3?"air":"mixed";else if(!B.valid||B.at.distanceTo(me)>3)Gt=me.y>Qe+3?"air":"mixed";else{let Ht=Wg+.5*B.at.distanceTo(me);Gt=me.y>B.hi+Ht?"air":me.y<B.lo-Ht?"under":"mixed"}fe.state=Gt,fe.surfaceAtCamera=$e?B.valid?B.c:null:Qe,d.uUwLevel.value=n.levelAt(me.z,Q),d.uUwTide.value=Qe;let Xa=mt||!$e,Wo=Xa&&me.y<fe.surfaceAtCamera,Go=me.distanceTo(la)>1;la.copy(me);let _e=a.aspect||1;Go?ke=n0:pe&&!Wo&&Xa&&(ke=0,ue.uniforms.uSeed.value=1+Math.floor(Math.random()*1e3),zt(_e)),(Xa||Go)&&(pe=Wo),ke+=ee,ge.enabled=fe.enabled&&ke<n0&&!pe,ue.uniforms.uAge.value=ke,ge.enabled&&ia(ee,_e,re),Re.copy(a.quaternion),Se.copy(me);let Pt=N.uSunDir.value,Bt=Math.max(Pt.y,0),Ya=Math.sqrt(1-Bt*Bt)/Us,Ea=Math.sqrt(1-Ya*Ya),qs=0;if(Bt>1e-4){let Ht=(Bt-Us*Ea)/(Bt+Us*Ea),hs=(Us*Bt-Ea)/(Us*Bt+Ea);qs=1-.5*(Ht*Ht+hs*hs)}let $s=N.uSunColor.value,js=qs*Bt/Ea;d.uUwSun.value.set($s.r*js,$s.g*js,$s.b*js);let Fr=Math.hypot(Pt.x,Pt.z)||1;d.uUwSunDir.value.set(-Pt.x/Fr*Ya,-Ea,-Pt.z/Fr*Ya);let Qa=.001;l0(Pt,0,0,D),d.uUwFocusO.value.set(-D[0],-D[1]);let rt=d.uUwFocusA.value;l0(Pt,Qa,0,$),rt.x=($[0]-D[0])/Qa,rt.y=($[1]-D[1])/Qa,l0(Pt,0,Qa,$),rt.z=($[0]-D[0])/Qa,rt.w=($[1]-D[1])/Qa;let ft=N.uSkyCube.value,Tt=ft&&(ft.image&&ft.image.width||ft.width);d.uUwSkyLod.value=Tt?Math.max(Math.log2(Tt)-2,0):0,d.uSkyFlip.value=ft&&ft.isRenderTargetTexture?1:-1,nt.uSandUnderwater.value=fe.enabled&&pe&&Gt!=="air"?fe.surfaceAtCamera??Qe:-1e4,nt.uSandWaterEnv.value=r.env,nt.uSandWaterTile.value.copy(d.uUwEnvTile.value),nt.uSandWaterLensRegion.value.copy(s.lensRegion),nt.uSandWaterLensTile.value.copy(s.lensTile),fe.enabled?nt.uSandWaterLevel.value.set(d.uUwLevel.value,Qe):nt.uSandWaterLevel.value.set(-1e4,-1e4),fe.enabled||(nt.uSandWaterTile.value.w=nt.uSandWaterLensTile.value.w=0);let Zt=fe.enabled&&fe.caustics&&($e&&Aa.uRippleTile.value.w>0&&me.y-Qe<30||Gt!=="air");if(I.visible=Zt,k.visible=fe.enabled&&Gt==="air",O=!1,C.uFarOk.value=Gt==="air"?0:1,se.visible=Gt!=="air",ve.visible=se.visible&&s.active,Zt||Gt!=="air"){let Ht=ti/c.curv,hs=me.x,Yu=me.z;d.uUwCurvTile.value.set((Math.round(hs/Ht)-c.curv/2)*Ht,(Math.round(Yu/Ht)-c.curv/2)*Ht,ti,Ht);let Qu=t.getRenderTarget();x||(t.setRenderTarget(f),t.render(v,Sa),x=!0),t.setRenderTarget(g),t.render(w,Sa),t.setRenderTarget(y),t.render(E,Sa),Gt!=="air"&&N.uHeightMap.value&&H.distanceTo(me)>2&&(R.uniforms.uCamPos.value.copy(me),H.copy(me),t.setRenderTarget(_),t.render(L,Sa)),t.setRenderTarget(Qu)}if($e&&fe.enabled&&me.y<Qe+3&&!B.pending){U.uniforms.uCamPos.value.copy(me);let Ht=t.getRenderTarget();t.setRenderTarget(W),t.render(P,Sa),t.setRenderTarget(Ht),B.pending=!0;let hs=me.clone();t.readRenderTargetPixelsAsync(W,0,0,1,1,Z).then(()=>{B.valid=Z[3]>.5,B.c=Z[0],B.lo=Z[1],B.hi=Z[2],B.at.copy(hs)}).catch(()=>{}).finally(()=>{B.pending=!1})}else $e||(B.valid=!1);let Ot=ae.uniforms;Ot.uTime.value=Q;let Za=n.dirDeg*Math.PI/180;Ot.uSway.value.set(Math.sin(Za)*.25,-Math.cos(Za)*.25)},beginFrame(){if(fe.state==="under"){te.length=0;for(let Q of l)Q.visible&&(Q.visible=!1,te.push(Q));Fe=a.far,a.far=Ng,a.updateProjectionMatrix()}},endFrame(){for(let Q of te)Q.visible=!0;te.length=0,Fe!=null&&(a.far=Fe,a.updateProjectionMatrix(),Fe=null)},composite(Q,ee,xe){if(fe.state==="air")return;let Ee=K.uniforms;a.updateMatrixWorld(),Ee.tColor.value=ee.texture,Ee.tDepth.value=ee.depthTexture,Ee.uCamPos.value.setFromMatrixPosition(a.matrixWorld),Ee.uNear.value=a.near,Ee.uFar.value=a.far,Ee.uSubmerged.value=fe.state==="under"?1:0;let me=Q.getRenderTarget(),$e=Q.autoClear;Q.autoClear=!1,Q.setRenderTarget(xe),Q.render(X,Sa),fe.particles&&Q.render(we,a),Q.setRenderTarget(me),Q.autoClear=$e},invalidate(){x=!1,H.set(1e9,0,0)},setCamera(){a.updateMatrixWorld(),C.uProjInv.value.copy(a.projectionMatrixInverse),C.uCamWorld.value.copy(a.matrixWorld),C.uCamPos.value.setFromMatrixPosition(a.matrixWorld)},programs(){return[[se,a,e],[ve,a,e],[I,a,e],[k,a,e],[v,Sa,null],[w,Sa,null],[E,Sa,null],[L,Sa,null],[P,Sa,null],[X,Sa,null],[ce,a,we],[ge.quad._mesh,Sa,null]]},dispose(){for(let Q of[f,g,y,_,W,M])Q.dispose();for(let Q of[A,m,S,T,R,U,j,ye,V,K,ae,ue])Q.dispose();ne.dispose(),e.remove(se,ve,I,k)}};return fe}var Us,r0,cu,ti,Ng,Wg,n0,i0,Gg,Bg,hu,Sa,fu=Y(()=>{Na();Mt();Ls();Lo();Mo();ho();mo();Ga();lu();Us=1.333,r0={c:new G.Vector3(.95,.64,.74),b:new G.Vector3(.42,.42,.4),kd:new G.Vector3(.6,.2,.28)},cu={high:{curv:1024,particles:5e3},medium:{curv:768,particles:3500},low:{curv:512,particles:2e3}},ti=28,Ng=60,Wg=.3,n0=7,i0=18,Gg=6,Bg=.1,hu=new G.BufferGeometry;hu.setAttribute("position",new G.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));Sa=new G.OrthographicCamera(-1,1,1,-1,0,1)});var ls,c0=Y(()=>{ho();ls=`
${Zc()}

float sat(float x) { return clamp(x, 0.0, 1.0); }
float remap(float v, float a, float b, float c, float d) { return c + (v - a) / (b - a) * (d - c); }
float safeSqrt(float x) { return sqrt(max(x, 0.0)); }

// Lights (atmosphere.js setSun). The key light (the sun by day, the Moon at
// night) shines from uSunDir with illuminance uKeyE above the air (RGB, times
// the pre-exposure). While the Moon is the key, the sun still lights the
// upper air: uTwi.xyz is the true sun and uTwi.w its illuminance (0 when the
// sun is the key or too deep for twilight). uPre: the pre-exposure.
uniform vec3 uSunDir;
uniform vec3 uKeyE;
uniform vec4 uTwi;
uniform float uPre;
uniform float uHazeScale;   // the marine haze through the day (MORNING_HAZE) and with the wind (HAZE_WIND)
uniform float uSprayScale;  // the surf spray with the wind (params.js SPRAY_WIND)

// Altitude above the sphere of a scene point (metres).
float altitudeOf(vec3 p) {
  float q = dot(p.xz, p.xz) + p.y * p.y + 2.0 * R_GROUND * p.y;   // |p-c|^2 - R^2
  return q / (sqrt(dot(p.xz, p.xz) + (p.y + R_GROUND) * (p.y + R_GROUND)) + R_GROUND);
}
vec3 upAt(vec3 p) { return normalize(vec3(p.x, p.y + R_GROUND, p.z)); }

// Distance along a ray from altitude h with zenith cosine mu to the sphere
// of altitude hs. far = true: the far (outgoing) root. Returns -1 if none.
float distToShell(float h, float mu, float hs, bool far) {
  float r = R_GROUND + h, rs = R_GROUND + hs;
  float disc = (rs - r) * (rs + r) + (r * mu) * (r * mu);
  if (disc < 0.0) return -1.0;
  float s = sqrt(disc);
  return far ? -r * mu + s : -r * mu - s;
}
float distToTop(float h, float mu) {
  float r = R_GROUND + h;
  float disc = (R_TOP - r) * (R_TOP + r) + (r * mu) * (r * mu);
  return max(0.0, -r * mu + safeSqrt(disc));
}
bool hitsGround(float h, float mu) {
  float r = R_GROUND + h;
  return mu < 0.0 && (r * mu) * (r * mu) - h * (2.0 * R_GROUND + h) >= 0.0;
}
float distToGround(float h, float mu) {
  float r = R_GROUND + h;
  return -r * mu - safeSqrt((r * mu) * (r * mu) - h * (2.0 * R_GROUND + h));
}

// --- Media -----------------------------------------------------------------

// sF: marine haze scattering (its phase is phaseFog).
struct Medium { vec3 sR; float sM; vec3 sF; vec3 ext; };

float ozoneDensity(float h) { return max(0.0, 1.0 - abs(h - OZONE_C) / OZONE_W); }

// Marine boundary-layer haze relative to FOG_EXT, horizontally uniform
// reference (the near-shore sea): sea-spray surface layer plus the
// well-mixed layer under the inversion (params.js ATMO.FOG_*).
float hazeSurface(float h) { return FOG_W1 * exp(-h / FOG_H); }
float hazeMixed(float h) { return (1.0 - FOG_W1) / (1.0 + exp(min((h - FOG_ZI) / FOG_DZ, 60.0))); }
float hazeRef(float h) { return hazeSurface(h) + hazeMixed(h); }
// Vertical column of the mixed layer above h (metres of sea-level-equivalent
// haze); the surface layer's is hazeSurface(h) * FOG_H.
float hazeMixedColumn(float h) {
  float x = (FOG_ZI - h) / FOG_DZ;
  return (1.0 - FOG_W1) * FOG_DZ * (x > 30.0 ? x : log(1.0 + exp(max(x, -60.0))));
}

// Spherically symmetric part (used by the LUTs), with the reference haze.
Medium airMedium(float h) {
  Medium m;
  float dr = exp(-h / RAY_H), dm = exp(-h / MIE_H), df = hazeRef(h);
  m.sR = RAY_SCA * dr;
  m.sM = MIE_SCA * dm;
  m.sF = FOG_SCA * df;
  m.ext = m.sR + vec3(MIE_EXT * dm) + OZONE_ABS * ozoneDensity(h) + FOG_EXT * df;
  return m;
}

// --- Transmittance LUT (Bruneton 2017 parametrisation) ----------------------

uniform sampler2D uTransLUT;   // 256 x 128
uniform sampler2D uMsLUT;      // 32 x 32
// 128 rows put a dozen within the marine layer's first kilometre.
const vec2 TRANS_SIZE = vec2(256.0, 128.0);
const vec2 MS_SIZE = vec2(32.0, 32.0);

vec2 transmittanceUV(float h, float mu) {
  float r = R_GROUND + h;
  float rho = safeSqrt(h * (2.0 * R_GROUND + h));
  float d = distToTop(h, mu);
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float xmu = (d - dmin) / (dmax - dmin);
  float xr = rho / H_TOP_RHO;
  vec2 uv = vec2(xmu, xr);
  return uv * (1.0 - 1.0 / TRANS_SIZE) + 0.5 / TRANS_SIZE;
}

// Transmittance to the top of the atmosphere (ignores the ground).
vec3 transmittanceToTop(float h, float mu) {
  return texture(uTransLUT, transmittanceUV(clamp(h, 0.0, R_TOP - R_GROUND - 1.0), mu)).rgb;
}

// Sunlight transmittance at altitude h for a sun at zenith cosine mus,
// with a soft terminator across the solar disc.
vec3 sunTransmittance(float h, float mus) {
  float r = R_GROUND + h;
  float sinHorizon = R_GROUND / r;
  float cosHorizon = -safeSqrt(1.0 - sinHorizon * sinHorizon);
  float vis = smoothstep(-SUN_RADIUS, SUN_RADIUS, mus - cosHorizon);
  return transmittanceToTop(h, max(mus, cosHorizon + 1e-4)) * vis;
}

// Altitude axis on sqrt(h), so the marine layer gets rows of its own.
vec3 msLookup(float h, float mus) {
  vec2 uv = vec2(mus * 0.5 + 0.5, sqrt(sat(h / (R_TOP - R_GROUND))));
  uv = uv * (1.0 - 1.0 / MS_SIZE) + 0.5 / MS_SIZE;
  return texture(uMsLUT, uv).rgb;
}

// --- Phase functions ---------------------------------------------------------

float phaseRayleigh(float c) { return 3.0 / (16.0 * PI) * (1.0 + c * c); }
float phaseHG(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
float phaseCS(float c, float g) {   // Cornette-Shanks
  float g2 = g * g;
  return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
// Marine haze: broad forward lobe, the coarse mode's aureole peak and a weak
// backscatter lobe.
float phaseFog(float c) {
  return (1.0 - FOG_AUR_W - FOG_BACK_W) * phaseHG(c, FOG_G) + FOG_AUR_W * phaseHG(c, FOG_AUR_G) + FOG_BACK_W * phaseHG(c, FOG_BACK_G);
}

// Clear-sky radiance (air and the reference marine haze: no local haze
// variation, clouds or shadows) seen from altitude h along rd, for a light
// from sunDir with illuminance E above the air: single scattering plus the
// multiple-scattering LUT, with n quadratic steps (at most 32).
vec3 clearSkyRadiance(float h, vec3 rd, vec3 sunDir, vec3 E, int n) {
  float r0 = R_GROUND + h;
  float mu = rd.y;
  bool gnd = hitsGround(h, mu);
  float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
  float c = dot(rd, sunDir);
  float pR = phaseRayleigh(c), pM = phaseCS(c, MIE_G), pF = phaseFog(c);
  vec3 T = vec3(1.0), L = vec3(0.0);
  for (int i = 0; i < 32; i++) {
    if (i >= n) break;
    float u0 = float(i) / float(n), u1 = float(i + 1) / float(n);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
    vec3 p = vec3(0.0, h, 0.0) + rd * t;
    float ph = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), sunDir);
    Medium m = airMedium(ph);
    vec3 sca = m.sR + vec3(m.sM) + m.sF;
    vec3 S = E * (sunTransmittance(ph, mus) * (m.sR * pR + m.sM * pM + m.sF * pF) + msLookup(ph, mus) * sca);
    vec3 st = exp(-m.ext * dt);
    L += T * (S - S * st) / m.ext;
    T *= st;
  }
  if (gnd) {
    vec3 p = vec3(0.0, h, 0.0) + rd * tMax;
    float mus = dot(upAt(p), sunDir);
    L += T * E * sunTransmittance(0.0, mus) * max(mus, 0.0) * GROUND_ALBEDO / PI;
  }
  return L;
}

// Clear sky lit by the key light and, at twilight (NIGHT variants only), by
// the sun below it.
vec3 clearSkyAll(float h, vec3 rd, int n) {
  vec3 L = clearSkyRadiance(h, rd, uSunDir, uKeyE, n);
#ifdef NIGHT
  if (uTwi.w > 0.0) L += clearSkyRadiance(h, rd, uTwi.xyz, vec3(uTwi.w), n);
#endif
  return L;
}

// Interleaved gradient noise (Jimenez 2014): cheap, well distributed jitter.
float ign(vec2 px) { return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))); }
`});import*as za from"./vendor/three-0.187.0/three.module.js";function Ug(){return ai||(ai=new za.BufferGeometry,ai.setAttribute("position",new za.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),ai}var Og,ai,Da,oi=Y(()=>{Og=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ai=null;Da=class{constructor(e,a,{defines:o={},blending:s=za.NoBlending}={}){this.material=new za.ShaderMaterial({vertexShader:Og,fragmentShader:e,uniforms:a,defines:o,depthTest:!1,depthWrite:!1,blending:s,toneMapped:!1}),this.mesh=new za.Mesh(Ug(),this.material),this.mesh.frustumCulled=!1,this.camera=new za.OrthographicCamera(-1,1,1,-1,0,1)}get uniforms(){return this.material.uniforms}render(e,a,o=0){let s=e.getRenderTarget(),r=e.getActiveCubeFace(),n=e.getActiveMipmapLevel(),i=e.autoClear;e.autoClear=!1,e.setRenderTarget(a,o),e.render(this.mesh,this.camera),e.setRenderTarget(s,r,n),e.autoClear=i}dispose(){this.material.dispose()}}});import*as Pa from"./vendor/three-0.187.0/three.module.js";function uu(t,e){return new Pa.WebGLRenderTarget(t,e,{type:Pa.FloatType,format:Pa.RGBAFormat,depthBuffer:!1,minFilter:Pa.LinearFilter,magFilter:Pa.LinearFilter,wrapS:Pa.ClampToEdgeWrapping,wrapT:Pa.ClampToEdgeWrapping,generateMipmaps:!1})}function pu(t){let e=uu(256,128),a=uu(32,32),o=new Da(Ig,{});o.render(t,e);let s=new Da(Vg,{uTransLUT:{value:e.texture}});return s.render(t,a),o.dispose(),s.dispose(),{trans:e,ms:a}}var Ig,Vg,mu=Y(()=>{c0();oi();Ig=`
${ls}
varying vec2 vUv;
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (TRANS_SIZE - 1.0);
  float xmu = uv.x, xr = uv.y;
  float rho = H_TOP_RHO * xr;
  float h = rho * rho / (sqrt(rho * rho + R_GROUND * R_GROUND) + R_GROUND);
  float r = R_GROUND + h;
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float d = dmin + xmu * (dmax - dmin);
  float mu = d == 0.0 ? 1.0 : (H_TOP_RHO * H_TOP_RHO - rho * rho - d * d) / (2.0 * r * d);
  mu = clamp(mu, -1.0, 1.0);
  float tMax = distToTop(h, mu);
  vec3 od = vec3(0.0);
  const int N = 96;
  for (int i = 0; i < N; i++) {
    // Quadratic spacing keeps the dense low layers well sampled.
    float u0 = float(i) / float(N), u1 = float(i + 1) / float(N);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1);
    float hh = safeSqrt(t * t + 2.0 * r * mu * t + r * r) - R_GROUND;
    od += airMedium(max(hh, 0.0)).ext * (t1 - t0);
  }
  gl_FragColor = vec4(exp(-od), 1.0);
}`,Vg=`
${ls}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (MS_SIZE - 1.0);
  float mus = uv.x * 2.0 - 1.0;
  float h = max(uv.y * uv.y * (R_TOP - R_GROUND), 1.0);
  vec3 sunDir = vec3(0.0, mus, safeSqrt(1.0 - mus * mus));
  float r = R_GROUND + h;
  vec3 L2 = vec3(0.0), fms = vec3(0.0);
  const int SQ = 8;
  const int N = 32;
  for (int i = 0; i < SQ; i++) for (int j = 0; j < SQ; j++) {
    float phi = 2.0 * PI * (float(i) + 0.5) / float(SQ);
    float cosT = 1.0 - 2.0 * (float(j) + 0.5) / float(SQ);
    float sinT = safeSqrt(1.0 - cosT * cosT);
    vec3 rd = vec3(cos(phi) * sinT, cosT, sin(phi) * sinT);
    float mu = rd.y;
    bool gnd = hitsGround(h, mu);
    float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
    vec3 T = vec3(1.0), L = vec3(0.0), F = vec3(0.0);
    for (int k = 0; k < N; k++) {
      float u0 = float(k) / float(N), u1 = float(k + 1) / float(N);
      float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
      vec3 p = vec3(0.0, r, 0.0) + rd * t;
      float pr = length(p);
      float ph = pr - R_GROUND;
      vec3 up = p / pr;
      float mus2 = dot(up, sunDir);
      Medium m = airMedium(max(ph, 0.0));
      vec3 sca = m.sR + vec3(m.sM) + m.sF;
      vec3 ext = max(m.ext, vec3(1e-12));
      vec3 Ts = sunTransmittance(max(ph, 0.0), mus2);
      vec3 stepT = exp(-ext * dt);
      vec3 S = sca * Ts / (4.0 * PI);
      L += T * (S - S * stepT) / ext;
      F += T * (sca - sca * stepT) / ext;
      T *= stepT;
    }
    if (gnd) {
      vec3 p = vec3(0.0, r, 0.0) + rd * tMax;
      vec3 up = normalize(p);
      float mus2 = dot(up, sunDir);
      L += T * sunTransmittance(0.0, mus2) * max(mus2, 0.0) * GROUND_ALBEDO / PI;
    }
    L2 += L; fms += F / (4.0 * PI);
  }
  float inv = 1.0 / float(SQ * SQ);
  // Average over the sphere: the 4 pi solid angle times the 1/(4 pi) phase.
  L2 *= inv * 4.0 * PI / (4.0 * PI);
  fms *= inv * 4.0 * PI;
  gl_FragColor = vec4(L2 / (1.0 - fms), 1.0);
}`});import*as Wt from"./vendor/three-0.187.0/three.module.js";function vu(t,e,a){let o=new Wt.WebGL3DRenderTarget(e,e,e,{format:Wt.RGBAFormat,type:Wt.UnsignedByteType,depthBuffer:!1}),s=o.texture;s.wrapS=s.wrapT=s.wrapR=Wt.RepeatWrapping,s.minFilter=s.magFilter=Wt.LinearFilter,s.generateMipmaps=!1;let r=new Da(a,{uLayer:{value:0},uSize:{value:e}});for(let n=0;n<e;n++)r.uniforms.uLayer.value=n,r.render(t,o,n);return r.dispose(),o}function gu(t){let e=vu(t,128,qg),a=vu(t,32,$g),o=new Wt.WebGLRenderTarget(512,512,{format:Wt.RGBAFormat,type:Wt.UnsignedByteType,depthBuffer:!1,wrapS:Wt.RepeatWrapping,wrapT:Wt.RepeatWrapping,minFilter:Wt.LinearMipmapLinearFilter,magFilter:Wt.LinearFilter,generateMipmaps:!0}),s=new Da(jg,{uSize:{value:512}});return s.render(t,o),s.dispose(),{shape:e,detail:a,flat:o}}var h0,qg,$g,jg,xu=Y(()=>{oi();h0=`
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 hash33(ivec3 c, int seed) { return vec3(pcg3d(uvec3(c + 4096) + uvec3(seed * 7919))) * (1.0 / 4294967296.0); }
ivec3 wrap3(ivec3 c, int period) { return ((c % period) + period) % period; }

// Worley noise in [0,1] (1 at feature points), period cells per unit cube.
float worley(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 ci = ivec3(floor(q));
  vec3 f = fract(q);
  float d = 1e9;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 o = ivec3(x, y, z);
    vec3 fp = vec3(o) + hash33(wrap3(ci + o, period), seed) - f;
    d = min(d, dot(fp, fp));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
float worleyFbm(vec3 p, int period, int seed) {
  return worley(p, period, seed) * 0.625 + worley(p, period * 2, seed + 1) * 0.25 + worley(p, period * 4, seed + 2) * 0.125;
}

// Tileable gradient noise in [-1,1].
float gnoise3(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 i = ivec3(floor(q));
  vec3 f = fract(q);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n[8];
  for (int k = 0; k < 8; k++) {
    ivec3 o = ivec3(k & 1, (k >> 1) & 1, (k >> 2) & 1);
    vec3 g = normalize(hash33(wrap3(i + o, period), seed) * 2.0 - 1.0 + 1e-4);
    n[k] = dot(g, f - vec3(o));
  }
  return mix(mix(mix(n[0], n[1], u.x), mix(n[2], n[3], u.x), u.y),
             mix(mix(n[4], n[5], u.x), mix(n[6], n[7], u.x), u.y), u.z) * 1.6;
}
float perlinFbm(vec3 p, int period, int seed, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * gnoise3(p, period, seed + i);
    norm += a; a *= 0.5; period *= 2;
  }
  return s / norm;
}
`,qg=`
${h0}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = perlinFbm(p, 4, 11, 4) * 0.5 + 0.5;
  float w0 = worleyFbm(p, 4, 21);
  // Perlin-Worley (Schneider 2015): perlin remapped from [w-1, 1] to [0, 1],
  // billowy cells with smooth interiors.
  float pw = clamp((perlin - (w0 - 1.0)) / (2.0 - w0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w0, worleyFbm(p, 8, 31), worleyFbm(p, 16, 41));
}`,$g=`
${h0}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  gl_FragColor = vec4(worleyFbm(p, 3, 51), worleyFbm(p, 6, 61), worleyFbm(p, 12, 71), 1.0);
}`,jg=`
${h0}
uniform float uSize;
float fbm2(vec2 p, int period, int seed) {
  // A thin slab of 3D gradient noise: tileable in x and y.
  return perlinFbm(vec3(p, 0.37), period, seed, 5) * 0.5 + 0.5;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize;
  gl_FragColor = vec4(fbm2(p, 4, 81), fbm2(p, 8, 91), fbm2(p, 16, 101), fbm2(p, 32, 111));
}`});import*as At from"./vendor/three-0.187.0/three.module.js";function f0(){return ri?St.SUN_ILLUMINANCE/398107*d0(Math.min(ri.phaseAngle,150)):0}function Zg(t,e){let o=(280.46061837+360.98564736629*(t.getTime()/864e5+24405875e-1-2451545)+e.lon)%360*Is,s=Math.sin(o),r=Math.cos(o),n=Math.sin(e.lat*Is),i=Math.cos(e.lat*Is);u0.value.set(-s,r,0,i*r,i*s,n,n*r,n*s,-i)}function ni(t,e=Wa){let a=j0(t,e.lat,e.lon);ri=a,yu=t,Zg(t,e),N.uMoonDir.value.fromArray(a.dir).normalize(),N.uMoonSunDir.value.fromArray(a.sunDir).normalize();let[o,s,r]=a.frame;N.uMoonFrame.value.set(o[0],s[0],r[0],o[1],s[1],r[1],o[2],s[2],r[2]);let n=a.phaseAngle*Is,i=d0(Math.min(a.phaseAngle,150))/Qg(Math.min(n,150*Is)),l=Kg*(Xg/a.distanceKm)**2*Yg(Math.PI-n);return N.uMoonPhase.value.set(a.illumination,n,a.angularRadius,l/i),N.uMoonRadiance.value=St.SUN_ILLUMINANCE*wu*i/si,N.uMoonMean.value=St.SUN_ILLUMINANCE*wu*d0(Math.min(a.phaseAngle,150)),a}async function _u(t,e=new URL("./assets/textures/moon/moon_albedo_1k.jpg",import.meta.url).href){let a=await fetch(e);if(!a.ok)throw new Error(`moon texture ${e}: HTTP ${a.status}`);let o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(o.width,o.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);let n=r.getImageData(0,0,o.width,o.height).data;o.close?.();let i=new At.DataTexture(n,s.width,s.height,At.RGBAFormat,At.UnsignedByteType);return i.colorSpace=At.SRGBColorSpace,i.wrapS=At.RepeatWrapping,i.wrapT=At.ClampToEdgeWrapping,i.magFilter=At.LinearFilter,i.minFilter=At.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.needsUpdate=!0,t.value=i,i}function Tu(){let t=Math.round(255*(si<=.0031308?si*12.92:1.055*si**.4166666666666667-.055)),e=new At.DataTexture(new Uint8Array([t,t,t,255]),1,1,At.RGBAFormat,At.UnsignedByteType);return e.colorSpace=At.SRGBColorSpace,e.needsUpdate=!0,e}var Is,wu,si,Kg,Xg,Yg,Qg,d0,bu,ri,yu,Su,Eu,u0,Ru,ii=Y(()=>{Mt();Or();ho();Is=Math.PI/180,wu=1/398107/(Math.PI*(.259*Is)**2),si=.3969,Kg=.367,Xg=6371,Yg=t=>(Math.sin(t)+(Math.PI-t)*Math.cos(t))/Math.PI,Qg=t=>t<1e-4?1:1-Math.sin(t/2)*Math.tan(t/2)*Math.log(1/Math.tan(t/4)),d0=t=>10**(-.4*(.026*t+4e-9*t**4)),bu=[1.124,.986,.769],ri=null,yu=null,Su=()=>ri,Eu=()=>yu;u0={value:new At.Matrix3};Ru=`
uniform vec3 uMoonDir;       // toward the Moon (refracted)
uniform vec3 uMoonSunDir;    // from the Moon toward the sun
uniform vec4 uMoonPhase;     // illuminated fraction, phase angle (rad), angular radius (rad), earthshine / sunlight
uniform mat3 uMoonFrame;     // columns: selenographic X (0 N 0 E), Y (0 N 90 E), Z (north pole) in scene axes
uniform float uMoonRadiance; // radiance of albedo-map value 1 lit head-on at this phase
uniform float uMoonMean;     // mean radiance over the whole disc
uniform sampler2D uMoonTex;
// Reflectance of lunar soil relative to its green, in the scene's RGB
// (reddish: B-V 0.92 against the sun's 0.65), luminance 1.
const vec3 MOON_TINT = vec3(1.124, 0.986, 0.769);

vec3 moonRadiance(vec3 rd, float pixelAngle) {
  float rho = uMoonPhase.z;
  float c = dot(rd, uMoonDir);
  vec3 v = rd - uMoonDir * c;        // offset on the sky, |v| = sin(angle)
  float r = length(v);
  float px = pixelAngle / rho;       // one pixel in Moon radii
  if (c <= 0.0 || r > rho * (1.0 + px)) return vec3(0.0);
  float x = r / rho;
#ifdef SKY_CUBE
  // Texels about as large as the disc: its mean radiance, spread so the
  // flux is kept.
  float R = max(1.0, px);
  return MOON_TINT * uMoonMean / (R * R) * sat((R - x) / px + 0.5);
#else
  float cover = sat((1.0 - x) / px + 0.5);
  float xs = min(x, 0.9995);
  float mu = sqrt(1.0 - xs * xs);
  // Surface normal of the visible hemisphere (orthographic: the parallax
  // across the disc is under 0.3 deg).
  vec3 n = (r > 0.0 ? v * (xs / r) : vec3(0.0)) - uMoonDir * mu;
  float mu0 = dot(n, uMoonSunDir);
  vec3 sel = n * uMoonFrame;          // = transpose(uMoonFrame) * n
  float lat = asin(clamp(sel.z, -1.0, 1.0));
  vec2 uv = vec2(atan(sel.y, sel.x) / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  // Mip level from the footprint: 1024 texels per 2 pi of arc, foreshortened
  // toward the limb and squeezed in longitude toward the poles.
  float lod = log2(px * 1024.0 / (2.0 * PI)) + 0.5 * log2(1.0 / max(mu, 0.02)) + 0.5 * log2(1.0 / max(cos(lat), 0.02));
  float a = textureLod(uMoonTex, uv, max(lod, 0.0)).r;
  float lit = mu0 > 0.0 ? 2.0 * mu0 / (mu0 + mu) : 0.0;
  return MOON_TINT * uMoonRadiance * a * (lit + uMoonPhase.w) * cover;
#endif
}
`});var Au,Mu=Y(()=>{Au=`
uniform mat3 uEqFrame;
#define STAR_CELLS 90.0
#define STAR_E0 (SUN_E * 1.95e-11)
// Radiance of 1 cd/m^2 in scene units (SUN_E 20 = 128 klux).
#define CDM2 (1.0 / 6400.0)

vec3 starHash(vec3 c) {
  uvec3 v = uvec3(ivec3(c) + 4096);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) * (1.0 / 4294967296.0);
}

// Cube face of a direction and its coordinates on the face in [-1, 1].
void cubeFace(vec3 v, out float face, out vec2 uv, out vec3 n, out vec3 tu, out vec3 tv) {
  vec3 a = abs(v);
  if (a.x >= a.y && a.x >= a.z) { face = v.x > 0.0 ? 0.0 : 1.0; n = vec3(sign(v.x), 0.0, 0.0); tu = vec3(0.0, 1.0, 0.0); tv = vec3(0.0, 0.0, 1.0); }
  else if (a.y >= a.z) { face = v.y > 0.0 ? 2.0 : 3.0; n = vec3(0.0, sign(v.y), 0.0); tu = vec3(0.0, 0.0, 1.0); tv = vec3(1.0, 0.0, 0.0); }
  else { face = v.z > 0.0 ? 4.0 : 5.0; n = vec3(0.0, 0.0, sign(v.z)); tu = vec3(1.0, 0.0, 0.0); tv = vec3(0.0, 1.0, 0.0); }
  float m = dot(v, n);
  uv = vec2(dot(v, tu), dot(v, tv)) / m;
}

vec3 starColor(float u) {
  // B-V from -0.2 (blue-white) to 1.6 (orange), most near 0.4-0.9.
  float bv = mix(-0.2, 1.6, u * u * (3.0 - 2.0 * u) * 0.85 + 0.05 * u);
  vec3 c = vec3(1.0 + 0.25 * bv, 1.0 + 0.02 * bv, 1.25 - 0.45 * bv);
  return c / dot(c, vec3(0.2126, 0.7152, 0.0722));
}

vec3 starField(vec3 eq, float pixelAngle) {
  float face; vec2 uv; vec3 n, tu, tv;
  cubeFace(eq, face, uv, n, tu, tv);
  vec2 g = (uv * 0.5 + 0.5) * STAR_CELLS;
  vec2 cell = floor(g);
  vec3 h = starHash(vec3(cell, face));
  vec3 h2 = starHash(vec3(cell + 97.0, face + 13.0));
  // Occupancy 0.84: ~41000 stars over the 48600 cells.
  if (h.x > 0.84) return vec3(0.0);
  vec2 sp = (cell + 0.25 + 0.5 * vec2(h.y, h.z)) / STAR_CELLS * 2.0 - 1.0;
  vec3 sd = normalize(n + tu * sp.x + tv * sp.y);
  float d = length(eq - sd);                         // chord ~ angle
  // N(<m) = 10^(0.48 m + 0.75) up to the field's 41000: m from a uniform u.
  float m = (log(max(h2.x, 1e-6) * 41000.0) / log(10.0) - 0.75) / 0.48;
  float E = STAR_E0 * pow(10.0, -0.4 * m);
  float s = max(0.6 * pixelAngle, 2.0e-5);
  return starColor(h2.y) * E / (2.0 * PI * s * s) * exp(-0.5 * d * d / (s * s));
}

vec3 milkyWay(vec3 eq) {
  const vec3 NGP = vec3(-0.8676661, -0.1980764, 0.4559838);   // galactic north pole
  const vec3 GC = vec3(-0.0548755, -0.8734371, -0.4838350);   // galactic centre
  float sb = dot(eq, NGP);
  float band = exp(-sb * sb / (0.17 * 0.17));
  vec3 e1 = GC, e2 = cross(NGP, GC);
  float l = atan(dot(eq, e2), dot(eq, e1));               // galactic longitude
  float toward = 0.35 + 0.65 * (0.5 + 0.5 * cos(l));      // brighter toward the centre
  float mott = textureLod(uFlatTex, vec2(l / (2.0 * PI), sb * 1.5) * vec2(3.0, 1.0) + 0.37, 0.0).g;
  float dust = smoothstep(0.03, 0.0, abs(sb + 0.02 * sin(l * 3.0))) * 0.45;   // the dark rift
  return vec3(0.95, 0.97, 1.05) * 4.0e-4 * CDM2 * band * toward * (0.4 + 1.2 * mott) * (1.0 - dust);
}

vec3 airglow(vec3 rd) {
  // van Rhijn: 1 / sqrt(1 - (R / (R + 90 km))^2 sin^2 z), about 5.6 at the horizon.
  float k = R_GROUND / (R_GROUND + 90000.0);
  float s2 = 1.0 - rd.y * rd.y;
  float vr = 1.0 / sqrt(max(1.0 - k * k * s2, 0.03));
  return vec3(0.85, 1.12, 0.78) * 1.7e-4 * CDM2 * vr;
}

// Night-sky radiance along rd (scene units, above the air). stars: 0 for the
// sky cube (unresolved there), 1 for the view.
vec3 nightSky(vec3 rd, float pixelAngle, float stars) {
  vec3 eq = rd * uEqFrame;
  vec3 L = milkyWay(eq) + airglow(rd);
  if (stars > 0.0) L += starField(eq, pixelAngle);
  return L;
}
`});var Cu,ku,Lu,Fu=Y(()=>{c0();ii();ol();Ko();Mu();Cu=`
#define NIGHT
${ls}
vec3 irradianceUp(float h) {
  vec3 E = vec3(0.0);
  const int N = 12;
  for (int i = 0; i < N; i++) for (int j = 0; j < N; j++) {
    // Cosine-weighted hemisphere (Malley): E = pi * mean(L).
    float r = sqrt((float(i) + 0.5) / float(N));
    float phi = 2.0 * PI * (float(j) + 0.5) / float(N);
    vec3 d = vec3(r * cos(phi), safeSqrt(1.0 - r * r), r * sin(phi));
    E += clearSkyAll(h, d, 32);
  }
  return E * PI / float(N * N);
}
void main() {
  int ix = int(gl_FragCoord.x);
  vec3 E;
  if (ix == 0) E = irradianceUp(2.0);
  else if (ix == 1) E = irradianceUp(700.0);
  else if (ix == 2) E = irradianceUp(9000.0);
  else E = irradianceUp(2.0) + uKeyE * sunTransmittance(0.0, uSunDir.y) * max(uSunDir.y, 0.0);
  gl_FragColor = vec4(E, 1.0);
}`,ku=`
${ls}
#define CLOUD_NO_WARP
${al}
uniform vec3 uMapOrigin, uMapU, uMapV;
uniform vec4 uMapRange;   // umin, umax, vmin, vmax (m)
uniform vec2 uMapSize;
void main() {
  vec2 uv = gl_FragCoord.xy / uMapSize;
  vec3 O = uMapOrigin + uMapU * mix(uMapRange.x, uMapRange.y, uv.x) + uMapV * mix(uMapRange.z, uMapRange.w, uv.y);
  float hO = altitudeOf(O);
  float r = R_GROUND + hO;
  float mu = dot(uSunDir, upAt(O));
  // s of the ray's lowest point; the ascending branch starts here.
  float sLow = -r * mu;
  float s0 = distToShell(hO, mu, LOW_MIN, true);
  float s1 = distToShell(hO, mu, LOW_MAX, true);
  if (s0 == -1.0) s0 = sLow;
  // Penumbra: the sun's disc is 0.53 deg across, so a cloud edge at
  // distance s from the shadowed point throws a soft edge 0.0093 s wide
  // (~90 m at the sun bank's 10 km, wider for clouds further up the ray).
  // Five rays from O toward points across the disc (sideways, the direction
  // the bank's sun edge runs), 0, +-0.4 and +-0.8 of its radius, are
  // averaged as transmittance: a cone, not parallel rays.
  vec3 T3 = vec3(0.0);   // mean transmittance of the low layer from the levels 0, 1/3, 2/3
  if (s1 != -1.0) {
    const int N = SHADOW_STEPS;
    float ds = (s1 - s0) / float(N);
    for (int q = -2; q <= 2; q++) {
      float spread = float(q) * 0.4 * SUN_RADIUS;
      float total = 0.0, at1 = 0.0, at2 = 0.0;
      for (int k = 0; k < N; k++) {
        float s = s0 + (float(k) + 0.5) * ds;
        vec3 p = O + uSunDir * s + uMapU * (spread * s);
        float h = altitudeOf(p);
        float d = 0.0;
        for (int i = 0; i < NUM_BANKS; i++) if (uBankCumulus[i] < 0.5) d += bankDensity(i, p, h, 1.0);
        total += d * ds * CLOUD_EXT;
        if (k == N / 3 - 1) at1 = total;
        if (k == (2 * N) / 3 - 1) at2 = total;
      }
      T3 += exp(-vec3(total, total - at1, total - at2)) / 5.0;
    }
  } else {
    T3 = vec3(1.0);
  }
  vec3 low = -log(max(T3, vec3(1e-6)));
  float ci = 0.0;
  float c0 = distToShell(hO, mu, CI_BASE, true), c1 = distToShell(hO, mu, CI_TOP, true);
  if (c0 != -1.0 && c1 != -1.0) {
    float texel = (uMapRange.y - uMapRange.x) / uMapSize.x;
    for (int k = 0; k < 4; k++) {
      float s = mix(c0, c1, (float(k) + 0.5) / 4.0);
      ci += cirrusDensity((O + uSunDir * s).xz, texel * 4.0, false);
    }
    ci *= CI_EXT * (c1 - c0) / 4.0;
  }
  gl_FragColor = vec4(ci + low, ci);
}`,Lu=`
${ls}
${al}
${va}
${Ru}
${Au}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D uAmbientTex;
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;
uniform float uHasHeightMap;
uniform mat4 uProjInv, uCamWorld;
uniform vec3 uCamPos;
uniform float uNear, uFar, uPixelAngle;
uniform float uShaftGain;   // artistic gain on shaft contrast away from the sun (0 = physical)
uniform float uKeyIsSun;    // 1 while the sun is the key light (draws its disc)
uniform float uExposure;    // the display's tone-mapping exposure (for the Moon's disc cap)
varying vec2 vUv;

#define NEAR_DIST 40000.0
#define SHAFT_TOP 4000.0
#define SUN_DISC_MAX 40000.0
// ARTISTIC: the Moon's disc is scaled so its mean, as displayed (after the
// air in front and the exposure, before tone mapping), stays under this. At
// night it outshines the sky around it ~10^5 times (the low sun at dusk
// ~10^3), and the bloom turned it into a blown disc several degrees wide;
// the eye sees a crisp bright disc with its maria. Linear, so the maria keep
// their contrast; the haze's aureole round it is untouched.
#define MOON_DISPLAY_MAX 2.5

// --- Marine haze ---------------------------------------------------------------

// Rough coastline x(z) for when no heightmap is bound (matches geo.js coastX).
float coastApprox(float z) {
  if (z < -3200.0) return mix(1900.0, 380.0, smoothstep(-7000.0, -3200.0, z));
  if (z < -1150.0) return mix(380.0, -185.0, smoothstep(-3200.0, -1150.0, z));
  if (z < 0.0) return mix(-185.0, 0.0, smoothstep(-1150.0, 0.0, z));
  if (z < 900.0) return mix(0.0, -240.0, smoothstep(0.0, 900.0, z));
  return mix(-240.0, -1500.0, smoothstep(900.0, 14000.0, z));
}
float landFactor(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0)
      return smoothstep(-1.0, 30.0, textureLod(uHeightMap, uv, 0.0).r);
  }
  return smoothstep(-150.0, 500.0, xz.x - coastApprox(xz.y));
}
// Surf-zone weight in [0,1]: the shallow water just seaward of the waterline
// (seabed 0 to -9 m in the heightmap, else the first ~200 m offshore of the
// approximate coastline), fading out over the beach.
float surfZone(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
      float hg = textureLod(uHeightMap, uv, 0.0).r;
      return smoothstep(-10.0, -5.0, hg) * (1.0 - smoothstep(0.5, 3.0, hg));
    }
  }
  float off = coastApprox(xz.y) - xz.x;
  return smoothstep(260.0, 120.0, off) * smoothstep(-40.0, 0.0, off);
}
// Marine haze and sea spray at p (altitude h): relative density (1 =
// FOG_EXT). wisps: 0 skips the noise (far field). The reference haze
// (hazeRef, f = 1) is already in airMedium and the LUTs, so the departures
// from it come out too: dDens of the density and dColumn of the relative
// vertical column above p (metres), for the sun path.
float fogDensity(vec3 p, float h, float wisps, out float dDens, out float dColumn) {
  // Marine air carried onshore thins over a few kilometres inland, not at
  // the waterline: a smooth ramp from the approximate coastline. (The
  // heightmap's sharp land mask here made every view ray's haze switch at
  // the coast's bearing from the beach: a vertical line down the sky.)
  float land = smoothstep(-300.0, 2500.0, p.x - coastApprox(p.z));
  float offshore = smoothstep(0.0, 9000.0, -p.x);
  float f = mix(1.0, FOG_LAND, land) * (1.0 + 0.6 * offshore) * uHazeScale;
  float e1 = hazeSurface(h), e2 = hazeMixed(h);
  float w = 1.0;
  if (wisps > 0.0) {
    vec3 q = vec3(p.x + uWindOffset.x * 0.8, h * 6.0, p.z + uWindOffset.z * 0.8) / 2400.0;
    // Faint wisps with mean ~1, so the average haze matches uSunColor's.
    float n = sat((textureLod(uShapeTex, q, 0.0).r - 0.5) / 0.3);
    float n2 = textureLod(uFlatTex, (p.xz + uWindOffset.xz) / 7000.0, 0.0).g;
    w = mix(1.0, (0.55 + 0.9 * n) * (0.6 + 0.8 * n2), wisps);
  }
  // Spray: patchy along the shore, drifting with the onshore wind.
  float spray = 0.0;
  if (h < 8.0 * SPRAY_H) {
    float sz = surfZone(p.xz);
    if (sz > 0.0) {
      float patchy = 0.55 + 0.9 * textureLod(uFlatTex, (p.xz + uWindOffset.xz * 2.0) / 900.0 + 0.4, 0.0).b;
      spray = sz * patchy * exp(-h / SPRAY_H) * (SPRAY_EXT / FOG_EXT.g) * uSprayScale;   // FOG_EXT.g: 550 nm
    }
  }
  float fd = f * (e1 * w + e2) + spray;
  dDens = fd - (e1 + e2);
  // The spray band is narrow, so its column along the sun path is about
  // half that of an infinite layer.
  dColumn = (f - 1.0) * (e1 * FOG_H + hazeMixedColumn(h)) + 0.5 * spray * SPRAY_H;
  return fd;
}

// --- Ground below the horizon (the sky cube's lower half, and any pixel
// beyond the scene geometry) -------------------------------------------------

vec3 ambientAt(int texel) { return texelFetch(uAmbientTex, ivec2(texel, 0), 0).rgb; }

#define LAND_ALBEDO 0.16
#define SEA_SLOPE 0.14        // rms wave slope spreading the sun glitter

// The sea mirrors the sky with grazing-angle Fresnel (20-60% near the
// horizon) and spreads the sun into a glitter path; land is a dull Lambertian
// surface. This is the light that bounces off the western sea onto the
// beach and the bluff faces.
vec3 groundRadiance(vec3 p, vec3 rd) {
  vec3 up = upAt(p);
  float mu = max(-dot(rd, up), 0.01);
  vec3 E = ambientAt(3);                      // sky + sun on the sea surface
  float mus = dot(up, uSunDir);
  vec3 sunE = uKeyE * sunTransmittance(0.0, mus) * cloudShadow(p);
  // Sea
  vec3 r = reflect(rd, up);
  float F = 0.02 + 0.98 * pow(1.0 - mu, 5.0);
  vec3 Lsky = clearSkyAll(0.0, r, 12);
  vec3 hv = normalize(uSunDir - rd);
  float ch = max(dot(hv, up), 1e-3), ch2 = ch * ch;
  float D = exp(-(1.0 - ch2) / (ch2 * SEA_SLOPE * SEA_SLOPE)) / (PI * SEA_SLOPE * SEA_SLOPE * ch2 * ch2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(hv, uSunDir), 0.0), 5.0);
  vec3 Lglint = sunE * Fh * D / (4.0 * mu) * step(0.0, mus);
  vec3 Lsea = F * Lsky + Lglint + (1.0 - F) * 0.012 * E / PI;
  vec3 Lland = LAND_ALBEDO * (E - uKeyE * sunTransmittance(0.0, mus) * max(mus, 0.0) + sunE * max(mus, 0.0)) / PI;
  return mix(Lsea, Lland, landFactor(p.xz));
}

// --- Clouds ----------------------------------------------------------------------


// March bank i along the ray. Returns radiance (cloud only, no air), the
// transmittance and the transmittance-weighted depth.
// Adaptive steps: coarse (3x) through empty air; on the first density, back
// up one coarse step and continue fine until several empty fine steps. The
// fine step grows with distance (about 24 m at 8 km), so a
// dense edge is never resolved by a single jittered step.
void marchBank(int i, vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
               out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  vec4 B = uBankB[i];
  float cu = uBankCumulus[i];
  vec2 sh = shellInterval(hc, mu, B.z - mix(50.0, 160.0, cu), B.w + 140.0);
  vec2 cy = bankInterval(i, ro, rd);
  float t0 = max(max(sh.x, cy.x), 0.0), t1 = min(min(sh.y, cy.y), tEnd);
  if (!(t1 > t0)) return;
  float dtFine = clamp(t0 * 0.003, 12.0, 90.0);
  dtFine = max(dtFine, (t1 - t0) / float(CLOUD_STEPS * 2));
  float dtCoarse = dtFine * 3.0;
  float cosT = dot(rd, uSunDir);
  float detail = smoothstep(45000.0, 20000.0, t0);
  vec3 Eup = ambientAt(1);
  vec3 Lground = ambientAt(3) * GROUND_ALBEDO / PI;
  float wsum = 0.0, dsum = 0.0;
  float t = t0 + jit * dtCoarse;
  float tSafe = t0;   // the fine march has verified the ray empty up to here
  bool fine = false;
  int empty = 0;
  for (int k = 0; k < CLOUD_STEPS; k++) {
    if (t > t1) break;
    vec3 p = ro + rd * t;
    float h = altitudeOf(p);
    // Coarse steps test a dilated probe of the density, so thin features
    // (wisps, grazed tops) are never stepped over; they would come and go
    // with the jitter, pixel by pixel.
    float dens = bankDensity(i, p, h, fine ? detail : -1.0);
    if (!fine) {
      if (dens >= 0.003) { fine = true; empty = 0; t = max(tSafe, t - dtCoarse + jit * dtFine); }
      else t += dtCoarse;
      continue;
    }
    if (dens < 0.003) {
      t += dtFine;
      if (++empty > 4) { fine = false; tSafe = t; }
      continue;
    }
    empty = 0;
    float dt = dtFine;
    float sigT = dens * CLOUD_EXT;
    // Light march toward the sun with doubling steps (about 2 km).
    // Cumulus: five steps from 30 m (~0.9 km), dense near the surface so
    // lobes shade as rounded volumes; their hollows darken mostly through
    // the occluded ambient below.
    float od = 0.0, seg = cu > 0.5 ? 30.0 : 35.0, lt = 0.0;
    int nl = cu > 0.5 ? min(5, LIGHT_STEPS) : LIGHT_STEPS;
    for (int m = 0; m < LIGHT_STEPS; m++) {
      if (m >= nl) break;
      vec3 lp = p + uSunDir * (lt + 0.5 * seg);
      od += bankDensity(i, lp, altitudeOf(lp), 0.0) * seg;
      lt += seg; seg *= 2.0;
    }
    float tau = od * CLOUD_EXT;
    vec3 sunE = uKeyE * sunTransmittance(h, dot(upAt(p), uSunDir));
    // Multiple scattering octaves (Wrenninge 2013).
    float ph = 0.0, a = 1.0, b = 1.0, c = 1.0;
    // a falls fast so the high orders diffuse through thick cloud: the glow
    // of thin, backlit stratus.
    // Cumulus keep more contrast: their higher orders penetrate less.
    float aStep = mix(0.3, 0.5, cu);
    for (int o = 0; o < 4; o++) { ph += b * phaseCloud(cosT, c) * exp(-a * tau); a *= aStep; b *= 0.6; c *= 0.6; }
    // Powder (cumulus): just inside a lobe's edge the in-scattered light has
    // not built up yet, darkening the lobes' rims seen away from the sun.
    ph *= mix(1.0, 1.0 - exp(-sigT * 160.0), cu * 0.45 * (0.5 - 0.5 * cosT));
    float hf = sat((h - B.z) / (B.w - B.z));
    vec3 amb = 0.5 * Eup / PI * mix(0.6, 1.0, hf) + 0.5 * Lground * mix(1.0, 0.3, hf);
    // Inside dense cumulus the sky light is occluded: the hollows and shaded
    // sides go dark blue-grey against the sunlit lobes.
    amb *= mix(1.0, 0.25 + 0.75 * exp(-sigT * 300.0), cu);
    vec3 S = sigT * CLOUD_ALBEDO * (sunE * ph + amb);
    float st = exp(-sigT * dt);
    Lc += Tc * (S - S * st) / sigT;
    float dT = Tc * (1.0 - st);
    dsum += dT * t; wsum += dT;
    Tc *= st;
    if (Tc < 0.004) { Tc = 0.0; break; }
    t += dt;
  }
  if (wsum > 0.0) Dc = dsum / wsum;
}

void marchCirrus(vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
                 out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  if (hitsGround(hc, mu)) return;
  vec2 sh = shellInterval(hc, mu, CI_BASE, CI_TOP);
  float t0 = max(sh.x, 0.0), t1 = min(sh.y, tEnd);
  if (!(t1 > t0)) return;
  // A thin ice sheet: one density sample where the ray crosses mid-shell,
  // times the path length through the shell.
  float hmid = 0.5 * (CI_BASE + CI_TOP);
  float tm = hc < hmid ? distToShell(hc, mu, hmid, true) : 0.5 * (t0 + t1);
  tm = clamp(tm, t0, t1);
  vec3 pm = ro + rd * tm;
  vec3 upm = upAt(pm);
  float foot = tm * uPixelAngle / max(abs(dot(rd, upm)), 0.04);
  float od = cirrusDensity(pm.xz, foot, true) * CI_EXT * (t1 - t0);
  Tc = exp(-od);
  float hm = altitudeOf(pm);
  vec3 sunE = uKeyE * sunTransmittance(hm, dot(upm, uSunDir));
  vec3 amb = 0.5 * ambientAt(2) / PI;
  Lc = (1.0 - Tc) * 0.97 * (sunE * phaseCirrus(dot(rd, uSunDir)) + amb);
  Dc = tm;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  vec3 ro = uCamPos;
  float tSurf = -1.0;
  vec3 scene = vec3(0.0);
#ifndef SKY_CUBE
  float dz = texture(tDepth, vUv).r;
  if (dz < 1.0) {
    float viewZ = (uNear * uFar) / ((uFar - uNear) * dz - uFar);
    tSurf = viewZ / vdir.z;
    scene = texture(tColor, vUv).rgb;
  }
#endif
  float jit = ign(gl_FragCoord.xy);
  float hc = altitudeOf(ro);
  vec3 upc = upAt(ro);
  float mu = dot(rd, upc);
  bool gnd = hitsGround(hc, mu);
  float tEnd = gnd ? distToGround(hc, mu) : distToTop(hc, mu);
  if (tSurf > 0.0) tEnd = min(tEnd, tSurf);

  // Clouds: three banks and the cirrus, composited by depth in the air march.
  vec3 cL[NUM_BANKS + 1];
  float cT[NUM_BANKS + 1], cD[NUM_BANKS + 1];
  // The cloud march takes white-noise jitter: IGN's diagonal structure
  // shows as a regular stipple inside dense clouds at telephoto zoom.
  uvec2 pq = uvec2(gl_FragCoord.xy);
  uint hj = pq.x * 0x8da6b343u ^ pq.y * 0xd8163841u;
  hj = (hj ^ (hj >> 13u)) * 0x85ebca6bu; hj ^= hj >> 16u;
  float jitC = float(hj) * (1.0 / 4294967296.0);
  for (int i = 0; i < NUM_BANKS; i++) marchBank(i, ro, rd, hc, mu, tEnd, jitC, cL[i], cT[i], cD[i]);
  marchCirrus(ro, rd, hc, mu, tEnd, jit, cL[NUM_BANKS], cT[NUM_BANKS], cD[NUM_BANKS]);

  float cosT = dot(rd, uSunDir);
  float pR = phaseRayleigh(cosT), pM = phaseCS(cosT, MIE_G), pF = phaseFog(cosT);
#ifdef NIGHT
  // Twilight: the sun below the horizon still lights the upper air while the
  // Moon is the key light (no cloud shadows on it).
  float cosTw = dot(rd, uTwi.xyz);
  float pRt = phaseRayleigh(cosTw), pMt = phaseCS(cosTw, MIE_G), pFt = phaseFog(cosTw);
#endif
  // Artistic shaft gain, zero toward the sun where the rays are strong. It
  // acts on contrast only: the near segment's aerosol and haze single
  // scattering is accumulated with (Ls) and without (Lu) cloud shadows, and
  // the shadowed fraction r = Ls/Lu is deepened to r^(1+gain). Fully lit air
  // keeps its physical brightness.
  // It stands for faint shafts seen against the sky (the anticrepuscular
  // rays overhead and over the hills), so it also fades for views that look
  // down through the haze onto the land or sea (from 1 to ~14 deg below the
  // horizon): from altitude, r^(1+gain) stripped the in-scatter behind every
  // cloud-shadow sheet and turned the sun bank's shadow into a black wall.
  float shaftGain = uShaftGain * smoothstep(0.7, 0.0, cosT) * smoothstep(-0.25, -0.02, mu);
  vec3 L = vec3(0.0), T = vec3(1.0);
  vec3 Ls = vec3(0.0), Lu = vec3(0.0);
  float vis = 1.0;
  // Near segment: the air where cloud shadows show (below SHAFT_TOP, at
  // most NEAR_DIST away), finely stepped with cloud shadows. Far segment:
  // the rest of the path, coarsely and unshadowed; jittered binary shadow
  // samples there would only add noise.
  float tLow = mu > 0.0 ? distToShell(hc, mu, max(SHAFT_TOP, hc + 500.0), true) : NEAR_DIST;
  float tNear = min(tEnd, min(max(tLow, 500.0), NEAR_DIST));
  bool hasFar = tEnd > tNear * 1.001;
  for (int i = 0; i < NEAR_STEPS + FAR_STEPS; i++) {
    float ta, tb;
    bool near = i < NEAR_STEPS;
    if (near) {
      // Power 1.6: dense near the eye without starving the far end.
      float u0 = float(i) / float(NEAR_STEPS), u1 = float(i + 1) / float(NEAR_STEPS);
      ta = tNear * pow(u0, 1.6); tb = tNear * pow(u1, 1.6);
    } else {
      if (!hasFar) break;
      float u0 = float(i - NEAR_STEPS) / float(FAR_STEPS), u1 = float(i - NEAR_STEPS + 1) / float(FAR_STEPS);
      float k = tEnd / tNear;
      ta = tNear * pow(k, u0); tb = tNear * pow(k, u1);
    }
    // Jitter the near samples (shafts, haze wisps); the smooth far field
    // takes midpoints, whose positions vary smoothly with the ray length.
    float dt = tb - ta, t = mix(ta, tb, near ? jit : 0.5);
    // Clouds whose depth falls in this step: add their light, and weight the
    // step's in-scatter by the visibility averaged over the step (the part
    // in front of the cloud is unoccluded).
    float visStep = vis;
    for (int k = 0; k <= NUM_BANKS; k++) {
      if (cD[k] <= tb) {
        float f = sat((cD[k] - ta) / dt);
        L += T * vis * cL[k];
        visStep -= vis * (1.0 - f) * (1.0 - cT[k]);
        vis *= cT[k];
        cD[k] = 1e30;
      }
    }
    vec3 p = ro + rd * t;
    float h = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), uSunDir);
    Medium m = airMedium(h);
    // The local haze replaces airMedium's reference haze, in the medium and
    // (plane-parallel, the layer being thin) along the sun path.
    float dDens, dColumn;
    float fd = fogDensity(p, h, near ? 1.0 : 0.0, dDens, dColumn);
    vec3 sF = FOG_SCA * fd;
    vec3 ext = m.ext + FOG_EXT * dDens;
    vec3 Tsun = sunTransmittance(h, mus) * exp(-FOG_EXT * dColumn / max(mus, 0.035));
    // Cloud shadow averaged over four stratified taps in the step: view rays
    // toward the sun run along the shaft sheets, and a single jittered tap
    // lands in a lit or a dark lane pixel by pixel.
    float shadow = 1.0;
    if (near) {
      shadow = 0.0;
      for (int q = 0; q < 4; q++) shadow += cloudShadow(ro + rd * mix(ta, tb, (float(q) + jit) * 0.25));
      shadow *= 0.25;
    }
    vec3 sca = m.sR + vec3(m.sM) + sF;
    vec3 Saer = uKeyE * Tsun * (m.sM * pM + sF * pF);   // aerosol + haze single scattering, unshadowed
    vec3 S = uKeyE * (Tsun * shadow * m.sR * pR + msLookup(h, mus) * sca * mix(0.6, 1.0, shadow));
#ifdef NIGHT
    if (uTwi.w > 0.0) {
      float mut = dot(upAt(p), uTwi.xyz);
      vec3 Tt = sunTransmittance(h, mut) * exp(-FOG_EXT * dColumn / max(mut, 0.035));
      S += uTwi.w * (Tt * (m.sR * pRt + m.sM * pMt + sF * pFt) + msLookup(h, mut) * sca);
    }
#endif
    vec3 st = exp(-ext * dt);
    vec3 w = T * visStep * (1.0 - st) / ext;
    L += w * S;
    if (near) { Ls += w * Saer * shadow; Lu += w * Saer; }
    else L += w * Saer;
    T *= st;
  }
  for (int k = 0; k <= NUM_BANKS; k++) {
    if (cD[k] < 1e29) { L += T * vis * cL[k]; vis *= cT[k]; }
  }

  vec3 bg = scene;
  if (tSurf <= 0.0) {
    if (gnd) bg = groundRadiance(ro + rd * tEnd, rd);
    else {
      // Only open sky gets the Moon and the stars, so terrain occludes them
      // per pixel; the air and clouds in front dim and redden them through T
      // and vis below.
      bg = moonRadiance(rd, uPixelAngle);
#ifndef SKY_CUBE
      float shown = uMoonMean * uPre * dot(T, vec3(0.2126, 0.7152, 0.0722)) * vis * uExposure;
      bg *= min(1.0, MOON_DISPLAY_MAX / max(shown, 1e-9));
#endif
#ifdef NIGHT
#ifdef SKY_CUBE
      bg += nightSky(rd, uPixelAngle, 0.0);
#else
      bg += nightSky(rd, uPixelAngle, 1.0);
#endif
#endif
      bg *= uPre;
    }
#ifndef SKY_CUBE
    if (!gnd && uKeyIsSun > 0.5) {
      // Sun disc with limb darkening (u = 0.6), normalised so it delivers SUN_E.
      float ang = length(cross(rd, uSunDir));
      if (cosT > 0.0 && ang < SUN_RADIUS * 1.5) {
        float x = ang / SUN_RADIUS;
        float cover = sat((1.0 - x) * SUN_RADIUS / uPixelAngle + 0.5);
        float limb = 1.0 - 0.6 * (1.0 - safeSqrt(1.0 - min(x * x, 1.0)));
        // The true disc radiance (~3.7e5 before the air) is capped so the
        // bloom downstream gets a glare of sensible size; still >1000x sky.
        bg = vec3(min(SUN_E / (PI * SUN_RADIUS * SUN_RADIUS * 0.8), SUN_DISC_MAX) * uPre * limb * cover);
      }
    }
#endif
  }
  vec3 r = Ls / max(Lu, vec3(1e-9));
  L += Lu * pow(clamp(r, 0.0, 1.0), vec3(1.0 + shaftGain));
  vec3 col = L + T * vis * bg;
  gl_FragColor = vec4(min(col, vec3(60000.0)), 1.0);
}`});import*as he from"./vendor/three-0.187.0/three.module.js";function nx(t){if(t>=Cr[0][0])return Cr[0][1];for(let e=1;e<Cr.length;e++){let[a,o]=Cr[e],[s,r]=Cr[e-1];if(t>=a)return 10**he.MathUtils.lerp(Math.log10(o),Math.log10(r),(t-a)/(s-a))}return Nu}var Hu,Mr,Du,zu,Jg,ex,li,Pu,tx,ax,Cr,Nu,ox,sx,rx,ix,lx,cx,ci,Wu=Y(()=>{Mt();Or();kt();ho();mu();xu();oi();Fu();ii();Hu={high:{near:64,far:12,cloud:128,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:4,cube:256,cubeNear:16,cubeFar:8,cubeCloud:64},reference:{near:512,far:256,cloud:256,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:1,cube:64,cubeNear:64,cubeFar:32,cubeCloud:64},low:{near:32,far:8,cloud:64,light:4,shadowW:512,shadowH:256,shadowSteps:24,shadowStrips:2,cube:128,cubeNear:10,cubeFar:6,cubeCloud:40}},Mr=24e3,Du=-2600,zu=4200,Jg=24e3,ex=8,li=Math.PI/180,Pu=-4,tx=2,ax=-20,Cr=[[5,9e3],[2,2400],[0,730],[-1,400],[-2,220],[-3,100],[-4,40],[-5,15],[-6,3.4],[-7,1.2],[-8,.42],[-9,.14],[-10,.05],[-11,.018],[-12,.008],[-14,.002],[-16,8e-4],[-18,5e-4]],Nu=5e-4,ox=400,sx=1e6,rx=128e3/St.SUN_ILLUMINANCE;ix=12e3,lx=8,cx=(()=>{let t=Ja.getTime(),e=t+3*36e5;for(let a=0;a<40;a++){let o=.5*(t+e);Js(new Date(o),Wa.lat,Wa.lon).elevation>0?t=o:e=o}return Js(new Date(t),Wa.lat,Wa.lon).azimuth})(),ci=class{constructor(e,{quality:a="high"}={}){this.q=Hu[a]||Hu.high;let o=this.q;this.luts=pu(e),this.noise=gu(e);let s=Ua.length;this.common={uSunDir:N.uSunDir,uTransLUT:{value:this.luts.trans.texture},uMsLUT:{value:this.luts.ms.texture},uShapeTex:{value:this.noise.shape.texture},uDetailTex:{value:this.noise.detail.texture},uFlatTex:{value:this.noise.flat.texture},uBankA:{value:Array.from({length:s},()=>new he.Vector4)},uBankB:{value:Array.from({length:s},()=>new he.Vector4)},uBankC:{value:Array.from({length:s},()=>new he.Vector4)},uBankD:{value:Array.from({length:s},()=>new he.Vector4)},uBankFlat:{value:Ua.map(i=>i.flat)},uBankRagged:{value:Ua.map(i=>i.ragged)},uBankCumulus:{value:Ua.map(i=>i.type==="cumulus"?1:0)},uBankPuff:{value:Ua.map(()=>0)},uHighSun:{value:0},uBankE:{value:Array.from({length:s},()=>new he.Vector4)},uSunEdgeA:{value:new he.Vector4},uSunEdgeB:{value:new he.Vector4},uWindOffset:{value:new he.Vector3},uCirrusOffset:{value:new he.Vector2},uCiA:{value:jo.map(()=>new he.Vector4)},uCiB:{value:jo.map(()=>new he.Vector4)},uCiC:{value:jo.map(()=>new he.Vector4)},uCiLook:{value:jo.map(i=>i.look)},uCloudBreath:{value:0},uKeyE:{value:new he.Vector3},uTwi:{value:new he.Vector4},uPre:N.uPreExposure,uHazeScale:{value:1},uSprayScale:{value:1}},this._u10=qe.U10_DEFAULT,this._motion={t0:0,low:[0,0],ci:[0,0],evo:0},this._updateClouds(0),this.ambientRT=new he.WebGLRenderTarget(4,1,{type:he.FloatType,depthBuffer:!1,minFilter:he.NearestFilter,magFilter:he.NearestFilter,generateMipmaps:!1}),this.ambientPass=new Da(Cu,{...this.common}),this.shadowRT=new he.WebGLRenderTarget(o.shadowW,o.shadowH,{type:he.HalfFloatType,depthBuffer:!1,minFilter:he.LinearFilter,magFilter:he.LinearFilter,wrapS:he.ClampToEdgeWrapping,wrapT:he.ClampToEdgeWrapping,generateMipmaps:!1}),this.shadowPass=new Da(ku,{...this.common,uMapOrigin:{value:new he.Vector3},uMapU:{value:new he.Vector3},uMapV:{value:new he.Vector3},uMapRange:{value:new he.Vector4(-Mr,Mr,Du,zu)},uMapSize:{value:new he.Vector2(o.shadowW,o.shadowH)}},{defines:{SHADOW_STEPS:o.shadowSteps}}),N.uCloudShadowMap.value=this.shadowRT.texture,this._shadowStrip=0,this._shadowDirty=!0,this._shaftGainBase=St.SHAFT_GAIN,this._shaftGain={value:St.SHAFT_GAIN},this._sun=N.uSunDir.value.clone(),this._keyIsSun={value:1},this._night={value:0},this._hiKey=0,Su()||ni(Ja),this._moonTex={value:Tu()},this.moonLoaded=_u(this._moonTex).catch(i=>console.warn("moon texture",i));let r=()=>({...this.common,uCloudShadowMap:N.uCloudShadowMap,uCloudShadowMatrix:N.uCloudShadowMatrix,uHeightMap:N.uHeightMap,uHeightBounds:N.uHeightBounds,uHasHeightMap:{value:0},uAmbientTex:{value:this.ambientRT.texture},tColor:{value:null},tDepth:{value:null},uProjInv:{value:new he.Matrix4},uCamWorld:{value:new he.Matrix4},uCamPos:{value:new he.Vector3},uNear:{value:.3},uFar:{value:6e4},uPixelAngle:{value:.001},uShaftGain:this._shaftGain,uMoonDir:N.uMoonDir,uMoonSunDir:N.uMoonSunDir,uMoonPhase:N.uMoonPhase,uMoonFrame:N.uMoonFrame,uMoonRadiance:N.uMoonRadiance,uMoonMean:N.uMoonMean,uMoonTex:this._moonTex,uKeyIsSun:this._keyIsSun,uExposure:{value:1},uEqFrame:u0}),n=(i,l)=>[0,1].map(h=>new Da(Lu,i,{defines:h?{...l,NIGHT:1}:l}));this._composites=n(r(),{NEAR_STEPS:o.near,FAR_STEPS:o.far,CLOUD_STEPS:o.cloud,LIGHT_STEPS:o.light}),this._skyPasses=n(r(),{SKY_CUBE:1,NEAR_STEPS:o.cubeNear,FAR_STEPS:o.cubeFar,CLOUD_STEPS:o.cubeCloud,LIGHT_STEPS:4}),this.cubeRT=new he.WebGLCubeRenderTarget(o.cube,{type:he.HalfFloatType,generateMipmaps:!0,minFilter:he.LinearMipmapLinearFilter,magFilter:he.LinearFilter}),this.cubeCam=new he.CubeCamera(1,10,this.cubeRT),this.cubeCam.coordinateSystem=e.coordinateSystem,this.cubeCam.updateCoordinateSystem(),this.cubePos=new he.Vector3,this.pmrem=new he.PMREMGenerator(e),this.pmremRT=null,this._cubeFrame=0,this._cubeInit=!1,N.uSkyCube.value=this.cubeRT.texture,this.setSun(N.uSunDir.value)}get envMap(){return this.pmremRT?this.pmremRT.texture:null}get composite(){return this._composites[this._night.value]}get skyPass(){return this._skyPasses[this._night.value]}programs(){return[...this._composites,...this._skyPasses].map(e=>[e.mesh,e.camera,null])}get shaftGain(){return this._shaftGainBase}set shaftGain(e){this._shaftGainBase=e,this._applyShaftGain()}_applyShaftGain(){this._shaftGain.value=this._shaftGainBase*(1+($o.shaftGain-1)*this._hiKey)}setSun(e,{progressive:a=!1}={}){e&&this._sun.copy(e).normalize();let o=this._sun,s=N.uMoonDir.value,r=Math.asin(he.MathUtils.clamp(o.y,-1,1))/li,n=Math.asin(he.MathUtils.clamp(s.y,-1,1))/li,i=r>Pu,l=N.uSunDir.value.copy(i?o:s).normalize(),h=i?1:he.MathUtils.smoothstep(Pu-r,0,tx),c=f0()*h,d=i?[St.SUN_ILLUMINANCE,St.SUN_ILLUMINANCE,St.SUN_ILLUMINANCE]:bu.map(P=>P*c),f=Eu(),u=1;if(f){let P=((f.getTime()/36e5+Wa.lon/15)%24+24)%24,Z=he.MathUtils.smoothstep,B=P>=22?Z(P,22,30):P<6?Z(P+24,22,30):P<8.5?1:1-Z(P,8.5,11.5);u=1+St.MORNING_HAZE*B}let p=this._loading();u*=p.haze,this.common.uHazeScale.value=u,this.common.uSprayScale.value=p.spray;let m=el(0,l.y,1.3*u),v=n>0?el(0,s.y,1.3*u)[1]:0,x=nx(r)+f0()*rx*v*Math.max(s.y,0)+Nu,g=he.MathUtils.clamp(ox/x,1,sx);N.uPreExposure.value=g,N.uSunColor.value.setRGB(d[0]*m[0]*g,d[1]*m[1]*g,d[2]*m[2]*g),this.common.uKeyE.value.set(d[0]*g,d[1]*g,d[2]*g);let b=!i&&r>ax?St.SUN_ILLUMINANCE*g:0;this.common.uTwi.value.set(o.x,o.y,o.z,b),this._keyIsSun.value=i?1:0,this._night.value=r<1?1:0,this._mapU=new he.Vector3().crossVectors(l,new he.Vector3(0,1,0)),this._mapU.lengthSq()<1e-8&&this._mapU.set(1,0,0),this._mapU.normalize(),this._mapV=new he.Vector3().crossVectors(this._mapU,l).normalize();let S=fn,w=(Math.atan2(o.x,-o.z)/li+360)%360,y=r>0&&w>=180,T=(y?w:cx)*li,E=!y&&r>0?ix*he.MathUtils.smoothstep(r,0,lx):0,_=Math.cos(T),R=Math.sin(T);this.common.uSunEdgeA.value.set($t.x,$t.z,_*S.side,R*S.side),this.common.uSunEdgeB.value.set(S.offset-E,S.ragged,0,S.width);let L=he.MathUtils.smoothstep(r,$o.el0,$o.el1);this.common.uHighSun.value=L;let H=i?r:n;this._hiKey=he.MathUtils.smoothstep(H,$o.el0,$o.el1);let W=Jg*Math.max(l.y,0)*this._hiKey;this.shadowPass.uniforms.uMapRange.value.z=Du-W,this.shadowPass.uniforms.uMapRange.value.w=zu+W,Ua.forEach((P,Z)=>{this.common.uBankPuff.value[Z]=P.type==="cumulus"?0:L*(P.puff??1)}),this._applyShaftGain();let U=this._sunChanged&&!this._cubeKeep;this._cubeKeep=a&&this._cubeInit&&!U&&this._keyWasSun===i,this._keyWasSun=i,this._sunChanged=!0,this._shadowDirty=!0}get windSpeed(){return this._u10}setWindSpeed(e){let a=Math.max(0,Number(e)||0);if(a===this._u10)return;let o=N.uTime.value,s=this._motion,r=this._rates();s.low=[s.low[0]+r.low[0]*(o-s.t0),s.low[1]+r.low[1]*(o-s.t0)],s.ci=[s.ci[0]+r.ci[0]*(o-s.t0),s.ci[1]+r.ci[1]*(o-s.t0)],s.evo+=r.evo*(o-s.t0),s.t0=o,this._u10=a,this._updateClouds(o),this.setSun(null,{progressive:!0})}_rates(){let e=this._u10/qe.U10_DEFAULT,[a,o]=un(qe.WIND),[s,r]=un(qe.CI_WIND),n=1+qe.CI_COUPLING*(e-1),[i,l]=qe.EVOLVE_WIND_RANGE;return{low:[a*e,o*e],ci:[s*n,r*n],evo:he.MathUtils.clamp(1+qe.EVOLVE_WIND*(e-1),i,l)}}_loading(){let e=this._u10-qe.U10_DEFAULT,[a,o]=St.WIND_LOADING_RANGE;return{haze:he.MathUtils.clamp(1+St.HAZE_WIND*e,a,o),spray:he.MathUtils.clamp(1+St.SPRAY_WIND*e,a,o)}}_updateClouds(e){let a=this.common,o=this._motion,s=this._rates(),r=e-o.t0,n=o.low[0]+s.low[0]*r,i=o.low[1]+s.low[1]*r,l=o.evo+s.evo*r;a.uWindOffset.value.set(n,0,i);let[h,c]=un(qe.CI_WIND);a.uCirrusOffset.value.set(o.ci[0]+s.ci[0]*r,o.ci[1]+s.ci[1]*r),a.uCloudBreath.value=2*Math.PI*e/qe.BREATH_PERIOD%(2*Math.PI*10);let d=Math.PI/180,f=Math.hypot(h,c),u=qe.CI_SWAY*Math.sin(2*Math.PI*e/qe.CI_SWAY_PERIOD)/f;jo.forEach((p,m)=>{a.uCiA.value[m].set(Math.sin(p.az*d)*p.dist+h*u,-Math.cos(p.az*d)*p.dist+c*u,p.len,p.wid),a.uCiB.value[m].set(Math.sin(p.angle*d),-Math.cos(p.angle*d),p.density,p.hook),a.uCiC.value[m].set(p.bend,p.seg,p.veil,p.bars*(1-a.uHighSun.value))}),Ua.forEach((p,m)=>{let v=p.angle*d,x=p.roll*d,g=Math.sin(x),b=-Math.cos(x),S=p.sway*Math.sin(2*Math.PI*e/p.swayPeriod+m),w=n,y=i;if(p.type!=="cumulus"&&p.rolls>0){let T=n*g+i*b;w=g*T,y=b*T}a.uBankA.value[m].set(p.cx-b*S,p.cz+g*S,p.len,p.wid),a.uBankB.value[m].set(Math.sin(v),-Math.cos(v),p.base,p.top),a.uBankC.value[m].set(p.coverage*(1+($o.cover-1)*a.uBankPuff.value[m]),p.density,p.scale,p.seed),a.uBankD.value[m].set(g,b,p.stretch,p.rolls),a.uBankE.value[m].set(-w,-y,qe.EVOLVE*p.boil*l,p.phase??0)}),a.uSunEdgeB.value.z=fn.boil*qe.BOIL*e}_placeShadowMap(e){let a=this.q,o=this.shadowPass.uniforms.uMapRange.value,s=2*Mr/a.shadowW,r=(o.w-o.z)/a.shadowH,n=e.position,i=new he.Vector3(n.x,0,n.z),l=Math.round(i.dot(this._mapU)/s)*s,h=Math.round(i.dot(this._mapV)/r)*r,c=N.uSunDir.value,d=i.dot(c),f=new he.Vector3().addScaledVector(this._mapU,l).addScaledVector(this._mapV,h).addScaledVector(c,d);this._mapCentre=i;let u=this.shadowPass.uniforms;u.uMapOrigin.value.copy(f),u.uMapU.value.copy(this._mapU),u.uMapV.value.copy(this._mapV);let p=1/(2*Mr),m=1/(o.w-o.z),v=this._mapU,x=this._mapV,g=-f.dot(v)*p+.5,b=(-f.dot(x)-o.z)*m;N.uCloudShadowMatrix.value.set(v.x*p,v.y*p,v.z*p,g,x.x*m,x.y*m,x.z*m,b,0,0,0,0,0,0,0,1)}update(e,a,o){let s=N.uTime.value;this._updateClouds(s),this._sunChanged&&(this.ambientPass.render(e,this.ambientRT),this._sunChanged=!1,this._cubeKeep||(this._cubeInit=!1),this._cubeKeep=!1);let r=this.q;if((!this._mapCentre||Math.hypot(a.position.x-this._mapCentre.x,a.position.z-this._mapCentre.z)>Mr*.25)&&(this._shadowDirty=!0),this._shadowDirty)this._placeShadowMap(a),this._renderShadow(e,0,r.shadowH),this._shadowDirty=!1,this._shadowStrip=0;else{let n=Math.ceil(r.shadowH/r.shadowStrips),i=this._shadowStrip*n;this._renderShadow(e,i,Math.min(n,r.shadowH-i)),this._shadowStrip=(this._shadowStrip+1)%r.shadowStrips}if(this._cubeInit){let n=this._cubeFrame++%ex;n===0&&this.cubePos.copy(a.position),n<6&&this._renderCubeFace(e,n),n===6&&this._updatePMREM()}else{this.cubePos.copy(a.position);for(let n=0;n<6;n++)this._renderCubeFace(e,n);this._updatePMREM(),this._cubeInit=!0,this._cubeFrame=0}}_renderShadow(e,a,o){let s=this.shadowRT;s.scissor.set(0,a,s.width,o),s.scissorTest=!0,this.shadowPass.render(e,s),s.scissorTest=!1}_renderCubeFace(e,a){let o=this.cubeCam.children[a];this.cubeCam.position.set(0,0,0),this.cubeCam.updateMatrixWorld(!0);let s=this.skyPass.uniforms;s.uProjInv.value.copy(o.projectionMatrixInverse),s.uCamWorld.value.copy(o.matrixWorld),s.uCamPos.value.copy(this.cubePos),s.uPixelAngle.value=Math.PI/2/this.q.cube,s.uHasHeightMap.value=N.uHeightMap.value?1:0;let r=this.cubeRT.texture;r.mipmapsAutoUpdate=a===5,this.skyPass.render(e,this.cubeRT,a),r.mipmapsAutoUpdate=!0}_updatePMREM(){this.pmremRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.pmremRT)}render(e,a,o,s,r){let n=this.composite.uniforms;s.updateMatrixWorld(),n.tColor.value=a,n.tDepth.value=o,n.uProjInv.value.copy(s.projectionMatrixInverse),n.uCamWorld.value.copy(s.matrixWorld),n.uCamPos.value.setFromMatrixPosition(s.matrixWorld),n.uNear.value=s.near,n.uFar.value=s.far;let i=e.getDrawingBufferSize(new he.Vector2),l=r?r.height:i.y;n.uPixelAngle.value=s.fov*Math.PI/180/l,n.uHasHeightMap.value=N.uHeightMap.value?1:0,n.uExposure.value=e.toneMappingExposure,this.composite.render(e,r)}dispose(){for(let e of[this.luts.trans,this.luts.ms,this.noise.shape,this.noise.detail,this.noise.flat,this.ambientRT,this.shadowRT,this.cubeRT,this.pmremRT])e?.dispose();this._moonTex.value?.dispose();for(let e of[this.ambientPass,this.shadowPass,...this._composites,...this._skyPasses])e.dispose();this.pmrem.dispose()}}});import*as Ue from"./vendor/three-0.187.0/three.module.js";function dx({s0:t,sR:e,R:a}){let o=(e-t)/a,s=[0];for(let r=1;;r++){let n=t/o*(Math.exp(o*r)-1);if(n>=a){s.push(a);break}s.push(n)}return s}function fx(t,{nTheta:e,sectors:a},o){let s=e/a,r=s+1,n=o.length,i=new Float32Array(r*n*3),l=new Float32Array(r*n),h=2*Math.PI/e;for(let x=0;x<r;x++){let g=(t*s+x)*h,b=Math.cos(g),S=Math.sin(g);for(let w=0;w<n;w++){let y=o[w],T=x*n+w;i[T*3]=b*y,i[T*3+2]=S*y;let E=w<n-1?o[w+1]-y:y-o[w-1];l[T]=Math.max(E,y*h)}}let c=new Uint32Array((r-1)*(n-1)*6),d=0;for(let x=0;x<r-1;x++)for(let g=0;g<n-1;g++){let b=x*n+g,S=b+1,w=b+n,y=w+1;c[d++]=b,c[d++]=w,c[d++]=S,c[d++]=S,c[d++]=w,c[d++]=y}let f=new Ue.BufferGeometry;f.setAttribute("position",new Ue.BufferAttribute(i,3)),f.setAttribute("aSpacing",new Ue.BufferAttribute(l,1)),f.setIndex(new Ue.BufferAttribute(c,1));let u=o[n-1],p=(t+.5)*s*h,m=new Ue.Vector3(Math.cos(p)*u*.5,0,Math.sin(p)*u*.5),v=0;for(let x=0;x<r*n;x++)v=Math.max(v,Math.hypot(i[x*3]-m.x,i[x*3+2]-m.z));return f.boundingSphere=new Ue.Sphere(m,Math.hypot(v,5)),f}function Bu({terrain:t,quality:e="high"}={}){let a=Gu[e]||Gu.high;fh(Ss());let o=dx(a),s=a.R,r=a.R-1,n=new Ue.WebGLArrayRenderTarget(kr,kr,3,{type:Ue.FloatType,format:Ue.RGBAFormat,minFilter:Ue.NearestFilter,magFilter:Ue.NearestFilter,generateMipmaps:!1,depthBuffer:!0}),i={value:0},l=new Ue.Scene,h=new Ue.Mesh(t.mesh.geometry,new Ue.RawShaderMaterial({vertexShader:ux,fragmentShader:px,glslVersion:Ue.GLSL3,uniforms:{uLayer:i}}));h.frustumCulled=!1,l.add(h);let c=kr*cs/2,d=new Ue.OrthographicCamera(-c,c,c,-c,1,5e3);d.up.set(0,0,-1);let f=new Ue.Vector2(NaN,NaN),u={uClip:{value:n.texture},uClipRect:{value:new Ue.Vector4(0,0,cs,kr)},uPatchV:{value:new Ue.Vector4(0,0,0,s)},uSandDebug:{value:0}},p=new Ue.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});p.name="sand-patch",p.onBeforeCompile=S=>{Object.assign(S.uniforms,Et,xa(),vr,nt,es,Ca,u),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
${mx}`).replace("#include <beginnormal_vertex>",vx).replace("#include <begin_vertex>",gx),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
${xx}`).replace("#include <color_fragment>",`#include <color_fragment>
${wx}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = so.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(so.N, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${Yn}
${ba("gSunVis")}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${_n("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Tn("gMirrorW","vWPos","so.N")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",Rn).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${u.uSandDebug.value?bx:""}`),da(S)},p.customProgramCacheKey=()=>`beach-sand-patch-v2${u.uSandDebug.value?"-debug":""}`;let m=new Ue.Group;m.name="sand-patch";let v=[];for(let S=0;S<a.sectors;S++){let w=new Ue.Mesh(fx(S,a,o),p);w.receiveShadow=!0,w.castShadow=!1,w.matrixAutoUpdate=!1,v.push(w),m.add(w)}let x=v.reduce((S,w)=>S+w.geometry.attributes.position.count,0);function g(S,w,y){d.position.set(w,2500,y),d.lookAt(w,0,y),d.updateMatrixWorld();let T=S.getRenderTarget(),E=S.shadowMap.autoUpdate;S.shadowMap.autoUpdate=!1;for(let _=0;_<3;_++)i.value=_,S.setRenderTarget(n,_),S.clear(),S.render(l,d);S.setRenderTarget(T),S.shadowMap.autoUpdate=E,f.set(w,y),u.uClipRect.value.set(w-c,y+c,cs,kr)}let b={object:m,material:p,rings:o.length,vertices:x,radius:r,debug:u.uSandDebug,enabled:!0,invalidate(){f.set(NaN,NaN)},update(S,w){let y=w.position,T=Ve(y.x,y.z),E=b.enabled&&y.y-T<40;if(m.visible=E,nt.uSandPatch.value.w=E?1:0,!E)return;let _=Math.round(y.x/hi)*hi,R=Math.round(y.z/hi)*hi;Math.hypot(_-f.x,R-f.y)<hx||g(S,Math.round(_/cs)*cs,Math.round(R/cs)*cs);for(let L of v)L.position.set(_,T,R),L.updateMatrix();u.uPatchV.value.set(_,T,R,s),nt.uSandPatch.value.set(_,R,r,1)},dispose(){n.dispose(),h.material.dispose();for(let S of v)S.geometry.dispose();p.dispose()}};return b}var Gu,kr,cs,hx,hi,ux,px,mx,vx,gx,xx,wx,bx,Ou=Y(()=>{qa();qt();co();uo();wn();fo();Ps();kt();An();mo();ur();Mn();Fs();Gu={high:{nTheta:512,sectors:16,s0:.02,sR:.3,R:36},low:{nTheta:512,sectors:16,s0:.025,sR:.35,R:26}},kr=384,cs=.25,hx=4,hi=.05;ux=`
precision highp float;
in vec3 position;
in vec3 normal;
in vec4 aGeo0;
in vec4 aGeo1;
in float aShoreT;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out float vY;
out float vT;
out vec4 vG0;
out vec4 vG1;
void main() {
  vN = normal; vY = position.y; vT = aShoreT; vG0 = aGeo0; vG1 = aGeo1;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,px=`
precision highp float;
precision highp int;
uniform int uLayer;
in vec3 vN;
in float vY;
in float vT;
in vec4 vG0;
in vec4 vG1;
layout(location = 0) out vec4 o;
void main() {
  vec3 n = normalize(vN);
  o = uLayer == 0 ? vec4(vY, n.x, n.z, vT) : uLayer == 1 ? vG0 : vG1;
}`,mx=`
#define SAND_VERTEX
attribute float aSpacing;
uniform sampler2DArray uClip;  // layers: height, normal x, z, shore T; aGeo0; aGeo1
uniform vec4 uClipRect;    // west x, south z, texel (m), texels per side
uniform vec4 uPatchV;      // centre x, mesh origin y, centre z, outer radius
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
${yt}
#ifndef C_SAND_DRY
${lt}
#endif
${Zo}
${ln}
vec4 sp_bilin(int layer, ivec2 i, vec2 f) {
  return mix(mix(texelFetch(uClip, ivec3(i, layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 0), layer), 0), f.x),
             mix(texelFetch(uClip, ivec3(i + ivec2(0, 1), layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 1), layer), 0), f.x), f.y);
}
`,vx=`
vec2 spXZ = uPatchV.xz + position.xz;
vec2 spF = clamp(vec2(spXZ.x - uClipRect.x, uClipRect.y - spXZ.y) / uClipRect.z - 0.5, vec2(0.0), vec2(uClipRect.w - 1.001));
ivec2 spI = ivec2(floor(spF));
vec2 spT = spF - floor(spF);
vec4 spC0 = sp_bilin(0, spI, spT);
vec4 spG0 = sp_bilin(1, spI, spT);
vec4 spG1 = sp_bilin(2, spI, spT);
vec3 spNb = normalize(vec3(spC0.y, sqrt(max(1.0 - spC0.y * spC0.y - spC0.z * spC0.z, 0.0)), spC0.z));
vec3 objectNormal = spNb;
`,gx=`
float spR = length(position.xz);
float spRin = uSandPatch.z;
// Relief only on open sand, faded out before the hand-over radius, the
// bluff toe, headland ground and rocks.
float spOwn = smoothstep(-0.45, -0.85, spG0.x) * (1.0 - smoothstep(0.1, 0.2, spG1.x)) * (1.0 - step(0.005, spG1.y));
float spFade = (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * spOwn;
float spH = spFade > 0.001 ? spFade * sandDisplacement(vec3(spXZ.x, spC0.x, spXZ.y), spNb, spG0.x, spG0.w, aSpacing) : 0.0;
// Under the terrain wherever both draw.
float spSink = max(smoothstep(spRin - 0.4, spRin, spR), smoothstep(-0.45, -0.35, spG0.x)) * (0.004 + 0.00015 * spR);
// Stranded foam has real volume here (waves' strandedFoamHeight, 0-3 cm, the
// same lace their bubble clumps sit on); it fades out with the relief.
// Foam only lies within the swash's reach (sandWetness >= 0.5).
float spFoamH = spC0.w > -0.5 && spC0.x < 0.8 && spR < spRin - 0.4
  ? (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * strandedFoamHeight(vec3(spXZ.x, sandSwashGround(vec3(spXZ.x, spC0.x, spXZ.y)), spXZ.y), spC0.w) : 0.0;
float spY = spC0.x + spH + spFoamH - spSink;
vec3 transformed = vec3(position.x, spY - uPatchV.y, position.z);
vWPos = vec3(spXZ.x, spY, spXZ.y);
vWNrm = spNb;
vGeo0 = spG0;
vGeo1 = spG1;
vShoreT = spC0.w;
vBaseY = spC0.x;
`,xx=`
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
uniform int uSandDebug;
${yt}
#ifndef C_SAND_DRY
${lt}
#endif
${wa}
${zo}
${pr}
${Zo}
${Jo}
${xn}
float gSunVis; float gSkyVis; float gMirrorW; float gF0;
`,wx=`
if (vGeo0.x > -0.25 || vGeo1.x > 0.25 || vGeo1.y > 0.02) discard;
vec3 spNg = normalize(vWNrm);
// Same driftwood contact as the terrain: banked sand tilts the base normal
// and the log hides part of the sky. The drift stays shading only: as
// geometry, its 0.25 m map shows as saw-teeth along the logs.
vec2 spContact = contactAt(vWPos.z, vGeo0.w);
vec3 spPb = vec3(vWPos.x, vBaseY, vWPos.z);
// Detail LOD from the undisplaced surface, exactly as the terrain sees it.
float spFoot = max(length(fwidth(spPb)), 1e-4);
vec4 spFoam = sandFoam(vec3(spPb.x, sandSwashGround(spPb), spPb.z), spNg, vShoreT, spFoot);
// The foam's shading follows its displaced surface close up, and the
// footprint-filtered bump further out (as on the terrain).
vec3 spNb = sandBump(spPb, spNg, spContact.y + sandFoamHeight(spFoam));
SandOut so = sandSurfaceD(vWPos, dFdx(spPb.xz), dFdy(spPb.xz), spFoot, spNg, spNb, vBaseY, vGeo0.x, vGeo0.w, vShoreT, spFoam);
diffuseColor.rgb = so.albedo;
{
  // Same light visibility as the terrain's sand.
  float bluffH = vGeo1.w;
  float toeOcc = bluffH / (bluffH + 2.0 * max(-vGeo0.x, 0.0) + 1.0);
  gSkyVis = clamp(terrainSkyVisibility(vWPos) * (1.0 - 0.45 * toeOcc) * (1.0 - spContact.x), 0.0, 1.0);
  float sun = cloudShadow(vWPos);
  if (dot(spNg, uSunDir) > -0.05 && sun > 0.0) sun *= terrainShadow(vWPos, spNg, uSunDir);
  else sun = 0.0;
  // The projected shadows of the logs, kelp and plants (grassShadow.js).
  gSunVis = sun * so.shadow * grassShadowAt(vViewPosition.z, 0.0);
  gMirrorW = so.mirror;
  gF0 = so.f0;
}
`,bx=`
if (uSandDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uSandDebug == 2) gl_FragColor = vec4(so.albedo, 1.0);
if (uSandDebug == 3) gl_FragColor = vec4(so.N * 0.5 + 0.5, 1.0);
if (uSandDebug == 4) gl_FragColor = vec4(so.water, so.mirror, so.wet, 1.0);
if (uSandDebug == 5) gl_FragColor = vec4(vec3(0.5 + so.h * 40.0), 1.0);
if (uSandDebug == 6) gl_FragColor = vec4(mirrorRadiance(vWPos, so.N, so.rough), 1.0);
if (uSandDebug == 7) gl_FragColor = vec4(mirrorRadiance(vWPos, vec3(0.0, 1.0, 0.0), 0.05), 1.0);
`});import*as Ge from"./vendor/three-0.187.0/three.module.js";async function Uu(t){let{canvas:e,quality:a="high",onProgress:o=()=>{},tick:s=Sx,heavy:r=async()=>{},sliceGap:n=0}=t,i=t.width,l=t.height;oc(!!t.canyon);let h=[],c=performance.now(),d="boot",f=q=>{let J=performance.now();h.push([d,Math.round(J-c)]),t.log?.(`${d} done (${Math.round(J-c)} ms); ${q}`),d=q,c=J},u=new Ge.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});u.setPixelRatio(t.pixelRatio??1),u.setSize(i,l,!1),u.shadowMap.enabled=!0,u.shadowMap.type=Ge.PCFShadowMap;let p={toneCurve:di[t.toneCurve]?t.toneCurve:"Neutral",minutesBeforeSunset:t.minutesBeforeSunset??35};u.toneMapping=di[p.toneCurve],u.toneMappingExposure=t.exposure??.5;let m=new Ge.Scene,v=new Ge.PerspectiveCamera(55,i/l,Zs,C0),x=Ja.getTime()+35*6e4,g=new Ge.Vector3,b=q=>{let J=new Date(x-q*6e4),Re=Js(J,Wa.lat,Wa.lon);return $0(Re.elevation,Re.azimuth,g),N.uSunDir.value.copy(g),ni(J),Re};b(p.minutesBeforeSunset);let S=50,w=null,y=-1/0;o("Building the sky\u2026",.02),await s(),await r(),f("sky");let T=new ci(u,{quality:a});T.setSun(g);let E=Vs(n).then(r).then(()=>In(u,{quality:a,names:Object.keys(Do),progressive:t.progressiveBake??!0,between:()=>Vs(n).then(r)})).then(()=>t.log?.("texture sets baked"),q=>console.warn("texture bake",q));o("Shaping the coast\u2026",.08),await s(),f("terrain");let _=lf({quality:a});m.add(_.mesh);let R=Sf();m.add(R),R.traverse(q=>{q.isMesh&&q.castShadow&&_.grass.userData.addContact(q)});let L=uh({quality:a,renderer:u,...t.sandBase?{base:t.sandBase}:{}}).catch(q=>console.warn("sand textures",q));f("driftwood+sand");let H=Bu({terrain:_,quality:a});m.add(H.object),o("Solving wave refraction\u2026",.5),await s(),f("waves+ocean");let W=Ss(),U=zn(W,{quality:a});m.add(U),Ct.update(u);let P=Mf(W,{quality:a});m.add(P);let Z=Gf(W,{quality:a});m.add(Z);let B=Vf(u,W,{quality:a}),j=wh({renderer:u,waveField:W}),se=Kf(u,U,{quality:a});m.add(se.mesh);let ye=new Ge.DirectionalLight(16777215,1);ye.castShadow=!0,ye.shadow.mapSize.set(4096,4096);let ve=ye.shadow.camera;ve.left=-100,ve.right=100,ve.top=100,ve.bottom=-100,ve.near=1,ve.far=3e3,ye.shadow.bias=0,ye.shadow.normalBias=.04,m.add(ye,ye.target);let M=_h(u,{scene:m,terrain:_,waveField:W,quality:a});M.include(R,ye);let z=new Ge.Vector3,C=new Ge.Vector3,V=new Ge.Vector3,I=()=>{let q=N.uSunColor.value,J=Math.max(q.r,q.g,q.b,1e-6);ye.color.setRGB(q.r/J,q.g/J,q.b/J),ye.intensity=J;let Re=(ve.right-ve.left)/ye.shadow.mapSize.x;V.copy(N.uSunDir.value).negate(),z.crossVectors(V,Ge.Object3D.DEFAULT_UP).normalize(),C.crossVectors(z,V);let Ie=v.position,Me=Math.round(Ie.dot(z)/Re)*Re,de=Math.round(Ie.dot(C)/Re)*Re;ye.target.position.copy(z).multiplyScalar(Me).addScaledVector(C,de).addScaledVector(V,Ie.dot(V)),ye.position.copy(ye.target.position).addScaledVector(N.uSunDir.value,1500)};o("Setting up the lens\u2026",.62),f("reflection+post");let O=new Dr(u);O.setPixelRatio(u.getPixelRatio());let F=new p0(m,v,T);O.addPass(F);let A=du({renderer:u,scene:m,camera:v,ocean:U,near:se,ripples:B,waveField:W,quality:a,sceneTarget:F.target,land:[..._.mesh.children,R,U,se.mesh,P,Z]});A.caustics=t.caustics??!0,F.underwater=A,O.addPass(A.lensPass);let k=new Nr(u,{compensation:t.ev??0});k.enabled=t.eyeAdaptation??!0,O.addPass(k);let K=new Wr(k);O.addPass(K);let X=new us(new Ge.Vector2(i,l),.35,.6,18),ne=1500;X.materialHighPassFilter.fragmentShader=X.materialHighPassFilter.fragmentShader.replace("varying vec2 vUv;",`varying vec2 vUv;
      uniform vec2 uTexel;   // one full-resolution pixel (uv)
      uniform vec4 uSunUv;   // the sun on screen (uv), its exempt radius (px), 1 if in front
      vec3 karisTap( vec2 o, float k, inout float wsum ) {
        vec3 c = texture2D( tDiffuse, vUv + o * uTexel ).rgb;
        float w = 1.0 / ( 1.0 + luminance( c ) / k );
        wsum += w;
        return c * w;
      }`).replace("vec4 texel = texture2D( tDiffuse, vUv );",`
      float nearSun = uSunUv.w * ( 1.0 - smoothstep( uSunUv.z, 2.0 * uSunUv.z, length( ( vUv - uSunUv.xy ) / uTexel ) ) );
      float wsum = 0.0;
      vec3 k = karisTap( vec2( -1.0, -1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, -1.0 ), luminosityThreshold, wsum )
             + karisTap( vec2( -1.0, 1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, 1.0 ), luminosityThreshold, wsum );
      vec4 texel = vec4( mix( k / wsum, texture2D( tDiffuse, vUv ).rgb, nearSun ), 1.0 );`).replace("gl_FragColor = mix( outputColor, texel, alpha );",`
      float cap = mix( ${ne.toFixed(1)}, 1e9, nearSun );
      gl_FragColor = mix( outputColor, texel * min( 1.0, cap / max( v, 1e-6 ) ), alpha );`),X.highPassUniforms.uTexel={value:new Ge.Vector2(1/i,1/l)},X.highPassUniforms.uSunUv={value:new Ge.Vector4};let ae=new Ge.Vector3,ce=()=>{ae.copy(N.uSunDir.value).multiplyScalar(1e4).add(v.position).project(v);let q=ae.z<1&&Math.abs(ae.x)<1.5&&Math.abs(ae.y)<1.5,J=u.getPixelRatio()*l/(v.fov*Math.PI/180);X.highPassUniforms.uSunUv.value.set(ae.x*.5+.5,ae.y*.5+.5,Math.max(12,.035*J),q?1:0)};O.addPass(X),O.addPass(new Pr);let we=new Br;we.enabled=t.antialias??!0,O.addPass(we);let ue=t.time??0;N.uTime.value=ue,W.setClock(x-p.minutesBeforeSunset*6e4,ue);let Te=new Map,ge=[],be={renderer:u,scene:m,camera:v,atmosphere:T,waveField:W,terrain:_,driftwood:R,ocean:U,nearPatch:se,foamBubbles:P,breakers:Z,ripples:B,sand:H,footprints:j,wetReflection:M,underwater:A,composer:O,autoExposure:k,bloom:X,fxaa:we,sun:ye,shared:N,startup:h,stage:f,paused:!!t.paused,get time(){return ue},set time(q){ue=q,N.uTime.value=q},get toneCurve(){return p.toneCurve},set toneCurve(q){di[q]&&(p.toneCurve=q,u.toneMapping=di[q])},get antialias(){return we.enabled},set antialias(q){we.enabled=!!q},get swellHeight(){return W.swell},set swellHeight(q){W.setSwell(q)},get windSpeed(){return Ra()},set windSpeed(q){Xi(q),T.setWindSpeed?.(Ra())},get seaTemp(){return Mc()},set seaTemp(q){kc(q)},get surfactant(){return Cc()},set surfactant(q){Lc(q)},get minutesBeforeSunset(){return p.minutesBeforeSunset},set minutesBeforeSunset(q){p.minutesBeforeSunset=q,w=q},texturesReady:Promise.all([E,L,T.moonLoaded]),setSize(q,J,Re=u.getPixelRatio()){i=q,l=J,Re!==u.getPixelRatio()&&(u.setPixelRatio(Re),O.setPixelRatio(Re)),u.setSize(q,J,!1),O.setSize(q,J),X.highPassUniforms.uTexel.value.set(1/(q*u.getPixelRatio()),1/(J*u.getPixelRatio())),A.setSize(F.target.width,F.target.height),v.aspect=q/J,v.updateProjectionMatrix()},frame(q){if(Ct.update(u),be.paused||(ue+=q),N.uTime.value=ue,w!==null&&performance.now()-y>=S){b(w),T.setSun(g,{progressive:!0});let Re=x-w*6e4;Math.abs(Re-1e3*ue-W.epoch)>5e3&&W.setClock(Re,ue),w=null,y=performance.now()}cn(W,ue);let J=W.tide(ue);M.planeY=.3+J,M.clipY=J,T.update(u,v,q),m.environment=T.envMap,I(),_.grass.userData.update(u,v),H.update(u,v),j.update(ue,v),A.beforeRipples(q),B.update(u,v,ue),se.update(v,A.surfaceAtCamera??W.levelAt(v.position.z,ue)),A.update(ue,q),Z.update(ue,v),M.update(u,m,v,A.state!=="under"),A.beginFrame(),A.setCamera(),ce(),K.update(),_.grass.visible&&_.grass.userData.renderShadows(u,v);try{O.render(q)}finally{_.grass.userData.shadowsOff(),A.endFrame()}},samplerAudit(){let q=[...ge];return m.traverse(J=>{for(let Re of[].concat(J.material||[]))q.push([J,Re])}),B0(u,Te,q)},async gpuIdle(){let q=u.getContext(),J=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);if(J){for(q.flush();q.clientWaitSync(J,0,0)===q.TIMEOUT_EXPIRED;)await new Promise(Re=>setTimeout(Re,4));q.deleteSync(J)}},async compileAll({log:q=null}={}){let J=[],Re=u.render,Ie=u.readRenderTargetPixelsAsync,Me=u.toneMappingExposure,de=be.paused;u.render=($,te)=>{let re=[];$.traverse(pe=>{(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite)&&re.push([pe,pe.material])}),J.push({s:$,c:te,items:re,screen:u.getRenderTarget()===null,clipping:u.clippingPlanes.slice(),local:u.localClippingEnabled})},u.readRenderTargetPixelsAsync=()=>Promise.reject(new Error("dry run")),be.paused=!0;try{be.frame(0)}finally{u.render=Re,u.readRenderTargetPixelsAsync=Ie,be.paused=de}for(let[$,te,re]of A.programs())J.push({s:re||$,c:te,items:[[$,$.material]],screen:!1,clipping:[],local:!1});for(let[$,te,re]of se.programs())J.push({s:re||$,c:te,items:[[$,$.material]],screen:!1,clipping:[],local:!1});for(let[$,te,re]of T.programs())J.push({s:re||$,c:te,items:[[$,$.material]],screen:!1,clipping:[],local:!1});for(let[$,te,re]of Z.programs(v))J.push({s:re||$,c:te,items:[[$,$.material]],screen:!1,clipping:[],local:!1});for(let[$,te,re]of j.programs())J.push({s:re||$,c:te,items:[[$,$.material]],screen:!1,clipping:[],local:!1});let Se=new Ge.WebGLRenderTarget(1,1),it=u.getRenderTarget(),zt=u.clippingPlanes,ia=u.localClippingEnabled,Qt=new Set,la=$=>{Array.isArray($)?$.forEach(la):$&&$.isTexture&&!$.isRenderTargetTexture&&($.image||$.source?.data)&&Qt.add($)},D=new Set;for(let{s:$,c:te,items:re,screen:pe,clipping:ke,local:Fe}of J)for(let[fe,Q]of re){ge.push([fe,Q]);for(let $e of[].concat(Q||[]))if(!D.has($e)){D.add($e);for(let Le of Object.values($e))la(Le);for(let Le of Object.values($e.uniforms||{}))la(Le&&Le.value)}await r();let ee=u.info.programs.length,xe=performance.now();u.setRenderTarget(pe?null:Se),u.clippingPlanes=ke,u.localClippingEnabled=Fe;let Ee=fe.material;fe.material=Q;let me=u.compileAsync(fe,te,$.isScene?$:null);fe.material=Ee,await me,u.info.programs.length>ee&&(q?.(`program ${fe.name||fe.material?.name||fe.material?.type||fe.type}: ${(performance.now()-xe).toFixed(0)} ms`),await Vs(n)),await s()}u.setRenderTarget(it),u.clippingPlanes=zt,u.localClippingEnabled=ia,Se.dispose();for(let $ of Qt){await r();let te=performance.now();u.initTexture($),await be.gpuIdle();let re=performance.now()-te;re>8&&await Vs(n),q&&re>8&&q(`texture ${$.name||($.image?`${$.image.width}x${$.image.height}${$.image.depth?`x${$.image.depth}`:""}`:"?")}: ${re.toFixed(0)} ms`)}return T.setSun(g),H.invalidate(),j.invalidate(),_.grass.userData.invalidate(),A.invalidate(),u.toneMappingExposure=Me,k.reset(),u.info.programs.length},async compileUnderwater(){for(let[q,J,Re]of A.programs())await r(),await u.compileAsync(q,J,Re),await Vs(n)},async prepare({warmFrames:q=4,onProgress:J=o,log:Re=null}={}){J("Baking textures\u2026",.7),f("textures"),await be.texturesReady,await be.gpuIdle(),J("Compiling shaders\u2026",.8),f("compile");let Ie=await be.compileAll({log:Re});J("Warming up\u2026",.92),f(`warm (${Ie} programs precompiled)`);let Me=be.paused;be.paused=!0;for(let de=0;de<q;de++){await r();let Se=performance.now();be.frame(0),await be.gpuIdle(),Re?.(`warm frame ${de}: ${(performance.now()-Se).toFixed(0)} ms, ${u.info.programs.length} programs`),await Vs(n)}return be.paused=Me,f("ready"),J("",1),{programs:u.info.programs.length,startup:h}},dispose(){u.setAnimationLoop(null),O.dispose?.(),u.dispose(),u.forceContextLoss?.()}};return be.setSize(i,l),be}var di,yx,p0,Sx,Vs,Iu=Y(async()=>{y0();Na();R0();M0();D0();z0();W0();O0();Ga();Mt();Or();await hf();await Ef();ur();co();Pn();ir();Cf();Bf();kt();qf();Xf();fu();Wu();ii();Ou();mo();cl();Fs();await Ds();await zs();di={AgX:Ge.AgXToneMapping,ACES:Ge.ACESFilmicToneMapping,Neutral:Ge.NeutralToneMapping},yx=[new Ge.Plane(new Ge.Vector3(0,1,0),1e9)],p0=class extends Nt{constructor(e,a,o){super(),this.scene=e,this.camera=a,this.atmosphere=o,this.underwater=null,this.target=new Ge.WebGLRenderTarget(1,1,{type:Ge.HalfFloatType,depthTexture:new Ge.DepthTexture(1,1,Ge.FloatType)}),this.target.depthTexture.format=Ge.DepthFormat}setSize(e,a){this.target.setSize(e,a)}render(e,a){e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear();let o=e.clippingPlanes;e.clippingPlanes=yx,e.render(this.scene,this.camera),e.clippingPlanes=o;let s=this.renderToScreen?null:a,r=this.underwater;(!r||r.state!=="under")&&this.atmosphere.render(e,this.target.texture,this.target.depthTexture,this.camera,s),r?.composite(e,this.target,s)}dispose(){this.target.dispose()}},Sx=()=>new Promise(t=>setTimeout(t,0)),Vs=t=>new Promise(e=>setTimeout(e,t))});function Lr(t,e){let a=new Float32Array(t);for(let o=0;o<t;o++)a[o]=e()+e()+e()-1.5;return a}function m0(t,e){let a=Lr(t,e),o=new Float32Array(t),s=0,r=0,n=0,i=0,l=0,h=0,c=0;for(let d=0;d<t;d++){let f=a[d];s=.99886*s+f*.0555179,r=.99332*r+f*.0750759,n=.969*n+f*.153852,i=.8665*i+f*.3104856,l=.55*l+f*.5329522,h=-.7616*h-f*.016898,o[d]=s+r+n+i+l+h+c+f*.5362,c=f*.115926}return o}function Tx(t,e,a){let o=Lr(t,e),s=new Float32Array(t),r=Math.exp(-2*Math.PI*20/a),n=0;for(let i=0;i<t;i++)n=r*n+o[i],s[i]=n;return s}function Rx(t,e,a){let o=new Float32Array(t),s=Lr(t,e),r=Math.exp(-2*Math.PI*300/a),n=0,i=0,l=new Float32Array(t);for(let d=0;d<t;d++)n=r*n+(1-r)*(e()-.5),l[d]=Math.abs(n),i+=l[d];i/=t;for(let d=0;d<t;d++)o[d]=s[d]*(.35+.65*l[d]/i);fi(o);let h=new Float32Array(t),c=2e4;for(let d=0;d+=Math.max(1,Math.round(-Math.log(1-e())/c*a)),!(d>=t);){let f=Math.max(-2.5,Math.min(2.5,(e()+e()+e()-1.5)*2)),u=.5+1.5*e();for(let p=0;p<6&&d+p<t;p++)h[d+p]+=f*Math.exp(-p/u)}fi(h);for(let d=0;d<t;d++)o[d]=Math.sqrt(.75)*o[d]+.5*h[d];return o}function Ax(t,e,a,o){let s=new Float32Array(t);for(let[r,n,i]of o){let l=fi(r(t,e,a));for(let[c,d,f,u]of n)Vu(l,a,c,d,f,u);let h=Math.sqrt(i);for(let c=0;c<t;c++)s[c]+=h*l[c]}return s}function Vu(t,e,a,o,s,r=0){o=Math.min(o,.45*e);let n=2*Math.PI*o/e,i=Math.cos(n),l=Math.sin(n)/(2*s),h,c,d,f,u,p;if(a==="lowpass")c=1-i,h=d=c/2,f=1+l,u=-2*i,p=1-l;else if(a==="highpass")c=-(1+i),h=d=(1+i)/2,f=1+l,u=-2*i,p=1-l;else if(a==="bandpass")h=l,c=0,d=-l,f=1+l,u=-2*i,p=1-l;else{let b=Math.pow(10,r/40);h=1+l*b,c=-2*i,d=1-l*b,f=1+l/b,u=-2*i,p=1-l/b}h/=f,c/=f,d/=f,u/=f,p/=f;let m=0,v=0,x=0,g=0;for(let b=0;b<t.length;b++){let S=t[b],w=h*S+c*m+d*v-u*x-p*g;v=m,m=S,g=x,x=w,t[b]=w}return t}function fi(t){let e=0;for(let o=0;o<t.length;o++)e+=t[o]*t[o];let a=1/Math.sqrt(e/t.length||1);for(let o=0;o<t.length;o++)t[o]*=a;return t}function Mx(t,e,a,o){let s=new Float32Array(a);for(let r=o;r<a;r++)s[r]=t[e+r];for(let r=0;r<o;r++){let n=Math.PI/2*(r/o);s[r]=t[e+r]*Math.sin(n)+t[e+a+r]*Math.cos(n)}return s}function qu(t,e=1){let a={},o=0;for(let[s,r]of Object.entries(Cx)){let n=Ke(e*7919+ ++o*104729),i=Math.round(r.secs*t),l=Math.round(Ex*t),h=Math.round(_x*t),c=fi(r.gen(h+i+l,n,t));for(let[d,f,u,p]of r.filters)Vu(c,t,d,f,u,p);a[s]=Mx(c,h,i,l)}return{sampleRate:t,data:a}}var Ex,_x,Cx,$u=Y(()=>{Xt();Ex=.12,_x=.5;Cx={outer:{secs:18.7,filters:[],gen:(t,e,a)=>Ax(t,e,a,[[m0,[["highpass",35,.6],["peaking",160,.8,3],["lowpass",1300,.5]],.85],[Lr,[["highpass",1200,.6],["lowpass",5e3,.6]],.15]])},crash:{gen:m0,secs:17.3,filters:[["highpass",45,.6],["peaking",250,.8,3],["lowpass",3400,.5]]},hiss:{gen:Lr,secs:13.1,filters:[["highpass",750,.6],["lowpass",8e3,.6]]},swash:{gen:m0,secs:16.1,filters:[["bandpass",2300,.5]]},fizz:{gen:Rx,secs:14.9,filters:[["highpass",2600,.6],["highpass",2600,.6],["lowpass",12e3,.6]]},roar:{gen:Tx,secs:12.7,filters:[["lowpass",380,.5]]}}});var ju={};Jt(ju,{createBeachRunner:()=>Fx});function Fx({post:t,close:e=()=>{}}){let a=null,o="warm",s=!1,r=null,n=null,i={},l=!1,h=!0,c=[],d=()=>h&&!l?Promise.resolve():new Promise(E=>c.push(E)),f=()=>performance.timeOrigin+performance.now();function u(){if(!a||!r)return;let E=a.camera;E.position.fromArray(r.p),E.quaternion.fromArray(r.q);let _=r.aspect??a.renderer.domElement.width/a.renderer.domElement.height;(E.fov!==r.fov||E.aspect!==_)&&(E.fov=r.fov,E.aspect=_,E.updateProjectionMatrix()),E.updateMatrixWorld()}function p(E,_){if(!a){i[E]=_;return}switch(E){case"minutesBeforeSunset":a.minutesBeforeSunset=_;break;case"toneCurve":a.toneCurve=_;break;case"eyeAdaptation":a.autoExposure.enabled=_;break;case"compensation":a.autoExposure.compensation=_;break;case"exposure":a.renderer.toneMappingExposure=_;break;case"bloom":a.bloom.strength=_;break;case"antialias":a.antialias=_;break;case"paused":a.paused=_;break;case"time":a.time=_;break;case"tideMode":a.waveField.setTide(_,a.waveField.tideOffset);break;case"tideOffset":a.waveField.setTide(a.waveField.tideMode,_);break;case"swellHeight":a.swellHeight=_;break;case"windSpeed":a.windSpeed=_;break;case"seaTemp":a.seaTemp=_;break;case"surfactant":a.surfactant=_;break;case"footprints":a.footprints.feet=_;break;default:console.warn(`beach: unknown setting ${E}`)}}let m=0,v=null;function x(){v&&(v.mode==="full"?cancelAnimationFrame(v.id):clearTimeout(v.id),v=null)}function g(){v||!s||l||o==="off"||o==="warm"&&!h||(v=o==="full"?{mode:o,id:requestAnimationFrame(S)}:{mode:o,id:setTimeout(S,1e3/kx)})}let b=-1;function S(){if(v=null,!s||l||o==="off")return;let E=performance.now(),_=Math.min(o==="full"?.1:.5,(E-m)/1e3);m=E,u(),w?.begin(),a.frame(_),w?.end(),t({type:"frame",t:a.time,at:f(),exposure:a.renderer.toneMappingExposure,paused:a.paused,ms:performance.now()-E,gpuMs:w?.last??null,water:a.underwater.surfaceAtCamera,view:a.underwater.state});let R=a.waveField.sea.clock;R.v!==b&&(b=R.v,t({type:"seaClock",clock:a.waveField.getSeaClock()})),g()}let w=null;function y(E){let _=E.getExtension("EXT_disjoint_timer_query_webgl2");if(!_)return null;let R=[],L=null;return{last:null,begin(){L=E.createQuery(),E.beginQuery(_.TIME_ELAPSED_EXT,L)},end(){for(E.endQuery(_.TIME_ELAPSED_EXT),R.push(L);R.length&&E.getQueryParameter(R[0],E.QUERY_RESULT_AVAILABLE);){let H=R.shift();E.getParameter(_.GPU_DISJOINT_EXT)||(this.last=E.getQueryParameter(H,E.QUERY_RESULT)/1e6),E.deleteQuery(H)}}}}async function T(E){let _=performance.now(),R=E.options||{},L=R.debug?P=>t({type:"log",text:`${(performance.timeOrigin+performance.now()).toFixed(0)} ${P}`}):null;if(a=await Uu({canvas:E.canvas,width:E.width,height:E.height,pixelRatio:E.pixelRatio,quality:E.quality,...R,log:L,heavy:d,sliceGap:R.sliceGap??100,progressiveBake:!1,onProgress:(P,Z)=>{L?.(P),t({type:"progress",label:P,fraction:Z*.9})}}),l)return;for(let[P,Z]of Object.entries(i))p(P,Z);n&&a.setSize(n.width,n.height,n.pixelRatio);let H=a.waveField.serialize();t({type:"waveField",data:H.data},H.transfer),u();let W=await a.prepare({onProgress:(P,Z)=>{L?.(P),t({type:"progress",label:P,fraction:Z*.9})},log:L});if(l)return;let U=qu(Lx,1);t({type:"voiceData",sampleRate:U.sampleRate,data:U.data},Object.values(U.data).map(P=>P.buffer)),R.gpuTiming&&(w=y(a.renderer.getContext())),s=!0,t({type:"progress",label:"",fraction:1}),t({type:"ready",ms:performance.now()-_,programs:W.programs,startup:W.startup}),m=performance.now(),g()}return function(_){switch(_.type){case"init":T(_).catch(R=>{console.error(R),t({type:"error",message:String(R&&R.stack||R)})});break;case"pose":r=_;break;case"size":n=_,a&&a.setSize(_.width,_.height,_.pixelRatio);break;case"running":{if(_.mode===o)break;o=_.mode,x(),g();break}case"time":p("time",_.t);break;case"step":if(!a)break;_.kind==="splash"&&a.ripples.step(_.x,_.z,_.dip),a.footprints.step(_);break;case"samplerAudit":t({type:"samplerAudit",id:_.id,result:a?a.samplerAudit():null});break;case"set":p(_.key,_.value);break;case"heavy":if(h=!!_.on,h)for(let R of c.splice(0))R();o==="warm"&&(x(),g());break;case"dispose":l=!0,x(),a?.dispose(),e();break;default:console.warn(`beach: unknown message ${_.type}`)}}}var kx,Lx,Ku=Y(async()=>{await Iu();$u();kx=3,Lx=48e3});var Xu=[],ui=null;self.onmessage=t=>ui?ui(t.data):Xu.push(t.data);Ku().then(()=>ju).then(({createBeachRunner:t})=>{ui=t({post:(e,a)=>self.postMessage(e,a||[]),close:()=>self.close()});for(let e of Xu.splice(0))ui(e)}).catch(t=>self.postMessage({type:"error",message:`beach worker failed to load: ${t&&t.stack||t}`}));
