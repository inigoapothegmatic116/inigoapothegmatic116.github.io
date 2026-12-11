/* Match-three engine: one quality setting for every 3D screen (board, journey, village, monster portraits).
   Picks a starting level from the device, watches how long frames really take, and steps down by itself if play
   gets slow: first sharpness and shadows, then grass and effects, then a lighter ground shader and a lower
   resolution. What it learns is remembered for next time. The player can also choose Auto, Smooth or Detailed.
   Levels: 2 detailed, 1 balanced, 0 smooth. */
(function(){
'use strict';
const Q={tier:2,mode:'auto',lowRes:false,ready:false};window.Quality3D=Q;
let key='q3d.',subs=[],ms=[],work=[],cool=0,picked=2;

// a guess from what the device tells us: phone or tablet, processor cores, memory, graphics chip
function guess(){const ua=navigator.userAgent||'',mob=/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(ua)||(navigator.maxTouchPoints>1&&/Mac/.test(ua)),
  cores=navigator.hardwareConcurrency||4,mem=navigator.deviceMemory||(mob?3:8);let gpu='';
 try{const c=document.createElement('canvas'),gl=c.getContext('webgl2')||c.getContext('webgl'),x=gl&&gl.getExtension('WEBGL_debug_renderer_info');
  gpu=x?String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)):'';const lose=gl&&gl.getExtension('WEBGL_lose_context');if(lose)lose.loseContext()}catch(e){}
 Q.gpu=gpu;
 const weak=/Mali-[24T]|Mali-G(31|51|52|57|68)|Adreno \(TM\) [1-5]\d\d|Adreno [1-5]\d\d|PowerVR|SGX|Intel\(R\) HD Graphics [2-5]|GMA|llvmpipe|SwiftShader|Software/i.test(gpu);
 const strong=/Apple M\d|Apple GPU|RTX|GTX|Radeon RX|Radeon Pro|Adreno \(TM\) [67]\d\d|Adreno [67]\d\d|Mali-G7\d\d|Mali-G[789]\d\b|Immortalis/i.test(gpu);
 if(weak)return 0;
 if(mob)return strong&&mem>=6&&cores>=6?1:(mem<=3||cores<=4?0:1);
 if(cores<=2||mem<=2)return 0;if(cores<=4&&!strong)return 1;return 2}

Q.start=function(storePrefix){if(Q.ready)return Q;key=(storePrefix||'')+'q3d.';Q.ready=true;picked=guess();
 const ld=k=>{try{return localStorage.getItem(key+k)}catch(e){return null}};
 Q.mode=ld('mode')||'auto';const learned=ld('learned');
 Q.tier=Q.mode==='high'?2:Q.mode==='low'?0:Math.min(picked,learned!=null?+learned:2);
 Q.lowRes=Q.mode==='auto'&&ld('lowres')==='1';return Q};
function save(k,v){try{localStorage.setItem(key+k,String(v))}catch(e){}}

// screens call this to hear about changes; fn(tier, Q) is also called once straight away
Q.on=function(fn){subs.push(fn);fn(Q.tier,Q);return()=>{subs=subs.filter(f=>f!==fn)}};
function tell(){ms=[];work=[];subs.forEach(f=>{try{f(Q.tier,Q)}catch(e){console.warn(e)}})}
Q.set=function(t,why){t=Math.max(0,Math.min(2,t));if(t===Q.tier)return;Q.tier=t;Q.why=why||'';tell()};

// the player's choice: 'auto', 'low' (smooth) or 'high' (detailed)
Q.setMode=function(m){Q.mode=m;save('mode',m);if(m==='high'){Q.lowRes=false;Q.set(2,'chosen');tell()}else if(m==='low'){Q.lowRes=false;Q.set(0,'chosen');tell()}
 else{Q.lowRes=false;save('lowres','0');save('learned',2);Q.set(picked,'auto');tell()}};
Q.label=()=>({auto:'Auto',low:'Smooth',high:'Detailed'})[Q.mode];

// how sharp to draw: fewer pixels on lower levels, and fewer still if even the lowest level is slow
Q.dpr=function(max){const cap=[1,1.5,2][Q.tier];return Math.min(window.devicePixelRatio||1,max||cap,cap)*(Q.lowRes?0.75:1)};
// what each level allows
Q.f=function(){const t=Q.tier;return{shadows:t>0,shadowSize:t>1?2048:1024,grass:t>0,scenery:[0.5,0.8,1][t],people:[24,50,96][t],
 effects:[0.4,0.7,1][t],clouds:[8,14,22][t],lightGround:t===0,texSize:t>1?512:256}};

/* every 3D screen reports each frame: the gap since the last frame, and how long its own work took (ms).
   A steady 30 frames a second with little work is a phone saving battery, not a slow one, so it is left alone. */
Q.frame=function(gap,w){if(Q.mode!=='auto'||!(gap>0)||gap>250)return;ms.push(gap);work.push(w||0);if(ms.length<90)return;
 const a=ms.slice().sort((x,y)=>x-y),b=work.slice().sort((x,y)=>x-y),med=a[45],p10=a[9],p90=a[80],wk=b[45];ms=[];work=[];
 const capped30=p10>30&&p90<37&&wk<12;if(capped30||med<=24)return;
 const now=performance.now();if(now<cool)return;cool=now+4000;
 if(Q.tier>0){Q.tier--;save('learned',Q.tier);Q.why='slow frames ('+med.toFixed(0)+' ms)';tell()}
 else if(!Q.lowRes&&med>30){Q.lowRes=true;save('lowres','1');Q.why='still slow';tell()}};
})();
