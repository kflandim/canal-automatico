/* ------------------------------------------------------------------ scenes */
const OCH="#CD9723",OCH2="#A87A14",RUST="#A02F13",RUST2="#6E1F0C",NAVY="#233A54",NAVY2="#16263A",SOIL="#8C5E12";
const bgY=()=>sky(GL,G1,G3,.6);
function earth(cx,cy,R){const pulse=1+.04*Math.sin(G.q*6);
  paper(CIRC(cx,cy,R,64),SOIL,{seed:1,jit:2.4,ol:8,step:70,shb:26});paper(CIRC(cx,cy,R*.955,64),RUST,{seed:2,jit:2,ol:5,shadow:false,step:70});
  paper(CIRC(cx,cy,R*.546,56),OCH,{seed:3,jit:2,ol:6,shadow:false,step:60});glowDisc(cx,cy,R*.5*pulse,GL2,.35);paper(CIRC(cx,cy,R*.19,40),GL2,{seed:4,jit:1.5,ol:6,shadow:false,step:40});glowDisc(cx,cy,R*.3*pulse,GL2,.5)}
function holeLine(P,prog){const c=G.ctx;c.save();c.lineCap="round";c.strokeStyle=INK;c.lineWidth=26;polyPart(P,prog);c.stroke();c.strokeStyle=GL2;c.lineWidth=5;c.setLineDash([16,16]);polyPart(P,prog);c.stroke();c.restore()}
const HERO=(x,by,sc,o)=>person(x,by,sc,Object.assign({id:3,cloth:RUST,skin:OCH,hair:"short",scarf:GL2,face:{e:"dot",m:"flat",b:0},arms:{L:[-14,150],R:[14,150]}},o));
function strata(off){const c=G.ctx;const cols=[OCH2,SOIL,RUST,OCH,"#B8741A",RUST2];const k0=Math.floor(off/210);
  for(let k=k0-1;k<k0+11;k++){const y=k*210-off,r=rng(k*31+7);paper(RECT(-60,y,420,216),cols[((k%6)+6)%6],{seed:k*2+1,jit:2.5,ol:5,shadow:false,step:80});paper(RECT(720,y,420,216),cols[(((k+3)%6)+6)%6],{seed:k*2+2,jit:2.5,ol:5,shadow:false,step:80});
    c.fillStyle="rgba(40,20,0,.25)";for(let i=0;i<4;i++){c.beginPath();c.arc(40+r()*260,y+30+r()*150,6+r()*9,0,7);c.fill();c.beginPath();c.arc(760+r()*300,y+30+r()*150,6+r()*9,0,7);c.fill()}}}
function shaft(tc,o){const c=G.ctx;o=o||{};bgY();strata(tc*(o.speed||170)+(o.start||0));
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#1B1004");g.addColorStop(1,"#2D1A07");c.fillStyle=g;c.fillRect(358,-20,364,H+40);c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(358,-20);c.lineTo(358,H+20);c.moveTo(722,-20);c.lineTo(722,H+20);c.stroke();
  if(o.heat){c.fillStyle="rgba(160,47,19,"+(.45*o.heat)+")";c.fillRect(0,0,W,H)}}
function therm(x,y,h,lv){const c=G.ctx;c.save();c.translate(x,y);paper(RR(-44,-h,88,h+10,44),PAPER,{seed:41,ol:7});paper(CIRC(0,32,72,24),PAPER,{seed:42,ol:7,shadow:false});
  glowDisc(0,32,190,OCH,.5*lv);c.fillStyle=RUST;c.beginPath();c.arc(0,32,52,0,7);c.fill();const top=lerp(10,-h+70,lv);c.fillRect(-18,top,36,40-top);c.beginPath();c.arc(0,top,18,0,7);c.fill();
  c.strokeStyle=INK;c.lineWidth=6;c.lineCap="round";for(let i=0;i<8;i++){c.beginPath();c.moveTo(48,-h+80+i*((h-120)/7));c.lineTo(i%2?72:92,-h+80+i*((h-120)/7));c.stroke()}c.restore()}
function numTag(x,y,s,rot,sz,col){tag(x,y,s,rot,col||OCH,INK,sz||80)}
function surface(){bgY();hillShape(1000,110,31,OCH2);hillShape(1130,60,33,SOIL);paper(RECT(-60,1210,1200,720),SOIL,{seed:35,jit:3,ol:0,shy:-8,step:80});
  paper(RECT(-60,1190,1200,40),OCH2,{seed:36,jit:3,ol:6,shadow:false,step:80});
  paper(ELL(540,1200,300,60,30),INK,{seed:37,jit:2.5,ol:8,shb:16});paper(ELL(540,1208,250,42,30),"#2A1807",{seed:38,jit:2,ol:0,shadow:false})}
