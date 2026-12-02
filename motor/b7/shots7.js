/* ---- new helpers (Caixa / golpe) */
const bgR=()=>sky("#3A1410",RUST2,"#140A08",.6);
function idCard(cx,cy,sc,o){o=o||{};const c=G.ctx;c.save();c.translate(cx,cy);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);
  if(o.glow)glowDisc(0,0,470,o.glowc||RL,o.glow);
  paper(RR(-280,-175,560,350,34),PAPER,{seed:1001,jit:1.6,ol:9,shb:24});paper(RR(-280,-175,560,92,34),NAVY,{seed:1002,jit:1,ol:9,shadow:false});
  txt("CPF",-228,-129,64,PAPER,{al:"left",ls:4});
  paper(RR(-250,-62,150,190,18),OCH2,{seed:1003,jit:1,ol:6,shadow:false});
  c.save();c.beginPath();c.rect(-250,-62,150,190);c.clip();c.fillStyle=NAVY;c.beginPath();c.arc(-175,-6,36,0,7);c.fill();c.beginPath();c.ellipse(-175,100,64,50,0,0,7);c.fill();c.restore();
  c.fillStyle=INK;c.globalAlpha=.75;c.fillRect(-68,-52,300,22);c.fillRect(-68,78,210,18);c.globalAlpha=1;
  txt(o.num||"000.000.000-00",104,10,44,INK,{ls:2});
  if(o.red>0){c.save();c.strokeStyle=RUST;c.lineWidth=14;c.globalAlpha=o.red;c.beginPath();c.roundRect(-280,-175,560,350,34);c.stroke();c.restore()}
  c.restore()}
function hacker(x,by,sc,o){o=o||{};const c=G.ctx,hy=by-388*sc;
  c.save();c.translate(x,hy);c.scale(sc,sc);paper([[-120,16],[-106,-72],[-62,-134],[0,-176],[62,-134],[106,-72],[120,16],[98,112],[-98,112]],"#14141A",{seed:1010,jit:2,ol:8,shadow:false});c.restore();
  person(x,by,sc,Object.assign({id:9,cloth:"#14141A",skin:"#0B0B0F",hair:"none",face:{e:"wide",m:"grit",b:1,look:0},arms:{L:[-14,150],R:[14,150]}},o));
  if(o.glow)for(const sd of[-1,1])glowDisc(x+sd*32*sc,hy+4*sc,80*sc,RL,.55*o.glow)}
function siren(cx,cy,r,t){const c=G.ctx;const p=.5+.5*Math.sin(t*14);glowDisc(cx,cy-r*.3,r*3.2,RUST,.35+.4*p);
  paper(RR(cx-r*1.2,cy+r*.5,r*2.4,r*.5,10),NAVY2,{seed:1020,ol:8,shadow:false});
  paper([[cx-r,cy+r*.5],[cx-r,cy-r*.2],[cx-r*.7,cy-r*.9],[cx,cy-r*1.15],[cx+r*.7,cy-r*.9],[cx+r,cy-r*.2],[cx+r,cy+r*.5]],mix(RUST,"#E8653F",p),{seed:1021,jit:1.5,ol:10,shb:14});
  for(let i=0;i<8;i++){const a=t*3+i/8*Math.PI*2;glowPath(()=>{c.beginPath();c.moveTo(cx+Math.cos(a)*r*1.5,cy-r*.2+Math.sin(a)*r*1.5);c.lineTo(cx+Math.cos(a)*r*2.1,cy-r*.2+Math.sin(a)*r*2.1)},RL,12,{b:10,a:.5+.5*p})}}
function calendar(cx,cy,sc,day,mon,o){o=o||{};const c=G.ctx;c.save();c.translate(cx,cy);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);if(o.glow)glowDisc(0,0,440,o.glowc||RL,o.glow);
  paper(RR(-200,-230,400,460,30),PAPER,{seed:1030,jit:1.6,ol:9,shb:22});paper(RR(-200,-230,400,130,30),RUST,{seed:1031,jit:1.2,ol:9,shadow:false});
  txt(mon,0,-163,74,PAPER,{stroke:6,ls:4});txt(String(day),0,40,270,INK,{});
  for(const x of[-110,110]){c.fillStyle=INK;c.beginPath();c.arc(x,-232,16,0,7);c.fill()}c.restore()}
