const _=D;(function(u,b){const o=D,d=u();for(;;)try{if(parseInt(o(277))/1*(parseInt(o(324))/2)+parseInt(o(392))/3*(-parseInt(o(423))/4)+parseInt(o(361))/5+parseInt(o(326))/6*(-parseInt(o(395))/7)+parseInt(o(440))/8*(parseInt(o(351))/9)+-parseInt(o(436))/10+parseInt(o(398))/11===b)break;d.push(d.shift())}catch{d.push(d.shift())}})(k,156074);const R0={low:{sim:64,dye:512,iterations:10},medium:{sim:96,dye:1024,iterations:16},high:{sim:128,dye:1440,iterations:20}},E0=256,O0=4,a0=.3,V0=.7,z0=_(401),N0=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,X0={copy:_(340),clear:_(376),splat:_(396),burst:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform float strength;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  float distance = length(d);
  vec2 direction = d / max(distance, 0.00001);
  float angle = atan(d.y, d.x);
  float petals = 0.78 + 0.22 * sin(angle * 5.0 + seed) * sin(angle * 3.0 - seed * 1.7);
  vec2 twist = vec2(-direction.y, direction.x) * 0.3 * sin(angle * 4.0 + seed * 2.3);
  float falloff = exp(-dot(d, d) / radius) * distance / sqrt(radius);
  outColor = vec4(texture(uTarget, vUv).xy + (direction * petals + twist) * falloff * strength, 0.0, 1.0);
}`,crown:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform vec3 colorA;
uniform vec3 colorB;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  vec3 ink = exp(-dot(d, d) / (radius * 0.45)) * colorA;
  for (int i = 0; i < 7; i++) {
    float index = float(i);
    float angle = seed + index * 0.8975979 + sin(seed * 3.0 + index * 1.9) * 0.35;
    float reach = sqrt(radius) * (0.75 + 0.45 * fract(sin(seed * 7.1 + index * 3.7) * 43.7));
    float drop = radius * (0.08 + 0.12 * fract(sin(seed * 2.9 + index * 5.3) * 31.9));
    vec2 q = d - vec2(cos(angle), sin(angle)) * reach;
    ink += exp(-dot(q, q) / drop) * mix(colorA, colorB, fract(index * 0.37 + 0.2));
  }
  outColor = vec4(texture(uTarget, vUv).xyz + ink, 1.0);
}`,advection:_(313),divergence:_(288),curl:_(408),vorticity:_(414),pressure:_(317),gradient:_(329),prefilter:`uniform sampler2D uTexture;
uniform vec3 curve;
uniform float threshold;
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - curve.x, 0.0, curve.y);
  rq = curve.z * rq * rq;
  c *= max(rq, br - threshold) / max(br, 0.0001);
  outColor = vec4(c, 0.0);
}`,blur:_(307),display:_(347)},k0=(u,b,o)=>Math.min(o,Math.max(b,u)),H0=u=>{const b=_;let o=String(u).replace("#","")[b(382)]();o[b(274)]===3&&(o=[...o][b(441)](x=>x+x)[b(314)](""));const d=parseInt(o.slice(0,6),16);return Number.isNaN(d)?[1,1,1]:[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]},Y0=(u,b,o)=>{const d=Math.floor(u*6),x=u*6-d,T=o*(1-b),L=o*(1-x*b),g=o*(1-(1-x)*b),E=(d%6+6)%6;return E===0?[o,g,T]:E===1?[L,o,T]:E===2?[T,o,g]:E===3?[T,L,o]:E===4?[g,T,o]:[o,T,L]};function D(u,b){return u=u-260,k()[u]}function k(){const u=["sqrt","uVelocity","188050BMEHSN","pointerType","ink","point","force","COLOR_BUFFER_BIT","createBuffer","deleteTexture","FRAMEBUFFER","size","seed","momentum","texelSize","advection","min",`uniform sampler2D uTexture;
uniform float value;
void main() {
  outColor = value * texture(uTexture, vUv);
}`,"uTexture","left","VERTEX_SHADER","write","uniforms","trim","forEach","KHR_parallel_shader_compile","read","uPressure","createFramebuffer","texelX","webgl2","glow","color","68586UIihxo","fbo","HALF_FLOAT","7jnnxaJ",`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 pointA;
uniform vec2 pointB;
uniform float radius;
void main() {
  vec2 scale = vec2(aspectRatio, 1.0);
  vec2 pa = (vUv - pointA) * scale;
  vec2 ba = (pointB - pointA) * scale;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
  vec2 d = pa - ba * h;
  vec3 base = texture(uTarget, vUv).xyz;
  outColor = vec4(base + exp(-dot(d, d) / radius) * color, 1.0);
}`,"createProgram","6578154cyCmLQ","FRAGMENT_SHADER","getExtension",`#version 300 es
precision highp float;
in vec2 aPosition;
uniform vec2 texelSize;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,"set","addEventListener","floor","clearColor","BLEND","crown",`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,"light","seconds","uTarget","COMPLETION_STATUS_KHR","viewport",`uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * dt;
  outColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,"TEXTURE_MIN_FILTER","TEXTURE_2D","pointerleave","add","TEXTURE_WRAP_S","shading","copy","texture","32fwwnqp","RG16F","uniform3f","intensity","EXT_color_buffer_float","TEXTURE_WRAP_T","divergence","RGBA","bindFramebuffer","pointA","max","touch","curl","1218620aiSTFV","uCurl","texImage2D","RGBA16F","71080iHabUd","map","trail","internal","every","height","pointerId","radius","now","EXT_color_buffer_half_float","blur","checkFramebufferStatus","removeEventListener","display","bloom","random","entries","LINEAR","vertexAttribPointer","sim","threshold","dissipation","length","program","webglcontextrestored","1ktkhba","gradient","texParameteri","framebufferTexture2D","deleteProgram","deleteShader","disable","ACTIVE_UNIFORMS","dye","uniform1f","width",`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,"ONE","prefilter","STATIC_DRAW","COLOR_ATTACHMENT0","get","format","linkProgram","pointermove","clickSplash","devicePixelRatio","uSource","colorB","deleteFramebuffer","attachShader","createTexture","attach","bindTexture","documentElement",`uniform sampler2D uTexture;
uniform float intensity;
void main() {
  vec4 sum = texture(uTexture, vL) + texture(uTexture, vR) + texture(uTexture, vT) + texture(uTexture, vB);
  outColor = sum * 0.25 * intensity;
}`,"low","uniform1i","offset","moved","clientHeight",`uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  outColor = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,"join","clientY","getActiveUniform",`uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,"drawingBufferWidth","NEAREST","splice","getContext","swap","R16F","100118qBwGcq","clear","1455726YZJqJx","quality","pointerdown",`uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  outColor = vec4(velocity, 0.0, 1.0);
}`,"ARRAY_BUFFER","palette","CLAMP_TO_EDGE","uniform2f","webglcontextlost","push","TRIANGLE_STRIP","aspectRatio","activeTexture","round",`uniform sampler2D uTexture;
void main() {
  outColor = texture(uTexture, vUv);
}`,"drawingBufferHeight","texelY","enable","contained","TEXTURE0","getProgramParameter",`uniform sampler2D uTexture;
uniform sampler2D uBloom;
uniform vec2 texelSize;
uniform float shading;
uniform float bloom;
uniform float light;
uniform float pixelRatio;
uniform float seconds;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  if (shading > 0.0) {
    float dx = length(texture(uTexture, vR).rgb) - length(texture(uTexture, vL).rgb);
    float dy = length(texture(uTexture, vT).rgb) - length(texture(uTexture, vB).rgb);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    c *= mix(1.0, clamp(n.z + 0.7, 0.7, 1.0), shading);
  }
  if (bloom > 0.0) {
    c += max(texture(uBloom, vUv).rgb, 0.0) * bloom;
  }
  c = max(c, 0.0);
  float peak = max(c.r, max(c.g, c.b));
  float ink = smoothstep(0.009, 0.16, peak);
  float grain = 0.16 * (hash(gl_FragCoord.xy) - 0.5) * ink;
  // Quantize the moving dye into tiny squares and occasional 3x5 binary digits.
  if (ink > 0.0) {
    vec2 px = gl_FragCoord.xy / pixelRatio;
    vec2 tile = floor(px / 5.0);
    float seed = hash(tile);
    float pulse = 0.65 + 0.35 * sin(seconds * 6.0 + seed * 120.0);
    vec2 local = abs(mod(px, 5.0) - 2.5);
    float speck = step(0.79, seed) * step(max(local.x, local.y), mix(0.7, 1.5, seed));
    vec2 cell = floor(px / 15.0);
    float code = hash(cell + 31.0);
    vec2 p = floor((mod(px, 15.0) - vec2(4.5, 2.5)) / 2.0);
    if (code > 0.77) {
      bool zero = p.x == 0.0 || p.x == 2.0 || p.y == 0.0 || p.y == 4.0;
      bool one = p.x == 1.0 || p.y == 0.0 || (p.x == 0.0 && p.y == 3.0);
      bool inside = all(greaterThanEqual(p, vec2(0.0))) && p.x < 3.0 && p.y < 5.0;
      speck = inside && (code > 0.885 ? one : zero) ? 1.2 : 0.0;
    }
    c += vec3(0.72, 0.65, 1.0) * speck * pulse * ink;
  }
  if (light > 0.5) {
    vec3 transmit = exp(-2.4 * c);
    float low = min(transmit.r, min(transmit.g, transmit.b));
    float alpha = clamp(1.0 - low + grain, 0.0, 1.0);
    outColor = vec4(min(transmit - low, vec3(alpha)), alpha);
  } else {
    c = max(c + grain, 0.0);
    float alpha = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);
    outColor = vec4(min(c, vec3(alpha)), alpha);
  }
}`,"getUniformLocation","colorA","preventDefault","18QtWZVl","values","ready","enableVertexAttribArray","#d6baff","bindVertexArray","isContextLost","FLOAT"];return k=function(){return u},k()}function G0(u,b){const o=_,d={palette:["#9678ff",b,o(355)][o(441)](H0),rainbow:!1,colorSpeed:.45,intensity:1.55,size:.72,force:.75,swirl:3,trail:.68,momentum:.8,shading:.85,glow:0,quality:o(308),clickSplash:!0,contained:!1,light:!1},x=u[o(321)](o(389),{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!x)return;x[o(400)](o(427)),x[o(400)](o(261));const T=x.getExtension(o(384)),L=(t,e)=>{const r=o,n=x[r(303)]();x[r(305)](x.TEXTURE_2D,n),x[r(438)](x[r(416)],0,t,4,4,0,e,x[r(394)],null);const a=x[r(387)]();x[r(431)](x[r(369)],a),x[r(280)](x[r(369)],x.COLOR_ATTACHMENT0,x[r(416)],n,0);const i=x[r(263)](x.FRAMEBUFFER)===x.FRAMEBUFFER_COMPLETE;return x.bindFramebuffer(x[r(369)],null),x.deleteFramebuffer(a),x[r(368)](n),i},g={internal:x[o(439)],format:x[o(430)]};if(!L(g[o(443)],g[o(294)]))return;const E=L(x[o(424)],x.RG)?{internal:x.RG16F,format:x.RG}:g,U=L(x.R16F,x.RED)?{internal:x[o(323)],format:x.RED}:E,o0=(t,e)=>{const r=x.createShader(t);return x.shaderSource(r,e),x.compileShader(r),r},r0=o0(x[o(379)],z0),M={};Object[o(268)](X0).forEach(([t,e])=>{const r=o,n=o0(x[r(399)],N0+e),a=x[r(397)]();x.attachShader(a,r0),x[r(302)](a,n),x.bindAttribLocation(a,0,"aPosition"),x[r(295)](a),x.deleteShader(n),M[t]={program:a,uniforms:{}}}),x[o(282)](r0);let I=!1,H=!1;const n0=()=>!T||Object.values(M)[o(444)](t=>x[o(346)](t[o(275)],T[o(412)])),i0=()=>{const t=o;return n0()?(Object[t(352)](M).forEach(e=>{const r=t;x[r(346)](e[r(275)],x.LINK_STATUS)||(H=!0);const n=x[r(346)](e.program,x[r(284)]);for(let a=0;a<n;a++){const i=x[r(316)](e.program,a);i&&(e[r(381)][i.name]=x[r(348)](e.program,i.name))}}),I=!0,!0):!1},c0=x[o(367)](),s0=x.createVertexArray();x[o(356)](s0),x.bindBuffer(x.ARRAY_BUFFER,c0),x.bufferData(x[o(330)],new Float32Array([-1,-1,1,-1,-1,1,1,1]),x[o(291)]),x[o(354)](0),x[o(270)](0,2,x[o(358)],!1,0,0);const P=new Set;let q=!1,Y=!1;const u0=()=>{const t=o;if(!x[t(357)]()){if(!I&&!n0()){requestAnimationFrame(u0);return}Object.values(M)[t(383)](e=>x[t(281)](e[t(275)]))}},l0=()=>{const t=o;x[t(357)]()||(P.forEach(e=>{const r=t;x[r(301)](e[r(393)]),x[r(368)](e.texture)}),P.clear(),u0(),x.deleteBuffer(c0),x.deleteVertexArray(s0))};if(T||i0(),H){l0();return}const h=t=>{const e=M[t];return x.useProgram(e.program),e.uniforms},v=t=>{const e=o;t?(x.viewport(0,0,t[e(287)],t.height),x[e(431)](x.FRAMEBUFFER,t[e(393)])):(x[e(413)](0,0,x[e(318)],x[e(341)]),x[e(431)](x.FRAMEBUFFER,null)),x.drawArrays(x[e(336)],0,4)},F=(t,e,r,n)=>{const a=o;x[a(338)](x.TEXTURE0);const i=x[a(303)]();x.bindTexture(x.TEXTURE_2D,i),x.texParameteri(x[a(416)],x[a(415)],n),x.texParameteri(x[a(416)],x.TEXTURE_MAG_FILTER,n),x[a(279)](x[a(416)],x[a(419)],x[a(332)]),x[a(279)](x.TEXTURE_2D,x[a(428)],x[a(332)]),x[a(438)](x[a(416)],0,r[a(443)],t,e,0,r[a(294)],x.HALF_FLOAT,null);const c=x[a(387)]();x[a(431)](x[a(369)],c),x[a(280)](x[a(369)],x[a(292)],x[a(416)],i,0),x.viewport(0,0,t,e),x[a(405)](0,0,0,0),x[a(325)](x[a(366)]);const s={texture:i,fbo:c,width:t,height:e,texelX:1/t,texelY:1/e,attach:f=>{const m=a;return x[m(338)](x[m(345)]+f),x.bindTexture(x[m(416)],i),f}};return P[a(418)](s),s},G=t=>{const e=o;t&&(x[e(301)](t.fbo),x[e(368)](t[e(422)]),P.delete(t))},O=(t,e,r,n)=>{const a=o;x[a(305)](x[a(416)],t[a(422)]),x.texImage2D(x[a(416)],0,n.internal,e,r,0,n[a(294)],x[a(394)],null),t[a(287)]=e,t[a(445)]=r,t.texelX=1/e,t[a(342)]=1/r},W=(t,e,r,n)=>{const a={read:F(t,e,r,n),write:F(t,e,r,n),width:t,height:e,texelX:1/t,texelY:1/e,swap:()=>{const i=D,c=a[i(385)];a[i(385)]=a[i(380)],a[i(380)]=c}};return a},j=(t,e,r,n,a,i)=>{const c=o;if(i){const s=F(e,r,n,a),f=h(c(421));x[c(309)](f.uTexture,t[c(385)][c(304)](0)),v(s),G(t[c(385)]),t.read=s}else O(t[c(385)],e,r,n);O(t[c(380)],e,r,n),t[c(287)]=e,t[c(445)]=r,t[c(388)]=1/e,t[c(342)]=1/r},V=t=>{const e=o,r=x.drawingBufferWidth,n=x[e(341)],a=Math.max(r,n)/Math[e(433)](1,Math.min(r,n)),i=Math[e(339)](t),c=Math.round(t*a);return r>n?{width:c,height:i}:{width:i,height:c}},f0=()=>{const t=o,e=Math.min(window[t(298)]||1,2),r=Math.max(1,Math[t(404)](u.clientWidth*e)),n=Math[t(433)](1,Math.floor(u[t(312)]*e));u[t(287)]===r&&u[t(445)]===n||(u[t(287)]=r,u[t(445)]=n)},d0=()=>{const t=o,e=R0[d[t(327)]],r=Math.min(x.drawingBufferWidth,x.drawingBufferHeight);return{sim:V(e.sim),ink:V(Math[t(433)](e.sim,Math[t(375)](e[t(285)],r)))}};f0();const y=d0(),p=W(y[o(363)][o(287)],y[o(363)][o(445)],g,x[o(269)]),l=W(y.sim[o(287)],y[o(271)][o(445)],E,x[o(269)]),A=W(y[o(271)][o(287)],y[o(271)].height,U,x[o(319)]),K=F(y[o(271)][o(287)],y.sim.height,U,x.NEAREST),Q=F(y[o(271)].width,y[o(271)].height,U,x.NEAREST);let w=null,S=[];const w0=()=>{const t=o;G(w),S[t(383)](G),w=null,S=[]},A0=()=>{const t=o;if(w)return w;const e=V(E0),r=F(e.width,e[t(445)],g,x[t(269)]);for(let n=0;n<O0;n++){const a=e[t(287)]>>n+1,i=e[t(445)]>>n+1;if(a<2||i<2)break;S[t(335)](F(a,i,g,x[t(269)]))}return w=r,r},m0=()=>{const t=o;f0();const e=d0();(p[t(287)]!==e.ink[t(287)]||p[t(445)]!==e[t(363)].height)&&j(p,e[t(363)][t(287)],e[t(363)][t(445)],g,x.LINEAR,!0),(l[t(287)]!==e[t(271)].width||l[t(445)]!==e[t(271)][t(445)])&&(j(l,e[t(271)].width,e.sim.height,E,x[t(269)],!0),j(A,e.sim[t(287)],e[t(271)][t(445)],U,x.NEAREST,!1),O(K,e[t(271)][t(287)],e.sim.height,U),O(Q,e[t(271)][t(287)],e.sim.height,U));const r=V(E0);w&&(w[t(287)]!==r[t(287)]||w[t(445)]!==r[t(445)])&&w0()},J=t=>{const e=o,r=u[e(287)]/u[e(445)];return .2*d[e(370)]*t/100*(r>1?r:1)},B0=(t,e,r,n,a,i,c,s)=>{const f=o,m=h("splat");x.uniform1i(m.uTarget,l.read[f(304)](0)),x[f(286)](m[f(337)],u[f(287)]/u.height),x[f(333)](m[f(432)],t,e),x.uniform2f(m.pointB,r,n),x[f(425)](m[f(391)],a,i,0),x[f(286)](m.radius,s),v(l[f(380)]),l[f(322)](),x[f(309)](m[f(411)],p[f(385)].attach(0)),x[f(425)](m[f(391)],c[0],c[1],c[2]),v(p[f(380)]),p[f(322)]()},Z=(t,e)=>{const r=o,n=d,a=((t+e/1e3*n.colorSpeed*.6)%1+1)%1;if(n.rainbow)return Y0(a,1,1);const i=n[r(331)];if(i.length===1)return i[0];const c=a*i[r(274)],s=i[Math.floor(c)%i.length],f=i[(Math[r(404)](c)+1)%i[r(274)]],m=c-Math[r(404)](c),R=m*m*(3-2*m);return[s[0]+(f[0]-s[0])*R,s[1]+(f[1]-s[1])*R,s[2]+(f[2]-s[2])*R]},$=(t,e)=>t.map(r=>(d.light?1-r:r)*e),L0=(t,e,r)=>{const n=o,a=d,i=u[n(287)]/u[n(445)],c=Math.hypot((t.x-t.px)*i,t.y-t.py);if(c>.35){t.px=t.x,t.py=t.y;return}let s=t.x-t.px,f=t.y-t.py;i<1?s*=i:f/=i;const m=J(1),R=1+c/(1.77*Math[n(359)](m)),C=6e3*a[n(365)]/Math.sqrt(R),P0=.15*a[n(426)]*Math.min(e*60,1)/Math.sqrt(R),q0=$(Z(t[n(310)],r),P0);B0(t.px,t.py,t.x,t.y,s*C,f*C,q0,m),t.px=t.x,t.py=t.y},F0=(t,e,r)=>{const n=o,a=d,i=Math[n(267)]()*Math.PI*2,c=u[n(287)]/u[n(445)];let s=h("burst");x.uniform1i(s[n(411)],l[n(385)].attach(0)),x.uniform1f(s.aspectRatio,c),x[n(333)](s[n(364)],t,e),x.uniform1f(s[n(447)],J(3)),x[n(286)](s.strength,1100*a.force),x[n(286)](s[n(371)],i),v(l[n(380)]),l.swap();const f=Math[n(267)](),m=1.6*a[n(426)],R=$(Z(f,r),m),C=$(Z(f+.3,r),m);s=h(n(407)),x.uniform1i(s[n(411)],p.read.attach(0)),x[n(286)](s[n(337)],c),x[n(333)](s[n(364)],t,e),x.uniform1f(s[n(447)],J(1.6)),x[n(425)](s[n(349)],R[0],R[1],R[2]),x.uniform3f(s[n(300)],C[0],C[1],C[2]),x[n(286)](s.seed,i),v(p[n(380)]),p[n(322)]()},S0=t=>{const e=o,r=d,n=R0[r.quality].iterations;x[e(283)](x[e(406)]);let a=h(e(435));x.uniform2f(a[e(373)],l[e(388)],l.texelY),x[e(309)](a[e(360)],l[e(385)][e(304)](0)),v(Q),a=h("vorticity"),x.uniform2f(a.texelSize,l.texelX,l[e(342)]),x.uniform1i(a[e(360)],l[e(385)].attach(0)),x.uniform1i(a[e(437)],Q[e(304)](1)),x.uniform1f(a[e(435)],r.swirl),x[e(286)](a.dt,t),v(l.write),l.swap(),a=h(e(429)),x[e(333)](a.texelSize,l[e(388)],l[e(342)]),x[e(309)](a.uVelocity,l[e(385)][e(304)](0)),v(K),a=h(e(325)),x[e(309)](a[e(377)],A[e(385)][e(304)](0)),x.uniform1f(a.value,.1),v(A[e(380)]),A.swap(),a=h("pressure"),x[e(333)](a[e(373)],l[e(388)],l[e(342)]),x.uniform1i(a.uDivergence,K[e(304)](0));for(let i=0;i<n;i++)x[e(309)](a[e(386)],A.read[e(304)](1)),v(A[e(380)]),A.swap();a=h(e(278)),x[e(333)](a.texelSize,l.texelX,l.texelY),x.uniform1i(a[e(386)],A[e(385)][e(304)](0)),x[e(309)](a.uVelocity,l[e(385)][e(304)](1)),v(l[e(380)]),l[e(322)](),a=h(e(374)),x[e(333)](a[e(373)],l[e(388)],l.texelY),x[e(309)](a.uVelocity,l[e(385)].attach(0)),x.uniform1i(a[e(299)],l[e(385)][e(304)](0)),x[e(286)](a.dt,t),x[e(286)](a.dissipation,2/r[e(372)]),v(l[e(380)]),l.swap(),x.uniform1i(a[e(360)],l[e(385)][e(304)](0)),x[e(309)](a[e(299)],p.read[e(304)](1)),x[e(286)](a[e(273)],3.5/r[e(442)]),v(p[e(380)]),p[e(322)]()},U0=t=>{const e=o,r=A0();if(!S[e(274)])return;x[e(283)](x[e(406)]);let n=h(e(290));const a=a0*V0+1e-4;x.uniform3f(n.curve,a0-a,a*2,.25/a),x.uniform1f(n[e(272)],a0),x[e(309)](n[e(377)],p[e(385)][e(304)](0)),v(r),n=h(e(262)),x[e(286)](n[e(426)],1);let i=r;S[e(383)](c=>{const s=e;x[s(333)](n[s(373)],i.texelX,i[s(342)]),x.uniform1i(n[s(377)],i[s(304)](0)),v(c),i=c}),x.blendFunc(x[e(289)],x[e(289)]),x[e(343)](x[e(406)]);for(let c=S.length-2;c>=0;c--){const s=S[c];x.uniform2f(n.texelSize,i[e(388)],i[e(342)]),x.uniform1i(n[e(377)],i.attach(0)),v(s),i=s}x[e(283)](x.BLEND),x.uniform1f(n[e(426)],t),x[e(333)](n[e(373)],i.texelX,i[e(342)]),x[e(309)](n[e(377)],i[e(304)](0)),v(r)},C0=()=>{const t=o,e=d;e[t(390)]>0&&U0(2*e[t(390)]),x[t(283)](x.BLEND);const r=h(t(265));x[t(333)](r.texelSize,1/x.drawingBufferWidth,1/x.drawingBufferHeight),x[t(309)](r[t(377)],p[t(385)][t(304)](0)),x[t(309)](r.uBloom,(w??p[t(385)])[t(304)](1)),x[t(286)](r[t(420)],e[t(420)]),x[t(286)](r[t(266)],0),x[t(286)](r.light,e[t(409)]?1:0),x[t(286)](r.pixelRatio,Math[t(375)](window.devicePixelRatio||1,2)),x[t(286)](r[t(410)],performance.now()/1e3),v(null)},M0=()=>{const t=o;x.bindFramebuffer(x[t(369)],null),x.viewport(0,0,x[t(318)],x[t(341)]),x[t(405)](0,0,0,0),x.clear(x.COLOR_BUFFER_BIT)},z=new Map,v0=[];let B=0,N=0,x0=performance.now();const e0=t=>{const e=o;if(B=0,q||Y)return;if(!I){if(x.isContextLost())return;if(!i0()){N=x0=t,B=requestAnimationFrame(e0);return}if(H){t0();return}}const r=d,n=k0((t-N)/1e3,0,1/60);N=t,m0(),z.forEach(i=>{const c=D;i[c(311)]&&(i[c(311)]=!1,L0(i,n,t))}),v0[e(320)](0)[e(383)](i=>F0(i.x,i.y,t)),S0(n),C0();const a=(2.2*r[e(442)]+.4)*1e3;t-x0<a?B=requestAnimationFrame(e0):M0()},b0=()=>{x0=performance[o(260)](),!(B||q||Y)&&(N=performance.now(),B=requestAnimationFrame(e0))},p0=(t,e)=>{const r=o,n=u.getBoundingClientRect();if(!n[r(287)]||!n[r(445)])return null;const a=(t-n[r(378)])/n.width,i=1-(e-n.top)/n[r(445)];return d[r(344)]&&(a<0||a>1||i<0||i>1)?null:{x:a,y:i}},D0=(t,e,r)=>{const n=o,a=p0(e,r);let i=z[n(293)](t);if(!a){i&&(i[n(353)]=!1);return}if(i||(i={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},z[n(402)](t,i)),!i.ready){i.x=i.px=a.x,i.y=i.py=a.y,i[n(353)]=!0;return}i.x=a.x,i.y=a.y,i.moved=!0,b0()},I0=(t,e)=>{const r=o;if(!d[r(297)])return;const n=p0(t,e);n&&(v0[r(335)](n),b0())},h0=t=>{const e=o;t.pointerType!==e(434)&&D0("p"+t[e(446)],t.clientX,t[e(315)])},_0=t=>{t[o(362)]!=="touch"&&I0(t.clientX,t.clientY)},g0=()=>{z.forEach(t=>{const e=D;t[e(353)]=!1})},T0=t=>{t[o(350)](),Y=!0,cancelAnimationFrame(B),B=0},y0=()=>{t0(),X=G0(u,b)};let X;window[o(403)]("pointermove",h0,{passive:!0}),window[o(403)](o(328),_0,{passive:!0}),document[o(306)][o(403)](o(417),g0),u[o(403)](o(334),T0),u[o(403)](o(276),y0);const t0=()=>{const t=o;q||(q=!0,cancelAnimationFrame(B),window.removeEventListener(t(296),h0),window[t(264)](t(328),_0),document[t(306)].removeEventListener(t(417),g0),u.removeEventListener(t(334),T0),u[t(264)](t(276),y0),l0())};return I&&m0(),()=>{t0(),X==null||X()}}export{G0 as mountSplash};
