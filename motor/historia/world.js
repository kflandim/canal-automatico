/* ------------------------------------------------------------------ mundo: cenarios, personagens, objetos (16:9) */
const SAND="#EBC687",GOLD="#D89939",BRONZE="#A87837",NAVY="#233A54",NAVY2="#16263A",RUST="#A44A24",RUST2="#6E2E14",OLIVE="#7C7A3A",CRM="#F6E7B6",WALL="#D9B677",BRN="#8C5E2A",BRN2="#5E3C18",SKY="#F1C97A";
const FY=1010; /* linha do chao onde os personagens pisam */
const lighter=(fn)=>{const c=G.ctx;c.save();c.globalCompositeOperation="lighter";fn();c.restore()};
function grad(y0,y1,a,b,x0,x1){const c=G.ctx;const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x0==null?-20:x0,y0,(x1==null?W+40:x1)+20,y1-y0)}
function floor(y,col,seed){paper(RECT(-60,y,W+120,H-y+80),col,{seed:seed||5,jit:3,ol:6,shy:-8,shb:18,step:90})}
function winBox(x,y,w,h,sky,seed){paper(RECT(x,y,w,h),sky,{seed:seed||12,jit:1.4,ol:7,shadow:false});const c=G.ctx;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke()}
function bldgs(y,seed,cols,wins,tc){const r=rng(seed);let x=-40;let k=0;while(x<W+40){const w=150+r()*130,h=220+r()*360;const col=cols[k%cols.length];paper(RECT(x,y-h,w,h+4),col,{seed:seed+k,jit:2,ol:5,shadow:false,tex:.4});
  if(wins){for(let wy=y-h+36;wy<y-30;wy+=62)for(let wx=x+22;wx<x+w-34;wx+=52){const on=r()<.45;paper(RECT(wx,wy,26,34),on?wins:"rgba(20,30,50,.6)",{seed:k*50+wy+wx,jit:.6,ol:3,shadow:false,tex:.2,shade:false});if(on)glowDisc(wx+13,wy+17,46,wins,.12)}}x+=w+8;k++}}
function lamp(x,y,r,col){glowDisc(x,y,r,col,.55);paper(ELL(x,y,r*.14,r*.1,14),col,{seed:Math.round(x),jit:1,ol:4,shadow:false})}