function ocean(tc,o){bgY();paper(RECT(-60,900,1200,1100),NAVY,{seed:50,jit:3,ol:0,shy:-8,step:80});
  for(let r=0;r<5;r++){const y=960+r*120,ph=tc*1.5+r;const P=[];for(let x=-60;x<=1140;x+=40)P.push([x,y+Math.sin(x*.02+ph)*14]);glowPath(()=>{const c=G.ctx;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))},r%2?"#4F7FA8":"#6FA0C8",8,{a:.7,b:12})}
  paper(ELL(540,1010,260,56,28),NAVY2,{seed:51,jit:2,ol:7,shb:12});paper(ELL(540,1016,210,38,28),"#0A1522",{seed:52,jit:2,ol:0,shadow:false})}
function s1(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.9),540,900);bgY();tape(150,250,-.4);tape(930,300,.5);earth(540,930,430);
  const p=eio(seg(tl,.4,2.3));holeLine([[540,500],[540,1360]],p);
  if(tl>1.4){const u=eob(seg(tl,1.4,1.9));c.save();c.translate(540,500);c.scale(u,u);HERO(0,-8,.34,{});c.restore()}}
function s2(tl,tc){cam(1+.08*seg(tc,0,1.7),540,1100);surface();HERO(310,1230,.95,{face:{e:"dot",m:"o",b:1,look:1},tilt:.02+.1*seg(tl,.6,1.5),arms:{L:[-14,150],R:[60,60]}});
  tag(780,1000,"?",.08,OCH,INK,110)}
function s3(tl,tc){const c=G.ctx;cam(1,540,1100);surface();const f=eio(seg(tl,.0,1.1));const by=lerp(760,1230,f*f),sc=lerp(1,.8,f);
  for(let i=0;i<5;i++)paper(RECT(380+i*70,by-560-i*20,14,200),GL2,{seed:60+i,jit:1,ol:0,shadow:false,tex:.3});
  HERO(540,by,sc,{face:{e:"wide",m:"o",b:1,look:0},arms:{L:[-100,-120],R:[100,-120]}})}
function s4(tl,tc){const c=G.ctx;shaft(tc,{speed:200,heat:seg(tl,0,2.4)*.5});HERO(540,1230,.62,{face:{e:"wide",m:"o",b:1,look:0,sweat:tl>.9?tl-.9:-1},arms:{L:[-100,-110],R:[100,-110]}});
  therm(900,1500,820,eio(seg(tl,.2,2.3)));tag(220,260,"CROSTA",-.05,OCH,INK,80)}
function s5(tl,tc){const c=G.ctx;shaft(tc,{speed:200,start:300,heat:.2+seg(tl,0,2.6)*.5});HERO(540,1230,.62,{face:{e:"half",m:"wobble",b:1,look:0,sweat:tl>.2?tl-.2:-1},arms:{L:[-100,-110],R:[100,-110]}});
  const lv=eio(seg(tl,0,2.6));therm(900,1500,820,.3+.6*lv);
  for(let i=0;i<4;i++){const u=eob(seg(tl,.1+i*.6,.45+i*.6));if(u<=0)continue;c.save();c.translate(190,380+i*250);c.scale(u,u);numTag(0,0,"+25 °C",-.05+i*.03,66,i===3?OCH:PAPER);c.restore()}}
function s6a(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.1),540,900);bgY();paper(RECT(-60,760,1200,1200),SOIL,{seed:70,jit:3,ol:0,shy:-8,step:80});paper(RECT(-60,740,1200,40),OCH2,{seed:71,jit:3,ol:6,shadow:false,step:80});
  /* derrick */
  c.save();c.translate(300,740);paper([[-150,0],[-60,-520],[60,-520],[150,0]],RUST,{seed:72,jit:2,ol:8,shb:18});paper([[-100,-60],[100,-60],[88,-110],[-88,-110]],RUST2,{seed:73,jit:1.5,ol:5,shadow:false});paper([[-70,-300],[70,-300],[64,-350],[-64,-350]],RUST2,{seed:74,jit:1.5,ol:5,shadow:false});paper(RECT(-12,-540,24,60),INK,{seed:75,jit:1,ol:0,shadow:false});c.restore();
  const p=eio(seg(tl,.2,1.8));glowPath(()=>polyPart([[300,760],[300,1700]],p),INK,22,{core:INK,b:6});
  const u=eob(seg(tl,.9,1.4));c.save();c.translate(700,1350);c.scale(u,u);numTag(0,0,"12 KM",.04,150);c.restore();
  glowPath(()=>polyPart([[470,780],[470,1700]],seg(tl,.9,1.7)),INK,6,{core:INK,b:4,a:.0});
  for(let i=0;i<8;i++){const y=800+i*115;if(y>700+p*1000)continue;paper(RECT(274,y,52,10),GL2,{seed:80+i,jit:.5,ol:0,shadow:false,tex:.2})}}
