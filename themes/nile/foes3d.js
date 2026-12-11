/* Treasures of the Nile: the monsters in 3D. Each foe is built from simple parts on pivots, and its own little
   animation says how those parts move while it walks, idles, is hit, or is beaten. The engine places them on the
   journey and in the battle panel; another theme pack gives its own creatures here (a troll, a wolf pack…).
   Size: about 3 to 4 units long, facing +z, standing on y = 0. */
(function(){
const THEME_FOES={
 build(id,k){const T=k.THREE,D=k.D,SF=k.surf;
  const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.75},o));
  const fur=(c,sc=5,am=0.3,ch=0,bump=0.3,rough=0.9)=>D&&SF?D.surface(M(c,{roughness:rough}),{tex:SF.terrain,ch,scale:sc,amount:am,bump}):M(c);
  const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
  const gold=M(0xffc63a,{metalness:1,roughness:0.28});
  const mesh=(g,m,p=[0,0,0],r=[0,0,0],s=[1,1,1])=>{const o=new T.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);o.scale.set(...s);o.castShadow=true;return o};
  const piv=(p=[0,0,0])=>{const g=new T.Group();g.position.set(...p);return g};
  const sph=(r,w=14,h=10)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=10)=>new T.ConeGeometry(r,h,n),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,12);
  const root=new T.Group(),P={};root.userData.top=2.4;

  if(id==='jackal'){const body=fur(0xb07a3e),dark=fur(0x4a3018,3,0.4),belly=fur(0xe0c090,2,0.3);
   const b=piv([0,1.35,0]);root.add(b);P.body=b;
   b.add(mesh(cap(0.42,1.3),body,[0,0,0],[Math.PI/2,0,0]),mesh(cap(0.3,0.9),belly,[0,-0.16,0.05],[Math.PI/2,0,0]));
   const n=piv([0,0.25,0.75]);b.add(n);P.neck=n;n.add(mesh(cyl(0.2,0.3,0.7),body,[0,0.25,0.1],[0.6,0,0]));
   const h=piv([0,0.55,0.35]);n.add(h);P.head=h;
   h.add(mesh(sph(0.3),body,[0,0,0],[0,0,0],[1,0.95,1.1]),mesh(cone(0.17,0.8,10),body,[0,-0.06,0.55],[Math.PI/2,0,0]),mesh(sph(0.07),dark,[0,-0.04,0.95]));
   const jaw=piv([0,-0.16,0.2]);h.add(jaw);P.jaw=jaw;jaw.add(mesh(cone(0.11,0.6,8),body,[0,0,0.3],[Math.PI/2,0,0]));
   for(const s of[-1,1]){h.add(mesh(cone(0.13,0.6,4),dark,[s*0.17,0.42,-0.05],[-0.15,0,s*0.25]),mesh(sph(0.055),glow(0xffb020),[s*0.13,0.08,0.24]))}
   n.add(mesh(new T.TorusGeometry(0.24,0.06,6,16),gold,[0,0.12,0.05],[Math.PI/2+0.6,0,0]));
   P.legs=[];for(const[x,z]of[[-0.25,0.6],[0.25,0.6],[-0.25,-0.6],[0.25,-0.6]]){const l=piv([x,-0.15,z]);b.add(l);l.add(mesh(cyl(0.09,0.06,1.2,8),body,[0,-0.6,0]),mesh(sph(0.09),dark,[0,-1.2,0.04]));P.legs.push(l)}
   const t=piv([0,0.15,-0.95]);b.add(t);P.tail=t;t.add(mesh(cone(0.2,1.2,10),dark,[0,0,-0.55],[-Math.PI/2+0.4,0,0]));
   root.userData.top=2.7;
   root.userData.anim=(t,m,w)=>{const s=Math.sin(t*9*w);P.legs.forEach((l,i)=>l.rotation.x=(i==0||i==3?s:-s)*0.55*w);
    b.position.y=1.35+Math.abs(s)*0.08*w;P.tail.rotation.y=Math.sin(t*6)*0.5;P.tail.rotation.x=0.2+Math.sin(t*3)*0.1;
    const howl=m==='taunt'?1:0;P.neck.rotation.x=-howl*0.9+Math.sin(t*1.3)*0.06;P.jaw.rotation.x=howl*(0.35+0.15*Math.sin(t*20));
    P.head.rotation.y=Math.sin(t*0.8)*0.3*(1-howl)}}

  else if(id==='mummy'){const tex=k.canvasTex(128,128,(x,w,h)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);
    for(let i=0;i<22;i++){const y=i*h/18-10;x.fillStyle=['#d6c6a0','#f2e8d0','#c8b890'][i%3];x.save();x.translate(0,y);x.rotate(-0.12+(i%2)*0.2);x.fillRect(-10,0,w+20,h/16);x.restore();
     x.strokeStyle='rgba(90,70,40,.35)';x.beginPath();x.moveTo(0,y);x.lineTo(w,y+(i%2?6:-6));x.stroke()}},{repeatX:2,repeatY:2});
   const wrap=M(0xffffff,{map:tex,roughness:0.95}),dark=M(0x2a1a0c),eye=glow(0x8dff6a);
   const b=piv([0,1.0,0]);root.add(b);P.body=b;
   b.add(mesh(cyl(0.45,0.38,1.4,14),wrap,[0,0.75,0]),mesh(sph(0.46),wrap,[0,1.45,0],[0,0,0],[1,0.6,0.85]));
   const h=piv([0,1.75,0]);b.add(h);P.head=h;h.add(mesh(sph(0.34),wrap,[0,0.3,0],[0,0,0],[0.95,1.1,1]),mesh(new T.BoxGeometry(0.5,0.1,0.1),dark,[0,0.36,0.3]));
   for(const s of[-1,1])h.add(mesh(sph(0.06),eye,[s*0.12,0.36,0.33]));
   P.arms=[];for(const s of[-1,1]){const a=piv([s*0.55,1.3,0]);b.add(a);a.add(mesh(cyl(0.13,0.11,1.1,8),wrap,[0,0,0.5],[Math.PI/2,0,0]),mesh(sph(0.14),wrap,[0,0,1.05]));P.arms.push(a)}
   P.legs=[];for(const s of[-1,1]){const l=piv([s*0.2,0.05,0]);b.add(l);l.add(mesh(cyl(0.17,0.14,1.05,8),wrap,[0,-0.5,0]));P.legs.push(l)}
   // loose bandage ends fluttering behind
   P.strips=[];for(const s of[-1,1]){const g=new T.PlaneGeometry(0.16,1.2,1,6);g.translate(0,-0.6,0);const st=mesh(g,M(0xe8dcc0,{map:tex,side:T.DoubleSide}),[s*0.3,1.45,-0.35]);b.add(st);P.strips.push(st)}
   root.userData.top=3.3;
   root.userData.anim=(t,m,w)=>{const s=Math.sin(t*4*w);P.legs[0].rotation.x=s*0.4*w;P.legs[1].rotation.x=-s*0.4*w;
    b.rotation.z=s*0.1*w;b.position.y=1.0+Math.abs(Math.cos(t*4*w))*0.06;P.head.rotation.z=Math.sin(t*1.7)*0.18;
    const reach=m==='taunt'?0.35:0;P.arms.forEach((a,i)=>{a.rotation.x=-0.05+Math.sin(t*2+i)*0.12-reach;a.rotation.y=(i?-1:1)*0.1});
    P.strips.forEach((st,i)=>{st.rotation.x=0.5+Math.sin(t*5+i)*0.3;st.rotation.z=Math.sin(t*3.3+i*2)*0.2})}}

  else if(id==='croc'){const skin=fur(0x3f7a4a,3.5,0.45,3,0.8,0.55),belly=M(0xc8c890),tooth=M(0xfffbe8),spirit=new T.MeshStandardMaterial({color:0x5fe0c0,transparent:true,opacity:0.25,emissive:0x2fa890,emissiveIntensity:0.6,depthWrite:false});
   const b=piv([0,0.55,0]);root.add(b);P.body=b;
   b.add(mesh(sph(0.6,16,10),skin,[0,0,0],[0,0,0],[0.9,0.55,2]),mesh(sph(0.55,14,8),belly,[0,-0.12,0],[0,0,0],[0.85,0.35,1.8]));
   for(let i=0;i<7;i++)for(const s of[-1,1])b.add(mesh(cone(0.07,0.18,4),skin,[s*0.18,0.31,-0.9+i*0.3]));
   const h=piv([0,0.05,1.1]);b.add(h);P.head=h;
   h.add(mesh(new T.BoxGeometry(0.62,0.22,1.1),skin,[0,0.05,0.5]),mesh(sph(0.13),skin,[-0.18,0.24,0.1]),mesh(sph(0.13),skin,[0.18,0.24,0.1]));
   for(const s of[-1,1])h.add(mesh(sph(0.06),glow(0xffe040),[s*0.18,0.3,0.18]));
   for(let i=0;i<6;i++)for(const s of[-1,1])h.add(mesh(cone(0.035,0.12,4),tooth,[s*0.27,-0.09,0.2+i*0.16],[Math.PI,0,0]));
   const jaw=piv([0,-0.08,0.05]);h.add(jaw);P.jaw=jaw;jaw.add(mesh(new T.BoxGeometry(0.56,0.12,1.05),skin,[0,-0.04,0.5]),mesh(new T.BoxGeometry(0.5,0.05,0.95),M(0xc04040),[0,0.03,0.5]));
   P.tail=[];let par=b,z=-1.1;for(let i=0;i<5;i++){const tp=piv([0,0,z]);par.add(tp);const r=0.42-i*0.075;tp.add(mesh(sph(r,12,8),skin,[0,0,-0.35],[0,0,0],[1,0.6,1.6]),mesh(cone(0.06,0.16,4),skin,[0,r*0.55,-0.3]));P.tail.push(tp);par=tp;z=-0.6}
   P.legs=[];for(const[x,zz]of[[-0.5,0.6],[0.5,0.6],[-0.5,-0.6],[0.5,-0.6]]){const l=piv([x,-0.15,zz]);b.add(l);l.add(mesh(cyl(0.11,0.09,0.55,8),skin,[Math.sign(x)*0.18,-0.2,0],[0,0,Math.sign(x)*0.9]),mesh(sph(0.12),skin,[Math.sign(x)*0.38,-0.38,0.05]));P.legs.push(l)}
   // the spirit's glow around it
   const aura=mesh(sph(1,16,10),spirit,[0,0.6,0],[0,0,0],[1.2,0.8,2.6]);aura.castShadow=false;root.add(aura);P.aura=aura;
   root.userData.top=1.9;
   root.userData.anim=(t,m,w)=>{const s=Math.sin(t*5*w);P.legs.forEach((l,i)=>l.rotation.y=(i==0||i==3?s:-s)*0.5*w);
    b.rotation.y=s*0.12*w;P.tail.forEach((tp,i)=>tp.rotation.y=Math.sin(t*3-i*0.8)*0.28);
    P.jaw.rotation.x=m==='taunt'?Math.max(0,Math.sin(t*7))*0.75:0.05+Math.max(0,Math.sin(t*0.9)-0.9)*4;
    b.position.y=0.55+Math.sin(t*1.5)*0.05;P.aura.material.opacity=0.18+0.1*Math.sin(t*2.2);P.aura.scale.set(1.2+0.05*Math.sin(t*2),0.8,2.6)}}

  else if(id==='cobra'){const scales=fur(0x2e6a3a,6,0.45,3,0.7,0.45),hoodIn=M(0xe0c070,{roughness:0.6}),robe=M(0x6a2a8a,{roughness:0.6});
   // the coiled body: a tube along a spiral, then rising up into the neck
   const pts=[];for(let i=0;i<=60;i++){const a=i/60*Math.PI*4.2,r=0.95-i/60*0.35;pts.push(new T.Vector3(Math.cos(a)*r,0.22+i/60*0.35,Math.sin(a)*r))}
   const coil=new T.CatmullRomCurve3(pts);root.add(mesh(new T.TubeGeometry(coil,90,0.25,10),scales));
   const up=piv([pts[60].x,pts[60].y,pts[60].z]);root.add(up);P.up=up;
   const neckC=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(0.1,0.6,0.15),new T.Vector3(0,1.3,0.05),new T.Vector3(0,1.9,0.2)]);
   up.add(mesh(new T.TubeGeometry(neckC,30,0.2,10),scales));
   const h=piv([0,1.95,0.22]);up.add(h);P.head=h;
   const hood=mesh(sph(0.65,16,10),scales,[0,-0.15,-0.12],[0,0,0],[1,1.1,0.22]);h.add(hood);P.hood=hood;
   h.add(mesh(sph(0.55,16,10),hoodIn,[0,-0.15,-0.06],[0,0,0],[0.85,0.95,0.12]));
   h.add(mesh(sph(0.24),scales,[0,0.12,0.12],[0,0,0],[1,0.8,1.3]));
   for(const s of[-1,1])h.add(mesh(sph(0.05),glow(0xff40ff),[s*0.11,0.2,0.36]));
   h.add(mesh(cone(0.16,0.45,6),gold,[0,0.46,0.02]),mesh(new T.TorusGeometry(0.2,0.04,6,16),gold,[0,0.25,0.05],[Math.PI/2,0,0]),mesh(sph(0.06),glow(0x40e0ff),[0,0.32,0.25]));
   // golden feathers circling her
   const fg=new T.PlaneGeometry(0.22,0.6);P.feathers=[];for(let i=0;i<3;i++){const f=mesh(fg,M(0xffd54a,{metalness:0.8,roughness:0.3,side:T.DoubleSide,emissive:0x664400}));root.add(f);P.feathers.push(f)}
   root.add(mesh(cyl(1.25,1.35,0.12,24),robe,[0,0.06,0]));
   root.userData.top=3.2;
   root.userData.anim=(t,m,w)=>{const sw=Math.sin(t*1.6);P.up.rotation.z=sw*0.12;P.up.rotation.x=Math.sin(t*1.1)*0.08;P.head.rotation.y=Math.sin(t*0.9)*0.35;
    const flare=m==='taunt'?1.35:1+0.06*Math.sin(t*3);P.hood.scale.set(flare,1.1,0.22);
    P.feathers.forEach((f,i)=>{const a=t*1.2+i*2.09;f.position.set(Math.cos(a)*1.7,1.4+Math.sin(t*2+i)*0.3,Math.sin(a)*1.7);f.rotation.set(0,-a,0.3)})}}
  heroic(id,root,P,{T,M,mesh,piv,sph,cyl,cone,glow,gold,k});
  return root},
 // how fast each walks (1 = normal), and whether it patrols or stays put
 pace:{jackal:1.4,mummy:0.6,croc:0.8,cobra:0},
 scale:3.6,
 ring:0xff5a3a          // the glow under each monster on the map
};
window.THEME_FOES=THEME_FOES;

