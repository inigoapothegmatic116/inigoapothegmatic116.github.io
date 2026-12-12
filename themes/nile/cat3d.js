/* Treasures of the Nile: the family cat, in 3D: a long-haired tortoiseshell and white, with a black patch over one eye,
   ginger over the other, one ginger ear and one black, a big white ruff and a bushy dark tail. She lives on the title screen, beside the board and on the
   journey map. Between looking about and swishing her tail she licks her paw, rubs her head with it, and beams with
   happy closed eyes and rosy cheeks. Sculpted with engine/sculpt3d.js.
   Size: about 2.9 units tall, sitting on y = 0, facing +z. Another theme gives its own companion as THEME_CAT.
     const c = THEME_CAT.build(kit); c.userData.anim(seconds, {hop: 0..1, act: 'smile'})
   act asks for one thing now ('smile', 'lick', 'rub', 'wave', 'look'); without it she does as she pleases. */
(function(){
let S=null;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=k=>k*k*(3-2*k);
// what she does by herself: [act, seconds]
const DAY=[['look',3.2],['lick',4.2],['rub',3.8],['smile',2.8],['look',3.4],['wave',2.4],['smile',2.4],['look',2.6],['lick',3.4],['rub',4.4],['smile',3]],DAYLEN=DAY.reduce((a,d)=>a+d[1],0);
const THEME_CAT={height:2.95,
 build(k,{low=false}={}){const T=k.THREE;if(!S)S=window.Sculpt3D(T);const L=S.limb,B=S.blob,C=S.lin,mix=S.mix,nz=S.noise,V=(x,y,z)=>new T.Vector3(x,y,z),key=low?'cL-':'c-',cell=low?.05:.034;
  const root=new T.Group(),piv=(p,par)=>{const g=new T.Group();g.position.set(...p);(par||root).add(g);return g},mesh=(g,m,par,p=[0,0,0],r=[0,0,0],s=1)=>{const o=new T.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);if(s.length)o.scale.set(...s);else o.scale.setScalar(s);o.castShadow=true;par.add(o);return o};
  const coat=S.hide({kind:'fur',sc:17,bump:.03,amt:.22,rim:0x4a3a30,rough:.85,env:.4}),gold=new T.MeshStandardMaterial({color:0xffc63a,metalness:.55,roughness:.28,emissive:0x5a3600}),flat=(c,o={})=>new T.MeshBasicMaterial(Object.assign({color:c,toneMapped:false},o));
  // ---- her coat, painted on by place: hard-edged patches with ragged, furry borders ----
  if(low)coat.color.set(0xcfcac4);   // the map's desert sun is strong: this keeps her white fur from bleaching out
  const white=C(0xf7efe2),cream=C(0xe6d6bf),black=C(0x1b1715),brown=C(0x4c3325),ginger=C(0xc9742a),sand=C(0xe0a05a),pink=C(0xf2a0a6);
  const rag=(x,y,z)=>(nz(x*13,y*13,z*13)-.5)*.11+(nz(x*31,y*9,z*31)-.5)*.07,gin=(x,y,z)=>mix(ginger,sand,nz(x*9,y*5,z*9)*.75),blk=(x,y,z)=>mix(black,brown,nz(x*8,y*5,z*8)*.35),wht=(x,y,z)=>mix(white,cream,nz(x*6,y*4,z*6)*.4);
  const tortie=(x,y,z)=>{const a=nz(x*4.2+7,y*3.4,z*4.2)+rag(x,y,z)*.6;return a>.56?gin(x,y,z):a>.44?mix(brown,ginger,.3):blk(x,y,z)};
  const within=(x,y,cx,cy,rx,ry)=>Math.hypot((x-cx)/rx,(y-cy)/ry);
  const faceCol=(x,y,z)=>{const g=rag(x,y,z),X=x+g*.6,Y=y+g*.6;if(z<-.08)return Y<.3?wht(x,y,z):tortie(x,y,z);
   if(Math.abs(X-.015)<.075+clamp(.62-Y,0,.4)*.42&&Y<.96)return wht(x,y,z);          // the blaze and muzzle
   if(Y<.27)return wht(x,y,z);                                                        // chin and cheeks
   if(X<0){if(within(X,Y,-.4,.5,.4,.27)<1)return blk(x,y,z);return Y>.6?gin(x,y,z):wht(x,y,z)}   // black patch, ginger crown
   if(Y>.76||X>.6)return blk(x,y,z);return within(X,Y,.36,.52,.32,.3)<1?gin(x,y,z):blk(x,y,z)};  // ginger patch, black crown
  const bodyCol=(x,y,z)=>{const g=rag(x,y,z),X=x+g,Z=z+g;if(within(X,y+g,.47,.82,.2,.34)<1&&z>-.1)return blk(x,y,z);const bib=Z>.16-clamp(.5-y,0,.5)*.35&&Math.abs(X)<.42+clamp(.45-y,0,.4)*.9;return bib||y<.12?wht(x,y,z):tortie(x,y,z)};

  // ---- body: a soft pear, sitting, with a paler bib and round haunches ----
  const body=piv([0,0,0]);
  mesh(S.clay(key+'body',{cell,ops:[B([0,.62,-.12],[.6,.64,.6],.1),L([0,.6,.02],[0,1.22,.08],.46,.33,.14),B([.4,.36,.08],[.3,.35,.46],.1).both(),B([.4,.12,.5],[.17,.12,.25],.07).both()],col:bodyCol}),coat,body);
  // ---- long fur: tufts laid in rows, each with its own lean ----
  const tmpN=V(0,0,0),rn=(i,q)=>{const v=Math.sin(i*127.1+q*311.7)*43758.5;return v-Math.floor(v)},hx=c=>new T.Color(c[0],c[1],c[2]).getHex(),tuft=(p,d,l,rad,col,b=[0,-.25,0])=>({p,d,l,r:rad,b,c0:hx(col),c1:hx(mix(col,white,.12)),flat:.42,pow:.75});
  const fluff=(name,n,at,c=[0,.6,-.1])=>{if(low)n=n>>1;const had=S.has(key+name),list=[];if(!had)for(let i=0;i<n;i++)list.push(at(i,n));const g=S.spikes(key+name,list,{seg:4,rings:3});
   if(!had){const p=g.attributes.position,m=g.attributes.normal;for(let i=0;i<p.count;i++){tmpN.set(p.getX(i)-c[0],(p.getY(i)-c[1])*.5+.12,p.getZ(i)-c[2]).normalize();m.setXYZ(i,tmpN.x*.85+m.getX(i)*.15,tmpN.y*.85+m.getY(i)*.15,tmpN.z*.85+m.getZ(i)*.15)}}return g};
  // her white ruff, spilling over her chest from under the collar
  mesh(fluff('ruff',170,(i,n)=>{const a=(rn(i,1)-.5)*2.7,row=rn(i,2),y=1.24-row*.42,R=.34+row*.11;return tuft([Math.sin(a)*R,y,.08+Math.cos(a)*(R+.03)],[Math.sin(a)*.8,-.95,Math.cos(a)*.8],.2+rn(i,3)*.14,.085,wht(a,y,row))}),coat,body);
  // shaggy haunches and back
  mesh(fluff('back',150,(i,n)=>{const a=1.15+rn(i,1)*3.98,y=.22+rn(i,2)*.9,R=.6*Math.sqrt(Math.max(.1,1-Math.pow((y-.55)/.95,2))),x=Math.sin(a)*R,z=-.12+Math.cos(a)*R;return tuft([x*.97,y,z*.97],[Math.sin(a)*.75,-.8,Math.cos(a)*.75],.16+rn(i,3)*.12,.06,bodyCol(x,y,z))}),coat,body);
  // toe beans on her hind feet
  const bean=flat(0xf2a6a8);for(const s of[-1,1]){mesh(new T.SphereGeometry(.062,12,8),bean,body,[s*.4,.1,.735],[0,0,0],[1.25,.9,.35]);for(const i of[-1,0,1])mesh(new T.SphereGeometry(.027,8,6),bean,body,[s*.4+i*.065,.185-Math.abs(i)*.02,.705],[0,0,0],[1,1,.4])}

  // ---- tail: a chain that curls and sways ----
  const tail=[];{let par=body,at=[.1,.22,-.55];for(let i=0;i<8;i++){const q=piv(at,par),r=[.13,.17,.2,.215,.215,.2,.17,.12][i],col=(x,y,z)=>mix(blk(x+i,y,z),brown,.35+.4*nz(x*7+i,y*7,z*7));
   mesh(S.clay(key+'tail'+i,{cell:cell*1.05,ops:[L([0,-.02,0],[0,.22,0],r,r-.005,.03)],col}),coat,q);mesh(fluff('tf'+i,i===7?34:26,(j,n)=>{const a=rn(j,i+1)*6.283,y=rn(j,i+9)*.22;return tuft([Math.sin(a)*r*.9,y,Math.cos(a)*r*.9],[Math.sin(a),i===7?1.6:.85,Math.cos(a)],.15+rn(j,i+20)*.12,.055,col(Math.sin(a),y,Math.cos(a)),[0,.1,0])},[0,.1,0]),coat,q);tail.push(q);par=q;at=[0,.2,0]}}

  // ---- front legs: two joints that stretch to reach wherever a paw is sent ----
  const UP=.44,LO=.42,upG=S.clay(key+'up',{cell:cell*.9,ops:[L([0,0,0],[0,-UP,0],.17,.14,.05)],col:wht}),loG=S.clay(key+'lo',{cell:cell*.9,ops:[L([0,0,0],[0,-LO,0],.14,.132,.05)],col:wht}),
   pawG=S.clay(key+'paw',{cell:cell*.75,ops:[B([0,0,.03],[.165,.125,.19],.05),B([.085,-.015,.165],[.062,.07,.07],.03).both(),B([0,-.01,.19],[.062,.075,.07],.03)],col:wht});
  const arms=[-1,1].map(s=>{const sh=V(s*.25,1.02,.24),a={s,sh,up:piv([sh.x,sh.y,sh.z],body),lo:piv([0,0,0],body),paw:piv([0,0,0],body),at:V(s*.2,.13,.5),rot:new T.Quaternion()};mesh(upG,coat,a.up);mesh(loG,coat,a.lo);mesh(pawG,coat,a.paw);
   // pads under the paw
   mesh(new T.SphereGeometry(.07,12,8),bean,a.paw,[0,-.108,.03],[0,0,0],[1.1,.4,.9]);for(const i of[-1,0,1])mesh(new T.SphereGeometry(.03,8,6),bean,a.paw,[i*.075,-.075,.185-Math.abs(i)*.02],[0,0,0],[1,.6,1]);return a});

  // ---- head: big and round, with everything that makes a face ----
  const head=piv([0,1.36,.1],body);
  mesh(S.clay(key+'head',{cell:low?.05:.031,ops:[B([0,.54,0],[.76,.64,.62],.1),B([.4,.34,.2],[.34,.29,.32],.12).both(),B([.095,.265,.56],[.135,.1,.11],.06).both(),B([0,.16,.5],[.12,.07,.1],.06)],col:faceCol}),coat,head);
  // cheek whisker-fluff, and a tousled crown
  mesh(fluff('cheeks',76,(i,n)=>{const s=i%2?1:-1,u=rn(i,1),y=.62-u*.56,z=.26-rn(i,2)*.34,x=s*(.69-Math.pow(Math.abs(y-.42),2)*.75);return tuft([x*.97,y,z],[s*.8,-.75+rn(i,4)*.25,-.15],.17+rn(i,3)*.13,.062,faceCol(x*.95,y-.04,Math.max(z,0)),[0,-.15,0])},[0,.5,0]),coat,head);
  mesh(fluff('crown',34,(i,n)=>{const x=(rn(i,1)-.5)*.62,z=-.05+rn(i,2)*.3;return tuft([x,1.13-x*x*.5-z*z*.6,z],[x*.7,.7,-.5+rn(i,4)*.5],.1+rn(i,3)*.08,.045,faceCol(x,1.05,z))},[0,.5,0]),coat,head);
  const ears=[-1,1].map(s=>{const e=piv([s*.43,.97,-.02],head);const q=piv([0,0,0],e);q.scale.x=s;mesh(S.clay(key+'ear'+s,{cell:cell*.8,ops:[L([0,-.1,0],[.07,.44,-.03],.265,.045,.05),B([.02,.14,.27],[.15,.27,.17],.05).dig()],col:(x,y,z,nx,ny,n)=>z>.035&&Math.abs(x-.03)<.14&&y>-.12&&y<.34&&n>.2?mix(pink,C(0xd07a78),clamp(.5-y,0,1)*.6):s<0?gin(x,y,z):mix(blk(x,y,z),ginger,clamp(.12-y,0,.3)*1.5)}),coat,q);
   mesh(fluff('et'+s,12,i=>tuft([-.03+rn(i,1)*.12,-.04+rn(i,2)*.08,.1],[(rn(i,3)-.5)*.6,1,.35],.16+rn(i,4)*.1,.022,wht(i,0,0),[0,0,.1])),coat,q);return e});
  mesh(new T.TorusGeometry(.085,.02,8,20),gold,ears[1],[.24,.06,.05],[0,.5,0]);

  // eyes: painted the anime way, deep green with two lights in each
  const tex=k.catEye||(k.catEye=k.canvasTex(256,256,(x,w)=>{x.clearRect(0,0,w,w);const disc=(a,b,r,f,ry)=>{x.beginPath();x.ellipse(a,b,r,ry||r,0,0,7);x.fillStyle=f;x.fill()};disc(128,128,126,'#0b0b12');
   let g=x.createLinearGradient(0,20,0,236);g.addColorStop(0,'#7a4a08');g.addColorStop(.42,'#d99a1c');g.addColorStop(.75,'#f2cf45');g.addColorStop(1,'#e6f08a');disc(128,132,110,g);g=x.createRadialGradient(128,205,4,128,205,74);g.addColorStop(0,'rgba(255,255,190,.95)');g.addColorStop(1,'rgba(255,255,190,0)');disc(128,132,108,g);
   disc(128,124,58,'#07070d',84);disc(88,80,35,'#fff',39);disc(168,178,17,'#fff');disc(172,86,9,'rgba(255,255,255,.85)')}));
  const eg=new T.SphereGeometry(.205,28,20);{const p=eg.attributes.position,u=eg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/.41,.5+p.getY(i)/.41)}
  const em=flat(0xffffff,{map:tex}),lines=[flat(0xffeec8),flat(0x2a130a)],eyes=[-1,1].map(s=>{const line=lines[s<0?0:1],e=piv([s*.3,.5,.505],head);e.rotation.set(-.03,s*.3,0);const open=mesh(eg,em,e,[0,0,0],[0,0,0],[1,1.16,.42]);
   // the happy eye: an upturned curve, with two little lashes
   const joy=piv([0,-.06,.1],e);mesh(new T.TorusGeometry(.155,.03,10,26,Math.PI),line,joy,[0,0,0],[0,0,0],[1,.92,.7]);for(const q of[-1,1])mesh(new T.SphereGeometry(.03,10,8),line,joy,[q*.155,0,0],[0,0,0],[1,1,.7]);joy.visible=false;return{open,joy,s}});
  const nose=mesh(new T.SphereGeometry(.052,14,10),new T.MeshStandardMaterial({color:0x3a2226,roughness:.25,emissive:0x120608}),head,[0,.335,.668],[0,0,0],[1.25,.8,.6]);
  // mouth: a small curly smile, and a wide open one for when she is delighted
  const curl=piv([0,.262,.662],head);for(const s of[-1,1])mesh(new T.TorusGeometry(.055,.0125,8,16,Math.PI),flat(0x5a2c30),curl,[s*.055,0,0],[0,0,Math.PI]);
  const grin=piv([0,.275,.675],head);{const sh=new T.Shape();sh.moveTo(-.13,0);sh.quadraticCurveTo(-.065,-.035,0,0);sh.quadraticCurveTo(.065,-.035,.13,0);sh.bezierCurveTo(.125,-.2,-.125,-.2,-.13,0);mesh(new T.ShapeGeometry(sh,16),flat(0x9a1f3c,{side:T.DoubleSide}),grin);mesh(new T.CircleGeometry(.058,18),flat(0xff8aa4),grin,[0,-.105,.004],[0,0,0],[1.15,.72,1]);for(const s of[-1,1])mesh(new T.ConeGeometry(.017,.045,6),flat(0xffffff),grin,[s*.075,-.032,.008],[Math.PI,0,0])}
  const tongue=piv([0,.2,.62],head);mesh(S.clay('c-tongue',{cell:.018,ops:[B([0,0,.06],[.062,.026,.12],.03),B([0,.0,.14],[.055,.026,.05],.03)],col:()=>pink}),new T.MeshStandardMaterial({vertexColors:true,roughness:.35,emissive:0x50101c}),tongue);
  // rosy cheeks
  const puff=k.catPuff||(k.catPuff=k.canvasTex(64,64,(x,w)=>{const g=x.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.clearRect(0,0,w,w);x.fillStyle=g;x.fillRect(0,0,w,w)}));
  const blush=flat(0xff6f96,{map:puff,transparent:true,opacity:.4,depthWrite:false});for(const s of[-1,1]){const b=mesh(new T.PlaneGeometry(.3,.19),blush,head,[s*.5,.285,.505],[-.1,s*.62,0]);b.castShadow=false}
  const wm=flat(0xffffff);for(const s of[-1,1])for(const i of[-1,0,1])mesh(new T.CylinderGeometry(.005,.009,.42,5),wm,head,[s*.5,.3+i*.06,.56],[0,s*-.35,s*(Math.PI/2+i*.16)]).castShadow=false;
  // her collar with its jewels and bell
  mesh(new T.TorusGeometry(.37,.06,10,36),gold,body,[0,1.3,.09],[Math.PI/2+.12,0,0],[1,1,1.25]);[-2,-1,0,1,2].forEach(i=>{const a=i*.5;mesh(new T.SphereGeometry(.05,12,10),new T.MeshStandardMaterial({color:i%2?0x2f7bff:0xff3a44,roughness:.15,emissive:i%2?0x0a2a7a:0x7a0a10}),body,[Math.sin(a)*.43,1.275,.09+Math.cos(a)*.43])});
  const bell=piv([0,1.2,.53],body);mesh(new T.SphereGeometry(.095,18,14),gold,bell,[0,-.07,0]);mesh(new T.BoxGeometry(.1,.016,.02),flat(0x5a3600),bell,[0,-.09,.088]);

  // hearts that drift up when she is happy
  const ht=k.catHeart||(k.catHeart=k.canvasTex(64,64,(x,w)=>{x.clearRect(0,0,w,w);x.fillStyle='#ff6f96';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(32,54);x.bezierCurveTo(2,34,8,8,24,10);x.bezierCurveTo(30,11,32,17,32,20);x.bezierCurveTo(32,17,34,11,40,10);x.bezierCurveTo(56,8,62,34,32,54);x.fill();x.stroke()}));
  const hearts=[0,1,2].map(i=>{const h=new T.Sprite(new T.SpriteMaterial({map:ht,transparent:true,depthWrite:false,toneMapped:false}));h.visible=false;root.add(h);return h});

  // ---- how she moves ----
  const W={look:1,lick:0,rub:0,smile:0,wave:0,hop:0},DOWN=V(0,-1,0),d=V(),pole=V(),dir=V(),el=V(),to=V(),q=new T.Quaternion(),q2=new T.Quaternion(),e3=new T.Euler(),tmp=V(),tgt=V();let last=null,act='look',actT=0,blinkAt=1.5,blink=0,asked=null,askT=0;
  const inHead=(x,y,z)=>tmp.set(x,y,z).applyMatrix4(head.matrix);
  // send a paw to a point: bend the elbow outward, stretch a little if it is far
  const reach=(a,px,py,pz)=>{to.set(px,py,pz);d.copy(to).sub(a.sh);const dist=Math.max(.2,d.length()),f=Math.max(1,dist/(UP+LO)*1.01),A=UP*f,Bb=LO*f;d.divideScalar(dist);const ca=clamp((A*A+dist*dist-Bb*Bb)/(2*A*dist),-1,1),sa=Math.sqrt(1-ca*ca);pole.set(a.s*.9,-.35,-.35).addScaledVector(d,-pole.dot(d)).normalize();dir.copy(d).multiplyScalar(ca).addScaledVector(pole,sa);
   a.up.quaternion.setFromUnitVectors(DOWN,dir);a.up.scale.set(1,f,1);el.copy(a.sh).addScaledVector(dir,A);a.lo.position.copy(el);dir.copy(to).sub(el).normalize();a.lo.quaternion.setFromUnitVectors(DOWN,dir);a.lo.scale.set(1,f,1);a.paw.position.copy(to)};
  root.userData.act=()=>act;root.userData.ask=(a)=>{asked=a;askT=0};
  root.userData.anim=(t,o={})=>{const dt=last==null?.016:clamp(t-last,0,.1);last=t;
   // what is she doing?
   if(o.act)act=o.act;else if(asked){askT+=dt;act=asked;if(askT>2.8)asked=null}else{let u=(t+(o.ph||0))%DAYLEN,i=0;while(u>DAY[i][1]){u-=DAY[i][1];i++}act=DAY[i][0]}
   if(o.hop)act='hop';actT+=dt;for(const n in W)W[n]=clamp(W[n]+(n===act?1:-1)*dt*(n==='hop'||act==='hop'?9:3.2),0,1);
   const w={};for(const n in W)w[n]=ease(W[n]);const hop=w.hop,still=1-hop,sn=Math.sin;
   // breathing, and a happy bounce
   const breath=sn(t*2.3)*.012,bounce=w.smile*Math.abs(sn(t*5.2)),sq=1+breath-bounce*.02+hop*.1;body.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));body.position.y=bounce*.09;body.rotation.set(hop*.28,0,w.smile*sn(t*2.6)*.06+w.wave*-.05);
   // the head: looks about, dips to lick, leans into the rub, tilts when happy
   const lap=sn(t*9),cir=t*5.2,lookY=sn(t*.72)*.42+sn(t*.31+1)*.18;
   head.rotation.set(w.look*(sn(t*.9)*.05)+w.lick*(.2+lap*.075)+w.rub*(.24+sn(cir)*.09)-w.smile*.1-hop*.36,w.look*lookY+w.lick*.2+w.rub*(-.1+sn(cir)*.08)+w.wave*-.08,w.look*sn(t*.55)*.07+w.lick*-.1+w.rub*(-.3+sn(cir+1)*.08)+w.smile*sn(t*2.6)*.15+w.wave*.13);
   head.position.y=1.36-w.lick*.03;head.updateMatrix();
   // the paws: L stays down, R does the washing; both go forward in a leap
   const R=arms[1],Lf=arms[0];tgt.set(.2,.13,.5);
   const blendTo=(v,k2)=>tgt.lerp(v,k2);
   if(w.lick)blendTo(inHead(.06,.085+lap*.03,.9),w.lick);
   if(w.rub){const c=.5+.5*Math.cos(cir);blendTo(inHead(.5+.12*sn(Math.PI*c),.36+c*.52,.6-c*.22),w.rub)}
   if(w.wave)blendTo(inHead(.82+sn(t*9)*.07,.62,.42),w.wave);
   if(w.smile)blendTo(inHead(.36,.02,.66),w.smile);
   if(hop)blendTo(V(.24,1.15,1.05),hop);reach(R,tgt.x,tgt.y,tgt.z);
   // pads face her mouth when licking, the cheek when rubbing, and you when waving
   q.identity();const turn=(x,y,z,k2)=>{if(k2)q.slerp(q2.setFromEuler(e3.set(x,y,z)),k2)};turn(-1.9,Math.PI,0,w.lick);turn(-1.5,-.7,.6,w.rub);turn(-1.55+sn(t*9)*.1,0,-.2+sn(t*9)*.3,w.wave);turn(-1.5,0,.25,w.smile);turn(-.5,0,0,hop);R.paw.quaternion.copy(q);
   tgt.set(-.2,.13,.5);if(w.smile)blendTo(inHead(-.36,.02,.66),w.smile);if(hop)blendTo(V(-.24,1.15,1.05),hop);reach(Lf,tgt.x,tgt.y,tgt.z);q.identity();turn(-1.5,0,-.25,w.smile);turn(-.5,0,0,hop);Lf.paw.quaternion.copy(q);
   // the face
   blinkAt-=dt;if(blinkAt<0){blink=1;blinkAt=Math.random()<.25?.28:1.8+Math.random()*2.6}blink=Math.max(0,blink-dt*7.5);
   const happy=Math.max(w.smile,w.rub*.98,w.lick*.0),joy=happy>.5,sleepy=w.lick*.3,lid=joy?0:clamp((1-ease(1-Math.abs(blink*2-1))*(blink>0?1:0))*(1-sleepy)*(1-happy*1.7),.05,1);
   for(const e of eyes){e.open.visible=!joy;e.joy.visible=joy;e.open.scale.y=1.16*lid;e.open.position.y=-(1-lid)*.05;e.joy.scale.setScalar(.8+.2*clamp(happy*2-1,0,1))}
   const wide=Math.max(w.smile,hop,w.wave*.8);grin.visible=wide>.25;grin.scale.set(.7+.5*wide,(.35+.95*wide)*(1+.06*sn(t*7)),1);curl.visible=!grin.visible;
   const out=w.lick*clamp(.55+lap*.75,0,1);tongue.visible=out>.05;tongue.scale.set(1,1,.35+out*1.05);tongue.rotation.x=.35-lap*.5;blush.opacity=.34+.6*Math.max(w.smile,w.rub*.7);
   // ears flick, tail sways and curls
   ears.forEach((e,i)=>{const f=Math.pow(Math.max(0,sn(t*.83+i*2.1)),40);e.rotation.set(hop*-.55-w.lick*.06,0,(i?-1:1)*(.22+f*.32*sn(t*38)+w.smile*.1+(i?w.rub*(.25+.2*Math.cos(cir)):0)))});
   tail.forEach((g,i)=>{const s2=t*(1.5+w.smile*2.4)-i*.45;g.rotation.set(i===0?-1.25+hop*.5:.16+sn(s2*.7)*.05+hop*-.1,0,(i===0?-.5:i>4?-.28:-.06)+sn(s2)*(.07+.07*w.smile))});bell.rotation.z=sn(t*6)*(.06+.2*Math.max(w.smile,hop));
   hearts.forEach((h,i)=>{const u=(t*.62+i/3)%1,k2=w.smile*Math.sin(Math.PI*u);h.visible=k2>.03;h.position.set((i-1)*.75+sn(t*2+i*2)*.12,2.25+u*1.05,.5);h.scale.setScalar(.34*k2+.001);h.material.opacity=Math.min(1,k2*1.4)})};
  root.userData.anim(0);return root}};
window.THEME_CAT=THEME_CAT;
})();