function s6b(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.0),540,950);bgY();paper(RECT(120,260,840,1380),PAPER,{seed:90,jit:2.5,ol:7,shb:22});
  const p=eio(seg(tl,.2,1.4));glowPath(()=>polyPart([[540,360],[540,1540]],p),RUST,16,{ink:1,core:RUST,b:8});
  const u=eob(seg(tl,.9,1.4));c.save();c.translate(540,392);c.scale(u,u);paper(CIRC(0,0,26,16),OCH,{seed:91,jit:1,ol:6,shadow:false});c.restore();
  txt("12 KM",350,300,64,OCH,{stroke:14,al:"center"});
  const v=eob(seg(tl,1.2,1.6));c.save();c.translate(700,1500);c.scale(v,v);numTag(0,0,"6.371 KM",.04,70);c.restore();txt("ATÉ O CENTRO",700,1580,44,INK,{});
  paper(CIRC(540,1540,34,20),GL2,{seed:92,jit:1,ol:6,shadow:false});glowDisc(540,1540,120,GL2,.7)}
function s6c(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.6),540,1100);bgY();paper(RECT(-60,300,1200,1700),SOIL,{seed:100,jit:3,ol:0,shy:-8,step:80});
  const heat=seg(tl,.2,1.6);glowDisc(540,1150,700,RUST,.5*heat);
  paper(RECT(500,200,80,860),INK,{seed:101,jit:1.5,ol:6,shadow:false});
  paper([[420,1060],[660,1060],[540,1280]],GREY2,{seed:102,jit:2,ol:8,shb:14});
  therm(220,1500,700,.75+.2*heat);
  for(let i=0;i<4;i++){const u=((tl*.9+i/4)%1);glowPath(()=>{c.beginPath();c.moveTo(380+i*90,1000-u*40);c.quadraticCurveTo(396+i*90,930-u*40,380+i*90,860-u*70)},RL,8,{a:.7*(1-u),b:14})}
  const k=eob(seg(tl,1.2,1.7));c.save();c.translate(780,520);c.rotate(-.08);c.scale(k,k);numTag(0,0,"180 °C",0,130);c.restore()}
function s7(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.2),540,1000);bgY();paper(RECT(-60,-60,1200,2100),RUST,{seed:110,jit:3,ol:0,shadow:false,step:80,tex:.6});glowDisc(540,1000,700,OCH,.35);
  const pr=eio(seg(tl,.2,1.5));
  paper(RECT(120,-200+pr*680,840,300),OCH2,{seed:111,jit:2.5,ol:8,shb:18});paper(RECT(120,1900-pr*680,840,300),OCH2,{seed:112,jit:2.5,ol:8,shb:18});
  HERO(540,1360,.74,{face:{e:"half",m:"grit",b:1,sweat:tl>.5?tl-.5:-1},arms:{L:[-100,-80],R:[100,-80]},shake:pr>.7?4:0});
  [[0,0],[1,1]].forEach(([s,i])=>{for(let k=0;k<2;k++){c.save();c.translate(s?940-pr*30:140+pr*30,820+k*340);c.scale(s?-1:1,1);paper([[0,-40],[90,-40],[90,-80],[160,0],[90,80],[90,40],[0,40]],GL,{seed:120+k+s*3,jit:1.5,ol:7,shadow:false});c.restore()}});
  numTag(540,330,"PRESSÃO",0,110,PAPER)}