/* ---------- cenarios (todos recebem tc = tempo no plano) */
const BG={
 bar(tc){grad(0,H,"#1D2F4A","#0E1828");for(let i=0;i<9;i++)paper(RECT(i*230-30,30,215,640),i%2?"#233A5C":"#1F3453",{seed:30+i,jit:2,ol:0,shadow:false,tex:.4});
  paper(RECT(100,330,1720,26),BRN2,{seed:41,jit:1.5,ol:5,shb:8});const cs=["#6E8F5A",GOLD,"#9A3B2A","#4E7FA0"];
  for(let i=0;i<14;i++){const x=170+i*118,h=70+((i*37)%52),col=cs[i%4];paper(RR(x,330-h,44,h,12),col,{seed:50+i,jit:1,ol:4,shadow:false});paper(RECT(x+14,330-h-24,16,26),col,{seed:70+i,jit:.6,ol:4,shadow:false})}
  for(let i=0;i<4;i++){const x=300+i*440,c=G.ctx;c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(x,0);c.lineTo(x,150);c.stroke();lamp(x,185,300+10*Math.sin(tc*3+i),"#FFC060");paper(ELL(x,172,56,36,16),GOLD,{seed:90+i,jit:1,ol:5,shadow:false})}
  paper(RECT(-60,730,W+120,400),BRN2,{seed:99,jit:2,ol:6,shy:-6,step:90});paper(RECT(-60,716,W+120,38),BRN,{seed:100,jit:1.5,ol:6,shb:10,step:90})},
 office(tc){grad(0,H,"#F0D9A0","#D8B672");winBox(1180,90,560,420,SKY,12);bldgs(500,14,["#B58B45","#8E6B34","#C9A25A"],null,tc);paper(RECT(1180,90,560,18),BRN,{seed:20,ol:5,shadow:false});
  floor(790,"#B3874A",6);for(let i=0;i<3;i++){const x=180+i*520;paper(RECT(x,640,360,26),BRN2,{seed:70+i,jit:1.2,ol:5,shb:10});paper(RECT(x+20,666,16,150),BRN2,{seed:75+i,ol:4,shadow:false});paper(RECT(x+324,666,16,150),BRN2,{seed:78+i,ol:4,shadow:false});
   paper(RR(x+110,500,150,110,14),NAVY2,{seed:80+i,jit:1,ol:6,shb:8});paper(RECT(x+176,610,18,30),NAVY2,{seed:84+i,ol:4,shadow:false});paper(RECT(x+130,518,110,72),"#7FB4C8",{seed:88+i,jit:.8,ol:3,shadow:false,tex:.2})}
  paper(RR(1450,600,110,150,10),RUST2,{seed:91,ol:5,shb:8});for(let i=0;i<5;i++)paper(ELL(1505+Math.sin(i*2)*50,560-i*20,46,28,14),OLIVE,{seed:92+i,jit:1.5,ol:4,shadow:false})},
 room(tc){grad(0,H,"#1A2C46","#0F1A2C");winBox(1260,110,420,520,"#1B3556",15);const r=rng(5);for(let i=0;i<16;i++){const x=1280+r()*380,y=130+r()*220;glowDisc(x,y,14,"#FFF1B0",.8)}
  glowDisc(1400,250,300,"#FFF1B0",.18);paper(CIRC(1520,260,58,26),"#F6E7B6",{seed:16,jit:1.5,ol:6,shb:6});
  floor(800,"#3B2A1A",7);paper(RR(150,560,760,300,24),NAVY,{seed:17,jit:2,ol:7,shb:20});paper(RR(150,500,170,250,24),CRM,{seed:18,jit:2,ol:7,shb:10});paper(RECT(150,560,760,70),"#3F5B7F",{seed:19,jit:1.5,ol:6,shadow:false});
  paper(RECT(1000,700,150,150),BRN2,{seed:21,ol:6,shb:10});lamp(1075,640,330+8*Math.sin(tc*2),"#FFC060");paper(RECT(1070,610,10,95),INK,{seed:22,ol:0,shadow:false});paper(POLY([[1020,640],[1130,640],[1105,570],[1045,570]]),GOLD,{seed:23,jit:1,ol:5,shadow:false})},
 night(tc){grad(0,H,"#12203A","#0A1424");const r=rng(8);for(let i=0;i<60;i++)glowDisc(r()*W,r()*420,10,"#FFF1B0",.7);glowDisc(260,200,260,"#FFF1B0",.15);paper(CIRC(260,200,66,26),"#F6E7B6",{seed:9,jit:1.5,ol:6,shb:6});
  bldgs(820,31,["#1C2E4C","#233A5C","#182841"],"#FFC866",tc);floor(850,"#2B2D3A",10);paper(RECT(-60,850,W+120,36),"#5B5E70",{seed:11,jit:2,ol:6,shadow:false});
  for(const x of[420,1380]){paper(RECT(x,330,16,520),INK,{seed:x,ol:0,shadow:false});lamp(x+8,320,360,"#FFC060");paper(RECT(x-30,310,76,24),INK,{seed:x+1,ol:0,shadow:false})}},
 street(tc){grad(0,H,"#F6C66E","#EFB35A");glowDisc(1500,230,420,"#FFF1B0",.5);paper(CIRC(1500,230,80,28),"#FFF1B0",{seed:3,jit:1.5,ol:0,shb:0});
  bldgs(820,41,["#C9964F","#B27F3C","#D8A860","#9C6E36"],null,tc);floor(850,"#8F6C3E",9);paper(RECT(-60,850,W+120,34),"#C9A870",{seed:12,jit:2,ol:6,shadow:false});
  const r=rng(3);for(let i=0;i<4;i++){paper(RECT(120+i*500,790,70,60),"#6C4A22",{seed:30+i,ol:5,shadow:false})}},
 cafe(tc){grad(0,H,"#E2B66E","#C58F4B");winBox(120,120,820,560,"#FBE3A4",20);glowDisc(530,400,520,"#FFF1B0",.3);bldgs(640,50,["#C79A55","#B3803D"],null,tc);
  paper(RECT(120,120,820,16),BRN2,{seed:21,ol:5,shadow:false});for(let i=0;i<3;i++){const x=1180+i*250,c=G.ctx;c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(x,0);c.lineTo(x,200);c.stroke();lamp(x,250,260+8*Math.sin(tc*2+i),"#FFC060");paper(ELL(x,238,58,38,16),RUST,{seed:22+i,jit:1,ol:5,shadow:false})}
  floor(800,"#7B4F25",8);paper(RECT(1100,560,720,220),BRN,{seed:30,jit:2,ol:6,shb:10});paper(RECT(1100,545,720,34),BRN2,{seed:31,jit:1.5,ol:6,shb:8})},
 gym(tc){grad(0,H,"#2E3A52","#1B2438");for(let i=0;i<7;i++)paper(RECT(i*290-30,60,270,540),i%2?"#35435F":"#2F3C58",{seed:60+i,jit:2,ol:0,shadow:false,tex:.4});
  paper(RECT(240,150,860,360),"#9CC4D6",{seed:70,jit:1.5,ol:8,shb:10,tex:.2});lighter(()=>{const c=G.ctx;c.fillStyle="rgba(255,255,255,.12)";c.beginPath();c.moveTo(300,150);c.lineTo(520,150);c.lineTo(340,510);c.lineTo(240,510);c.fill()});
  floor(800,"#4A4E60",12);for(let i=0;i<4;i++){const x=1260+i*150;paper(RR(x,610+(i%2)*10,90,16,6),INK,{seed:80+i,ol:4,shadow:false});paper(ELL(x,600,38,38,16),RUST,{seed:84+i,jit:1,ol:5,shb:8});paper(ELL(x+90,600,38,38,16),RUST,{seed:88+i,jit:1,ol:5,shb:8})}},
 party(tc){grad(0,H,"#1B1233","#0E0A22");const cs=["#FF6E4A","#FFC040","#4AA0FF","#C860FF"];for(let i=0;i<5;i++){const x=200+i*380+Math.sin(tc*1.4+i)*60;glowDisc(x,260+Math.cos(tc*1.1+i)*40,340,cs[i%4],.32)}
  const c=G.ctx;c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(0,70);c.quadraticCurveTo(W/2,200,W,70);c.stroke();for(let i=0;i<=16;i++){const x=i*W/16,y=70+Math.sin(i/16*Math.PI)*130*.75;lamp(x,y+6,80,cs[i%4])}
  const r=rng(14);for(let i=0;i<14;i++){const x=r()*W,sc=.5+r()*.3;paper(RR(x-60*sc,760-120*sc,120*sc,300*sc,50*sc),"#0A0816",{seed:100+i,jit:1.2,ol:0,shadow:false,tex:.2});paper(CIRC(x,760-210*sc,52*sc,16),"#0A0816",{seed:130+i,jit:1,ol:0,shadow:false,tex:.2})}
  floor(930,"#120C28",13)},
 plain(tc,o){o=o||{};grad(0,H,o.a||SAND,o.b||"#D6A95E");const r=rng(o.seed||4);for(let i=0;i<7;i++)paper(ELL(r()*W,r()*H,120+r()*160,70+r()*90,18),"rgba(168,120,55,.16)",{seed:i+300,jit:6,ol:0,shadow:false,tex:.2,shade:false})},
 dark(tc){grad(0,H,"#0E1828","#070C16");glowDisc(W/2,H*.45,700,"#233A54",.35)},
 living(tc){grad(0,H,"#E6C484","#CFA45C");winBox(1240,110,460,440,"#FBE3A4",22);bldgs(520,61,["#C79A55","#B3803D"],null,tc);floor(800,"#8A5C2E",14);
  paper(RR(160,560,720,260,30),RUST,{seed:23,jit:2,ol:7,shb:18});paper(RR(160,470,720,150,40),"#B85A32",{seed:24,jit:2,ol:7,shb:10});paper(RECT(980,420,170,420),BRN2,{seed:25,jit:2,ol:6,shb:10});for(let i=0;i<4;i++)paper(RECT(996,440+i*96,138,76),i%2?GOLD:CRM,{seed:26+i,jit:1,ol:4,shadow:false})},
 park(tc){grad(0,H,"#F5BF6A","#EE9E4A");glowDisc(1450,320,520,"#FFF1B0",.45);paper(CIRC(1450,320,90,28),"#FFF1B0",{seed:3,jit:1.5,ol:0,shadow:false});
  const r=rng(6);paper(POLY([[-80,760],[300,520],[700,700],[1100,500],[1500,690],[2000,540],[2000,1100],[-80,1100]]),"#8C8A44",{seed:50,jit:4,ol:6,shy:-6,step:80});
  for(const x of[260,720,1560,1780]){tree(x,880,380+((x*7)%90),Math.round(x),INK);for(let k=0;k<5;k++)paper(ELL(x+Math.sin(k*2)*90,520-k*18+((k%2)*40),100,70,14),"#6C6A30",{seed:x+k,jit:3,ol:5,shadow:false})}
  floor(880,"#7B7438",11);paper(RECT(360,820,1200,28),"#C9A060",{seed:12,jit:3,ol:5,shadow:false})}
};

