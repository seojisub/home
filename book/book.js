// 입체 웹책 엔진: 표지, 펼치기, 책장 넘기기, 읽기 화면. 장마다 다른 것은 ch/이름.js와 ch/이름-scene.js에 있습니다.
import * as T from 'three';
import {GLTFLoader} from 'gltf';
import {RoomEnvironment} from 'room';
import TOC,{NUMBERED} from './toc.js';
const L=window.LIB||'./lib/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const store={get(k){try{return JSON.parse(localStorage.getItem('maxbook:'+k))}catch{return null}},set(k,v){try{localStorage.setItem('maxbook:'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hash=h=>{try{history.replaceState(null,'',h)}catch{}};
const phone=()=>innerWidth<860;

/* ---------- 글 쪽: 3D가 없어도 읽힙니다 ---------- */
let ch=null,cur=-1,mode='cover',stage=null;
let _n=0;const LIST=TOC.map(p=>[p[0],p[1],p[2].map(([t,id])=>({no:++_n,t,id}))]),byId=id=>LIST.flatMap(p=>p[2]).find(c=>c.id===id),FIRST=LIST.flatMap(p=>p[2]).find(c=>c.id).id;
const no=m=>NUMBERED?m.no+'장':'미리 보기';
const tocHtml=LIST.map(([p,t,c])=>`<section><h3><span>${p}</span>${esc(t)}</h3><ol>${c.map(x=>x.id?`<li class="on"><a href="#${x.id}-1">${NUMBERED?`<b>${x.no}장</b>`:''}${esc(x.t)}<em>읽기</em></a></li>`:`<li>${NUMBERED?`<b>${x.no}장</b>`:''}${esc(x.t)||'준비 중'}</li>`).join('')}</ol></section>`).join('');
$$('[data-tocbox]').forEach(e=>e.innerHTML=tocHtml);
const dlg=$('#toc'),play=$('#play');
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('[data-toc]')){sections();dlg.showModal()}
 else if(b.matches('[data-close]')){b.closest('dialog').close()}
 else if(b.dataset.zoom!==undefined){const i=$('img',b),z=$('#zoom');$('img',z).src=i.src;$('img',z).alt=i.alt;$('.zw',z).className='zw'+(i.width/i.height<1?' pt':+i.getAttribute('width')<1300?' full':'');z.showModal();$('.zw',z).scrollTo(0,0)}
 else if(b.dataset.play){$('#play iframe').src=b.dataset.play;play.showModal()}
 else if(b.dataset.act){const g=b.closest('[data-g],.pick');g&&$$('[data-act]',g).forEach(x=>(g.dataset.multi===undefined||x===b)&&x.setAttribute('aria-pressed',x===b));toWin(b);stage?.act?.(b.dataset.act,b);acts[b.dataset.act]?.(b)}
 else if(b.closest('#toc')&&b.hash)dlg.close();
});
play.addEventListener('close',()=>$('#play iframe').removeAttribute('src'));
[dlg,play,$('#zoom')].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
const sections=()=>{$('#insec').innerHTML=ch?`<h3>지금 읽는 ${NUMBERED?ch.no+'장':'장'}</h3><ol>${ch.secs.map((s,i)=>`<li class="on"><a href="#${ch.id}-${i+1}" ${i===cur?'aria-current="true"':''}>${esc(s.t)}</a></li>`).join('')}</ol>`:''};
const acts={};
let big=store.get('big')||0;const size=()=>document.documentElement.style.setProperty('--fs',[17,19,21][big]+'px');size();
$('#fs').onclick=()=>{const k=cur;big=(big+1)%3;store.set('big',big);size();$('#fs').setAttribute('aria-label',`글자 크기, 지금 ${['보통','크게','아주 크게'][big]}`);if(k>=0)go(k,true)};