function s8(tl,tc){const c=G.ctx;const pan=eio(seg(tl,.9,2.6));cam(1,540,1000,0,pan*260);bgY();paper(RECT(-60,1500,1200,600),SOIL,{seed:130,jit:3,ol:0,shy:-8,step:80});
  paper(RR(160,1380,240,120,30),GL2,{seed:131,jit:1.5,ol:7});txt("AR ×1",280,1330,70,INK,{});
  const h=lerp(120,1900,eio(seg(tl,.3,1.8)));paper(RECT(620,1500-h,300,h),RUST,{seed:132,jit:2.5,ol:8,shb:18});
  for(let i=0;i<16;i++){const y=1500-i*130;if(y>1500-h+20)paper(RECT(630,y-12,280,12),RUST2,{seed:140+i,jit:1,ol:0,shadow:false,tex:.2})}
  const u=eob(seg(tl,1.6,2.1));c.save();c.translate(540,500+pan*-120);c.scale(u,u);numTag(0,0,"≈ 3,6 MILHÕES ×",-.03,84);c.restore()}
function s9(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.9),540,950);bgY();
  const pulse=1+.03*Math.sin(G.q*6);glowDisc(300,880,420*pulse,OCH,.6);paper(CIRC(300,880,230,46),OCH,{seed:150,jit:3,ol:8,shb:22});paper(CIRC(300,880,170,40),GL,{seed:151,jit:2,ol:0,shadow:false});
  for(let i=0;i<12;i++){const a=i/12*6.283+G.q*.2;paper([[300+Math.cos(a)*250,880+Math.sin(a)*250],[300+Math.cos(a+.1)*310,880+Math.sin(a+.1)*310],[300+Math.cos(a+.2)*250,880+Math.sin(a+.2)*250]],OCH,{seed:155+i,jit:1,ol:5,shadow:false})}
  glowDisc(790,880,320*pulse,GL2,.55);paper(CIRC(790,880,150,36),SOIL,{seed:160,jit:2.5,ol:8,shb:18});paper(CIRC(790,880,104,32),RUST,{seed:161,jit:2,ol:0,shadow:false});paper(CIRC(790,880,50,24),GL2,{seed:162,jit:1.5,ol:5,shadow:false});
  const a=eob(seg(tl,.4,.9)),b=eob(seg(tl,1.1,1.6));c.save();c.translate(300,1250);c.scale(a,a);numTag(0,0,"≈ 5.500 °C",0,74);c.restore();txt("SUPERFÍCIE DO SOL",300,1320,38,INK,{});
  c.save();c.translate(790,1250);c.scale(b,b);numTag(0,0,"≈ 5.000 °C",0,74,PAPER);c.restore();txt("NÚCLEO DA TERRA",790,1320,38,INK,{});
  txt("≈",540,500,160,RUST,{stroke:16,rot:Math.sin(G.q*5)*.08,alpha:eo(seg(tl,1.6,2.0))})}
function s10(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,3.7),540,950);bgY();
  paper(RR(380,330,320,1280,150),PAPER,{seed:170,jit:2.5,ol:9,shb:22});paper(RR(400,350,280,1240,130),"#2A1807",{seed:171,jit:2,ol:0,shadow:false});
  const r=rng(5);for(let i=0;i<26;i++){const x=420+r()*240,y=400+r()*1140,vis=1-eio(seg(tl,.8+r()*1.4,1.4+r()*1.4));if(vis<=0)continue;c.save();c.globalAlpha=vis;paper(CIRC(x+Math.sin(G.q*3+i)*6,y,8,8),GL2,{seed:i+175,ol:0,shadow:false,tex:.2});c.restore()}
  HERO(540,1230,.52,{face:{e:"dot",m:"smile",b:-.3},arms:{L:[-90,-70],R:[90,-70]},rot:Math.sin(G.q*2)*.06});
  const a=eob(seg(tl,1.3,1.7)),b=eob(seg(tl,2.4,2.8));c.save();c.translate(200,640);c.rotate(-.08);c.scale(a,a);numTag(0,0,"SEM AR",0,84);c.restore();c.save();c.translate(880,980);c.rotate(.07);c.scale(b,b);numTag(0,0,"SEM CALOR",0,70,PAPER);c.restore()}