/* ---------- personagens */
const CAST={
 R:{id:3,cloth:NAVY,skin:"#D69A5B",hairCol:INK},
 C:{id:5,cloth:"#B85A2C",skin:"#C98A55",hairCol:"#2B1A0C",long:1},
 J:{id:6,cloth:"#8E2F3F",skin:"#D9A468",hairCol:"#1A1008",long:1},
 L:{id:7,cloth:"#5E7A4A",skin:"#B8794A",hairCol:"#4A2410",long:1},
 B:{id:8,cloth:"#8C5E12",skin:"#E3B07A",hairCol:"#4A2E14"},
 D:{id:9,cloth:"#3A3A32",skin:"#D69A5B",hairCol:INK},
 X:{id:11,cloth:"#6E4A8E",skin:"#C98A55",hairCol:INK}
};
const POSE={idle:{L:[-14,150],R:[14,150]},phone:{R:[34,40],L:[-14,150]},phone2:{R:[48,-8],L:[-34,36]},wave:{R:[120,-130],L:[-14,150]},point:{R:[230,-30],L:[-14,150]},pointL:{L:[-230,-30],R:[14,150]},
 shrug:{L:[-120,20],R:[120,20]},up:{L:[-70,-170],R:[70,-170]},face:{L:[-34,-100],R:[34,-100]},hold:{L:[-60,40],R:[60,40]},write:{R:[70,70],L:[-14,150]},cross:{L:[50,40],R:[-50,40]},gift:{L:[-80,30],R:[80,30]},hip:{L:[-110,70],R:[110,70]},open:{L:[-150,-10],R:[150,-10]},cheer:{L:[-90,-190],R:[90,-190]}};
