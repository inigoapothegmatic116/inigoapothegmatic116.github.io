/* Match-three engine: a live 3D portrait of the monster you are battling.
   One small renderer moves between the battle panel and the "blocks your path" card. The monster idles, flinches
   when it loses a life, taunts now and then, and topples over when beaten. The creatures come from THEME_FOES. */
(function(){
'use strict';
const T=window.THREE,TF=window.THEME_FOES;if(!T||!TF)return;
const F={};window.Foe3D=F;
let R=null,scene,cam,canvas,cur=null,curId='',raf=0,host=null,hitT=-9,downT=-9,tauntT=-9,flash=null;

function setup(){if(R)return true;
 try{canvas=document.createElement('canvas');canvas.className='foe3d';canvas.setAttribute('aria-hidden','true');
  R=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch(e){return false}
 R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.setPixelRatio(window.Quality3D?Quality3D.dpr(2):Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;
 scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,0.1,100);
 scene.add(new T.HemisphereLight(0xfff0d8,0x40281a,1.3));
 const key=new T.DirectionalLight(0xffe8c0,2.6);key.position.set(3,6,5);key.castShadow=true;key.shadow.mapSize.set(512,512);
 const c=key.shadow.camera;c.left=-4;c.right=4;c.top=4;c.bottom=-4;scene.add(key);
 const rim=new T.DirectionalLight(0xff8a5a,1.6);rim.position.set(-4,3,-4);scene.add(rim);
 flash=new T.PointLight(0xff3020,0,12);flash.position.set(0,2,3);scene.add(flash);
 const floor=new T.Mesh(new T.CircleGeometry(3,32),new T.ShadowMaterial({opacity:0.35}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 return true}

// show monster `id` inside element `el` (which keeps its picture as a fallback underneath)
F.mount=function(el,id){if(!el||!TF||!setup())return false;const kit=window.Board3D&&window.Board3D.kit;if(!kit)return false;
 if(id!==curId){if(cur)scene.remove(cur);cur=TF.build(id,kit);cur.traverse(m=>{if(m.isMesh){m.castShadow=true}});scene.add(cur);curId=id;
  // frame the whole creature, however long or tall it is
  const bb=new T.Box3().setFromObject(cur),sz=bb.getSize(new T.Vector3()),c=bb.getCenter(new T.Vector3()),r=Math.max(sz.x,sz.y,sz.z*0.55)*0.6;
  const dist=r/Math.sin(cam.fov*Math.PI/360)*1.05;cam.position.set(c.x+dist*0.3,c.y+dist*0.32,c.z+dist*0.9);cam.lookAt(c.x,c.y,c.z)}
 hitT=downT=-9;cur.rotation.set(0,-0.35,0);cur.position.set(0,0,0);cur.scale.setScalar(1);
 host=el;el.classList.add('has3d');el.appendChild(canvas);size();if(!raf)raf=requestAnimationFrame(frame);return true};
F.hit=function(){hitT=performance.now()/1000};
F.taunt=function(){tauntT=performance.now()/1000};
F.defeat=function(){downT=performance.now()/1000};
function size(){const w=host.clientWidth||120,h=host.clientHeight||w;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}

function frame(now){raf=0;if(!host||!host.isConnected||!canvas.isConnected){host=null;return}
 if(document.hidden){setTimeout(()=>{if(!raf)raf=requestAnimationFrame(frame)},300);return}
 const t=now/1000,h=t-hitT,d=t-downT,ta=t-tauntT;
 if(canvas.width!==Math.round((host.clientWidth||120)*R.getPixelRatio()))size();
 const mode=ta<1.6?'taunt':'idle';
 if(cur.userData.anim)cur.userData.anim(t,mode,0.25);
 // flinch: knocked back and flashed red
 const k=h<0.5?Math.sin(h/0.5*Math.PI):0;cur.position.z=-k*0.5;cur.rotation.z=k*0.25;flash.intensity=k*40;
 // beaten: spins, topples and sinks
 if(d>=0&&d<3){const e=Math.min(1,d/1.2);cur.rotation.y=-0.35+e*Math.PI*2;cur.rotation.x=-e*1.3;cur.position.y=-e*0.4;cur.scale.setScalar(1-e*0.25)}
 else cur.rotation.y=-0.35+Math.sin(t*0.6)*0.25;
 R.render(scene,cam);raf=requestAnimationFrame(frame)}
})();