function s11(tl,tc){const c=G.ctx;cam(1,540,900);bgY();
  for(let i=0;i<9;i++){const x=80+i*115,u=((tl*1.8+i*.37)%1);paper(RECT(x,200+u*1700-300,10,260),GL2,{seed:190+i,jit:.6,ol:0,shadow:false,tex:.2})}
  c.save();c.translate(540,700);paper([[-380,0],[-380,-40],[-300,-250],[-120,-370],[120,-370],[300,-250],[380,-40],[380,0]],PAPER,{seed:200,jit:2.5,ol:9,shb:22});
  for(let i=0;i<=10;i++){const a=Math.PI+ i/10*Math.PI;c.strokeStyle=INK;c.lineWidth=i%5===0?10:5;c.beginPath();c.moveTo(Math.cos(a)*290,Math.sin(a)*290);c.lineTo(Math.cos(a)*(i%5===0?220:250),Math.sin(a)*(i%5===0?220:250));c.stroke()}
  const need=Math.PI+eio(seg(tl,.2,2.8))*Math.PI*.96;glowPath(()=>{c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(need)*240,Math.sin(need)*240)},RUST,18,{ink:1,core:RUST,b:10});c.fillStyle=INK;c.beginPath();c.arc(0,0,24,0,7);c.fill();c.restore();
  const v=Math.round(eio(seg(tl,.2,2.8))*30);numTag(540,1000,"≈ "+v+".000 KM/H",0,110);
  HERO(540,1700,.45,{face:{e:"wide",m:"open",b:1,look:0},arms:{L:[-100,-130],R:[100,-130]},shake:3})}
function s12(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.8),540,900);bgY();paper(CIRC(540,950,780,60),OCH,{seed:210,jit:3,ol:0,shadow:false,step:80});glowDisc(540,950,640,GL2,.6);paper(CIRC(540,950,330,48),GL2,{seed:211,jit:3,ol:9,shb:22});
  for(let i=0;i<8;i++){const a=i/8*6.283,k=1+.04*Math.sin(G.q*8);c.save();c.translate(540+Math.cos(a)*470,950+Math.sin(a)*470);c.rotate(a+Math.PI);c.scale(k,k);paper([[0,-30],[100,-30],[100,-70],[170,0],[100,70],[100,30],[0,30]],RUST,{seed:220+i,jit:1.5,ol:7,shadow:false});c.restore()}
  HERO(540,1160,.34,{face:{e:"dot",m:"o",b:1,look:0},arms:{L:[-60,-40],R:[60,-40]}});numTag(540,330,"GRAVIDADE 0",-.03,100)}
function s13(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.4),540,900);bgY();glowDisc(540,980,780,GL2,.7);paper(CIRC(540,980,260,44),GL2,{seed:230,jit:3,ol:8,shb:18});
  const fl=Math.sin(G.q*2.4);for(let i=0;i<7;i++){const u=((tl*.5+i/7)%1);paper(RECT(120+i*130+Math.sin(i+tl*2)*20,1500-u*1300,34,24),i%2?PAPER:OCH,{seed:240+i,jit:1,ol:4,shadow:false,tex:.3})}
  HERO(540,1260+fl*14,.7,{rot:fl*.08,face:{e:"closed",m:"smile",b:-.4},arms:{L:[-110,-60],R:[110,-60]}})}
function s14(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,3.05),540,980);bgY();earth(540,980,420);
  const p=eio(seg(tl,.2,2.6));holeLine([[540,560],[540,1400]],1);const T=[[540,560],[540,1400]];const pt=polyAt(T,p*polyLen(T));
  c.save();c.translate(pt[0],pt[1]);paper(CIRC(0,0,26,16),OCH,{seed:250,jit:1,ol:6,shadow:false});c.restore();
  c.save();c.translate(870,300);const arc=eio(seg(tl,.2,2.6));c.fillStyle=PAPER;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,0,140,0,7);c.fill();c.stroke();c.fillStyle=OCH;c.beginPath();c.moveTo(0,0);c.arc(0,0,120,-Math.PI/2,-Math.PI/2+arc*Math.PI*2);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();c.restore();
  numTag(870,520,"40 MIN",.04,72)}
function s15(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.8),540,1000);ocean(tc);const u=eob(seg(tl,.3,.8));c.save();c.translate(780,560);c.rotate(.05);c.scale(u,u);numTag(0,0,"OCEANO",0,100,PAPER);c.restore();
  for(let k=0;k<3;k++){const q=((tl*.7+k/3)%1);glowPath(()=>{c.beginPath();c.ellipse(540,1010,270+q*160,60+q*36,0,0,7)},GL2,5,{a:.6*(1-q),b:10})}}
function s16(tl,tc){const c=G.ctx;cam(1+.06*seg(tc,0,2.5),540,900);bgY();paper(RECT(-60,-60,1200,2100),RUST,{seed:260,jit:3,ol:0,shadow:false,step:80,tex:.55});glowDisc(540,900,800,OCH,.3);
  HERO(540,1700,1.35,{face:{e:"wide",m:"o",b:1,look:Math.sin(G.q*2)*1.2,sweat:tl>.4?tl-.4:-1},arms:{L:[-30,150],R:[30,150]}});
  [[190,420,-.15,200],[900,520,.12,250]].forEach(([x,y,r,s],i)=>{const u=eob(seg(tl,.3+i*.5,.7+i*.5));if(u>0){c.save();c.translate(x,y);c.rotate(r);c.scale(u,u);txt("?",0,0,s*1.6,PAPER,{glow:OCH,stroke:14});c.restore()}})}