const FACE={n:{e:"dot",m:"flat"},s:{e:"dot",m:"smile"},sad:{e:"dot",m:"frown",b:-1},sh:{e:"wide",m:"o"},th:{e:"dot",m:"wobble",b:.7},g:{e:"dot",m:"grit",b:1},h:{e:"dot",m:"open"},m:{e:"half",m:"flat"},x:{e:"x",m:"flat"},z:{e:"dot",m:"zig",b:1}};
function actor(a,tc){let [who,x,o]=a;o=o||{};const base=CAST[who]||CAST.X;const pose=typeof o.p==="string"?POSE[o.p]:(o.p||POSE.idle);const face=typeof o.f==="string"?FACE[o.f]:(o.f||FACE.n);
  const sc=o.sc||.95,y=o.y==null?FY:o.y;const bob=o.walk!=null?Math.sin(tc*7)*6:0;
  person(x+(o.dx?o.dx*tc:0),y+bob,sc,Object.assign({},base,{arms:pose,face:face,flip:!!o.flip,tilt:o.tilt||0,walk:o.walk!=null?tc*8:undefined,rot:o.rot||0,hair:o.hair||"short"},o.o||{}))}

/* ---------- objetos */
function wrap(s,max){const c=G.ctx;const ws=s.split(" ");const ls=[];let cur="";for(const w of ws){const t=cur?cur+" "+w:w;if(c.measureText(t).width>max&&cur){ls.push(cur);cur=w}else cur=t}if(cur)ls.push(cur);return ls}
function speech(x,y,s,side,o){o=o||{};const c=G.ctx;const fs=o.fs||50,max=o.w||600;c.save();c.font=fs+"px Anton, Impact, sans-serif";c.letterSpacing="1px";const ls=wrap(s,max);const w=Math.max(...ls.map(l=>c.measureText(l).width))+70,h=ls.length*fs*1.15+56;c.restore();
  const bx=x-w/2,by=y-h/2;const tx=side==="L"?bx+w*.2:bx+w*.8;paper(POLY([[tx-24,by+h-4],[tx+(side==="L"?-30:30),by+h+54],[tx+22,by+h-4]]),o.fill||CRM,{seed:61,jit:.8,ol:6,shadow:false,tex:.3});
  paper(RR(bx,by,w,h,34),o.fill||CRM,{seed:60,jit:1.4,ol:6,shb:14,tex:.35});paper(POLY([[tx-20,by+h-10],[tx+(side==="L"?-30:30),by+h+50],[tx+18,by+h-10]]),o.fill||CRM,{seed:62,jit:.6,ol:0,shadow:false,tex:.3});
  ls.forEach((l,i)=>txt(l,x,by+28+fs*.58+i*fs*1.15,fs,o.col||INK,{ls:1}))}