function bank(cx,cy,sc,o){o=o||{};const c=G.ctx;c.save();c.translate(cx,cy);c.scale(sc,sc);
  paper([[-340,-190],[340,-190],[0,-360]],SOIL,{seed:1040,jit:1.8,ol:10,shb:20});paper(RECT(-350,-190,700,70),OCH2,{seed:1041,jit:1.5,ol:9,shadow:false});
  txt("CAIXA VIDA E PREVIDÊNCIA",0,-153,40,INK,{ls:2});
  for(let i=0;i<5;i++){if(i===2)continue;paper(RR(-300+i*150-32,-110,64,260,10),PAPER,{seed:1042+i,jit:1.4,ol:8,shadow:false})}
  paper(RR(-48,10,96,140,14),INK,{seed:1050,jit:1,ol:8,shadow:false});
  paper(RECT(-380,150,760,44),SOIL,{seed:1051,jit:1.5,ol:8,shadow:false});paper(RECT(-420,194,840,44),OCH2,{seed:1052,jit:1.5,ol:8,shadow:false});
  if(o.glitch>0){c.save();c.beginPath();c.rect(-420,-360,840,600);c.clip();c.globalCompositeOperation="lighter";const r=rng(Math.floor(G.q*12)+5);for(let i=0;i<9;i++){const y=-340+r()*560,h=8+r()*30,dx=(r()-.5)*60;c.fillStyle=(i%2)?"rgba(160,47,19,.8)":"rgba(70,200,230,.5)";c.globalAlpha=o.glitch;c.fillRect(-420+dx,y,840,h)}c.restore()}
  c.restore()}
function crowd(x0,y0,cols,dx,dy,n,t){const c=G.ctx;c.save();c.lineWidth=4;c.strokeStyle=INK;const cl=[OCH,RUST,NAVY,OCH2];for(let k=0;k<n;k++){const col=k%cols,row=Math.floor(k/cols),x=x0+col*dx,y=y0+row*dy;const pop=t==null?1:eob(clamp((t-k*.018)/.25));if(pop<=0)continue;c.save();c.translate(x,y);c.scale(pop*.82,pop*.82);c.fillStyle=cl[(col*3+row*2)%4];c.beginPath();c.roundRect(-28,6,56,62,22);c.fill();c.stroke();c.fillStyle=OCH;c.beginPath();c.arc(0,-18,22,0,7);c.fill();c.stroke();c.restore()}c.restore()}
function lock(cx,cy,sc,open){const c=G.ctx;c.save();c.translate(cx,cy);c.scale(sc,sc);const P=()=>{c.beginPath();c.moveTo(-70,-20);c.lineTo(-70,-100);c.arc(0,-100,70,Math.PI,Math.PI*2);c.lineTo(70,lerp(-20,-112,open))};
  c.lineCap="round";c.strokeStyle=INK;c.lineWidth=46;P();c.stroke();c.strokeStyle=OCH2;c.lineWidth=24;P();c.stroke();
  paper(RR(-110,-30,220,170,26),OCH,{seed:1070,jit:1.2,ol:9,shb:12});c.fillStyle=INK;c.beginPath();c.arc(0,48,20,0,7);c.fill();c.fillRect(-8,52,16,50);c.restore()}