function prompts(root){
 $$('.prompt',root).forEach((p,n)=>{
  const f=$$('i',p),lb=(p.dataset.l||'').split('|'),key=`${ch.id}:p${n}`,sv=store.get(key)||[],org=f.map(x=>x.textContent);
  const text=()=>$$('p:not(.p-t)',p).map(x=>x.innerText).join('\n\n').replace(/\n{3,}/g,'\n\n');
  const box=document.createElement('div');box.className='fill';
  box.innerHTML=(f.length?`<div class="flds">${f.map((x,i)=>`<label for="p${n}f${i}">${esc(lb[i]||'빈칸')}<input id="p${n}f${i}" autocomplete="off" placeholder="${esc(org[i].replace(/[【】]/g,''))}"></label>`).join('')}</div>`:'')+`<p class="acts"><button class="copy">요청문 복사하기</button><span role="status"></span></p>`;
  const put=i=>{const v=$(`#p${n}f${i}`,box).value.trim();f[i].textContent=v||org[i];f[i].className=v?'has':'';stage?.act?.('field',{p:n,i,v})};
  f.forEach((x,i)=>{const e=$(`#p${n}f${i}`,box);e.value=sv[i]||'';put(i);e.oninput=()=>{put(i);store.set(key,f.map((_,k)=>$(`#p${n}f${k}`,box).value))};e.onchange=()=>{if(ch.show?.(n,i))peek(1900)}});
  p.before(box);p.after(Object.assign(document.createElement('p'),{className:'acts'}));p.nextElementSibling.append($('.copy',box),$('.acts [role=status]',box));$('.acts',box)?.remove();if(!f.length)box.remove();
  const st=$('[role=status]',p.nextElementSibling);
  $('.copy',p.nextElementSibling).onclick=async()=>{const t=text();try{await navigator.clipboard.writeText(t);st.textContent='복사했습니다'}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);st.textContent='글을 골라 두었습니다. 직접 복사해 주세요'}setTimeout(()=>st.textContent='',4000)};
 })}
function checks(root){const c=$$('.ck',root);if(!c.length)return;const k=`${ch.id}:ck`,sv=store.get(k)||[];
 c.forEach((e,i)=>{e.id='ck'+i;e.checked=!!sv[i];e.onchange=()=>{peek(1700);store.set(k,c.map(x=>x.checked));stage?.act?.('check',c.map(x=>x.checked))}});acts.checks=()=>stage?.act?.('check',c.map(x=>x.checked))}