function POLY(p){return p}
function phoneChat(x,y,sc,msgs,o){o=o||{};const c=G.ctx;c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);const PW=420,PH=800;glowDisc(0,0,560,"#FFF1B0",o.glow==null?.35:o.glow);
  paper(RR(-PW/2,-PH/2,PW,PH,60),NAVY2,{seed:301,jit:1.2,ol:8,shb:26,shy:12});const sx=-PW/2+20,sy=-PH/2+20,sw=PW-40,sh=PH-40;c.save();c.beginPath();c.roundRect(sx,sy,sw,sh,44);c.clip();c.fillStyle="#F6EBD0";c.fillRect(sx,sy,sw,sh);
  c.fillStyle=NAVY;c.fillRect(sx,sy,sw,86);txt(o.title||"Camila",0,sy+46,38,CRM,{});let yy=sy+130;
  for(const m of msgs){const f=m.f||34;c.font=f+"px Anton, Impact, sans-serif";const ls=wrap(m.t,sw-130);const bw=Math.min(sw-70,Math.max(...ls.map(l=>c.measureText(l).width))+44),bh=ls.length*f*1.15+34;const bx=m.me?sx+sw-bw-18:sx+18;
   paper(RR(bx,yy,bw,bh,24),m.me?GOLD:CRM,{seed:Math.round(yy),jit:.8,ol:4,shadow:false,tex:.3,shade:false});ls.forEach((l,i)=>{c.save();c.font=f+"px Anton, Impact, sans-serif";c.textAlign="left";c.textBaseline="middle";c.fillStyle=INK;c.fillText(l,bx+22,yy+17+f*.6+i*f*1.15);c.restore()});yy+=bh+16;if(m.seen){c.save();c.font="26px Anton, Impact, sans-serif";c.fillStyle=BRN;c.textAlign="right";c.fillText("visualizado",sx+sw-22,yy-2);c.restore();yy+=26}}
  c.restore();c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.roundRect(sx,sy,sw,sh,44);c.stroke();c.fillStyle=INK;c.beginPath();c.roundRect(-56,sy+10,112,24,12);c.fill();c.restore()}