function stampT(x,y,s,sz,rot,u){const c=G.ctx;if(u<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(u,u);c.font=sz+"px Anton, Impact, sans-serif";c.letterSpacing="4px";const w=c.measureText(s).width+90,h=sz*1.45;
  c.fillStyle="rgba(251,243,207,.92)";c.beginPath();c.roundRect(-w/2,-h/2,w,h,18);c.fill();c.strokeStyle=RUST;c.lineWidth=16;c.stroke();c.lineWidth=5;c.beginPath();c.roundRect(-w/2+18,-h/2+18,w-36,h-36,10);c.stroke();txt(s,0,sz*.04,sz,RUST,{ls:4});c.restore()}
function shield(cx,cy,sc,p){const c=G.ctx;if(p<=0)return;c.save();c.translate(cx,cy);const k=sc*lerp(.6,1,p);c.scale(k,k);glowDisc(0,0,430,GL2,.6*p);
  const P=[[-170,-190],[0,-230],[170,-190],[170,20],[0,230],[-170,20]];paper(P,NAVY,{seed:1060,jit:1.6,ol:11,shb:22});paper(P.map(q=>[q[0]*.82,q[1]*.82]),"#2E4B70",{seed:1061,jit:1,ol:0,shadow:false});
  glowPath(()=>polyPart([[-80,0],[-20,70],[90,-70]],eio(clamp(p*1.4-.2))),RL,36,{ink:1,core:PAPER,b:20});c.restore()}
function noSign(cx,cy,r,p){const c=G.ctx;if(p<=0)return;c.save();c.lineCap="round";c.strokeStyle=INK;c.lineWidth=64;c.beginPath();c.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(p*1.5));c.stroke();c.strokeStyle=RUST;c.lineWidth=40;c.stroke();
  const s=seg(p,.5,1);if(s>0){const a=-.75*Math.PI,b=.25*Math.PI;const x0=cx+Math.cos(a)*r,y0=cy+Math.sin(a)*r,x1=lerp(x0,cx+Math.cos(b)*r,s),y1=lerp(y0,cy+Math.sin(b)*r,s);c.strokeStyle=INK;c.lineWidth=64;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=RUST;c.lineWidth=40;c.stroke()}c.restore()}
function coin(x,y,r,rot){const c=G.ctx;c.save();c.translate(x,y);c.rotate(rot||0);paper(CIRC(0,0,r,18),OCH,{seed:1080,jit:.8,ol:5,shadow:false});c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.arc(0,0,r*.72,0,7);c.stroke();txt("R$",0,3,r*.8,INK,{});c.restore()}
function handset(r,col){const c=G.ctx;c.save();c.strokeStyle=INK;c.lineCap="round";c.lineWidth=28;c.beginPath();c.arc(0,0,r,Math.PI*1.15,Math.PI*1.85);c.stroke();c.strokeStyle=col;c.lineWidth=13;c.beginPath();c.arc(0,0,r,Math.PI*1.15,Math.PI*1.85);c.stroke();c.restore()}
function phoneCall(cx,cy,sc,o){o=o||{};const c=G.ctx;c.save();c.translate(cx,cy);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);
  if(o.waves){for(let k=0;k<3;k++){const q=((o.tw*1.4+k/3)%1);const R=290+q*240;glowPath(()=>{c.beginPath();c.arc(0,0,R,-.7,.7)},RL,10,{b:10,a:.8*(1-q)});glowPath(()=>{c.beginPath();c.arc(0,0,R,Math.PI-.7,Math.PI+.7)},RL,10,{b:10,a:.8*(1-q)})}}
  paper(RR(-220,-440,440,880,64),NAVY2,{seed:301,jit:1.3,ol:8,shb:26,shy:12});paper(RR(-198,-418,396,836,46),o.off?"#0A121C":"#17283E",{seed:1090,jit:1,ol:5,shadow:false});
  if(!o.off){paper(CIRC(0,-210,90,24),"#2B4566",{seed:1091,ol:6,shadow:false});txt("?",0,-206,130,PAPER,{});txt(o.name||"DESCONHECIDO",0,-60,o.ns||60,PAPER,{});txt("CHAMANDO",0,10,44,RL,{ls:4});
    c.save();c.translate(-110,290);const pr=o.press||0;c.scale(1-.1*pr,1-.1*pr);if(pr>0)glowDisc(0,0,150,RUST,.8*pr);paper(CIRC(0,0,70,20),RUST,{seed:1092,ol:7,shadow:false});c.rotate(2.36);handset(30,PAPER);c.restore();
    c.save();c.translate(110,290);paper(CIRC(0,0,70,20),OCH,{seed:1093,ol:7,shadow:false});c.rotate(-.5);handset(30,INK);c.restore()}
  else{txt("CHAMADA",0,-40,74,PAPER,{});txt("ENCERRADA",0,40,74,RL,{})}
  c.restore()}
