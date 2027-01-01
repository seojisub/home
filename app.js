import * as T from 'three';
import {GLTFLoader} from './GLTFLoader.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
const B=new URL('./',import.meta.url).href;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

// 글자 쪽 동작: 3D가 없어도 움직인다
const road=$('#road'),pans=$$('.pan'),N=pans.length,STEP=innerWidth<760?62:72;
road.style.height=`${100+STEP*N}svh`;
let cur=-1;
const show=i=>{if(i===cur)return;cur=i;pans.forEach((p,k)=>p.classList.toggle('on',k===i));$('#cnt').textContent=`${i+1} / ${N}`};
show(0);
$$('.cp').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(D[b.dataset.n].p);b.textContent=TXT('ui.copied')}catch{b.textContent=TXT('ui.copyfail')}setTimeout(()=>b.textContent=TXT('ui.copy'),1800)});
const secs=$$('section'),links=$$('#sn [data-go]'),NM={about:'about',work:'work',book:'book',pick:'pick',run:'run',class:'class',cc:'cc',tools:'cc',ask:'ask',contact:'ask'};

let gl;try{gl=new T.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true,powerPreference:'high-performance'})}catch{}
const progress=()=>{const r=road.getBoundingClientRect();return -r.top/(r.height-innerHeight)};
const nav=()=>{let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)k=i});links.forEach(a=>a.dataset.go===NM[secs[k].id]?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));return k};
if(!gl){$('#gl').remove();$('#ph').style.display='block';addEventListener('scroll',()=>{nav();show(cl(Math.round(progress()*N-.5),0,N-1))},{passive:true});nav()}
else start();