function bigText(s,x,y,sz,col,rot,o){tag(x,y,s,rot||0,col||GOLD,INK,sz||110)}
function giftBox(x,y,sc){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(RECT(-90,-70,180,140),RUST,{seed:71,jit:1.2,ol:6,shb:14});paper(RECT(-14,-70,28,140),GOLD,{seed:72,jit:.8,ol:4,shadow:false});paper(RECT(-100,-100,200,44),"#C45E34",{seed:73,jit:1.2,ol:6,shb:8});paper(RECT(-14,-100,28,44),GOLD,{seed:74,jit:.8,ol:4,shadow:false});paper(ELL(-36,-120,34,22,14),GOLD,{seed:75,jit:1,ol:5,shadow:false});paper(ELL(36,-120,34,22,14),GOLD,{seed:76,jit:1,ol:5,shadow:false});c.restore()}
function choc(x,y,sc){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(RR(-120,-70,240,140,10),BRN2,{seed:77,jit:1.2,ol:6,shb:14});for(let i=0;i<3;i++)for(let j=0;j<2;j++)paper(RR(-104+i*72,-56+j*60,60,50,8),BRN,{seed:78+i*3+j,jit:.8,ol:3,shadow:false,shade:true});paper(RECT(-120,-20,240,34),"#E8CC70",{seed:79,jit:1,ol:4,shadow:false});txt("para você",0,-3,26,INK,{});c.restore()}
function notebook(x,y,sc,rows,o){o=o||{};const c=G.ctx;c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(sc||1,sc||1);paper(RR(-230,-300,460,600,16),CRM,{seed:81,jit:1.4,ol:7,shb:22});paper(RECT(-230,-300,52,600),RUST,{seed:82,jit:1,ol:6,shadow:false});
  rows.forEach((r,i)=>{const yy=-220+i*120;paper(RECT(-136,yy-6,52,52),"#FFF8DD",{seed:90+i,jit:.6,ol:5,shadow:false,tex:.2});if(r.ok){c.strokeStyle=RUST;c.lineWidth=11;c.lineCap="round";c.beginPath();c.moveTo(-128,yy+20);c.lineTo(-112,yy+40);c.lineTo(-82,yy-4);c.stroke()}txt(r.t,-60,yy+22,38,INK,{al:"left"})});c.restore()}