function speech(cx,cy,rx,ry,tx,ty,u){const c=G.ctx;if(u<=0)return;c.save();c.translate(cx,cy);c.scale(u,u);c.translate(-cx,-cy);const a=Math.atan2(ty-cy,tx-cx);
  const p1=[cx+Math.cos(a-.28)*rx*.94,cy+Math.sin(a-.28)*ry*.94],p2=[cx+Math.cos(a+.28)*rx*.94,cy+Math.sin(a+.28)*ry*.94];
  paper([p1,[tx,ty],p2],PAPER,{seed:1100,jit:1,ol:8,shadow:false});paper(ELL(cx,cy,rx,ry,30),PAPER,{seed:1101,jit:2,ol:8,shb:20});c.restore()}
function glyph(kind){const c=G.ctx;
  if(kind==="house"){paper(RECT(-56,-6,112,80),OCH,{seed:1110,jit:1,ol:6,shadow:false});paper([[-78,-4],[0,-72],[78,-4]],RUST,{seed:1111,jit:1,ol:6,shadow:false});paper(RECT(-14,28,28,46),INK,{seed:1112,ol:0,shadow:false})}
  else if(kind==="phone"){paper(RR(-38,-72,76,140,12),NAVY2,{seed:1113,jit:1,ol:6,shadow:false});paper(RR(-28,-58,56,100,8),PAPER,{seed:1114,ol:0,shadow:false});c.fillStyle=INK;c.beginPath();c.arc(0,56,6,0,7);c.fill()}
  else if(kind==="mail"){paper(RECT(-72,-46,144,98),PAPER,{seed:1115,jit:1,ol:6,shadow:false});c.save();c.strokeStyle=INK;c.lineWidth=6;c.lineJoin="round";c.beginPath();c.moveTo(-72,-46);c.lineTo(0,14);c.lineTo(72,-46);c.moveTo(-72,52);c.lineTo(-22,2);c.moveTo(72,52);c.lineTo(22,2);c.stroke();c.restore()}
  else{paper(RECT(-62,4,124,62),OCH,{seed:1116,jit:1,ol:6,shadow:false});paper(RECT(-44,-32,88,40),RUST,{seed:1117,jit:1,ol:6,shadow:false});paper(RECT(-6,-62,12,32),PAPER,{seed:1118,ol:4,shadow:false});paper(ELL(0,-72,10,16,10),GL,{seed:1119,ol:4,shadow:false})}}
function iconSticker(kind,x,y,label,u){const c=G.ctx;if(u<=0)return;c.save();c.translate(x,y);c.scale(u,u);paper(RR(-130,-130,260,280,32),PAPER,{seed:1120,jit:1.5,ol:8,shb:18});c.save();c.translate(0,-28);glyph(kind);c.restore();txt(label,0,108,38,INK,{ls:1});c.restore()}
function hoodHead(x,y,r){const c=G.ctx;paper(CIRC(x,y,r,26),"#14141A",{seed:1130,jit:2,ol:8,shb:14});c.save();c.fillStyle=PAPER;c.strokeStyle=INK;c.lineWidth=5;for(const sd of[-1,1]){c.beginPath();c.arc(x+sd*r*.34,y-r*.05,r*.2,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(x+sd*r*.34,y-r*.05,r*.08,0,7);c.fill();c.fillStyle=PAPER}c.restore()}

/* ---- shots */
function sCPF(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.8),540,800);bgN();glowDisc(540,820,720,RUST,.22);
  idCard(480,700,1.2,{rot:-.06,glow:.6+.2*Math.sin(G.q*6),glowc:RL,red:.5+.5*Math.sin(G.q*8)});
  for(let i=0;i<8;i++){const u=((tl*.9+i/8)%1);const x=lerp(520,830,u),y=lerp(820,1000,u)-Math.sin(u*Math.PI)*40;c.save();c.translate(x,y);c.rotate(u*6+i);c.globalAlpha=Math.sin(u*Math.PI);paper(RECT(-10,-7,20,14),i%2?PAPER:RL,{seed:1140+i,ol:2,shadow:false,tex:.1});c.restore()}
  hacker(850,1350,.95,{glow:1,arms:{L:[-100,-130],R:[-60,-170]}})}