function s17(tl,tc){const c=G.ctx;cam(1,540,900);surface();const k=eob(seg(tl,.1,.4));
  for(let i=0;i<4;i++){const q=seg(tl,.0,.5)*(1-seg(tl,.5,.8));paper(RECT(380+i*100,420-i*10,12,200*q+4),GL2,{seed:270+i,jit:.8,ol:0,shadow:false,tex:.3})}
  HERO(540,1060,.9,{face:{e:"wide",m:"o",b:1,look:0},arms:{L:[-100,-120],R:[100,-120]},shake:tl<.4?4:0});
  c.save();c.translate(850,500);c.scale(k,k);numTag(0,0,"0 KM/H",.06,100);c.restore()}
function s18(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.2),540,1000);ocean(tc);const fl=Math.sin(G.tc*2.2);
  HERO(540,880+fl*12,.7,{rot:fl*.06,face:{e:"closed",m:"smile",b:-.3},arms:{L:[-110,-60],R:[110,-60]}})}
function s19(tl,tc){const c=G.ctx;cam(1,540,1100);surface();const fall=eio(seg(tl,1.3,2.3)),reach=eio(seg(tl,.1,.8));
  const by=lerp(930,1260,fall*fall);
  paper([[150,1190],[300,1190],[300,1260],[150,1260]],OCH2,{seed:280,jit:1.5,ol:7,shb:8});
  HERO(540,by,.9-.1*fall,{face:{e:fall>0?"wide":"dot",m:"o",b:1,look:-1},arms:{L:[-100-reach*40,-60+reach*260-fall*320],R:[100,-120]}});
  if(fall>.1){tag(850,700,"!",.1,OCH,INK,130)}}
function s20(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.5),540,980);bgY();earth(540,980,420);holeLine([[540,560],[540,1400]],1);
  const per=2.2,ph=(tl%per)/per,y=980-Math.cos(ph*Math.PI*2)*420;c.save();c.translate(540,y);paper(CIRC(0,0,28,16),OCH,{seed:290,jit:1,ol:6,shadow:false});c.restore();
  for(let i=1;i<5;i++){const py=980-Math.cos(((tl-i*.07)%per)/per*Math.PI*2)*420;c.save();c.globalAlpha=.4-i*.07;paper(CIRC(540,py,22-i*2,12),OCH,{seed:300+i,ol:0,shadow:false});c.restore()}
  const u=eob(seg(tl,.3,.8));c.save();c.translate(850,280);c.rotate(.05);c.scale(u,u);numTag(0,0,"80 MIN",0,90);c.restore();
  c.save();c.translate(230,300);c.strokeStyle=RUST;c.lineWidth=18;c.lineCap="round";c.beginPath();c.arc(-40,0,50,0,7);c.stroke();c.beginPath();c.arc(60,0,50,0,7);c.stroke();c.restore();
  const j=((G.q*1.5)%1);}
const SHOTS=[
 {t0:0,t1:2.94,draw:s1},{t0:2.94,t1:4.59,draw:s2},{t0:4.59,t1:5.79,draw:s3},{t0:5.79,t1:8.29,draw:s4},{t0:8.29,t1:10.97,draw:s5},
 {t0:10.97,t1:13.0,draw:s6a},{t0:13.0,t1:15.0,draw:s6b},{t0:15.0,t1:17.68,draw:s6c},{t0:17.68,t1:19.95,draw:s7},{t0:19.95,t1:22.75,draw:s8},
 {t0:22.75,t1:25.9,draw:s9},{t0:25.9,t1:29.36,draw:s10},{t0:29.36,t1:32.9,draw:s11},{t0:32.9,t1:34.98,draw:s12},{t0:34.98,t1:36.35,draw:s13},
 {t0:36.35,t1:39.4,draw:s14},{t0:39.4,t1:41.23,draw:s15},{t0:41.23,t1:43.71,draw:s16},{t0:43.71,t1:44.92,draw:s17},{t0:44.92,t1:47.19,draw:s18},
 {t0:47.19,t1:49.55,draw:s19},{t0:49.55,t1:DUR+.1,draw:s20}
];