function guitar(x,y,sc,rot){const c=G.ctx;c.save();c.translate(x,y);c.rotate(rot||0);c.scale(sc||1,sc||1);paper(RECT(-14,-330,28,330),BRN2,{seed:101,jit:1,ol:5,shadow:false});paper(RR(-26,-380,52,80,10),INK,{seed:102,jit:.8,ol:4,shadow:false});paper(ELL(0,40,100,120,22),GOLD,{seed:103,jit:1.5,ol:7,shb:14});paper(ELL(0,-50,70,80,20),GOLD,{seed:104,jit:1.5,ol:7,shadow:false});paper(CIRC(0,10,34,16),INK,{seed:105,jit:1,ol:0,shadow:false});c.restore()}
function cup(x,y,sc,tc){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(POLY([[-50,-70],[50,-70],[38,50],[-38,50]]),CRM,{seed:111,jit:1,ol:6,shb:10});paper(RECT(-54,-84,108,22),RUST,{seed:112,jit:.8,ol:5,shadow:false});paper(RR(48,-44,34,50,14),CRM,{seed:113,jit:1,ol:5,shadow:false});if(tc!=null){c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=7;c.lineCap="round";for(let i=0;i<3;i++){c.beginPath();const px=-20+i*20;c.moveTo(px,-100);c.bezierCurveTo(px-14,-130-Math.sin(tc*3+i)*8,px+14,-150,px,-180);c.stroke()}}c.restore()}
function heart(x,y,r){const c=G.ctx;c.beginPath();c.moveTo(x,y+r*.9);c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.9,y-r*1.2,x,y-r*.45);c.bezierCurveTo(x+r*.9,y-r*1.2,x+r*1.6,y-r*.2,x,y+r*.9);c.closePath()}
function heartS(x,y,r,col,rot){const c=G.ctx;c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=col||RUST;c.strokeStyle=INK;c.lineWidth=7;c.lineJoin="round";c.shadowColor="rgba(60,35,0,.4)";c.shadowBlur=12;c.shadowOffsetY=6;heart(0,0,r);c.fill();c.shadowColor="transparent";c.stroke();c.restore()}
function xMark(x,y,r,col){const c=G.ctx;c.save();c.translate(x,y);c.lineCap="round";c.strokeStyle=INK;c.lineWidth=34;c.beginPath();c.moveTo(-r,-r);c.lineTo(r,r);c.moveTo(r,-r);c.lineTo(-r,r);c.stroke();c.strokeStyle=col||RUST;c.lineWidth=20;c.beginPath();c.moveTo(-r,-r);c.lineTo(r,r);c.moveTo(r,-r);c.lineTo(-r,r);c.stroke();c.restore()}
function checkMark(x,y,r,col){const c=G.ctx;c.save();c.translate(x,y);c.lineCap="round";c.lineJoin="round";c.strokeStyle=INK;c.lineWidth=34;c.beginPath();c.moveTo(-r,0);c.lineTo(-r*.3,r*.7);c.lineTo(r,-r*.7);c.stroke();c.strokeStyle=col||OLIVE;c.lineWidth=20;c.stroke();c.restore()}
function qMark(x,y,sz,col,rot){txt("?",x,y,sz,col||GOLD,{stroke:9,rot:rot||0})}
function counter47(x,y,n,sc){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(RR(-230,-150,460,300,36),NAVY,{seed:121,jit:1.6,ol:8,shb:22});txt(String(n),0,-4,230,CRM,{glow:GOLD,gb:30,stroke:0});c.restore()}
function laptopP(x,y,sc){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(RR(-170,-200,340,210,14),NAVY2,{seed:131,jit:1,ol:6,shb:12});paper(RECT(-150,-182,300,172),"#9CC4D6",{seed:132,jit:.8,ol:3,shadow:false,tex:.2});paper(RECT(-210,10,420,26),BRN2,{seed:133,jit:1,ol:5,shb:8});c.restore()}
function stamp(s,x,y,rot,col,sz){const c=G.ctx;c.save();c.translate(x,y);c.rotate(rot||-.12);c.font=(sz||120)+"px Anton, Impact, sans-serif";const w=c.measureText(s).width+60;c.lineWidth=10;c.strokeStyle=col||RUST;c.strokeRect(-w/2,-(sz||120)*.7,w,(sz||120)*1.4);c.fillStyle=col||RUST;c.textAlign="center";c.textBaseline="middle";c.globalAlpha=.92;c.fillText(s,0,4);c.restore()}
function glassP(x,y,sc,col){const c=G.ctx;c.save();c.translate(x,y);c.scale(sc||1,sc||1);paper(POLY([[-34,-90],[34,-90],[26,0],[-26,0]]),"rgba(255,240,200,.55)",{seed:141,jit:.8,ol:5,shadow:false,tex:.2,shade:false});paper(POLY([[-30,-50],[30,-50],[26,0],[-26,0]]),col||GOLD,{seed:142,jit:.8,ol:0,shadow:false,tex:.3});c.restore()}
function clockP(x,y,r,h){clock(x,y,r,h,{glow:"#FFF1B0"})}
function arrowP(x0,y0,x1,y1,col,prog){const c=G.ctx;const p=prog==null?1:prog;const ex=x0+(x1-x0)*p,ey=y0+(y1-y0)*p;c.save();c.lineCap="round";c.lineJoin="round";c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke();c.strokeStyle=col||GOLD;c.lineWidth=11;c.stroke();
  if(p>.95){const a=Math.atan2(y1-y0,x1-x0);c.fillStyle=col||GOLD;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-44*Math.cos(a-.5),y1-44*Math.sin(a-.5));c.lineTo(x1-44*Math.cos(a+.5),y1-44*Math.sin(a+.5));c.closePath();c.fill();c.stroke()}c.restore()}