function sSiren(tl,tc){const c=G.ctx;cam(1+.06*seg(tc,0,1.0),540,720);bgN();siren(540,780,230,tl);const u=eob(seg(tl,.1,.4));c.save();c.translate(540,360);c.scale(u,u);txt("!",0,0,300,RUST,{stroke:18,glow:RL});c.restore()}
function sCal6(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.1),540,720);bgN();calendar(540,700,1.3,6,"NOVEMBRO",{glow:.5,rot:-.04});
  hacker(980,1400,.9,{glow:1});const u=eob(seg(tl,.6,1.0));c.save();c.translate(540,1160);c.scale(u,u);c.rotate(.02);numTag(0,0,"SEXTA-FEIRA",0,84,PAPER);c.restore()}
function sBank(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.3),540,860);bgN();glowDisc(540,860,720,RUST,.2*seg(tl,.4,1.2));bank(540,870,1.2,{glitch:seg(tl,.5,1.2)});
  const k=seg(tl,1.2,1.4);stampT(540,1240,"INVADIDA",96,-.05,k>0?lerp(1.8,1,eo(k)):0)}
function sGap(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.2),540,760);bgY();tape(150,240,-.4);
  calendar(230,700,.62,6,"NOV",{rot:-.06});calendar(850,700,.62,12,"NOV",{rot:.06,glow:.6*seg(tl,1.2,1.6)});
  const P=[[380,760],[700,760]];glowPath(()=>polyPart(P,eio(seg(tl,.1,1.4))),RUST,14,{ink:1,core:RUST,b:8});
  for(let i=0;i<7;i++){const x=380+i*(320/6);if(seg(tl,.1,1.4)*320+380>=x-1){c.save();c.strokeStyle=INK;c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(x,730);c.lineTo(x,790);c.stroke();c.restore()}}
  const u=eob(seg(tl,.9,1.3));c.save();c.translate(540,980);c.scale(u,u);c.rotate(-.03);numTag(0,0,"+6 DIAS",0,130);c.restore()}
function sMillions(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.9),540,740);bgY();crowd(110,420,10,100,104,80,tl*1.4);
  const u=eob(seg(tl,.1,.6));c.save();c.translate(540,250);c.scale(u,u);c.rotate(-.02);numTag(0,0,"7,6 MILHÕES",0,140);c.restore()}
function sExposed(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.3),540,740);bgN();idCard(540,740,1.4,{glow:.5,rot:-.03,red:seg(tl,.6,1)});lock(870,440,.8,eio(seg(tl,.3,.8)));
  const sc=seg(tl,.0,.6);if(sc>0&&sc<1){c.save();c.globalCompositeOperation="lighter";c.fillStyle="rgba(160,47,19,.55)";c.fillRect(120,320+sc*840,820,26);c.restore()}
  const k=seg(tl,.7,.9);stampT(540,830,"EXPOSTO",130,-.12,k>0?lerp(1.8,1,eo(k)):0)}
function sMore(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.8),540,760);bgY();tape(900,240,.4);
  for(let i=3;i>=1;i--){const u=eob(seg(tl,.1+i*.12,.5+i*.12));if(u<=0)continue;c.save();c.translate(440+i*110*u,770+i*10);c.rotate(i*.12*u);paper(RR(-240,-160,480,320,30),[OCH,RUST,NAVY][i-1],{seed:1150+i,jit:1.5,ol:8,shb:16});c.fillStyle=INK;c.globalAlpha=.6;c.fillRect(-190,-40,320,18);c.fillRect(-190,10,240,16);c.fillRect(-190,60,280,16);c.restore()}
  idCard(380,770,.82,{rot:-.05,glow:.3});
  const p=eob(seg(tl,.5,1.0));c.save();c.translate(830,420);c.scale(p,p);c.rotate(.08);paper([[-40,-130],[40,-130],[40,-40],[130,-40],[130,40],[40,40],[40,130],[-40,130],[-40,40],[-130,40],[-130,-40],[-40,-40]],RUST,{seed:1160,jit:1.5,ol:10,shb:16});glowDisc(0,0,260,RL,.5);c.restore()}