/* ---------- the heroic pass: bold game-hero proportions and armour ----------
   Bigger heads and paws, gold-trimmed armour, glowing runes and eyes, and a bright rim of light round every
   silhouette so each creature reads clearly from far off. All original designs. */
function heroic(id,root,P,{T,M,mesh,piv,sph,cyl,cone,glow,gold,k}){
 const box=(w,h,d)=>new T.BoxGeometry(w,h,d),half=r=>new T.SphereGeometry(r,16,8,0,Math.PI*2,0,Math.PI/2);
 const bone=M(0xfff4dc,{roughness:0.45}),bronze=M(0x6a4a2a,{metalness:0.6,roughness:0.4});
 const stripes=k.canvasTex(64,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#1d4f9a':'#ffc63a';x.fillRect(0,i*h/8,w,h/8)}});
 const nemes=M(0xffffff,{map:stripes,roughness:0.5,metalness:0.2});
 if(id==='jackal'){const h=P.head,b=P.body,n=P.neck,rune=glow(0xffa030);
  h.scale.setScalar(1.28);
  h.add(mesh(sph(0.34,18,12),nemes,[0,0.04,-0.1],[0,0,0],[1.12,1.02,1]));
  for(const s of[-1,1]){h.add(mesh(box(0.15,0.55,0.12),nemes,[s*0.31,-0.27,0.0],[0.1,0,s*0.12]),mesh(box(0.17,0.045,0.07),M(0x2a1608),[s*0.12,0.16,0.27],[0,0,s*0.38]),
    mesh(sph(0.08),glow(0xffe070),[s*0.13,0.08,0.25]));
   b.add(mesh(half(0.3),gold,[s*0.44,0.22,0.55],[0,0,s*-0.55],[1,0.75,1.15]),mesh(cone(0.07,0.32,6),gold,[s*0.62,0.42,0.55],[0,0,s*-0.9]),mesh(cone(0.06,0.26,6),gold,[s*0.56,0.44,0.3],[0,0,s*-0.7]))}
  b.add(mesh(box(0.5,0.48,0.08),gold,[0,-0.06,0.98],[0.32,0,0]),mesh(new T.OctahedronGeometry(0.1,0),rune,[0,-0.03,1.04]),mesh(box(0.42,0.08,0.06),M(0x1d4f9a,{metalness:0.3}),[0,0.14,0.98],[0.32,0,0]));
  for(let i=0;i<5;i++)n.add(mesh(cone(0.07,0.32,5),M(0x2a1608),[0,0.42+i*0.11,-0.08-i*0.06],[-0.9,0,0]));
  P.legs.forEach((l,i)=>{l.add(mesh(new T.TorusGeometry(0.11,0.035,6,14),gold,[0,-0.8,0],[Math.PI/2,0,0]),mesh(sph(0.13),M(0x4a3018),[0,-1.2,0.06],[0,0,0],[1.2,0.7,1.4]));
   for(const s of[-1,0,1])l.add(mesh(cone(0.025,0.1,5),bone,[s*0.06,-1.24,0.2],[Math.PI/2,0,0]))});
  P.legs.forEach(l=>l.scale.set(1.55,1,1.55));b.scale.set(1.12,1.1,1);
  root.userData.top=3.1}
 else if(id==='mummy'){const b=P.body,h=P.head,rune=glow(0x8dff6a),wrap=b.children[0].material;
  h.scale.setScalar(1.15);
  for(const s of[-1,1])b.add(mesh(sph(0.34,14,10),wrap,[s*0.56,1.48,-0.04],[0,0,0],[1.1,0.9,1]),mesh(half(0.3),gold,[s*0.58,1.6,-0.04],[0,0,s*-0.35],[1,0.6,1]));
  b.add(mesh(cyl(0.52,0.44,0.16,18),gold,[0,1.6,0]),mesh(cyl(0.5,0.46,0.06,18),M(0x1d4f9a,{metalness:0.3}),[0,1.52,0]));
  [-0.16,0,0.16].forEach((x,i)=>b.add(mesh(box(0.05,0.42-Math.abs(x)*0.8,0.02),rune,[x,0.85,0.45-Math.abs(x)*0.1])));
  b.add(mesh(new T.OctahedronGeometry(0.11,0),rune,[0,1.2,0.47]));
  const cloak=new T.PlaneGeometry(1.2,1.7,4,6);cloak.translate(0,-0.85,0);const cl=mesh(cloak,M(0x1f3a36,{side:T.DoubleSide,roughness:0.9}),[0,1.6,-0.45]);b.add(cl);P.cloak=cl;
  h.add(mesh(new T.TorusGeometry(0.34,0.04,6,20),gold,[0,0.42,0],[Math.PI/2,0,0]),mesh(cone(0.06,0.22,6),gold,[0,0.58,0.32],[0.3,0,0]));
  for(const s of[-1,1])h.add(mesh(sph(0.1),glow(0xb8ff9a),[s*0.12,0.36,0.31],[0,0,0],[1,0.7,0.6]));
  P.arms.forEach(a=>{a.add(mesh(sph(0.2),wrap,[0,0,1.08],[0,0,0],[1.2,0.9,1.1]));for(const s of[-1,0,1])a.add(mesh(cone(0.035,0.24,5),bone,[s*0.08,0,1.3],[Math.PI/2,0,0]))});
  P.legs.forEach(l=>l.scale.set(1.35,1,1.35));
  const an=root.userData.anim;root.userData.anim=(t,m,w)=>{an(t,m,w);P.cloak.rotation.x=0.25+Math.sin(t*2.4)*0.12};
  root.userData.top=3.6}
 else if(id==='croc'){const b=P.body,h=P.head,rune=glow(0x5fe0c0);
  h.scale.setScalar(1.22);
  // a tapered snout and jaw in place of the old blocks; the teeth follow the taper
  const skin=b.children[0].material,snout=h.children[0],jb=P.jaw.children[0];snout.visible=false;jb.visible=false;
  h.add(mesh(cone(0.34,1.2,14),skin,[0,0.05,0.58],[Math.PI/2,0,0],[1,1,0.42]),mesh(sph(0.2,12,8),skin,[0,0.08,1.1],[0,0,0],[1,0.45,0.7]));
  P.jaw.add(mesh(cone(0.3,1.12,14),skin,[0,-0.05,0.52],[Math.PI/2,0,0],[1,1,0.3]));
  h.children.forEach(o=>{if(o.geometry&&o.geometry.type=='ConeGeometry'&&Math.abs(o.rotation.x-Math.PI)<0.01&&Math.abs(o.position.x)>0.2){const f=Math.max(0.2,1-(o.position.z-0.05)/1.2);o.position.x=Math.sign(o.position.x)*0.3*f;o.scale.setScalar(1.4)}});
  for(let i=0;i<5;i++){const z=-0.7+i*0.34;b.add(mesh(box(0.4,0.1,0.26),bronze,[0,0.36,z]),mesh(box(0.44,0.03,0.04),gold,[0,0.41,z+0.13]))}
  for(const s of[-1,1])for(let i=0;i<3;i++)b.add(mesh(box(0.02,0.07,0.32),rune,[s*0.54,0.04,-0.5+i*0.45]));
  h.add(mesh(new T.TorusGeometry(0.18,0.04,6,16),gold,[0,0.3,0.12],[Math.PI/2,0,0]),mesh(cone(0.09,0.3,4),gold,[0,0.42,0.1]),mesh(new T.OctahedronGeometry(0.06,0),rune,[0,0.33,0.3]));
  for(const s of[-1,1])h.add(mesh(sph(0.085),glow(0xfff060),[s*0.18,0.3,0.2],[0,0,0],[1,0.8,0.8]));
  P.legs.forEach(l=>{const sx=l.position.x>0?1:-1;for(const s of[-1,0,1])l.add(mesh(cone(0.03,0.12,5),bone,[sx*0.42+s*0.05,-0.42,0.18],[Math.PI/2,0,0]))});
  root.userData.top=2.1}
 else if(id==='cobra'){const h=P.head,hd=P.hood;
  hd.add(mesh(new T.TorusGeometry(0.65,0.05,6,32),gold,[0,0,0.05],[0,0,0]));
  for(const s of[-1,1]){hd.add(mesh(sph(0.11),glow(0xff60ff),[s*0.3,0.18,0.62]),mesh(new T.TorusGeometry(0.12,0.025,6,16),gold,[s*0.3,0.18,0.64]));
   h.add(mesh(cone(0.028,0.14,6),bone,[s*0.07,0.0,0.4],[Math.PI,0,0]))}
  hd.add(mesh(new T.OctahedronGeometry(0.1,0),glow(0x40e0ff),[0,-0.25,0.64]));
  h.scale.setScalar(1.15);root.userData.top=3.5}
 // the rim of light that makes every monster stand out against the ground
 const rimC={jackal:0xffb050,mummy:0x9dff7a,croc:0x6af0d0,cobra:0xff7aff}[id];if(!rimC)return;
 const seen=new Set();root.traverse(o=>{const m=o.isMesh&&o.material;if(!m||m.isMeshBasicMaterial||m.transparent||seen.has(m))return;seen.add(m);
  const prev=m.onBeforeCompile,c=new T.Color(rimC).multiplyScalar(0.6);
  m.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);sh.uniforms.rimC={value:c};
   sh.fragmentShader='uniform vec3 rimC;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float fr=1.0-abs(dot(normalize(normal),normalize(vViewPosition)));totalEmissiveRadiance+=rimC*pow(fr,2.2);}')};
  const ck=m.customProgramCacheKey.bind(m);m.customProgramCacheKey=()=>ck()+'|rim';m.needsUpdate=true})}
})();