// 휴대폰: 입체 장면은 글 뒤 배경, 창(win)이 지나갈 때만 또렷해집니다. 컴퓨터에서는 창이 보이지 않습니다.
let wins=[],peekT=0,peekUntil=0;
const peek=ms=>{if(!phone())return;peekUntil=performance.now()+ms;$('#paper').classList.add('peek');clearTimeout(peekT);peekT=setTimeout(()=>$('#paper').classList.remove('peek'),ms)};
function windows(){
 const W=c=>{const d=document.createElement('div');d.className='win '+c;d.setAttribute('aria-hidden','true');return d};
 const pap=$('#paper');
 $$('section',pap).forEach((sec,i)=>{
  $$('.acts [data-act],.pick',sec).map(b=>{let e=b;while(e.parentElement!==sec)e=e.parentElement;return e}).filter((e,k,a)=>a.indexOf(e)===k).forEach(e=>e.before(W('do')));
  const k=[...sec.children].findIndex(x=>x.matches('.win'));if(i&&(k<0||k>3))sec.prepend(W('op'));
  let g=null;[...sec.childNodes].forEach(n=>{if(n.classList?.contains('win')){g=null;return}if(!g){g=document.createElement('div');g.className='seg';n.before(g)}g.append(n)})});
 $('.chh',pap).before(W('op'));wins=$$('.win',pap);
}
const toWin=b=>{if(!phone())return;const p=b.getBoundingClientRect().top,w=wins.filter(x=>x.classList.contains('do')&&x.getBoundingClientRect().top<p).pop();if(!w)return;const q=w.getBoundingClientRect();if(q.top<40||q.bottom>innerHeight*.8)scrollBy({top:q.top-62,behavior:calm?'auto':'smooth'})};
const secEls=()=>$$('#paper>section');
async function load(id){
 if(ch?.id===id)return;const x=byId(id);if(!x)throw 0;
 const m={...(await import(`./ch/${id}.js`)).default,id,no:x.no,title:x.t};ch=m;
 $('#paper').innerHTML=`<div class="chh"><p>${no(m)}</p><h1>${esc(m.title)}</h1><p class="s">${esc(m.sub)}</p></div>`+m.secs.map((s,i)=>`<section id="${m.id}-${i+1}" tabindex="-1">${s.html}</section>`).join('')+`<nav class="pn"><button class="bt o" id="pv">앞으로</button><span id="pp"></span><button class="bt" id="nx">다음</button></nav>`;
 $('#pv').onclick=()=>go(cur-1);$('#nx').onclick=()=>go(cur+1);
 const r=$('#cmp1');if(r){const t=$('.cmp .top');const f=()=>t.style.clipPath=`inset(0 ${100-r.value}% 0 0)`;r.oninput=f;f()}
 if(gl)stage=m.scene(kit());
 prompts($('#paper'));checks($('#paper'));windows();
}
const topOf=i=>{const e=secEls()[i];return e?e.getBoundingClientRect().top+scrollY-(phone()?52:76):0};
function go(i,now){if(!ch)return;i=cl(i,0,ch.secs.length-1);scrollTo({top:i?topOf(i):0,behavior:now||calm?'auto':'smooth'})}
function watch(){
 if(mode!=='read'||!ch)return;const s=secEls(),line=phone()?innerHeight*.5:innerHeight*.45;let k=0;s.forEach((e,i)=>{if(e.getBoundingClientRect().top<line)k=i});
 $('#pg').style.transform=`scaleX(${cl(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))})`;
 if(k!==cur){const old=cur;cur=k;$('#pp').textContent=$('#where').textContent=`${no(ch)}  ${k+1} / ${ch.secs.length}`;store.set('at',[ch.id,k]);$('#pv').disabled=!k;$('#nx').disabled=k===ch.secs.length-1;
  hash(`#${ch.id}-${k+1}`);turn(k,old)}
}
addEventListener('scroll',watch,{passive:true});
addEventListener('keydown',e=>{if(mode!=='read'||e.target.closest('input,textarea,dialog')||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'){go(cur+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault()}});

/* ---------- 펼치기와 덮기 ---------- */
let anim=null,o=0,rg=0;// o: 책이 펼쳐진 정도, rg: 화면이 읽기 자리로 옮겨간 정도
const body=document.body;
async function openBook(id=FIRST,sec=0){
 if(mode!=='cover')return go(sec);
 mode='opening';body.className='opening';
 try{await load(id)}catch(e){mode='cover';body.className='';$('#st').textContent='이 장을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요.';return}
 const enter=()=>{mode='read';body.className='read';cur=-1;scrollTo(0,0);if(sec)go(sec,true);watch();document.getElementById(`${id}-${sec+1}`)?.focus({preventScroll:true})};
 if(!gl||calm||sec){o=rg=1;enter();return}
 scrollTo(0,0);anim={d:1,t:0,enter};
}
function closeBook(){mode='cover';body.className='';anim=null;o=rg=0;cur=-1;stage?.hide?.();hash('#cover');scrollTo(0,0);again()}
$('#cv').onclick=closeBook;
const again=()=>{const a=store.get('at'),b=$('#again');b.hidden=!(a&&a[1]>0&&byId(a[0]));if(!b.hidden){b.textContent=`읽던 곳부터 (${a[1]+1}번째 이야기)`;b.onclick=()=>openBook(a[0],a[1])}};
again();$$('[data-open]').forEach(b=>b.onclick=()=>openBook());
const route=()=>{const m=location.hash.match(/^#([a-z]+)-(\d+)$/);if(m&&byId(m[1])){const i=+m[2]-1;if(mode==='read'&&ch?.id===m[1])go(i);else openBook(m[1],i)}else if(location.hash==='#cover'||location.hash===''){if(mode==='read')closeBook()}};
addEventListener('hashchange',route);

/* ---------- 3D ---------- */
let gl;try{gl=new T.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true,powerPreference:'high-performance'})}catch{}
let turn=()=>{},kit;
if(!gl){$('#gl').remove();body.classList.add('no3d');document.documentElement.classList.add('flat')}else init();
route();

function init(){
 gl.outputColorSpace=T.SRGBColorSpace;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.28;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.setScissorTest(true);gl.setClearColor('#0c8599',1);
 let W=0,Hh=0;const probe=$('#lv');const size=()=>{const w=innerWidth,h=phone()?Math.max(innerHeight,probe.offsetHeight||0):innerHeight;if(w===W&&h===Hh)return;W=w;Hh=h;gl.setPixelRatio(Math.min(devicePixelRatio,phone()?1.6:2));gl.setSize(w,h,false);$('#gl').style.height=h+'px'};size();addEventListener('resize',size);
 const sc=new T.Scene,cam=new T.PerspectiveCamera(28,1,.1,80);
 sc.environment=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment,.04).texture;sc.environmentIntensity=.62;
 const sun=new T.DirectionalLight('#fff3dc',2.5);sun.position.set(-3.5,8,5.5);sun.castShadow=true;sun.shadow.mapSize.setScalar(phone()?1280:2048);Object.assign(sun.shadow.camera,{left:-5.5,right:5.5,top:6,bottom:-5,near:1,far:22});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=4;sc.add(sun,sun.target);
 const desk=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.32,color:'#02343d'}));desk.rotation.x=-Math.PI/2;desk.position.y=-.002;desk.receiveShadow=true;sc.add(desk);
 const M=(c,r=.85,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,...x});
 const mesh=(g,m,p,shadow=true)=>{const a=new T.Mesh(g,m);if(p)a.position.set(...p);a.castShadow=a.receiveShadow=shadow;return a};
 // 책
 const PW=3,PD=4.44,TH=.4,CT=.035;const pose=new T.Group,bk=new T.Group;pose.add(bk);sc.add(pose);
 const tl=new T.TextureLoader,tx=u=>{const t=tl.load(u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const board=M('#f3f5f4',.6),teal=M('#0c8599',.6),paper=M('#fbfaf6',.95);
 const front=new T.MeshStandardMaterial({map:tx('img/cover.jpg'),roughness:.55}),spm=new T.MeshStandardMaterial({map:tx('img/spine.jpg'),roughness:.55});
 const edge=(()=>{const c=document.createElement('canvas');c.width=8;c.height=128;const x=c.getContext('2d');for(let i=0;i<128;i+=2){x.fillStyle=i%6?'#efece2':'#d9d4c6';x.fillRect(0,i,8,2)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:1})})();
 const bx=(w,h,d)=>new T.BoxGeometry(w,h,d);
 const back=mesh(bx(PW+.08,CT,PD+.12),board,[(PW+.08)/2,CT/2,0]);bk.add(back);
 const hs=new T.Group;bk.add(hs);// 책등
 const spine=mesh(bx(TH,CT,PD+.12),[teal,teal,spm,teal,teal,teal],[TH/2,0,0]);
 hs.add(spine);const hc=new T.Group;hc.position.x=TH;hs.add(hc);
 const cover=mesh(bx(PW+.08,CT,PD+.12),[board,board,front,board,board,board],[(PW+.08)/2,0,0]);
 hc.add(cover);
 const pr=mesh(bx(1,1,PD),[edge,edge,paper,edge,edge,edge]),pl=mesh(bx(1,1,PD),[edge,edge,paper,edge,edge,edge]);bk.add(pr,pl);
 const RH=.3;// 펼쳤을 때 책 두께
 const setOpen=u=>{// 0 닫힘, 1 펼침
  const a=sm(0,.85,u),q=Math.PI/2;
  hs.position.set(0,mix(0,CT/2,a),0);hs.rotation.z=q+a*q;hc.rotation.z=mix(-q,0,a);// 닫힘: 책등이 서고 표지가 위로 덮임
  const g=TH/2*a,rw=PW-.04+g,rh=mix(TH-CT*1.5,RH-CT,a);pr.scale.set(rw,rh,1);pr.position.set(-g+rw/2,CT+rh/2,0);
  const lh=Math.max(.001,(RH-CT)*sm(.45,.95,u));pl.visible=u>.45;pl.scale.set(rw,lh,1);pl.position.set(-g-rw/2,CT+lh/2,0);
  spread.position.set(-TH/2,RH,0)};
 const spread=new T.Group;bk.add(spread);
 // 넘어가는 책장
 const SEG=22,leaves=[0,1,2].map(()=>{const g=new T.PlaneGeometry(1,PD-.04,SEG,1),m=mesh(g,new T.MeshStandardMaterial({color:'#fffdf7',roughness:.95,side:T.DoubleSide}));m.frustumCulled=false;m.visible=false;m.receiveShadow=false;bk.add(m);return m});
 const bend=(m,th,b)=>{const p=m.geometry.attributes.position,n=SEG+1;let x=-TH/2,y=RH+.012;const ds=(PW+.1)/SEG,xs=[x],ys=[y];for(let i=1;i<n;i++){const s=i/SEG,ph=th+b*Math.sin(th)*(s-.35);x+=Math.cos(ph)*ds;y+=Math.sin(ph)*ds;xs.push(x);ys.push(Math.max(RH+.012,y))}
  for(let r=0;r<2;r++)for(let i=0;i<n;i++)p.setXYZ(r*n+i,xs[i],ys[i],(r?1:-1)*(PD-.04)/2);p.needsUpdate=true;m.geometry.computeVertexNormals()};
 const fl=[];const flip=(dir,t0=0,i=0)=>{if(!calm)fl.push({m:leaves[i],t:-t0,dir})};
 // 나 (트리포 모델)
 const me=new T.Group;sc.add(me);const ma={};let mx,base,shot;
 const lift=new T.Group;me.add(lift);
 const st=$('#st');st.textContent='3D 모델을 불러오는 중입니다';
 new GLTFLoader().load(L+'m-me.glb',g=>{lift.add(g.scene);g.scene.traverse(n=>{if(n.isMesh){n.frustumCulled=false;n.castShadow=true;n.material.roughness=.92;n.material.metalness=0}});mx=new T.AnimationMixer(g.scene);g.animations.forEach(a=>ma[a.name]=mx.clipAction(a));for(const k of['greet_04','greet_01']){ma[k].setLoop(T.LoopOnce);ma[k].clampWhenFinished=true}
  mx.addEventListener('finished',e=>{if(e.action===shot){shot=null;base.reset().play();base.crossFadeFrom(e.action,.4)}});pose_(want||'fold_arms');mx.update(.01);st.textContent='';window.READY=1},
  e=>{if(e.total)st.textContent=`3D 모델을 불러오는 중입니다 ${Math.min(99,Math.round(e.loaded/e.total*100))}%`},()=>st.textContent='');
 let want='fold_arms';const pose_=n=>{want=n;const a=ma[n];if(!a||a===base)return;const od=shot||base;shot=null;base=a;a.reset().setEffectiveWeight(1).play();od&&a.crossFadeFrom(od,.3)};
 const once=n=>{const a=ma[n];if(!a||shot||calm)return;shot=a;a.reset().setEffectiveWeight(1).play();base&&a.crossFadeFrom(base,.3)};
 // 책 위의 나: 펼친 면 위 좌표로 움직인다
 const w={x:0,z:1.9,r:0,s:.8,path:null,jv:0,jy:0};
 const actor={at(x,z,r=0){w.path=null;w.x=x;w.z=z;w.r=r;pose_('standing_relax')},face(r){w.r=r},
  walk(pts,secs,done){let tot=0;const seg=[];let a=[w.x,w.z];for(const p of pts){const d=Math.hypot(p[0]-a[0],p[1]-a[1]);seg.push([a,p,d]);tot+=d;a=p}w.path={seg,tot,secs,t:0,done};pose_('walk');if(ma.walk)ma.walk.timeScale=cl(tot/secs*3.2,.55,1.6)},
  size(s){w.s=s},jump(v=2.1){if(w.jy<=0)w.jv=v},pose:pose_,once,get pos(){return w}};
 // 이름표
 const ctx0=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const label=(txt,{bg='#10211f',fg='#fff',h=.3}={})=>{const s=new T.Sprite(new T.SpriteMaterial({depthTest:false,transparent:true}));s.renderOrder=9;s.userData.h=h;s.set=t=>{const F='700 52px Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',c=ctx0(8,8),x=c.getContext('2d');x.font=F;const tw=Math.min(620,x.measureText(t).width),W=Math.ceil(tw+56),H=88;c.width=W;c.height=H;x.font=F;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,18);x.fill();x.fillStyle=fg;x.textBaseline='middle';x.textAlign='center';x.fillText(t,W/2,H/2+3,620);s.material.map?.dispose();const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;s.material.map=m;s.material.needsUpdate=true;s.userData.a=W/H;return s};labels.push(s);return s.set(txt)};
 const labels=[];
 // 일어서는 물건
 const items=[];
 const item=(obj,x,z,d=.6,parent)=>{const g=new T.Group,q=new T.Group;g.position.set(x,0,z-d/2);obj.position.z+=d/2;q.add(obj);g.add(q);const it={g,q,up:0,v:0,goal:0,wait:0,pend:null,set(on,wait=0,pend=null){if(calm)wait=0;it.goal=on?1:0;it.wait=wait;it.pend=pend}};(parent||spread).add(g);items.push(it);return it};
 const stepItem=(it,dt)=>{if(it.wait>0){it.wait-=dt;return}
  const goal=it.pend?0:it.goal;
  if(calm){it.pend?.();it.pend=null;it.up=it.goal}
  else if(goal<it.up&&goal===0){it.up=Math.max(0,it.up-dt*4.5);it.v=0;if(it.up===0&&it.pend){it.pend();it.pend=null}}
  else if(it.pend){it.pend();it.pend=null}
  else{it.v+=((goal-it.up)*90-it.v*12)*dt;it.up+=it.v*dt}
  const u=cl(it.up,0,1.08);it.g.visible=u>.012;it.q.rotation.x=-(1-u)*Math.PI/2;it.q.scale.z=mix(.02,1,cl(u*u))};
 kit=()=>({T,M,mesh,bx,stage:spread,item,label,me:actor,calm,cam:v,canvas:ctx0,PW:PW+TH/2,PD,mix,cl,sm,get back(){return phone()&&mode==='read'&&o>.98}});
 // 카메라 자리
 const v={x:0,z:0,zoom:1,tilt:0},vv={x:0,z:0,zoom:1,tilt:0};let yaw=0,yawG=0,drag=null;
 let moved=0;const pad=document;pad.addEventListener('pointerdown',e=>{const t=e.target.closest?.('#pad,.win');if(mode!=='read'||!t)return;drag=[e.clientX,yawG];moved=0;try{t.setPointerCapture(e.pointerId)}catch{}});pad.addEventListener('pointermove',e=>{if(!drag)return;moved=Math.max(moved,Math.abs(e.clientX-drag[0]));yawG=cl(drag[1]-(e.clientX-drag[0])/innerWidth*(phone()?2.6:4),-.85,.85)});pad.addEventListener('pointerup',()=>{if(drag&&moved<6&&phone())actor.jump();drag=null});pad.addEventListener('pointercancel',()=>drag=null);
 const mouse={x:0,y:0};addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1}},{passive:true});
 turn=(k,old)=>{if(old>=0&&Math.abs(k-old)<4)flip(k>old?1:-1);yawG=0;stage?.to?.(k)};
 const P=new T.Vector3,Q=new T.Vector3,p0=new T.Vector3,p1=new T.Vector3,q0=new T.Vector3,q1=new T.Vector3;
 const hero=$('#hero');let last=performance.now(),mxs=0,mys=0,skip=0,fo=0,wy=.5;
 const tick=n=>{
  requestAnimationFrame(tick);if(document.hidden||play.open)return;
  if(phone()&&mode==='read'&&fo<.02&&!drag&&(skip^=1))return;
  const dt=Math.min(.25,(n-last)/1000);last=n;const e=k=>calm?1:1-Math.exp(-k*dt);
  if(anim){anim.t+=dt;o=cl(anim.t/2.3);rg=sm(1.5,2.5,anim.t);if(anim.t>.95&&!anim.f){anim.f=1;flip(1,.0,0);flip(1,.16,1);flip(1,.32,2)}if(anim.t>2.1&&!anim.i){anim.i=1;anim.enter()}if(anim.t>2.6)anim=null}
  const ph=phone(),lay=sm(0,.6,o);
  setOpen(sm(.12,1,o));
  // 책 자세: 서 있다가 눕는다
  bk.rotation.x=(1-lay)*Math.PI/2;bk.position.set(mix(-PW/2,TH/2,lay),0,0);pose.position.set(0,mix((PD+.12)/2,0,lay)+Math.sin(lay*Math.PI)*.5,0);
  const idle=calm?0:Math.sin(n*.0007)*.05;mxs=mix(mxs,mouse.x,e(3));mys=mix(mys,mouse.y,e(3));
  pose.rotation.y=(1-lay)*(.5+idle+(ph?0:mxs*.22));
  // 책장
  for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.t+=dt/.85;f.m.visible=f.t>0&&f.t<1;if(f.t>0){const u=sm(0,1,f.t);bend(f.m,(f.dir>0?u:1-u)*Math.PI,1.5*(f.dir>0?-1:1))}if(f.t>=1)fl.splice(i,1)}
  // 물건
  const vis=o>.9;spread.visible=vis;for(const it of items)for(let q=dt;q>0;q-=.02)stepItem(it,Math.min(.02,q));stage?.tick?.(dt,n/1000);
  const lk=ph?1.45:1;for(const s of labels){const h=s.userData.h*lk/Math.sqrt(vv.zoom);s.scale.set(h*s.userData.a,h,1)}
  // 나
  if(w.path){const p=w.path;p.t+=dt;let d=cl(p.t/p.secs)*p.tot;for(const[a,b,l]of p.seg){if(d<=l||b===p.seg.at(-1)[1]){const k=l?cl(d/l):1;w.x=mix(a[0],b[0],k);w.z=mix(a[1],b[1],k);w.r=Math.atan2(b[0]-a[0],b[1]-a[1]);break}d-=l}if(p.t>=p.secs){w.path=null;pose_('standing_relax');p.done?.()}}
  for(let q=dt;q>0;q-=.02)if(w.jv||w.jy>0){w.jy+=w.jv*.02;w.jv-=7*.02;if(w.jy<=0){w.jy=0;w.jv=0}}
  const hop=sm(.25,1,o);q0.set(ph?1.6:2.1,0,ph?.75:1.05);q1.set(bk.position.x-TH/2+w.x,RH,w.z);me.position.lerpVectors(q0,q1,hop);me.position.y+=Math.sin(hop*Math.PI)*2.2*(hop<1?1:0)+w.jy;me.scale.setScalar(mix(ph?3.3:3.55,w.s,hop));
  let ry=mix(-.25,w.r,hop);me.rotation.y+=Math.atan2(Math.sin(ry-me.rotation.y),Math.cos(ry-me.rotation.y))*e(9);
  mx?.update(calm?0:dt);
  // 화면 자리
  let rx,ry0,rw,rh;const hr=hero.getBoundingClientRect(),cv=mode==='cover'||rg<1;
  const A=[0,cv&&mode!=='read'?hr.top:0,innerWidth,hr.height||innerHeight],B=ph?[0,0,innerWidth,Hh]:[0,0,innerWidth*.52,innerHeight];
  [rx,ry0,rw,rh]=A.map((a,i)=>mix(a,B[i],rg));
  if(ry0+rh<0){return}
  const y=Hh-ry0-rh;gl.setViewport(rx,y,rw,rh);gl.setScissor(rx,Math.max(0,y),rw,rh);
  for(const k in vv)vv[k]=mix(vv[k],v[k],e(3.2));yaw=mix(yaw,yawG+(ph?0:mxs*.1),e(5));
  cam.aspect=rw/rh;const tv=Math.tan(cam.fov*Math.PI/360),th=tv*cam.aspect;
  // 표지 때
  const d0=Math.max(5.7/2/tv/(ph?.62:.9),(ph?5.1:9.4)/2/th);p0.set(0,2.9,d0);q0.set(0,2.2,0);
  // 휴대폰에서 읽을 때: 창이 가까울수록(f) 또렷하고 한눈에 보이게, 멀면 크게 배경으로
  let f=0,wc=.5;if(ph&&mode==='read'){for(const x of wins){const q=x.getBoundingClientRect(),m=(q.top+q.bottom)/2/innerHeight,k=sm(0,.62,1-Math.abs(m-.46)/.62);x.style.setProperty('--w',(1-k).toFixed(3));if(k>f){f=k;wc=m}}if(n<peekUntil){f=1;wc=.5}}else f=1;
  fo=mix(fo,f,e(6));wy=mix(wy,mix(.5,wc,f),e(f>.5?14:5));
  // 읽을 때
  const need=Math.max((ph?6.7:7.05)/2/th,(ph?4.7:5.4)/2/tv)/(ph?Math.max(mix(1.9,1,fo),1+(vv.zoom-1)*fo):vv.zoom),el=(ph?mix(.8,.92,fo):.98)-vv.tilt;p1.set(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el)).multiplyScalar(need+.7);q1.set(vv.x+(ph?(1-fo)*Math.sin(scrollY/900)*.9:0),.32,ph?mix(-.3+Math.cos(scrollY/1300)*.5,vv.z,fo):vv.z);p1.add(q1);
  const c=sm(.1,1,o);P.lerpVectors(p0,p1,c);Q.lerpVectors(q0,q1,c);cam.position.copy(P);cam.lookAt(Q);
  const ox=(ph?0:-.165)*(1-c)*rw,oy=(ph?mix(.17,(.5-wy)*innerHeight/rh+(rh-innerHeight)/2/rh,c):mix(0,-.02,c))*rh;cam.setViewOffset(rw,rh,ox,oy,rw,rh);
  gl.render(sc,cam);
 };
 requestAnimationFrame(tick);
}