function start(){
 gl.setPixelRatio(Math.min(devicePixelRatio,2));gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;
 const sc=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,40);
 const pm=new T.PMREMGenerator(gl);sc.environment=pm.fromScene(new RoomEnvironment,.04).texture;sc.environmentIntensity=.6;
 const key=new T.DirectionalLight('#fff4dd',2.6);key.position.set(2,3.4,4);sc.add(key);
 const rim=new T.DirectionalLight('#9ff2ff',1.6);rim.position.set(-3,2,-3);sc.add(rim);
 const H=1.72,DIST=7;let hw=1,hh=1,tall=false;
 const size=()=>{const w=innerWidth,h=innerHeight;gl.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,1.05,DIST);cam.lookAt(0,.86,0);cam.updateProjectionMatrix();hh=Math.tan(cam.fov*Math.PI/360)*DIST;hw=hh*cam.aspect;tall=w/h<.95};
 size();addEventListener('resize',size);
 const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,20,22,.55)');g.addColorStop(1,'rgba(0,20,22,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
 const shadow=(w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.004;return m};

 // 나 (트리포 모델)
 const me=new T.Group;sc.add(me);const uP={value:calm?9:-.05},act={};let mx,head,base,shot,ready=0,t0=0;
 const st=$('#st');st.textContent=TXT('ui.load');
 const L=new GLTFLoader;
 // 차분한 발표 동작 (pt.json: 14초, 뼈대 회전값)
 const talk=fetch(B+'pt.json').then(r=>r.ok?r.json():null).then(j=>j&&new T.AnimationClip('talk',j.d,[new T.VectorKeyframeTrack('mixamorigHips.position',j.t,j.p),...Object.entries(j.q).map(([n,v])=>new T.QuaternionKeyframeTrack(`mixamorig${n}.quaternion`,j.t,v))])).catch(()=>null);
 const TALK=calm?'standing_relax':'talk';
 L.load(B+'m-me.glb',async g=>{const dc=await talk;
  const o=g.scene;o.scale.setScalar(H);me.add(o,shadow(1.05,.8));
  o.traverse(n=>{if(n.name==='mixamorigHead')head=n;if(n.isMesh){n.frustumCulled=false;
   const m=n.material;m.roughness=.92;m.metalness=0;
   const cut=(mat,up)=>{mat.onBeforeCompile=s=>{s.uniforms.uP=uP;
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vY;').replace('#include <project_vertex>','#include <project_vertex>\nvY=(modelMatrix*vec4(transformed,1.)).y;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vY;uniform float uP;').replace('#include <dithering_fragment>',up?'if(vY<uP)discard;\n#include <dithering_fragment>':'if(vY>uP)discard;float e=1.-smoothstep(0.,.14,uP-vY);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.95,.81,.36),e*(.35+.65*step(.5,fract(vY*70.))));\n#include <dithering_fragment>')};mat.customProgramCacheKey=()=>up?'u':'d'};
   cut(m,false);
   const w=new T.SkinnedMesh(n.geometry,new T.MeshBasicMaterial({color:'#ffffff',wireframe:true,transparent:true,opacity:.1}));w.bind(n.skeleton,n.bindMatrix);w.frustumCulled=false;cut(w.material,true);wire=w;hold=n.parent}});
  hold.add(wire);
  mx=new T.AnimationMixer(o);g.animations.forEach(a=>act[a.name]=mx.clipAction(a));
  act.walk.timeScale=0;for(const k of['greet_04','greet_01']){act[k].setLoop(T.LoopOnce);act[k].clampWhenFinished=true}
  if(dc){act.talk=mx.clipAction(dc);act.talk1=mx.clipAction(dc.clone());act.talk1.setLoop(T.LoopOnce);act.talk1.clampWhenFinished=true}else{act.talk=act.standing_relax;act.talk1=act.greet_04}
  mx.addEventListener('finished',e=>{if(e.action===shot){shot=null;base&&(base.reset().play(),base.crossFadeFrom(e.action,.5))}});
  ready=1;t0=performance.now();st.textContent='';window.READY=1;
 },e=>{if(e.total)st.textContent=`${TXT('ui.load')} ${Math.min(99,Math.round(e.loaded/e.total*100))}%`},()=>{st.textContent=TXT('ui.loadfail')});
 let wire,hold;
 const to=n=>{const a=act[n];if(!a||a===base)return;const old=shot||base;shot=null;base=a;a.reset().setEffectiveWeight(1).play();old&&a.crossFadeFrom(old,.45)};
 const once=n=>{const a=act[n];if(!a||shot||calm)return;shot=a;a.reset().setEffectiveWeight(1).play();base&&a.crossFadeFrom(base,.35)};

 // 입체 칠판
 const boards=new T.Group;sc.add(boards);const BW=1.2,BH=1.6,GAP=1.95,tl=new T.TextureLoader,wood=new T.MeshStandardMaterial({color:'#b98a56',roughness:.7}),bk=new T.MeshStandardMaterial({color:'#2a4a43',roughness:.9});
 const fr=new RoundedBoxGeometry(BW+.12,BH+.12,.12,3,.03),fa=new T.PlaneGeometry(BW,BH),tr=new RoundedBoxGeometry(BW*.8,.05,.16,2,.02),ck=new T.CylinderGeometry(.013,.013,.11,8),cm=['#fff','#f2cf5b','#ef8a80'].map(c=>new T.MeshStandardMaterial({color:c,roughness:1}));
 const bs=D.map(d=>{const h=new T.Group,b=new T.Group;b.position.y=BH/2+.1;const f=new T.Mesh(fr,wood),mt=new T.MeshStandardMaterial({color:'#24473f',roughness:.95}),p=new T.Mesh(fa,mt);p.position.z=.063;const t=new T.Mesh(tr,wood);t.position.set(0,-BH/2-.05,.12);b.add(f,p,t);
  cm.forEach((m,i)=>{const c=new T.Mesh(ck,m);c.rotation.z=Math.PI/2;c.position.set(-.3+i*.17,-BH/2-.012,.14);b.add(c)});
  h.add(b);h.userData={b,mt,c:d.c,sh:shadow(1.7,.7)};h.add(h.userData.sh);boards.add(h);return h});
 const tex=i=>{const h=bs[i];if(!h||h.userData.on)return;h.userData.on=1;tl.load(B+`c-${h.userData.c||14}.jpg`,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(h.userData.vid)return;h.userData.mt.map=t;h.userData.mt.color.set('#fff');h.userData.mt.needsUpdate=true})};

 // 칠판 안에서 릴스 장면 재생 (지금 보는 칠판만)
 const vids={};let vcur=-2;const play=i=>{if(i===vcur)return;vcur=i;for(const k in vids)vids[k].pause();const h=bs[i];if(!h||!D[i].v||calm)return;let v=vids[i];
  if(!v){v=vids[i]=document.createElement('video');v.crossOrigin='anonymous';v.src=B+`c-v${D[i].c}.mp4`;v.muted=v.loop=v.playsInline=true;v.preload='auto';const t=new T.VideoTexture(v);t.colorSpace=T.SRGBColorSpace;
   v.addEventListener('playing',()=>{h.userData.vid=1;h.userData.mt.map=t;h.userData.mt.color.set('#fff');h.userData.mt.needsUpdate=true},{once:true})}
  v.play().catch(()=>{})};
 // 목포 북항
 const port=new T.Group;port.visible=false;sc.add(port);
 const sea=new T.Mesh(new T.CylinderGeometry(1.35,1.35,.12,72),new T.MeshStandardMaterial({color:'#0c8599',roughness:.35}));sea.position.y=.06;port.add(sea);
 let boat,asked=0;const fit=(o,h)=>{const b=new T.Box3().setFromObject(o),s=h/(b.max.y-b.min.y);o.scale.setScalar(s);const c=b.getCenter(new T.Vector3);o.position.set(-c.x*s,-b.min.y*s,-c.z*s);const g=new T.Group;g.add(o);port.add(g);return g};
 const ask=()=>{if(asked++)return;L.load(B+'m-lighthouse.glb',g=>{fit(g.scene,1.25).position.set(-.35,.1,-.35)});L.load(B+'m-bridge_tower.glb',g=>{fit(g.scene,1.5).position.set(.55,.05,-.55)});L.load(B+'m-fishing_boat.glb',g=>{boat=fit(g.scene,.55);boat.position.set(.3,.08,.65)})};

 // 책: 누르면 book/ 이 열린다
 const tomes=new T.Group;tomes.visible=false;sc.add(tomes);{const tx=u=>{const t=tl.load(B+u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.6})},w=new T.MeshStandardMaterial({color:'#f3f5f4',roughness:.7}),pg=new T.MeshStandardMaterial({color:'#e9e4d6',roughness:1}),b=new T.Mesh(new T.BoxGeometry(1,1.48,.13),[pg,tx('book/img/spine.jpg'),pg,pg,tx('book/img/cover.jpg'),w]);b.position.y=.74;tomes.add(b,shadow(1.7,.8))}

 // 구간별 자리: x는 화면 반너비 비율
 const P={home:{x:.52,y:0,s:1.12,r:-.18},about:{x:-.56,y:0,s:1.06,r:.3},work:{x:-.74,y:0,s:.92,r:1.05},book:{x:-.78,y:0,s:.92,r:.45},pick:{x:-1.9,y:0,s:.8,r:.6},run:{x:1.9,y:0,s:.8,r:-.6},class:{x:.8,y:-.1,s:.8,r:-.35},contact:{x:-.42,y:0,s:1.1,r:.2},cc:{x:1.9,y:0,s:.8,r:-.6},tools:{x:1.9,y:0,s:.8,r:-.6},ask:{x:-1.9,y:0,s:.8,r:.6}};
 const M={home:{x:.06,y:.56,s:.76,r:-.1},about:{x:0,y:.72,s:.62,r:.2},work:{x:-.62,y:.5,s:.52,r:1.12},book:{x:-.62,y:.72,s:.46,r:.35},pick:{x:-2.4,y:.5,s:.5,r:.6},run:{x:2.4,y:.5,s:.5,r:-.6},class:{x:2.4,y:.72,s:.5,r:-.4},contact:{x:0,y:.72,s:.62,r:.15},cc:{x:2.4,y:.5,s:.5,r:-.6},tools:{x:2.4,y:.5,s:.5,r:-.6},ask:{x:-2.4,y:.5,s:.5,r:.6}};
 const now={x:.5,y:0,s:1,r:0},mouse={x:0,y:0},look={x:0,y:0};
 addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1},{passive:true});
 const v=new T.Vector3;
 addEventListener('click',e=>{if(!ready||e.target.closest('a,button'))return;v.set(me.position.x,.9*now.s+me.position.y,0).project(cam);const x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;if(Math.abs(e.clientX-x)<innerHeight*.13*now.s&&Math.abs(e.clientY-y)<innerHeight*.4*now.s)base!==act.talk&&once('talk1')});

 let last=performance.now(),pr=0,sec='',first=1;
 const tick=n=>{
  requestAnimationFrame(tick);if(document.hidden)return;
  const dt=Math.min(.2,(n-last)/1000);last=n;const e=k=>first||calm?1:1-Math.exp(-k*dt);
  const id=secs[nav()].id,q=(tall?M:P)[id];
  if(id!==sec){sec=id;if(ready){to({home:TALK,about:'fold_arms',work:'walk',book:'fold_arms',class:'wait',contact:TALK}[id])}}
  for(const k in now)now[k]=mix(now[k],q[k],e(k==='r'?5:4.2));
  me.position.set(now.x*hw,now.y,.45);me.scale.setScalar(now.s);
  if(ready){
   if(!calm&&uP.value<3){const a=(n-t0)/2600;uP.value=a<1?-.05+a*2.75:4}
   if(!base){to({work:'walk',about:'fold_arms',class:'wait'}[sec]||TALK)}
   act.walk.time=((pr*N*1.05)%1+1)%1*act.walk.getClip().duration;
   mx.update(calm?0:dt);
   look.x=mix(look.x,mouse.x,e(3));look.y=mix(look.y,mouse.y,e(3));
   if(head&&!calm&&sec!=='work'&&!shot){head.rotation.y+=cl(look.x-now.x*.6,-.8,.8)*.45;head.rotation.x+=look.y*.16}
  }
  // 칠판 길
  const raw=progress(),rr=road.getBoundingClientRect(),near=rr.top<innerHeight&&rr.bottom>0,sy=(Math.max(0,rr.top)+Math.min(0,rr.bottom-innerHeight))/innerHeight*2*hh;boards.position.y=-sy;boards.visible=near;if(!near)play(-1);pr=mix(pr,cl(raw,-.1,1.05),e(9));
  if(near){const f=pr*N-.5,i=cl(Math.round(f),0,N-1);show(i);play(Math.abs(f-i)<.3?i:-1);for(let k=-1;k<4;k++)tex(i+k);
   const fx=(tall?.2:-.13)*hw,bs_=tall?.7:1.14,by=tall?.96:0,fade=tall?.5:1;
   bs.forEach((h,k)=>{const d=k-f,u=h.userData;h.visible=d>-3.2&&d<3.4;if(!h.visible)return;
    const o=Math.max(0,Math.abs(d)-.22)/.78;
    h.position.set(fx+(d>0?o*o*1.35+Math.max(0,d-1)*1.6:-o*2.1)*GAP*bs_*.8,by-(tall&&d>0?o*.35:0),-.25-(d<0?o*2.2:-o*.4*fade));h.scale.setScalar(bs_);
    const up=calm?1:sm(.62,.16,d);u.b.position.y=(BH/2+.1)*Math.sin(up*Math.PI/2)+.06;u.b.position.z=-(BH/2)*Math.cos(up*Math.PI/2);u.b.rotation.x=-(1-up)*Math.PI/2;
    u.b.rotation.y=d<0?cl(o)*.6:0;u.sh.material.opacity=tall?0:up})}
  // 북항
  const cr=$('#class').getBoundingClientRect(),cv=cr.top<innerHeight*1.4&&cr.bottom>-200;if(cv)ask();port.visible=cv;
  if(cv){const c=cl((innerHeight-cr.top)/(cr.height+innerHeight)),off=(cr.top+cr.height/2-innerHeight/2)/innerHeight;port.position.set((tall?-.18:.4)*hw,(tall?.78:.08)-(tall?cr.top/innerHeight*1.5*hh:off*2*hh*.9),-.9);port.scale.setScalar(tall?.62:.98);port.rotation.y=-1.1+c*2.2;if(boat&&!calm){boat.position.y=.07+Math.sin(n*.0016)*.02;boat.rotation.z=Math.sin(n*.0012)*.04}}
  // 책
  const br=$('#book').getBoundingClientRect(),bv=br.top<innerHeight&&br.bottom>0;tomes.visible=bv;
  if(bv){const off=(br.top+br.height/2-innerHeight/2)/innerHeight;tomes.position.set((tall?.22:-.3)*hw,(tall?.78:.06)-(tall?br.top/innerHeight*1.5*hh:off*2*hh*.9),0);tomes.scale.setScalar(tall?.5:1.02);tomes.rotation.y=.5-off*.5+(calm?0:look.x*.2)}
  gl.render(sc,cam);first=0;
 };
 requestAnimationFrame(tick);
}