function sweat(x,y){const c=G.ctx;c.fillStyle="#BFE9FF";c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(x,y-26);c.quadraticCurveTo(x+22,y+8,x,y+16);c.quadraticCurveTo(x-22,y+8,x,y-26);c.fill();c.stroke()}
const PROP={phone:(p,tc)=>phoneChat(p[1],p[2],p[3]||1,p[4]||[],Object.assign({},p[5])),say:(p,tc)=>speech(p[1],p[2],p[3],p[4]||"L",p[5]),big:(p,tc)=>bigText(p[3],p[1],p[2],p[4],p[5],p[6]),gift:(p)=>giftBox(p[1],p[2],p[3]),choc:(p)=>choc(p[1],p[2],p[3]),
 note:(p)=>notebook(p[1],p[2],p[3],p[4],p[5]),guitar:(p)=>guitar(p[1],p[2],p[3],p[4]),cup:(p,tc)=>cup(p[1],p[2],p[3],tc),heart:(p,tc)=>heartS(p[1],p[2],p[3]*(1+.05*Math.sin(tc*5)),p[4],p[5]),x:(p)=>xMark(p[1],p[2],p[3],p[4]),ok:(p)=>checkMark(p[1],p[2],p[3],p[4]),
 q:(p,tc)=>qMark(p[1],p[2]+Math.sin(tc*4)*6,p[3],p[4],p[5]),num:(p)=>counter47(p[1],p[2],p[3],p[4]),lap:(p)=>laptopP(p[1],p[2],p[3]),stamp:(p)=>stamp(p[3],p[1],p[2],p[4],p[5],p[6]),glass:(p)=>glassP(p[1],p[2],p[3],p[4]),clock:(p)=>clockP(p[1],p[2],p[3],p[4]),
 arrow:(p,tc)=>arrowP(p[1],p[2],p[3],p[4],p[5],Math.min(1,tc/.6)),sweat:(p)=>sweat(p[1],p[2]),glow:(p)=>glowDisc(p[1],p[2],p[3],p[4]||"#FFF1B0",p[5]==null?.5:p[5])};

/* ---------- plano: {bg, a:[atores], p:[props], z:[z0,z1,fx,fy], bgo} */
const AT=(s,p)=>{p.ta=s;return p};
function mkShot(d){return{t0:0,t1:1,pr:d.p,s:d.s,draw(tl,tc){const c=G.ctx,dur=Math.max(.5,this.t1-this.t0);const z=d.z||[1,1.06,W/2,H*.55];const u=eio(Math.min(1,tc/dur));
  c.save();cam(lerp(z[0],z[1],u),z[2],z[3],0,0);(BG[d.bg]||BG.plain)(tl,d.bgo);
  (d.a||[]).forEach(a=>actor(a,tl));(d.p||[]).forEach(p=>{const f=PROP[p[0]];if(f){const at=p.ta||0;if(tc>=at){const pt=Math.min(1,(tc-at)/.25);G.ctx.save();const k=eob(pt);if(pt<1){G.ctx.translate(p[1]||0,p[2]||0);G.ctx.scale(.6+.4*k,.6+.4*k);G.ctx.translate(-(p[1]||0),-(p[2]||0));G.ctx.globalAlpha=pt}f(p,tc-at);G.ctx.restore()}}});c.restore()}}}