function sFields(tl,tc){const c=G.ctx;cam(1+.02*seg(tc,0,3.5),540,760);bgY();tape(150,240,-.4);idCard(540,500,.7,{rot:-.02,glow:.35});
  const L=[["house",300,860,"ENDEREÇO",.35],["phone",780,860,"TELEFONE",1.25],["mail",300,1130,"E-MAIL",1.95],["cake",780,1130,"NASCIMENTO",2.6]];
  L.forEach(([k,x,y,l,t0])=>iconSticker(k,x,y,l,eob(seg(tl,t0,t0+.35))))}
function sCalma(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,1.3),540,900);bgY();glowDisc(540,820,620,GL2,.6);paper(CIRC(540,880,420,60),OCH,{seed:1170,jit:3,ol:0,shadow:false,step:80,tex:.35});
  HERO(540,1260,1.1,{face:{e:"closed",m:"smile",b:-.3,look:0},arms:{L:[-150,70],R:[150,70]},rot:Math.sin(G.q*2)*.02})}
function sShield(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.1),540,740);bgY();tape(150,240,-.4);shield(540,700,1.5,eob(seg(tl,.2,.9)));
  const u=eob(seg(tl,.9,1.3));c.save();c.translate(540,1150);c.scale(u,u);numTag(0,0,"SEM INDÍCIO",0,100,PAPER);c.restore()}
function sChecks(tl,tc){const c=G.ctx;cam(1,540,760);bgY();const u0=eob(seg(tl,.0,.3));c.save();c.translate(540,330);c.scale(u0,u0);numTag(0,0,"ATÉ AGORA",0,76,PAPER);c.restore();
  [["SENHAS",.2,560],["DADOS BANCÁRIOS",.9,790],["SALDOS",1.7,1020]].forEach(([l,t0,y])=>{const u=eob(seg(tl,t0,t0+.3));if(u<=0)return;c.save();c.translate(540,y);c.scale(u,u);paper(RR(-440,-80,880,160,40),PAPER,{seed:1180+y,jit:1.5,ol:8,shb:16});paper(CIRC(-350,0,56,22),NAVY,{seed:1190,ol:7,shadow:false});glowPath(()=>polyPart([[-380,2],[-355,28],[-318,-22]],eio(seg(tl,t0+.1,t0+.45))),RL,14,{ink:0,core:PAPER,b:10});txt(l,40,6,l.length>8?70:90,INK,{});c.restore()})}
function sPix(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.7),540,780);bgY();tape(150,240,-.4);phone(540,780,.95,{scroll:0,glow:.35,dim:.45});
  c.save();c.translate(540,760);const u=eob(seg(tl,.1,.5));c.scale(u,u);paper(RR(-190,-150,380,300,36),PAPER,{seed:1200,jit:1.5,ol:9,shb:18});txt("PIX",0,-40,140,NAVY,{ls:6,stroke:0});
  const a=G.q*6;c.lineCap="round";c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.arc(0,80,44,a,a+4.2);c.stroke();c.strokeStyle=RUST;c.lineWidth=14;c.beginPath();c.arc(0,80,44,a,a+4.2);c.stroke();c.restore();
  if(tl>1.3){const r=rng(Math.floor(G.q*12)+9);c.save();c.globalCompositeOperation="lighter";for(let i=0;i<6;i++){c.fillStyle=i%2?"rgba(160,47,19,.7)":"rgba(70,200,230,.4)";c.fillRect(160+(r()-.5)*40,420+r()*720,760,8+r()*20)}c.restore()}}
