// 책 위의 빨래방, 도로, 휴대폰, 진열대, 공항 안내판, 자전거, 기차역. 모두 설명용으로 새로 만든 모형입니다.
const X='M12 12 L88 88 M88 12 L12 88',TUB='M8 26 L20 80 H80 L92 26 M8 26 q7 9 14 0 t14 0 t14 0 t14 0 t14 0 t14 0',SQ='M12 12 H88 V88 H12 Z',CI='M50 50 m-32 0 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0',DOT='M50 50 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0';
export const SYM={wash:{d:[TUB,'M24 90 H76','M24 99 H76'],t:'30',y:66},bleach:{d:['M50 14 L90 84 H10 Z',X]},tumble:{d:[SQ,CI,DOT]},notumble:{d:[SQ,CI,X]},iron:{d:['M10 76 Q14 48 42 48 H78 L72 28 H38 M78 48 L88 76 Z',X]},dc:{d:['M50 50 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0'],t:'F',y:61}};
export default function(k){
 const {T,M,mesh,bx,stage,item,label,me,canvas,mix,cl,cam}=k,$=i=>document.getElementById(i);
 const tex=(w,h,f)=>{const c=canvas(w,h);f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const R=(x,c,...a)=>{x.fillStyle=c;x.fillRect(...a)},F='Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
 const txt=(x,t,a,b,s,c='#10211f',w=800,al='center')=>{x.fillStyle=c;x.font=`${w} ${s}px ${F}`;x.textAlign=al;x.textBaseline='middle';x.fillText(t,a,b)};
 const mat=(t,r=.9)=>new T.MeshStandardMaterial({map:t,roughness:r}),flat=t=>new T.MeshBasicMaterial({map:t,toneMapped:false});
 const G=(...a)=>{const g=new T.Group;g.add(...a);return g},V=(a,b,c)=>new T.Vector3(a,b,c);
 const cyl=(r,h,m,p,n=24,r2=r)=>mesh(new T.CylinderGeometry(r2,r,h,n),m,p);
 const rod=(a,b,r,m)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A),c=mesh(new T.CapsuleGeometry(r,Math.max(.001,d.length()),4,10),m,A.clone().add(B).multiplyScalar(.5).toArray());c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return c};
 const rbox=(w,h,d,r,m)=>{const s=new T.Shape,a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,-d/2);return mesh(g,m)};
 const teal=M('#0c8599',.5),deep=M('#0b4a55',.6),white=M('#f6f8f7',.55),ink=M('#1b2a2e',.6),yel=M('#f2cf5b',.6),wood=M('#b98a5a',.9),grayM=M('#aebabd',.45),coral=M('#e0654f',.7);
 // 바닥
 const GW=k.PW*2-.3,GD=k.PD-.3,S2=1280/GW,floors={};
 const curve=new T.CatmullRomCurve3([[-2.75,1.55],[-1.2,1.75],[1.6,1.6],[2.65,.95],[1.7,.3],[-.6,.35],[-2.3,.0],[-2.5,-.75],[-1.1,-1.2],[.6,-1.05],[2.35,-1.3]].map(p=>V(p[0],0,p[1])),false,'catmullrom',.5);
 const mk=(n,f)=>{const g=mesh(new T.PlaneGeometry(GW,GD),mat(tex(1280,Math.round(1280*GD/GW),f),.95),[0,.004,0]);g.rotation.x=-Math.PI/2;g.castShadow=false;g.visible=false;floors[n]=g;stage.add(g)};
 mk('tile',(x,w,h)=>{const n=10,s=w/n;for(let i=0;i<n;i++)for(let j=0;j*s<h;j++)R(x,(i+j)%2?'#8fc3c8':'#d3e7e8',i*s,j*s,s,s)});
 mk('road',(x,w,h)=>{R(x,'#8fbb70',0,0,w,h);R(x,'#83b064',0,h*.62,w,h*.12);const P=curve.getSpacedPoints(160).map(p=>[(p.x+GW/2)*S2,(p.z+GD/2)*S2]),line=(c,l,d=[])=>{x.strokeStyle=c;x.lineWidth=l;x.setLineDash(d);x.lineCap=d.length?'butt':'round';x.lineJoin='round';x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()};line('#e9ecdf',112);line('#66737a',94);line('#f3f3ea',5,[26,22])});
 mk('shop',(x,w,h)=>{R(x,'#cfa673',0,0,w,h);for(let i=0;i<w;i+=80){R(x,i/80%2?'#c99e69':'#d6b07f',i,0,78,h)}});
 mk('air',(x,w,h)=>{R(x,'#9dbfcb',0,0,w,h);R(x,'#5f6f76',0,h*.6,w,h*.26);for(let i=20;i<w;i+=120)R(x,'#f3f3ea',i,h*.72,70,9)});
 mk('station',(x,w,h)=>{R(x,'#b9c0ba',0,0,w,h);R(x,'#7b7369',0,0,w,h*.44);for(let i=0;i<w;i+=34)R(x,'#5c4a3a',i,h*.12,16,h*.24);R(x,'#c9ced0',0,h*.17,w,8);R(x,'#c9ced0',0,h*.31,w,8);R(x,'#f2cf5b',0,h*.47,w,22)});
 let fk='tile',ft=0;const floor=n=>{clearTimeout(ft);ft=setTimeout(()=>{for(const q in floors)floors[q].visible=q===n;ext(n)},k.calm?0:300)};
 // 휴대폰에서 글을 읽을 때: 바닥과 벽을 책 밖까지 이어 화면을 끝까지 채웁니다(k.back이 참이면 서서히 가득)
 let bkv=0;const EW=60,tile2=tex(256,256,(x)=>{R(x,'#d3e7e8',0,0,256,256);R(x,'#8fc3c8',128,0,128,128);R(x,'#8fc3c8',0,128,128,128)}),strip=tex(59,8,(x)=>{R(x,'#4fa3ac',0,0,59,8);R(x,'#459aa3',0,0,28,8)});
 const eM=(m,c)=>new T.MeshStandardMaterial({map:m||null,color:c||'#fff',roughness:.95,transparent:true,opacity:0});
 const eF=mesh(new T.PlaneGeometry(EW,EW),eM(),[0,.002,EW/2-GD/2-.09]);eF.rotation.x=-Math.PI/2;const eW=mesh(new T.PlaneGeometry(EW,30),eM(),[0,15,-GD/2-.09]);eF.castShadow=eW.castShadow=eF.receiveShadow=eW.receiveShadow=false;eF.visible=eW.visible=false;stage.add(eF,eW);
 const ruv=(g,f)=>{const p=g.geometry.attributes.position,u=g.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,...f(p.getX(i),p.getY(i)));u.needsUpdate=true};
 const EXT={tile:[()=>{const s=GW/10*2;eF.material.map=tile2;tile2.wrapS=tile2.wrapT=T.RepeatWrapping;ruv(eF,(x,y)=>[(x+GW/2)/s,(EW/2-y+.0-.09)/-s])},strip,'#fff'],road:['#8fbb70',null,'#a9d6e2'],shop:['shop',null,'#dcc7a4'],air:['air',null,'#8fc4d8'],station:['station',null,'#a9c4cc']};
 const ext=n=>{const [f,wt,wc]=EXT[n],m=eF.material;m.color.set('#fff');if(typeof f==='function')f();else if(f[0]==='#'){m.map=null;m.color.set(f)}else{const t=floors[f].material.map.clone();t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;t.needsUpdate=true;m.map=t;ruv(eF,(x,y)=>[(x+GW/2)/GW,1-(EW/2-y-.09)/GD])}m.needsUpdate=true;const w=eW.material;w.map=wt;w.color.set(wc);if(wt){wt.wrapS=wt.wrapT=T.RepeatWrapping;ruv(eW,(x,y)=>[(x+2.95)/.295,y])}w.needsUpdate=true};
 // 뒷벽
 const wall=(f,w=5.9,h=1.75)=>mesh(bx(w,h,.05),[white,white,white,white,mat(tex(1180,Math.round(1180*h/w),f)),white],[0,h/2,0]);
 const wLaundry=wall((x,w,h)=>{R(x,'#4fa3ac',0,0,w,h);for(let i=0;i<w;i+=59)R(x,'#459aa3',i,0,28,h);R(x,'#fff',0,h-34,w,34);R(x,'#fff',760,50,300,190);R(x,'#dff1f6',774,64,130,162);R(x,'#dff1f6',916,64,130,162);R(x,'#f6f8f7',90,40,330,74);txt(x,'빨래하는 날',255,78,44,'#0a6f80',900)});
 const WL=item(wLaundry,0,-1.98,.05);
 // 세탁기와 건조기
 const machine=(c,dial)=>{const b=rbox(1.05,1.12,.78,.07,white);b.position.y=.56;const g=G(b);g.add(mesh(bx(.95,.15,.02),c,[0,1,.4]));for(const a of[-.32,.32])g.add((()=>{const q=cyl(.045,.03,white,[a,1,.42]);q.rotation.x=Math.PI/2;return q})());
  const ring=mesh(new T.TorusGeometry(.32,.045,12,40),grayM,[0,.47,.4]),drum=new T.Group;drum.position.set(0,.47,.395);const hole=mesh(new T.CircleGeometry(.31,40),new T.MeshStandardMaterial({color:'#23363c',roughness:.4}),[0,0,0]);drum.add(hole);const cols=['#e0654f','#f2cf5b','#f6f8f7','#4fb3c4'];for(let i=0;i<4;i++){const a=i*1.57,q=mesh(new T.SphereGeometry(.105,12,10),M(cols[i]),[Math.cos(a)*.16,Math.sin(a)*.16,.01]);q.scale.z=.35;drum.add(q)}
  const glow=new T.Mesh(new T.CircleGeometry(.31,40),new T.MeshBasicMaterial({color:dial,transparent:true,opacity:0,depthWrite:false}));glow.position.set(0,.47,.445);g.add(ring,drum,glow);g.drum=drum;g.glow=glow;g.box=b;return g};
 const washer=machine(teal,'#7fd4e6'),dryer=machine(coral,'#ff9a55');const WI=item(washer,-2.2,-1.25,.78),DI=item(dryer,-1.02,-1.25,.78);
 // 빨랫줄과 옷
 const jacket=c=>{const m=M(c,.55),g=new T.Group;for(let i=0;i<4;i++){const q=mesh(new T.CapsuleGeometry(.085,.36,4,14),m,[0,-.12-i*.13,0]);q.rotation.z=Math.PI/2;q.scale.z=.8;g.add(q)}for(const s of[-1,1]){for(let i=0;i<3;i++)g.add(mesh(new T.SphereGeometry(.085,12,10),m,[s*(.31+i*.045),-.12-i*.13,0]))}g.add(mesh(new T.TorusGeometry(.1,.045,10,20),m,[0,.0,0]),mesh(bx(.02,.5,.02),ink,[0,-.3,.085]));g.children.at(-2).rotation.x=Math.PI/2;return g};
 const shirt=c=>{const s=new T.Shape;s.moveTo(-.13,0);s.quadraticCurveTo(0,-.09,.13,0);s.lineTo(.36,-.13);s.lineTo(.28,-.3);s.lineTo(.2,-.25);s.lineTo(.2,-.68);s.lineTo(-.2,-.68);s.lineTo(-.2,-.25);s.lineTo(-.28,-.3);s.lineTo(-.36,-.13);const g=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});return G(mesh(g,M(c,.9)))};
 const line=(()=>{const g=new T.Group;for(const s of[-1,1])g.add(cyl(.03,1.32,wood,[s*1.28,.66,0]),mesh(bx(.32,.04,.04),wood,[s*1.28,1.3,0]));g.add(rod([-1.28,1.27,0],[1.28,1.27,0],.008,white));return g})();const LI=item(line,1.4,-.95,.2);
 const hang=[[jacket('#33454b'),-.8],[shirt('#f6f8f7'),-.05],[shirt('#f2cf5b'),.68]].map(([o,x])=>{o.position.set(x,1.2,0);line.add(o);return o});
 // 빨래 바구니와 세제
 const basket=(()=>{const g=G(cyl(.24,.3,M('#e6c58e',.9),[0,.15,0],24,.3));['#e0654f','#f6f8f7','#4fb3c4','#f2cf5b'].forEach((c,i)=>g.add(mesh(new T.SphereGeometry(.13,12,10),M(c),[Math.cos(i*1.6)*.12,.31,Math.sin(i*1.6)*.12])));return g})(),BI=item(basket,1.35,.75,.5);
 const soap=G(rbox(.3,.42,.16,.05,teal),mesh(bx(.2,.18,.01),yel,[0,0,.09]),cyl(.055,.09,white,[.05,.25,0]));soap.children.forEach(c=>c.position.y+=.21);const SI=item(soap,-1.55,.35,.2);
 // 큰 라벨
 const drawSym=(x,n,cx,cy,s,c='#1b2a2e')=>{x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/100,s/100);x.strokeStyle=c;x.lineWidth=6;x.lineJoin=x.lineCap='round';SYM[n].d.forEach(d=>x.stroke(new Path2D(d)));if(SYM[n].t)txt(x,SYM[n].t,50,(SYM[n].y||62)-10,30,c);x.restore()};
 const tagTex=(list,big)=>tex(512,big?600:300,(x,w,h)=>{R(x,'#fbfaf4',0,0,w,h);x.globalAlpha=.06;for(let i=0;i<h;i+=5)R(x,'#000',0,i,w,2);x.globalAlpha=1;x.setLineDash([12,10]);x.strokeStyle='#9aa6a8';x.lineWidth=4;x.beginPath();x.moveTo(16,18);x.lineTo(w-16,18);x.stroke();x.setLineDash([]);if(big)list.length>1?list.forEach((n,i)=>drawSym(x,n,w/2,h/2-118+i*262,236)):drawSym(x,list[0],w/2,h/2+10,380);else list.forEach((n,i)=>drawSym(x,n,w/2+(i-(list.length-1)/2)*170,h/2+8,140))});
 const board=(w,h,t)=>{const f=flat(t),m=mesh(bx(w,h,.04),[white,white,white,white,f,white],[0,h/2,0]);const g=G(m);g.rotation.x=-.25;return Object.assign(g,{f})};
 const bigTag=board(1.55,1.8,tagTex(['wash'],1)),TI=item(bigTag,1.45,.15,.1);TI.obj=bigTag;
 const swap=(it,t,wait=0)=>it.set(1,wait,()=>{it.obj.f.map?.dispose?.();it.obj.f.map=t;it.obj.f.needsUpdate=true});
 // 똑같은 두 옷
 const twin=[0,1].map(i=>{const g=new T.Group,j=i?jacket('#0c8599'):shirt('#f0b49a');j.position.y=.92;j.scale.setScalar(1.25);const st=G(cyl(.02,.95,ink,[0,.47,0]),cyl(.2,.03,ink,[0,.015,0]));g.add(st,j);const x=i?2.35:.75,it=item(g,x,.3,.3);it.j=j;it.home=V(0,.92,0);const tg=board(.86,.5,tagTex(i?['wash','tumble']:['wash','notumble'])),ti=item(tg,x,1.2,.05);return{it,ti,j,x,st:null,s:1,g}});
 const GC=[jacket('#7f7a4a'),jacket('#2b3236'),jacket('#2d4a7d'),shirt('#f0b49a'),jacket('#0c8599'),shirt('#262b2e')],LB=[['wash','tumble'],['wash','tumble'],['wash','tumble'],['wash','notumble'],['wash','tumble'],['wash','notumble']],LS=['건조기에 넣어도 됩니다. 낮은 온도로 돌립니다.','건조기에 넣어도 됩니다. 낮은 온도로 돌립니다.','건조기에 넣어도 됩니다. 낮은 온도로 돌립니다.','건조기에 넣으면 안 됩니다.','건조기에 넣어도 됩니다. 낮은 온도로, 혼자 빱니다.','건조기에 넣으면 안 됩니다.'];const gst=G(cyl(.02,1.05,ink,[0,.52,0]),cyl(.22,.03,ink,[0,.015,0]));GC.forEach((g,i)=>{g.position.y=1.1;g.scale.setScalar(1.45);g.visible=!i;gst.add(g)});const GI=item(gst,.2,.35,.3);
 // 도로의 물건
 const car=(()=>{const g=new T.Group,c=M('#0c8599',.35),gl=M('#23404a',.2);g.add(mesh(bx(.62,.16,.3),c,[0,.14,0]),mesh(bx(.36,.13,.27),gl,[-.02,.28,0]),mesh(bx(.3,.025,.25),c,[-.02,.35,0]));for(const a of[-.2,.2])for(const s of[-.15,.15]){const q=cyl(.06,.04,ink,[a,.06,s],16);q.rotation.x=Math.PI/2;g.add(q)}return g})();const CR=new T.Group;CR.add(car);car.visible=false;stage.add(CR);
 const tree=()=>G(cyl(.03,.24,wood,[0,.12,0],8),mesh(new T.IcosahedronGeometry(.19,1),M('#6f9f55'),[0,.38,0]),mesh(new T.IcosahedronGeometry(.12,1),M('#82b163'),[.09,.52,.03]));
 const TR=[[-1.9,.85],[.4,1.05],[2.95,-.1],[-.3,-.35],[.9,-.45],[-2.95,-1.6],[-.2,-1.85],[1.2,-1.8]].map(([x,z])=>item(tree(),x,z,.2));
 const hill=(r,c)=>{const m=mesh(new T.SphereGeometry(r,24,12,0,6.3,0,1.57),M(c));m.scale.y=.75;return G(m)},HL=[[.42,'#7fae66',2.05,.62],[.5,'#8dbb72',-1.4,-.4]].map(([r,c,x,z])=>item(hill(r,c),x,z,r));
 const flag=G(cyl(.025,1.15,ink,[0,.57,0],8),mesh(bx(.62,.34,.02),teal,[.32,.96,0])),FL=item(flag,2.62,-1.75,.1);
 const charger=G(rbox(.3,.62,.22,.05,white),mesh(bx(.2,.16,.01),teal,[0,.12,.115]),rod([.15,.05,0],[.28,-.18,.06],.015,ink));charger.children.forEach(c=>c.position.y+=.31);const CHI=item(charger,.95,-1.62,.2);
 // 큰 휴대폰
 const scr=n=>tex(600,1100,(x,w,h)=>{R(x,'#fff',0,0,w,h);R(x,'#dfe6e8',0,0,w,430);x.fillStyle='#34464d';x.beginPath();x.roundRect(190,60,220,320,30);x.fill();x.fillStyle='#7fb7c4';x.beginPath();x.roundRect(206,84,188,272,14);x.fill();txt(x,'Teléfono casi nuevo',40,500,44,'#10211f',800,'left');txt(x,'Envío hoy · sin caja',40,562,32,'#5a6a70',500,'left');txt(x,'50,000원',40,670,72,'#10211f',900,'left');txt(x,'비슷한 물건 300,000원대',40,738,30,'#5a6a70',500,'left');R(x,'#dfe6e8',0,800,w,4);x.fillStyle='#b9c6ca';x.beginPath();x.arc(94,890,50,0,7);x.fill();txt(x,'판매자',170,866,36,'#10211f',800,'left');txt(x,'처음 가입한 점수 그대로',170,918,32,'#5a6a70',500,'left');R(x,'#0c8599',40,990,w-80,80);txt(x,'구매하기',w/2,1031,38,'#fff');x.lineWidth=12;x.strokeStyle='#e0452f';[[24,456,470,140],[24,618,440,156],[24,826,540,128]].forEach((q,i)=>{if(n[i]){x.beginPath();x.roundRect(...q,24);x.stroke()}})});
 const pb=rbox(1.42,2.5,.12,.14,ink);pb.position.y=1.25;const ps=board(1.28,2.35,scr([]));ps.rotation.x=0;ps.position.set(0,.075,.05);const pg=G(pb,ps);pg.rotation.x=-.28;pg.scale.setScalar(1.12);const PH=item(pg,-.95,-.75,.12);PH.obj=ps;
 const note=board(.95,1.05,tex(380,420,(x,w,h)=>{R(x,'#fff6cf',0,0,w,h);x.fillStyle='#34464d';x.beginPath();x.roundRect(40,60,120,190,18);x.fill();R(x,'#fff',190,90,150,130);x.strokeStyle='#c9b25a';x.lineWidth=4;x.strokeRect(190,90,150,130);txt(x,'오늘 날짜',265,132,28);txt(x,'이름',265,178,28);txt(x,'쪽지와 함께',w/2,312,42);txt(x,'찍은 사진',w/2,364,42)})),NI=item(note,1.55,-.35,.05);
 const lens=G(mesh(new T.TorusGeometry(.26,.045,12,36),deep,[0,.72,0]),rod([.19,.5,0],[.42,.16,0],.045,yel),(()=>{const c=new T.Mesh(new T.CircleGeometry(.25,32),new T.MeshStandardMaterial({color:'#bfe6ee',transparent:true,opacity:.35,roughness:.1}));c.position.y=.72;return c})()),LN=item(lens,-1.95,.85,.1);
 // 안경 진열대
 const lensM=new T.MeshStandardMaterial({color:'#dff3f6',transparent:true,opacity:.45,roughness:.08}),gm=M('#1b2a2e',.35);
 const glasses=(()=>{const g=new T.Group;for(const s of[-1,1]){const r=mesh(new T.TorusGeometry(.33,.05,14,40),gm,[s*.42,0,0]);r.scale.y=.86;const c=new T.Mesh(new T.CircleGeometry(.31,36),lensM);c.position.x=s*.42;c.scale.y=.86;g.add(r,c,rod([s*.75,.08,0],[s*.78,.06,-.85],.03,gm),mesh(new T.SphereGeometry(.045,14,10),M('#5c7078',.15),[s*.7,.22,.05]))}g.add(rod([-.1,.05,0],[.1,.05,0],.035,gm));return g})();glasses.position.y=1.3;
 const PD0=G(cyl(.78,.72,white,[0,.36,0],40,.7),cyl(.8,.05,teal,[0,.74,0],40),glasses),PDI=item(PD0,-.45,-.45,.9);
 const card=(a,b,c)=>board(1.6,1.02,tex(540,344,(x,w,h)=>{R(x,'#fff',0,0,w,h);R(x,c||'#0c8599',0,0,w,78);txt(x,a,w/2,41,42,'#fff');b.forEach((t,i)=>txt(x,t,w/2,h/2+42+(i-(b.length-1)/2)*62,t.length>9?46:54))}));
 const QC=[card('이 값이 괜찮은지',['정가와 견주고','다른 모델과 견주고']),card('비싼 렌즈',['18만 원 넘게 더','기본으로도 됨']),card('돌려보내기',['무료 반품','며칠 안인지는 못 찾음'],'#b0452f'),card('나누어 내기',['해외 가게라 안 됨'],'#b0452f')].map((o,i)=>item(o,1.45,.35,.05));
 // 공항 안내판
 const price=(v,s,c)=>tex(900,480,(x,w,h)=>{R(x,'#16282b',0,0,w,h);R(x,'#0c8599',0,0,w,92);txt(x,'부산  →  후쿠오카',w/2,49,48,'#fff');for(let i=0;i<v.length;i++){const a=w/2+(i-(v.length-1)/2)*104;x.fillStyle='#2a4147';x.beginPath();x.roundRect(a-46,140,92,150,12);x.fill();txt(x,v[i],a,217,110,c,900);R(x,'#16282b',a-46,213,92,4)}txt(x,s,w/2,380,52,'#fff')});
 const brd=board(3.3,1.76,price('226,803','비교 사이트에 남아 있던 값','#f2cf5b'));for(const s of[-1,1])brd.add(cyl(.05,.5,grayM,[s*1.2,.2,-.06]));const BD=item(brd,-.2,-1.3,.1);BD.obj=brd;brd.children[0].position.y+=.35;
 const plane=(()=>{const g=new T.Group,b=mesh(new T.CapsuleGeometry(.13,.85,6,16),white);b.rotation.z=Math.PI/2;g.add(b);const wg=new T.Shape;wg.moveTo(-.12,0);wg.lineTo(.2,0);wg.lineTo(-.12,.72);wg.lineTo(-.28,.72);const w1=mesh(new T.ExtrudeGeometry(wg,{depth:.03,bevelEnabled:false}),teal);w1.rotation.x=Math.PI/2;const w2=w1.clone();w2.scale.y=-1;g.add(w1,w2);const f=mesh(bx(.2,.3,.03),teal,[-.47,.2,0]);g.add(f,mesh(bx(.16,.02,.5),teal,[-.47,.06,0]));return g})(),PV=new T.Group;PV.add(plane);PV.visible=false;stage.add(PV);
 const bag=G(rbox(.4,.55,.22,.06,coral),rod([-.09,.28,0],[-.09,.48,0],.013,ink),rod([.09,.28,0],[.09,.48,0],.013,ink),rod([-.09,.48,0],[.09,.48,0],.016,ink));bag.children.forEach(c=>c.position.y+=.32);const BG=item(bag,2.35,.75,.3);
 // 자전거 타는 사람(옆모습)
 const bike=(()=>{const g=new T.Group,fr=teal,W1=[-.72,.42,0],W2=[.78,.42,0],BB=[-.05,.4,0],SE=[-.28,1.02,0],HB=[.58,1.0,0];for(const w of[W1,W2]){const t=mesh(new T.TorusGeometry(.38,.03,10,48),ink,w);g.add(t);for(let i=0;i<6;i++){const a=i*Math.PI/6;g.add(rod([w[0]-Math.cos(a)*.36,w[1]-Math.sin(a)*.36,0],[w[0]+Math.cos(a)*.36,w[1]+Math.sin(a)*.36,0],.004,grayM))}}
  [[W1,BB],[BB,[-.24,.9,0]],[W1,[-.24,.9,0]],[[-.24,.9,0],[.54,.88,0]],[BB,[.6,.74,0]],[[.54,.92,0],W2],[[.54,.9,0],HB],[HB,[.78,.98,0]]].forEach(([a,b])=>g.add(rod(a,b,.028,fr)));g.add(mesh(bx(.3,.05,.12),ink,SE));
  const skin=M('#f0c7a2',.8),top=yel,pn=M('#24363c',.8),SH=[.24,1.5,0],HP=[-.26,1.12,0],KN=[.2,.92,.06],AN=[.0,.32,.08];
  g.add(rod(HP,SH,.125,top),rod(SH,[.42,1.2,.1],.055,top),rod([.42,1.2,.1],[.74,1.04,.08],.045,skin),rod(HP,KN,.09,pn),rod(KN,AN,.065,skin),rod(AN,[.16,.27,.08],.05,white),rod(HP,[.16,.72,-.08],.085,pn),rod([.16,.72,-.08],[-.14,.42,-.08],.06,skin));
  const hd=mesh(new T.SphereGeometry(.14,20,16),skin,[.4,1.72,0]);g.add(hd);const hm=mesh(new T.SphereGeometry(.17,20,10,0,6.3,0,1.6),white,[.38,1.75,0]);hm.rotation.z=.25;g.add(hm);
  return{g,p:{SH,HP,KN,AN,EL:[.42,1.2,.1],HA:[.74,1.04,.08]}}})();
 const ang=new T.Group;{const m=new T.MeshBasicMaterial({color:'#e0452f',depthTest:false,toneMapped:false,transparent:true}),ln=(a,b)=>{const r=rod([a[0],a[1],.2],[b[0],b[1],.2],.014,m);r.renderOrder=8;r.castShadow=false;ang.add(r)},P=bike.p,arc=(c,a,b,r=.17)=>{const A=Math.atan2(a[1]-c[1],a[0]-c[0]);let B=Math.atan2(b[1]-c[1],b[0]-c[0]),d=B-A;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;const t=new T.Mesh(new T.TorusGeometry(r,.012,6,24,Math.abs(d)),m);t.rotation.z=d>0?A:A+d;t.position.set(c[0],c[1],.2);t.renderOrder=8;ang.add(t)};
  ln(P.HP,P.SH);ln(P.SH,P.HA);ln(P.HP,P.KN);ln(P.KN,P.AN);arc(P.HP,P.SH,P.KN);arc(P.SH,P.HP,P.HA,.15);arc(P.KN,P.HP,P.AN,.15);for(const q of[P.SH,P.HP,P.KN,P.AN,P.HA]){const s=new T.Mesh(new T.SphereGeometry(.035,12,10),m);s.position.set(q[0],q[1],.2);s.renderOrder=9;ang.add(s)}}ang.visible=false;bike.g.add(ang);bike.g.scale.setScalar(1.12);
 const BK=item(bike.g,.1,-.35,.3),frame=(()=>{const g=new T.Group,w=2.9,h=2.4;[[0,.03,w,.06],[0,h,w,.06]].forEach(([x,y,a,b])=>g.add(mesh(bx(a,b,.06),white,[x,y,0])));for(const s of[-1,1])g.add(mesh(bx(.06,h,.06),white,[s*w/2,h/2,0]));g.add(mesh(bx(w,h,.02),M('#b9dbe0'),[0,h/2,-.05]));return g})(),FR=item(frame,.1,-1.05,.1);
 // 기차역
 const car1=(n)=>{const g=new T.Group;g.add(rbox(1.72,.62,.5,.1,white));g.add(mesh(bx(1.7,.09,.51),teal,[0,-.17,0]));for(let i=0;i<5;i++)g.add(mesh(bx(.2,.18,.51),M('#29434c',.2),[-.64+i*.32,.09,0]));if(n){const q=mesh(new T.SphereGeometry(.31,20,14),white,[n*.84,0,0]);q.scale.set(1.5,1,.8);g.add(q);const e=mesh(new T.SphereGeometry(.2,16,12),M('#29434c',.2),[n*1.05,.12,0]);e.scale.set(.9,.55,1);g.add(e)}g.position.y=.42;return g};
 const train=new T.Group;[0,1,2].forEach(i=>{const c=car1(i===0?1:i===2?-1:0);c.position.x=1.78-i*1.78;train.add(c)});const TV=new T.Group;TV.add(train);TV.position.z=-1.18;TV.visible=false;stage.add(TV);
 const sign=(()=>{const b=board(1.5,.5,tex(600,200,(x,w,h)=>{R(x,'#0c8599',0,0,w,h);txt(x,'새벽 기차',w/2,h/2+4,92,'#fff',900)}));b.position.y=1.15;return G(b,cyl(.03,1.2,ink,[-.6,.6,-.04],8),cyl(.03,1.2,ink,[.6,.6,-.04],8))})(),SG=item(sign,-1.9,-.1,.1);
 const rack=G(rod([-.6,1.15,0],[.6,1.15,0],.02,ink),cyl(.02,1.15,ink,[-.6,.57,0],8),cyl(.02,1.15,ink,[.6,.57,0],8));[['#33454b',-.32],['#e0654f',.3]].forEach(([c,x])=>{const j=jacket(c);j.position.set(x,1.08,0);rack.add(j)});const RK=item(rack,1.95,.05,.3);
 const warmer=(()=>{const g=new T.Group,m=M('#0c8599',.95);for(let i=0;i<4;i++){const t=mesh(new T.TorusGeometry(.3-i*.012,.085,12,36),m,[0,.12+i*.13,0]);t.rotation.x=Math.PI/2;g.add(t)}return g})(),NW=item(warmer,.55,.95,.5),pot=G(cyl(.3,.32,grayM,[0,.18,0],30),cyl(.31,.03,ink,[0,.355,0],30),rod([.3,.26,0],[.62,.28,0],.03,ink)),PT=item(pot,.55,.95,.5),under=(()=>{const s=shirt('#f3efe6');s.position.y=.95;return G(s)})(),UD=item(under,.55,.95,.2);
 // 이름표
 const tag=(t,x,y,z,o)=>{const s=label(t,o);s.position.set(x,y,z);s.visible=false;stage.add(s);return s},Y={bg:'#f2cf5b',fg:'#10211f'},TL={bg:'#0a6f80'};
 const tW=tag('세탁기',-2.2,1.36,-1.2),tD=tag('건조기',-1.02,1.36,-1.2),tDirt=tag('마르면 다시 만나요',-1.02,1.62,-1.2,Y),tM=tag('목포 293km',2.35,1.42,-1.6,TL),t0=tag('출발',-2.7,.62,1.5),tE=tag('배터리 끝',1.05,.95,-1,Y),tN=tag('물건',-.45,2.05,-.4,TL),tP=tag('사진 한 장으로 잰 값',.1,2.62,-1,Y);
 const tags=[tW,tD,tDirt,tM,t0,tE,tN,tP];
 const all=[GI,WL,WI,DI,LI,BI,SI,TI,...twin.flatMap(t=>[t.it,t.ti]),...TR,...HL,FL,CHI,PH,NI,LN,PDI,...QC,BD,BG,BK,FR,SG,RK,NW,PT,UD];
 let sec=-1,late=0,spinW=0,spinD=0,vW=0,vD=0,km=0,go=null,odd=[0,0,0],picked={},dark=0,plT=0,trT=0,flash=0;
 const on=(l,w=.45)=>all.forEach(it=>it.set(l.includes(it),l.includes(it)?w+Math.random()*.35:0,it.pend));
 const tg=(...a)=>{clearTimeout(late);tags.forEach(t=>t.visible=false);late=setTimeout(()=>a.forEach(t=>t.visible=true),k.calm?0:900)};
 const view=(x=0,z=0,zoom=1.2)=>{cam.x=x;cam.z=z;cam.zoom=zoom},say=(i,t,ok)=>{const e=$(i);if(e){e.textContent=t;e.className='lock'+(ok?' ok':'')}};
 const room=[WL,WI,DI,LI];
 const put=()=>{const u=cl(km/293),p=curve.getPointAt(u),d=curve.getTangentAt(u);CR.position.set(p.x,0,p.z);CR.rotation.y=Math.atan2(-d.z,d.x);const e=$('km');if(e)e.textContent=Math.round(km)+'km'};
 const bat=v=>{const e=$('bat');if(e){e.style.width=v*100+'%';e.style.background=v<.12?'#e0452f':''}};
 const SAY={wash:'30도 물에 약하게 빱니다.',bleach:'표백제를 쓰지 않습니다.',tumble:'건조기에 넣어도 됩니다. 온도는 낮게 합니다.',iron:'다리지 않습니다.',dc:'드라이클리닝은 석유 용제로만 합니다. 세탁소에 맡길 때 보여 줍니다.'};
 const QA=['정가와 다른 모델의 값을 견주어 주었습니다.','색이 변하는 렌즈는 18만 원 넘게 비쌌습니다. 실내와 차 안에서 쓸 거라면 기본으로도 된다고 했습니다.','무료 반품이라고 나와 있지만, 며칠 안인지는 찾지 못했다고 했습니다. 적혀 있지 않은 것을 있다고 하지 않았습니다.','해외 가게라 안 되고, 카드 앱에서 결제한 뒤 나누는 방법이 있는지 보라고 했습니다.'];
 const OD=['글자가 외국어입니다.','값이 지나치게 쌉니다.','점수가 처음 가입한 상태 그대로입니다.'];
 const SEC=['room','sym','six','twin','try','res','road','phone','shop','air','pose','station','end'];
 const to=i=>{sec=i;const n=SEC[i];me.size(1.5);cam.tilt=.27;go=null;spinW=spinD=0;dark=0;ang.visible=false;car.visible=PV.visible=TV.visible=false;
  if(n==='room'){on([...room,BI,SI]);floor('tile');tg(tW,tD);view(0,-.25);me.at(.1,.55,-.1)}
  if(n==='sym'){on([WL,WI,DI,TI]);floor('tile');tg();view(-.1,-.2,1.25);me.at(-.25,.85,.35);swap(TI,tagTex(['wash'],1),.5)}
  if(n==='six'){on([WL,WI,DI,TI,GI]);floor('tile');tg();view(.05,-.15,1.2);me.at(-.95,.75,.4);GC.forEach((g,i)=>g.visible=!i);swap(TI,tagTex(LB[0],1),.5);say('labt','라벨을 누르면 그날 받은 답이 나옵니다.');document.querySelectorAll('[data-act^=lab]').forEach(b=>b.setAttribute('aria-pressed',false))}
  if(n==='twin'){on([WL,WI,DI,LI,...twin.flatMap(t=>[t.it,t.ti])]);hang.forEach(h=>h.visible=false);twin.forEach(t=>{t.st=null;t.s=1;t.j.position.copy(t.it.home)});picked={};floor('tile');tg(tW,tD);view(.15,-.05,1.1);me.at(-.6,.75,.4)}else hang.forEach(h=>h.visible=true);
  if(n==='try'){on([WL,WI,DI,TI]);floor('tile');tg();view(.1,-.1,1.25);me.at(-.6,.95,.35);swap(TI,tagTex(['tumble'],1),.5)}
  if(n==='road'){on([...TR,...HL,FL]);floor('road');tg(tM,t0);view(0,0,1.08);me.size(.9);km=0;car.visible=true;put();bat(1);me.at(2.05,-1.85,-.3);const c=$('chg');if(c)c.hidden=true}
  if(n==='phone'){on([PH,LN]);floor('shop');tg();view(0,-.5);me.at(.45,.75,-.2);odd=[0,0,0];swap(PH,scr(odd),.4);say('oddt','아직 하나도 못 찾았습니다.');document.querySelectorAll('[data-act^=odd]').forEach(b=>b.setAttribute('aria-pressed',false))}
  if(n==='shop'){on([PDI]);floor('shop');const v=$('p1f0')?.value;tN.set((v||'물건').slice(0,14));v?tg(tN):tg();view(-.1,-.35,1.25);me.at(-1.9,.6,.5)}
  if(n==='air'){on([BD,BG]);floor('air');tg();view(0,-.5);me.at(1.7,.6,-.4);swap(BD,price('226,803','비교 사이트에 남아 있던 값','#f2cf5b'),.4);PV.visible=true;plT=0;const a=$('agn');if(a)a.hidden=true}
  if(n==='pose'){on([BK,FR]);floor('shop');tg();view(.2,-.7,1.35);me.at(2.05,.55,-.6)}
  if(n==='station'){on([SG,RK]);floor('station');tg();view(0,-.4);me.at(-.55,.75,.2);TV.visible=true;trT=0}
  if(n==='res'){on([...room,BI,TI]);floor('tile');tg(tD);view(0,-.2);me.at(-.05,.7,.1);swap(TI,tagTex(['notumble'],1),.5);spinW=9}
  if(n==='end'){on([...room,BI]);floor('tile');tg();view(0,-.1,1.3);me.at(.1,.8,0);setTimeout(()=>SEC[sec]==='end'&&me.once('greet_04'),900)}
 };
 const act=(a,b)=>{
  if(a==='wash'){spinW=14;spinD=0;me.jump()}
  else if(a==='dry'){spinD=12;spinW=0;me.jump()}
  else if(a.startsWith('sym-')){const n=a.slice(4);swap(TI,tagTex([n],1));say('symt',SAY[n],1);spinW=n==='wash'?14:0;spinD=n==='tumble'?9:0}
  else if(a.startsWith('lab')){const i=+a[3];swap(TI,tagTex(LB[i],1));GI.set(1,0,()=>GC.forEach((g,q)=>g.visible=q===i));say('labt',LS[i],1);spinD=LB[i][1]==='tumble'?9:0}
  else if(/^[lr]-/.test(a)){const i=a[0]==='l'?0:1,t=twin[i],w=a.slice(2);t.st=w;t.m=0;t.from=t.j.position.clone();t.s=1;picked[i]=w;if(w==='dry')spinD=12;setTimeout(()=>{const L=picked[0],Q=picked[1],m=[];if(L)m.push(L==='dry'?'면 옷은 건조기 금지였습니다. 줄어들었어요.':'면 옷은 빨랫줄이 맞습니다.');if(Q)m.push(Q==='dry'?'패딩은 낮은 온도로 건조기에 넣어도 됩니다.':'패딩은 널어도 되고, 낮은 온도 건조기도 됩니다.');say('drt',m.join(' '),L==='line'&&Q)},k.calm?0:1300)}
  else if(a==='drive'){km=0;bat(1);go={v:36,end:240,full:240,b0:0};tE.visible=false;CHI.set(0);$('chg').hidden=true;$('kmt').textContent='달리는 중입니다.'}
  else if(a==='charge'){go={v:36,end:293,full:120,b0:km};tE.visible=false;$('chg').hidden=true;$('kmt').textContent='충전했습니다. 목포까지 갑니다.'}
  else if(a.startsWith('odd')){const i=+a[3];if(!odd[i]){odd[i]=1;swap(PH,scr(odd));me.jump(1.5)}const n=odd.reduce((x,y)=>x+y);say('oddt',OD[i]+(n<3?` ${n}군데 찾았습니다.`:' 세 군데 모두 찾았습니다. 쪽지 사진을 부탁해 봅니다.'),n===3);if(n===3)NI.set(1,.3)}
  else if(/^q\d$/.test(a)){const i=+a[1];QC.forEach((c,q)=>c.set(q===i));say('qt',QA[i],1);dark=i===1?1:0}
  else if(a==='again'){swap(BD,price('252,800','지금 실제로 살 수 있는 값','#7fe0ee'));$('agn').hidden=false;me.jump()}
  else if(a==='pose0'||a==='pose1'){ang.visible=a==='pose1';tP.visible=a==='pose1'}
  else if(a==='wear1'){NW.set(1);me.jump(2.6)}
  else if(a==='field'){if(b.p===1&&b.i===0){tN.set((b.v||'물건').slice(0,14));if(SEC[sec]==='shop')tN.visible=!!b.v}}
 };
 const tick=(dt,t)=>{
  bkv=k.calm?+k.back:mix(bkv,+k.back,1-Math.exp(-4*dt));const bk=bkv>.985?1:bkv;eF.visible=eW.visible=bk>.01;eF.material.opacity=eW.material.opacity=bk;
  const e=1-Math.exp(-3*dt);vW=mix(vW,spinW,e);vD=mix(vD,spinD,e);washer.drum.rotation.z-=vW*dt;dryer.drum.rotation.z-=vD*dt;washer.glow.material.opacity=vW*.03;dryer.glow.material.opacity=vD*.035;
  if(!k.calm){washer.position.x=Math.sin(t*50)*.006*Math.min(1,vW/8);hang.forEach((h,i)=>h.rotation.x=Math.sin(t*1.6+i)*.07);glasses.rotation.y=Math.sin(t*.7)*.45}
  lensM.color.set('#dff3f6').lerp(new T.Color('#3a2f2a'),dk=mix(dk,dark,e));lensM.opacity=.45+dk*.45;
  if(go){km=Math.min(go.end,km+go.v*dt);put();bat(cl(1-(km-go.b0)/go.full));if(km>=go.end){const h=go.end;go=null;if(h<293){tE.visible=true;CHI.set(1);$('chg').hidden=false;$('kmt').textContent='240km에서 멈췄습니다. 목포까지 53km가 남았습니다.'}else{$('kmt').textContent='도착했습니다. 한 번 충전하니 갈 수 있었습니다.';me.once('greet_04');me.jump()}}}
  for(const q of twin)if(q.st){q.m=Math.min(1,q.m+dt*(k.calm?99:1.1));const it=q.it,dry=q.st==='dry',i=twin.indexOf(q),dest=dry?V(-1.02-q.x,i===0?.85:.62,i===0?-.95:-1.35):V((i?2.0:.75)-q.x,1.12,-.95-.3+.05),u=q.m*q.m*(3-2*q.m);q.j.position.lerpVectors(q.from,dest,u);q.j.position.y+=Math.sin(u*Math.PI)*.7;const sh=dry&&i===0?.5:dry?.8:.95;q.j.scale.setScalar(mix(q.j.scale.x,1.25*mix(1,sh,u),e*2))}else q.j.scale.setScalar(1.25);
  if(PV.visible){plT+=dt*.55;const a=plT;PV.position.set(Math.cos(a)*2.5,3.02+Math.sin(a*2)*.1,-1.2+Math.sin(a)*.8);PV.rotation.y=-a-Math.PI/2;plane.rotation.x=.28}
  if(TV.visible){trT+=dt;const c=(trT%11),x=c<3?mix(-6.2,.2,cl(1-(1-c/3)**2)):c<8?.2:mix(.2,6.4,((c-8)/3)**2);TV.position.x=k.calm?.2:x;train.children.forEach(o=>{const X=TV.position.x+o.position.x;o.scale.setScalar(Math.max(.001,cl((3.75-Math.abs(X))*3)))})}
 };let dk=0;
 return{to,act,tick,hide(){all.forEach(i=>{i.goal=0;i.up=0;i.pend=null});tags.forEach(t=>t.visible=false);car.visible=PV.visible=TV.visible=false;me.pose('fold_arms')}};
}