function sNoLink(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.4),540,780);bgY();tape(150,240,-.4);tape(930,300,.5);
  hoodHead(230,740,140);numTag(230,960,"ATAQUE",0,70,PAPER);
  c.save();c.translate(850,740);paper(RR(-90,-140,180,280,26),NAVY2,{seed:1210,ol:8,shb:16});paper(RR(-72,-118,144,200,14),PAPER,{seed:1211,ol:0,shadow:false});txt("PIX",0,-20,56,NAVY,{});c.restore();numTag(850,960,"PIX",0,70,PAPER);
  const P=[[400,740],[680,740]];c.save();c.setLineDash([26,22]);c.lineCap="round";c.strokeStyle=INK;c.lineWidth=12;polyPart(P,eio(seg(tl,.1,1.0)));c.stroke();c.restore();
  const q=eob(seg(tl,1.0,1.4));c.save();c.translate(540,730);c.scale(q,q);c.rotate(Math.sin(G.q*4)*.08);txt("?",0,0,300,RUST,{stroke:16,glow:OCH});c.restore()}
function sDanger(tl,tc){const c=G.ctx;cam(1+.07*seg(tc,0,2.3),540,1000);bgR();const p=.5+.5*Math.sin(G.q*9);glowDisc(540,900,900,RUST,.25+.2*p);
  hacker(540,1840,2.0,{glow:1,arms:{L:[-140,60],R:[140,60]}});phone(540,1500,.38,{scroll:tl*200,glow:.6,rot:Math.sin(G.q*50)*.03})}
function sRing(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.4),540,780);bgN();phoneCall(540,780,.88,{waves:1,tw:tl,rot:Math.sin(G.q*55)*.035})}
function callSide(tl,u,content){const c=G.ctx;phoneCall(300,960,.55,{waves:1,tw:tl,name:"DESCONHECIDO",ns:56});
  for(let k=0;k<3;k++){const q=((tl*1.3+k/3)%1);glowPath(()=>{c.beginPath();c.arc(300,780,170+q*150,-1.1,-.1)},RL,9,{b:8,a:.8*(1-q)})}
  speech(700,560,330,230,430,760,u);if(u>.5){c.save();c.translate(700,560);content();c.restore()}}
function sVoice(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,1.5),560,780);bgN();callSide(tl,eob(seg(tl,.1,.45)),()=>{txt("OLÁ,",0,-70,90,INK,{});txt("SEU NOME",0,40,110,RUST,{})})}
function sVoice2(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,1.5),560,780);bgN();callSide(tl,eob(seg(tl,.1,.45)),()=>{c.save();c.scale(.55,.55);idCard(0,0,1,{num:"000.000.000-00",glow:.3});c.restore()})}
function sQuote(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,.9),560,780);bgN();callSide(tl,1,()=>{for(let i=0;i<3;i++){const b=Math.sin(G.q*10-i*1.1);c.fillStyle=INK;c.beginPath();c.arc(-90+i*90,b*14,24,0,7);c.fill()}})}
function sAsk(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.3),560,800);bgN();
  phoneCall(290,980,.5,{waves:0,name:"DESCONHECIDO",ns:56});
  speech(690,500,340,240,430,780,eob(seg(tl,.1,.45)));if(tl>.3){c.save();c.translate(690,500);txt("FAÇA UM",0,-60,100,INK,{});txt("PIX",0,60,140,RUST,{});c.restore()}
  hacker(860,1380,.8,{glow:1,arms:{L:[-110,-60],R:[110,-60]}});
  for(let i=0;i<5;i++){const u=clamp((tl-.9-i*.22)/.8);if(u<=0||u>=1)continue;const x=lerp(380,780,u),y=lerp(1000,1060,u)-Math.sin(u*Math.PI)*220;coin(x,y,36,u*9)}}
function sNotice(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.7),540,760);bgY();tape(150,240,-.4);tape(930,300,.5);
  c.save();c.translate(540,740);c.rotate(.03);paper(RR(-300,-390,600,780,24),PAPER,{seed:1220,jit:1.8,ol:9,shb:24});paper(RR(-300,-390,600,150,24),NAVY,{seed:1221,jit:1,ol:9,shadow:false});txt("AVISO",0,-312,120,PAPER,{ls:6});
  c.fillStyle=INK;c.globalAlpha=.7;for(let i=0;i<6;i++)c.fillRect(-230,-170+i*70,i%3===2?280:460,20);c.globalAlpha=1;
  const k=eob(seg(tl,.3,.7));c.save();c.translate(170,250);c.scale(k,k);paper(CIRC(0,0,90,22),RUST,{seed:1222,jit:1.5,ol:8,shadow:false});txt("CAIXA",0,6,42,PAPER,{});c.restore();c.restore()}
function sNever(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.6),540,740);bgY();tape(150,240,-.4);
  paper(RR(-0+240,540,600,380,50),NAVY,{seed:1230,jit:2,ol:10,shb:20});txt("PIX",540,740,220,PAPER,{ls:8});noSign(540,740,300,eio(seg(tl,.1,.9)))}
function sSkeptic(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.1),540,860);bgN();
  HERO(360,1330,1.15,{cloth:RUST,tilt:-.05,face:{e:"half",m:"flat",b:1,look:1},arms:{L:[-14,150],R:[40,-150]}});
  c.save();c.translate(470,980);c.rotate(.3);phone(0,0,.28,{scroll:tl*200,glow:0});c.restore();
  const u=eob(seg(tl,.1,.5));speech(740,520,300,215,520,840,u);if(u>.5){c.save();c.translate(740,520);c.scale(.5,.5);idCard(0,0,1,{glow:.25});c.restore()}}
function sMask(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.8),540,900);bgN();
  hacker(540,1380,1.2,{glow:seg(tl,1.0,1.6),face:{e:"wide",m:"grit",b:1,look:0}});
  const sx=eio(seg(tl,1.0,1.6))*820;c.save();c.translate(540-sx,930);paper(RR(-300,-120,600,240,30),RUST,{seed:1240,jit:2,ol:10,shb:20});txt("CAIXA",0,6,150,PAPER,{ls:8,stroke:0});c.restore();
  const q=eob(seg(tl,.3,.7))*(1-seg(tl,1.0,1.4));if(q>0){c.save();c.translate(850,560);c.scale(q,q);c.rotate(.1);txt("?",0,0,300,PAPER,{stroke:16,glow:RL});c.restore()}}
function sScam(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.45),540,760);bgR();glowDisc(540,760,800,RUST,.4*(1-seg(tl,.2,.9))+.2);
  hacker(950,1450,.9,{glow:1});const k=seg(tl,.15,.35);stampT(540,760,"GOLPE",300,-.08,k>0?lerp(1.9,1,eo(k)):0)}
function sHang(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,.9),540,800);bgN();const off=tl>.4;
  phoneCall(540,760,1.0,{off,press:eio(seg(tl,.0,.25))*(1-seg(tl,.4,.5)),name:"DESCONHECIDO"});
  if(tl<.55){const ty=lerp(1330,1085,eio(seg(tl,0,.2)));thumb(430,ty,-.1)}}
const SHOTS=[
 {t0:0,t1:2.85,draw:sCPF},{t0:2.85,t1:3.85,draw:sSiren},{t0:3.85,t1:5.95,draw:sCal6},{t0:5.95,t1:8.2,draw:sBank},{t0:8.2,t1:10.6,draw:sGap},
 {t0:10.6,t1:13.45,draw:sMillions},{t0:13.45,t1:15.8,draw:sExposed},{t0:15.8,t1:17.55,draw:sMore},{t0:17.55,t1:21.2,draw:sFields},{t0:21.2,t1:22.45,draw:sCalma},
 {t0:22.45,t1:24.55,draw:sShield},{t0:24.55,t1:27.15,draw:sChecks},{t0:27.15,t1:29.85,draw:sPix},{t0:29.85,t1:32.3,draw:sNoLink},{t0:32.3,t1:34.6,draw:sDanger},
 {t0:34.6,t1:36.0,draw:sRing},{t0:36.0,t1:37.5,draw:sVoice},{t0:37.5,t1:38.95,draw:sVoice2},{t0:38.95,t1:39.85,draw:sQuote},{t0:39.85,t1:42.2,draw:sAsk},
 {t0:42.2,t1:43.85,draw:sNotice},{t0:43.85,t1:45.45,draw:sNever},{t0:45.45,t1:47.55,draw:sSkeptic},{t0:47.55,t1:49.4,draw:sMask},{t0:49.4,t1:50.85,draw:sScam},
 {t0:50.85,t1:DUR+.1,draw:sHang}
];
