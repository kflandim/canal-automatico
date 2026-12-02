/* ------------------------------------------------------------------ scenes */
const OCH="#CD9723",OCH2="#A87A14",RUST="#A02F13",RUST2="#6E1F0C",NAVY="#233A54",NAVY2="#16263A",SOIL="#8C5E12",BR="#D1642A",BR2="#9E3E17";
const bgY=()=>sky(GL,G1,G3,.6);
const bgN=()=>sky("#1E3450",NAVY,"#0C1724",.62);
function tape(x,y,r){const c=G.ctx;c.save();c.translate(x,y);c.rotate(r);paper(RECT(-60,-20,120,40),"rgba(246,231,166,.85)",{seed:9,jit:1.2,ol:0,shb:6,shy:3,tex:.3});c.restore()}
const HERO=(x,by,sc,o)=>person(x,by,sc,Object.assign({id:3,cloth:NAVY,skin:OCH,hair:"short",face:{e:"dot",m:"flat",b:0},arms:{L:[-14,150],R:[14,150]}},o));
function numTag(x,y,s,rot,sz,col){tag(x,y,s,rot,col||OCH,INK,sz||80)}
function moon(x,y,r){glowDisc(x,y,r*3.2,GL2,.3);paper(CIRC(x,y,r,28),GL2,{seed:700,jit:1.5,ol:6,shb:10});paper(CIRC(x-r*.35,y-r*.15,r*.2,10),"#E3D07A",{seed:701,ol:0,shadow:false})}
function nightRoom(){bgN();moon(850,330,95);paper(RECT(-60,1350,1200,700),"#0C1724",{seed:702,jit:3,ol:0,shy:-6,step:80})}
function heart(cx,cy,r){const c=G.ctx;c.beginPath();c.moveTo(cx,cy+r*.75);c.bezierCurveTo(cx-r*1.5,cy-r*.05,cx-r*.6,cy-r*1.15,cx,cy-r*.4);c.bezierCurveTo(cx+r*.6,cy-r*1.15,cx+r*1.5,cy-r*.05,cx,cy+r*.75);c.closePath()}
function playTri(cx,cy,r){const c=G.ctx;c.beginPath();c.moveTo(cx-r*.55,cy-r*.8);c.lineTo(cx+r*.9,cy);c.lineTo(cx-r*.55,cy+r*.8);c.closePath()}
function starPath(cx,cy,r1,r2,n){const c=G.ctx;c.beginPath();STAR(cx,cy,r1,r2,n).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}
function card(x,y,w,h,k,o){o=o||{};const c=G.ctx;const cols=[OCH,RUST,NAVY,GL2,OCH2,"#C4501F"];const col=cols[((k%6)+6)%6];
  paper(RR(x,y,w,h,Math.min(28,h*.1)),col,{seed:k*3+11,jit:1.2,ol:o.ol==null?4:o.ol,shadow:false,step:60,tex:.35,shade:false});
  const cx=x+w/2,cy=y+h*.44,r=Math.min(w,h)*.19,g=((k%3)+3)%3;c.save();c.fillStyle=col===GL2?RUST:PAPER;c.strokeStyle=INK;c.lineWidth=Math.max(2,h*.014);c.lineJoin="round";
  if(g===0)playTri(cx,cy,r);else if(g===1)heart(cx,cy,r);else starPath(cx,cy,r*.95,r*.42,5);
  c.fill();c.stroke();const ay=y+h*.85;c.beginPath();c.arc(x+w*.1,ay,h*.055,0,7);c.fill();c.stroke();c.fillStyle=INK;c.globalAlpha=.7;c.fillRect(x+w*.2,ay-h*.03,w*.45,h*.028);c.fillRect(x+w*.2,ay+h*.008,w*.28,h*.022);c.restore()}
function phone(cx,cy,sc,o){o=o||{};const c=G.ctx;c.save();c.translate(cx,cy);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);
  const PW=440,PH=880;if(o.glow!==0)glowDisc(0,0,640,GL2,o.glow==null?.5:o.glow);
  paper(RR(-PW/2,-PH/2,PW,PH,64),NAVY2,{seed:301,jit:1.3,ol:8,shb:26,shy:12});
  const sx=-PW/2+22,sy=-PH/2+22,sw=PW-44,sh=PH-44;
  c.save();c.beginPath();c.roundRect(sx,sy,sw,sh,46);c.clip();c.fillStyle=PAPER;c.fillRect(sx,sy,sw,sh);
  const CH=330,P=CH+26,off=o.scroll||0,k0=Math.floor(off/P);
  for(let k=k0-1;k<k0+4;k++){const y=sy+16+k*P-off;card(sx+16,y,sw-32,CH,k+(o.kofs||0),{ol:4})}
  if(o.dim){c.fillStyle="rgba(22,38,58,"+o.dim+")";c.fillRect(sx,sy,sw,sh)}
  c.restore();c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.roundRect(sx,sy,sw,sh,46);c.stroke();
  c.fillStyle=INK;c.beginPath();c.roundRect(-60,sy+10,120,26,13);c.fill();c.restore()}
function eye(x,y,r,mode,look,ph){const c=G.ctx;c.save();c.lineWidth=6;c.strokeStyle=INK;
  if(mode==="closed"){c.lineCap="round";c.beginPath();c.moveTo(x-r*.8,y);c.quadraticCurveTo(x,y+r*.7,x+r*.8,y);c.stroke();c.restore();return}
  c.fillStyle=PAPER;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
  if(mode==="spiral"){c.lineWidth=6;c.beginPath();for(let i=0;i<=60;i++){const a=i/60*Math.PI*6+ph,rr=i/60*r*.85;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
  else{c.fillStyle=INK;c.beginPath();c.arc(x+look*r*.25,y,r*(mode==="wide"?.3:.4),0,7);c.fill();
    if(mode==="half"){c.save();c.beginPath();c.arc(x,y,r-2,0,7);c.clip();c.fillStyle=BR;c.fillRect(x-r-4,y-r-4,2*r+8,r+4+r*.15);c.restore();c.beginPath();c.moveTo(x-r,y+r*.15);c.lineTo(x+r,y+r*.15);c.stroke()}}
  c.restore()}
function chips(x,y,n){for(let i=0;i<n;i++){const col=[RUST,NAVY,OCH2][i%3];paper(ELL(x,y-i*26,92,32,20),col,{seed:920+i,jit:1,ol:5,shadow:i===0,shb:10});paper(ELL(x,y-i*26,60,19,16),col,{seed:940+i,jit:.6,ol:3,shadow:false,tex:.2});G.ctx.save();G.ctx.strokeStyle=PAPER;G.ctx.lineWidth=5;G.ctx.beginPath();G.ctx.ellipse(x,y-i*26,76,25,0,0,7);G.ctx.stroke();G.ctx.restore()}}
function brain(cx,cy,sc,o){o=o||{};const c=G.ctx,q=G.q;c.save();c.translate(cx,cy);if(o.rot)c.rotate(o.rot);c.scale(sc,sc);
  if(o.glow)glowDisc(0,0,440,GL2,o.glow);
  paper([[-44,90],[44,90],[62,230],[-62,230]],BR2,{seed:501,jit:1.5,ol:7,shadow:false});
  const pts=[];for(let i=0;i<60;i++){const a=i/60*Math.PI*2,sn=Math.sin(a),ry=sn>0?150:205,b=1+.05*Math.sin(a*9+1)+.03*Math.sin(a*14);pts.push([Math.cos(a)*275*b,sn*ry*b-20])}
  paper(pts,BR,{seed:502,jit:1.4,ol:9,shb:22,step:30});
  c.save();c.strokeStyle=INK;c.lineWidth=7;c.lineCap="round";c.lineJoin="round";c.globalAlpha=.7;
  c.beginPath();c.moveTo(0,-215);c.bezierCurveTo(24,-140,-26,-80,6,-10);c.bezierCurveTo(30,50,-14,90,0,120);c.stroke();
  for(const s of[-1,1]){c.beginPath();c.moveTo(s*230,-70);c.quadraticCurveTo(s*170,-150,s*100,-95);c.stroke();c.beginPath();c.moveTo(s*240,30);c.quadraticCurveTo(s*170,-20,s*110,40);c.stroke();c.beginPath();c.moveTo(s*170,-160);c.quadraticCurveTo(s*130,-120,s*70,-170);c.stroke();c.beginPath();c.moveTo(s*190,100);c.quadraticCurveTo(s*140,60,s*80,110);c.stroke()}
  c.restore();
  if(o.visor){paper([[-240,-165],[240,-165],[300,-95],[-300,-95]],NAVY,{seed:503,jit:1.5,ol:8,shb:12});paper(RECT(-250,-185,500,26),NAVY2,{seed:504,jit:1,ol:6,shadow:false})}
  const er=o.er||40,E=o.e||"dot",lk=o.look||0;eye(-88,-4,er,E,lk,q*9);eye(88,-4,er,E,lk,q*9+1);
  const M=o.m||"flat",my=82;c.save();c.strokeStyle=INK;c.lineWidth=9;c.lineCap="round";c.fillStyle=INK;c.beginPath();
  if(M==="smile"){c.arc(0,my-30,48,.15*Math.PI,.85*Math.PI);c.stroke()}
  else if(M==="grin"){c.moveTo(-60,my-6);c.quadraticCurveTo(0,my+60,60,my-6);c.closePath();c.fillStyle=PAPER;c.fill();c.stroke()}
  else if(M==="frown"){c.arc(0,my+40,44,1.15*Math.PI,1.85*Math.PI);c.stroke()}
  else if(M==="o"){c.ellipse(0,my+8,20,26,0,0,7);c.fill()}
  else{c.moveTo(-36,my);c.lineTo(36,my);c.stroke()}
  c.restore();
  if(o.sweat!=null&&o.sweat>=0){const a=o.sweat,sl=Math.min(a*160,110),k=a<.15?lerp(1.3,1,a/.15):1;c.save();c.translate(290,-150+sl);c.scale(k*1.4,k*1.4);c.fillStyle="#9FC0D8";c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(0,-20);c.quadraticCurveTo(18,6,0,18);c.quadraticCurveTo(-18,6,0,-20);c.fill();c.stroke();c.restore()}
  c.restore()}
function sym(k,x,y,s){const c=G.ctx;c.save();c.lineJoin="round";c.lineCap="round";c.strokeStyle=INK;c.lineWidth=6;
  if(k===0){c.fillStyle=OCH;starPath(x,y,s,s*.45,5);c.fill();c.stroke()}
  else if(k===1){c.fillStyle=RUST;heart(x,y,s*.95);c.fill();c.stroke()}
  else if(k===2){c.fillStyle=NAVY;playTri(x,y,s*.9);c.fill();c.stroke()}
  else if(k===3){c.lineWidth=14;c.beginPath();c.moveTo(x-s*.6,y-s*.6);c.lineTo(x+s*.6,y+s*.6);c.moveTo(x+s*.6,y-s*.6);c.lineTo(x-s*.6,y+s*.6);c.stroke()}
  else{c.restore();txt("?",x,y+4,s*2.3,RUST,{stroke:10});return}
  c.restore()}
function slot(cx,cy,sc,o){o=o||{};const c=G.ctx,q=G.q;c.save();c.translate(cx,cy);c.scale(sc,sc);
  if(o.jack>0)glowDisc(0,-60,560,GL2,.8*o.jack);
  const pull=o.pull||0,ang=-Math.PI/2+pull*Math.PI*.78,px=296,py=-60;
  paper(RR(262,-130,44,140,16),RUST2,{seed:411,ol:7,shadow:false});
  const ex=px+Math.cos(ang)*270,ey=py+Math.sin(ang)*270;
  c.save();c.lineCap="round";c.strokeStyle=INK;c.lineWidth=34;c.beginPath();c.moveTo(px,py);c.lineTo(ex,ey);c.stroke();c.strokeStyle=RL;c.lineWidth=18;c.beginPath();c.moveTo(px,py);c.lineTo(ex,ey);c.stroke();c.restore();
  paper(CIRC(ex,ey,52,22),GL,{seed:412,jit:1.2,ol:8,shb:14});
  paper(RR(-270,-400,540,800,62),RUST,{seed:410,jit:1.6,ol:10,shb:26});
  paper(RR(-232,-372,464,100,36),GL2,{seed:413,jit:1.2,ol:7,shadow:false});txt("FEED",0,-320,72,RUST2,{ls:6});
  for(let i=0;i<5;i++){const lit=(Math.floor(q*(o.jack>0?10:4))+i)%2===0;const x=-160+i*80;if(lit)glowDisc(x,135,46,GL2,.8);paper(CIRC(x,135,20,12),lit?GL2:OCH2,{seed:420+i,jit:.8,ol:5,shadow:false})}
  paper(RR(-225,-268,450,332,34),INK,{seed:414,jit:1,ol:0,shadow:false});paper(RR(-210,-253,420,302,26),PAPER,{seed:415,jit:1,ol:0,shadow:false});
  const sp=o.spin||[0,0,0],st=o.stop||[0,1,2];
  for(let r=0;r<3;r++){const x0=-197+r*133,w=128,SH=100,mid=-102;c.save();c.beginPath();c.rect(x0,-250,w,296);c.clip();
    if(sp[r]){const pos=q*11+r*2.7;for(let j=-2;j<=2;j++){const idx=Math.floor(pos)+j;const k=((idx*5+r*3)%5+5)%5;sym(k,x0+w/2,mid+(j+(pos%1))*SH,40)}c.fillStyle="rgba(251,243,207,.35)";c.fillRect(x0,-250,w,296)}
    else{for(let j=-1;j<=1;j++){const k=j===0?st[r]:((st[r]+2+(j>0?1:2)+r)%4);sym(k,x0+w/2,mid+j*SH,40)}}
    c.restore()}
  c.save();c.strokeStyle=INK;c.lineWidth=5;for(let r=1;r<3;r++){const x=-197+r*133-2.5;c.beginPath();c.moveTo(x,-250);c.lineTo(x,46);c.stroke()}c.restore();
  if(o.jack>0){c.save();c.globalCompositeOperation="lighter";c.strokeStyle=GL2;c.lineWidth=8;c.globalAlpha=.8*o.jack;c.beginPath();c.moveTo(-210,-102);c.lineTo(210,-102);c.stroke();c.restore()}
  paper(RR(-200,225,400,120,34),RUST2,{seed:416,jit:1.2,ol:8,shadow:false});paper(RR(-150,250,300,50),INK,{seed:417,ol:0,shadow:false});
  c.restore()}
function confetti(t,n){const c=G.ctx,r=rng(55);const cols=[OCH,RUST,NAVY,PAPER,GL2];for(let i=0;i<n*3;i++){const x=r()*W,v=420+r()*520,ph=r()*6,rot=r()*6,sp=2+r()*3;const y=-80+t*v;if(y>H+80)continue;c.save();c.translate(x+Math.sin(t*3+ph)*40,y);c.rotate(rot+t*sp);paper(RECT(-14,-8,28,16),cols[i%5],{seed:i+800,jit:.6,ol:3,shadow:false,tex:.2});c.restore()}}
function crumple(x,y,s,seed,rot){const c=G.ctx,r=rng(seed);const pts=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2,rr=s*(.78+r()*.34);pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}
  c.save();c.translate(x,y);c.rotate(rot||0);paper(pts,PAPER,{seed:seed,jit:2,ol:5,shadow:false,tex:.6});c.strokeStyle=INK;c.lineWidth=3;c.globalAlpha=.55;for(let i=0;i<4;i++){c.beginPath();c.moveTo(pts[i][0]*.7,pts[i][1]*.7);c.lineTo(pts[i+5][0]*.5,pts[i+5][1]*.5);c.stroke()}c.restore()}
function cog(cx,cy,R,teeth,rot,col,seed){const pts=[],n=teeth*4;for(let i=0;i<n;i++){const a=rot+i/n*Math.PI*2,k=i%4,r=(k===1||k===2)?R:R*.82;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
  paper(pts,col,{seed,jit:1.5,ol:8,shb:18,step:60});paper(CIRC(cx,cy,R*.55,40),mix(col,"#000000",.18),{seed:seed+1,jit:1.5,ol:6,shadow:false})}
function stopwatch(cx,cy,R,prog,num,pop){const c=G.ctx;glowDisc(cx,cy,R*1.5,GL2,.4);
  paper(RR(cx-34,cy-R-70,68,64,16),OCH2,{seed:810,ol:7,shadow:false});paper(CIRC(cx,cy,R,56),PAPER,{seed:811,jit:2,ol:10,shb:24,step:60});
  c.save();c.fillStyle=OCH;c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R*.88,-Math.PI/2,-Math.PI/2+Math.max(.001,prog)*Math.PI*2);c.closePath();c.fill();c.stroke();
  c.strokeStyle=INK;c.lineCap="round";for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.lineWidth=i%3===0?10:6;c.beginPath();c.moveTo(cx+Math.sin(a)*R*.9,cy-Math.cos(a)*R*.9);c.lineTo(cx+Math.sin(a)*R*(i%3===0?.78:.83),cy-Math.cos(a)*R*(i%3===0?.78:.83));c.stroke()}c.restore();
  const k=pop==null?1:lerp(1.35,1,eo(clamp(pop/.18)));txt(String(num),cx,cy+12,R*1.25,RUST,{sc:k,stroke:18})}
function bubble(cx,cy,rx,ry,tx,ty,u){const c=G.ctx;if(u<=0)return;c.save();c.translate(cx,cy);c.scale(u,u);c.translate(-cx,-cy);
  for(let i=0;i<3;i++){const f=(i+1)/4.2;paper(CIRC(lerp(tx,cx,f),lerp(ty,cy,f),10+i*11,12),PAPER,{seed:830+i,ol:5,shadow:false})}
  paper(ELL(cx,cy,rx,ry,30),PAPER,{seed:835,jit:2,ol:8,shb:20});c.restore()}
function bulb(cx,cy,r,on){const c=G.ctx;if(on>0)glowDisc(cx,cy,r*3,GL2,.9*on);
  paper(RR(cx-r*.45,cy+r*.8,r*.9,r*.7,14),OCH2,{seed:840,ol:7,shadow:false});paper(CIRC(cx,cy,r,40),on>0?GL2:PAPER,{seed:841,jit:2,ol:9,shb:18});
  c.save();c.strokeStyle=INK;c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(cx-r*.4,cy+r*.8);c.lineTo(cx-r*.3,cy);c.quadraticCurveTo(cx,cy-r*.5,cx+r*.3,cy);c.lineTo(cx+r*.4,cy+r*.8);c.stroke();c.restore();
  for(let i=0;i<7;i++){const a=(-165+i*25)*Math.PI/180;const p=eio(seg(on,0,1))*1;if(p<=0)continue;glowPath(()=>polyPart([[cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r*1.3],[cx+Math.cos(a)*r*1.85,cy+Math.sin(a)*r*1.85]],p),RUST,12,{ink:1,core:RUST,b:8})}}
function thumb(tx,ty,rot){const c=G.ctx;c.save();c.translate(tx,ty);c.rotate(rot||0);paper(RR(-82,-10,164,760,82),OCH,{seed:850,jit:1.6,ol:8,shb:20});paper(ELL(0,56,52,66,20),"#E9B65A",{seed:851,ol:5,shadow:false,tex:.2});c.restore()}
function lemn(cx,cy,a,n){const P=[];for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,d=1+Math.sin(t)*Math.sin(t);P.push([cx+a*Math.cos(t)/d,cy+a*Math.sin(t)*Math.cos(t)/d])}return P}
function graphBase(){const c=G.ctx;paper(RR(80,250,920,920,44),PAPER,{seed:600,jit:2,ol:9,shb:26,step:60});
  c.save();c.strokeStyle=INK;c.lineWidth=9;c.lineCap="round";c.beginPath();c.moveTo(190,1070);c.lineTo(190,340);c.moveTo(190,1070);c.lineTo(930,1070);c.stroke();c.fillStyle=INK;c.beginPath();c.moveTo(190,310);c.lineTo(165,360);c.lineTo(215,360);c.fill();c.beginPath();c.moveTo(960,1070);c.lineTo(910,1045);c.lineTo(910,1095);c.fill();c.restore();
  txt("TEMPO",560,1128,44,INK,{ls:4})}
const PRZ=u=>[190+u*700,1000-570*Math.exp(-3.6*u)],VNT=u=>[190+u*700,430-34*u];
function curve(F,p,col){const P=[];for(let i=0;i<=48;i++)P.push(F(i/48));const c=G.ctx;if(p>0){glowPath(()=>polyPart(P,p),col,16,{ink:1,core:col,b:10});const e=polyAt(P,polyLen(P)*p);glowDisc(e[0],e[1],70,col===NAVY?GL2:RL,.9);paper(CIRC(e[0],e[1],20,14),PAPER,{seed:870,ol:6,shadow:false})}}
function atom(x,y,r,col,label,u){const c=G.ctx;if(u<=0)return;c.save();c.translate(x,y);c.scale(u,u);glowDisc(0,0,r*2.4,col===NAVY?GL2:RL,.7);paper(CIRC(0,0,r,26),col,{seed:Math.round(x+y),jit:1.4,ol:8,shb:14});txt(label,0,4,r*.95,PAPER,{stroke:7});c.restore()}

/* ---- shots */
function sPhone(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,3.4),540,1000);nightRoom();glowDisc(540,1000,560,GL2,.22);
  HERO(540,1400,1.45,{cloth:RUST,face:{e:"dot",m:"flat",b:0,look:0},arms:{L:[-4,123],R:[4,123]}});phone(540,1170,.5,{scroll:tl*560})}
function sClock(tl,tc){const c=G.ctx;cam(1+.06*seg(tc,0,1.8),540,760);bgY();tape(180,260,-.4);tape(900,300,.5);clock(540,720,330,eio(seg(tl,.1,1.4)));
  const u=eob(seg(tl,1.15,1.6));c.save();c.translate(540,1170);c.scale(u,u);numTag(0,0,"1 HORA",.03,110);c.restore()}
function sBrain(tl,tc){cam(1+.04*seg(tc,0,2.85),540,760);bgY();tape(150,250,-.3);brain(540,780,1.25,{e:"half",m:"flat",look:-.6,rot:.03*Math.sin(tc*1.5),sweat:tl>1.3?tl-1.3:-1})}
function sBet(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.9),540,780);bgY();brain(450,800,1.1,{e:"wide",m:"grin",look:.8,visor:true,sweat:tl>.5?tl-.5:-1});
  const u=eob(seg(tl,.2,.7));c.save();c.translate(860,1060+(1-u)*340);c.scale(1.3,1.3);chips(0,0,6);c.restore();
  const v=eob(seg(tl,.9,1.3));c.save();c.translate(850,640);c.scale(v,v);c.rotate(.06);txt("?",0,0,230,RUST,{stroke:14,glow:OCH});c.restore()}
function sSlot(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,3.3),540,800);bgY();tape(120,240,-.4);
  const pull=tl<1.5?0:(tl<2.05?eio((tl-1.5)/.55):(tl<3.1?1-eio((tl-2.05)/1.05):0));const sp=tl>1.75;
  slot(500,820,.92,{spin:[sp,sp,sp],stop:[0,1,2],pull});
  phone(150,700,.34,{scroll:tl<1.5?0:(tl<2.05?eio((tl-1.5)/.55)*356:356),glow:.25})}
function sJack(tl,tc){const c=G.ctx;cam(1+.1*seg(tc,0,2.2),540,720);bgY();glowDisc(540,780,700,GL2,.5*seg(tl,1.2,1.6));
  const st=[tl>.35,tl>.75,tl>1.15];slot(540,800,1.0,{spin:st.map(x=>!x),stop:[0,0,0],pull:0,jack:seg(tl,1.2,1.5)});if(tl>1.2)confetti(tl-1.2,12)}
function sBin(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.9),540,820);bgY();tape(900,250,.4);
  c.save();c.translate(540,880);c.scale(1.15,1.15);paper([[-200,-120],[200,-120],[160,300],[-160,300]],SOIL,{seed:900,jit:1.8,ol:9,shb:22});c.strokeStyle=INK;c.lineWidth=7;c.lineCap="round";for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*70,-90);c.lineTo(i*55,270);c.stroke()}
  paper(ELL(0,-120,215,50,30),INK,{seed:901,jit:1.5,ol:9,shb:14});c.restore();
  const L=[[490,735],[600,745],[540,690],[470,670]],S=[[-100,300],[1180,260],[-100,160],[1180,120]];
  for(let i=0;i<4;i++){const p=clamp((tl-(.1+i*.4))/.5);if(p<=0)continue;const x=lerp(S[i][0],L[i][0],eo(p)),y=lerp(S[i][1],L[i][1],p)-Math.sin(p*Math.PI)*300;crumple(x,y,58,31+i*7,p*8)}
  c.save();c.strokeStyle=INK;c.lineWidth=16;c.beginPath();c.ellipse(540,760,215,50,0,0,Math.PI);c.stroke();c.restore()}
function sQuest(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.9),540,820);bgY();tape(150,250,-.3);const sp=true;
  slot(500,830,.95,{spin:[sp,sp,sp],pull:eio(seg(tl%.7,0,.3))*(1-eio(seg(tl%.7,.3,.7)))});
  [[190,420,-.15,230],[900,520,.12,280],[160,1000,.1,200]].forEach(([x,y,r,s],i)=>{const u=eob(seg(tl,.2+i*.35,.6+i*.35));if(u>0){c.save();c.translate(x,y);c.rotate(r);c.scale(u,u);txt("?",0,0,s,RUST,{glow:OCH,stroke:14});c.restore()}})}
function sSpiral(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.9),540,780);bgY();tape(140,250,-.4);const w=Math.sin(G.q*3)*.05;
  brain(540,780,1.0,{e:"spiral",m:"o",rot:w,glow:.25});
  for(let i=0;i<5;i++){const u=((tl*.7+i/5)%1);const x=170+i*185,y=1100-u*700;c.save();c.globalAlpha=Math.sin(u*Math.PI);c.fillStyle=i%2?RUST:PAPER;c.strokeStyle=INK;c.lineWidth=5;heart(x,y,44);c.fill();c.stroke();c.restore()}}
function sDopa(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.4),540,780);bgY();tape(140,250,-.4);
  const R=185,cx=380,cy=800;const V=[];for(let i=0;i<6;i++){const a=(-90+i*60)*Math.PI/180;V.push([cx+Math.cos(a)*R,cy+Math.sin(a)*R])}
  const hex=V.concat([V[0]]),pr=eio(seg(tl,.1,1.0));
  const bond=(P,p)=>{if(p<=0)return;c.save();c.lineCap="round";c.lineJoin="round";c.strokeStyle=INK;c.lineWidth=20;polyPart(P,p);c.stroke();c.strokeStyle=GL2;c.lineWidth=7;polyPart(P,p);c.stroke();c.restore()};
  glowDisc(cx,cy,320,GL2,.3+.1*Math.sin(G.q*6));bond(hex,pr);
  const OH1=[V[5][0]-100,V[5][1]-58],OH2=[V[4][0]-100,V[4][1]+58],ch=[V[1],[V[1][0]+110,V[1][1]-67],[V[1][0]+220,V[1][1]],[V[1][0]+330,V[1][1]-67]];
  const p2=eio(seg(tl,.7,1.5));bond([V[5],OH1],p2);bond([V[4],OH2],p2);bond(ch,p2);
  atom(OH1[0],OH1[1],54,RUST,"OH",eob(seg(tl,1.1,1.5)));atom(OH2[0],OH2[1],54,RUST,"OH",eob(seg(tl,1.25,1.65)));atom(ch[3][0],ch[3][1],60,NAVY,"N",eob(seg(tl,1.4,1.8)));
  const u=eob(seg(tl,.2,.7));c.save();c.translate(540,330);c.scale(u,u);numTag(0,0,"DOPAMINA",-.02,140);c.restore();
  const pz=eob(seg(tl,1.2,1.6));if(pz>0){c.save();c.translate(540,1130);c.scale(pz,pz);c.rotate(.03);tag(0,0,"PRAZER",0,PAPER,INK,110);
    for(const [a,b,x0,x1,y0,y1] of [[1.7,1.95,-130,130,-70,70],[1.95,2.2,130,-130,-70,70]]){const k=seg(tl,a,b);if(k<=0)continue;const ex=lerp(x0,x1,k),ey=lerp(y0,y1,k);c.lineCap="round";c.strokeStyle=INK;c.lineWidth=36;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke();c.strokeStyle=RUST;c.lineWidth=20;c.beginPath();c.moveTo(x0,y0);c.lineTo(ex,ey);c.stroke()}c.restore()}}
function sReach(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.3),560,800);bgY();tape(900,230,.4);
  const rot=-.08+.03*Math.sin(tc*3);c.save();c.translate(770,640);c.rotate(rot);glowDisc(0,0,480,GL2,.8);card(-190,-290,380,580,1,{ol:7});c.restore();
  for(let i=0;i<10;i++){const u=((tl*.8+i/10)%1);const x=lerp(700,340,u),y=lerp(700,900,u)-Math.sin(u*Math.PI)*90;glowDisc(x,y,34,OCH,.9*Math.sin(u*Math.PI))}
  HERO(300,1300,1.15,{tilt:.12,face:{e:"wide",m:"o",b:1,look:1},arms:{L:[110,-170],R:[170,-110]}})}
function sGraph1(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.7),620,800);bgY();graphBase();curve(PRZ,eio(seg(tl,.1,1.5)),NAVY);
  const u=eob(seg(tl,.9,1.3));c.save();c.translate(730,820);c.scale(u,u);c.rotate(.03);tag(0,0,"PRAZER",0,NAVY,PAPER,84);c.restore()}
function sGraph2(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.7),620,700);bgY();graphBase();curve(PRZ,1,NAVY);
  c.save();c.translate(730,820);c.rotate(.03);tag(0,0,"PRAZER",0,NAVY,PAPER,84);c.restore();curve(VNT,eio(seg(tl,.1,1.4)),RUST);
  const u=eob(seg(tl,.9,1.3));c.save();c.translate(700,345);c.scale(u,u);c.rotate(-.03);tag(0,0,"VONTADE",0,RUST,PAPER,84);c.restore()}
function sInf(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.0),540,800);bgY();hillShape(520,60,901,OCH2);const VP=[540,330],ph=tl*1.5,g0=Math.floor(ph);
  for(let g=g0+16;g>=g0-1;g--){const z=g-ph,den=1+z*.6;if(den<.58)continue;const s=1/den,w=840*s,h=500*s,cy=VP[1]+(1580-VP[1])*s;c.save();c.globalAlpha=clamp(s*3.5,0,1);card(540-w/2,cy-h/2,w,h,g,{ol:Math.max(2,6*s)});c.restore()}}
function sBar(tl,tc){const c=G.ctx;cam(1,540,800);bgY();tape(150,240,-.4);
  const L=lemn(540,215,200,120);glowPath(()=>polyPart(L,eio(seg(tl,.1,1.2))),RUST,26,{ink:1,core:RUST,b:12});
  phone(480,820,.92,{scroll:tl*1100,glow:.3});
  const th=lerp(380,22,eio(seg(tl,.1,1.6)));paper(RR(850,430,44,780,22),PAPER,{seed:880,ol:7,shb:12});paper(RR(854,436,36,th,18),RUST,{seed:881,ol:5,shadow:false})}
function octPts(cx,cy,r,k){const p=[];for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2;p.push([cx+Math.cos(a)*r*k,cy+Math.sin(a)*r*k])}return p}
function sSign(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,1.9),540,820);bgY();hillShape(980,100,31,OCH2);hillShape(1100,60,33,SOIL);paper(RECT(-60,1180,1200,740),SOIL,{seed:35,jit:3,ol:0,shy:-8,step:80});paper(RECT(-60,1160,1200,40),OCH2,{seed:36,jit:3,ol:6,shadow:false,step:80});
  paper(RECT(518,520,44,660),SOIL,{seed:950,jit:1.5,ol:8,shb:14});
  const f=seg(tl,.4,1.2);c.save();c.translate(540,470);c.rotate(f*.4);c.translate(0,-f*140);c.globalAlpha=1-f;
  paper(octPts(0,0,230,1),RUST,{seed:951,jit:2,ol:10,shb:20});paper(octPts(0,0,230,.86),RUST,{seed:952,jit:1,ol:5,shadow:false,tex:.2});txt("PARE",0,10,120,PAPER,{stroke:10});c.restore();
  if(f>0){c.save();c.setLineDash([24,20]);c.strokeStyle=INK;c.lineWidth=9;c.lineJoin="round";c.beginPath();octPts(540,470,230,1).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.restore();txt("?",540,490,250,RUST,{stroke:14,alpha:f})}}
function sAuto(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.4),540,780);bgY();tape(140,250,-.4);const on=tl>1.0;
  cog(540,740,430,10,tc*.5,on?OCH2:SOIL,860);if(on)glowDisc(540,740,520,OCH,.4);brain(540,740,.82,{e:on?"half":"dot",m:"flat",look:0});
  const k=eio(seg(tl,1.0,1.3));c.save();c.translate(540,1170);paper(RR(-170,-62,340,124,62),mix(SOIL,RUST,k),{seed:861,ol:8,shb:16});paper(CIRC(lerp(-108,108,k),0,48,24),PAPER,{seed:862,ol:7,shadow:false});txt("AUTO",lerp(50,-48,k),4,56,PAPER,{stroke:8});c.restore()}
function sThumb(tl,tc){const c=G.ctx;cam(1,540,800);bgN();moon(220,300,70);
  const cyc=tl*2.2,n=Math.floor(cyc),f=cyc-n,sw=eio(clamp(f/.7));
  phone(580,780,.95,{scroll:(n+sw)*356});const ty=f<.7?lerp(1170,880,sw):lerp(880,1170,eio((f-.7)/.3));thumb(580+Math.sin(f*3)*10,ty,-.08);
  HERO(140,1040,.6,{cloth:RUST,face:{e:"half",m:"flat",b:0,look:1},arms:{L:[-14,150],R:[14,150]},tilt:.12});
  for(let i=0;i<3;i++){const u=((tl*.6+i/3)%1);txt("Z",190+i*26+u*30,640-u*160-i*8,70-i*8,PAPER,{stroke:8,alpha:Math.sin(u*Math.PI)})}}
function sBulb(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.9),600,760);bgY();tape(900,250,.4);const on=eio(seg(tl,.6,1.3));bulb(700,620,185,on);
  HERO(300,1260,.85,{face:{e:"dot",m:"smile",b:-.3,look:1},arms:{L:[-14,150],R:[70,-190]}})}
function sHover(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,1.9),540,800);bgN();moon(220,300,70);
  phone(540,780,.95,{scroll:356*3+20,glow:.3});
  const k=eio(seg(tl,.1,.9));glowPath(()=>polyPart([[540,1000],[540,620]],k),RUST,16,{ink:1,core:RUST,b:12,a:1});
  if(k>.9){const a=eob(seg(tl,.8,1.1));c.save();c.translate(540,600);c.scale(a,a);paper([[0,-60],[70,20],[-70,20]],RUST,{seed:960,jit:1,ol:8,shadow:false});c.restore()}
  const ty=1040+Math.sin(tc*9)*6;thumb(540,ty,-.04);
  const p=eob(seg(tl,1.0,1.5));if(p>0){c.save();c.translate(540,780);c.scale(p,p);paper(RR(-62,-70,40,140,10),PAPER,{seed:961,ol:8,shb:14});paper(RR(22,-70,40,140,10),PAPER,{seed:962,ol:8,shb:14});c.restore()}}
function sCount(tl,tc){const c=G.ctx;cam(1+.03*seg(tc,0,2.7),540,760);bgY();tape(150,250,-.4);tape(930,300,.5);
  const ts=[.1,.6,1.1,1.55,2.0];let idx=0;for(let i=0;i<5;i++)if(tl>=ts[i])idx=i;const num=5-idx,pop=tl-ts[idx];stopwatch(540,760,360,seg(tl,.1,2.5),num,pop)}
function sBub1(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.4),540,800);bgN();moon(880,300,80);paper(RECT(-60,1350,1200,700),"#0C1724",{seed:702,jit:3,ol:0,shy:-6,step:80});
  HERO(400,1330,1.15,{cloth:RUST,tilt:.05,face:{e:"dot",m:"flat",b:.8,look:1},arms:{L:[-6,120],R:[100,-60]}});
  const u=eob(seg(tl,.1,.5));bubble(700,520,270,220,470,830,u);if(u>.5){c.save();c.translate(700,520);c.scale(u,u);card(-120,-170,240,340,1,{ol:6});c.restore()}}
function sBub2(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,1.7),540,800);bgN();moon(880,300,80);paper(RECT(-60,1350,1200,700),"#0C1724",{seed:702,jit:3,ol:0,shy:-6,step:80});
  HERO(400,1330,1.15,{cloth:RUST,tilt:-.04,face:{e:"half",m:"frown",b:0,look:1},arms:{L:[-6,120],R:[100,-60]}});
  const u=eob(seg(tl,.1,.5));bubble(700,520,270,220,470,830,u);
  if(u>.5){c.save();c.translate(700,520);c.scale(u,u);for(let i=2;i>=0;i--){c.save();c.translate(-60+i*50,i*16);c.rotate(-.1+i*.08);card(-90,-130,180,260,i+2,{ol:5});c.restore()}
    const sh=Math.sin(G.q*8)*8;for(let i=0;i<2;i++){c.save();c.translate(80+i*58+sh,-130);paper([[-22,-50],[34,0],[-22,50],[-22,28],[8,0],[-22,-28]],RUST,{seed:970+i,jit:1,ol:5,shadow:false});c.restore()}c.restore()}}
function sFive(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,1.6),540,720);bgY();tape(150,250,-.4);tape(930,300,.5);glowDisc(540,720,720,GL2,.7*(1-seg(tl,.15,.9)));const pop=tl-.15;stopwatch(540,720,390,1,5,pop>0?pop:null)}
function sLoop(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.2),540,780);bgY();const brk=tl>1.0?tl-1.0:0,R=330,cx=540,cy=780;
  glowDisc(cx,cy,640,GL2,.45+.4*Math.exp(-brk*5)*(tl>1?1:0));
  phone(cx,cy,.44,{scroll:tl<1?tl*900:1000,dim:tl>1?clamp((tl-1)*1.2,0,.6):0,glow:.2});
  const rot=tl<1?tl*2.2:2.2;
  for(let i=0;i<3;i++){const a0=rot+i*Math.PI*2/3,a1=a0+Math.PI*.55,am=(a0+a1)/2,d=brk*brk*520;c.save();c.translate(Math.cos(am)*d,Math.sin(am)*d);c.globalAlpha=clamp(1-brk*1.2,0,1);
    glowPath(()=>{c.beginPath();c.arc(cx,cy,R,a0,a1)},RUST,38,{ink:1,core:RUST,b:14});
    const tip=[cx+Math.cos(a1+.22)*R,cy+Math.sin(a1+.22)*R],b1=[cx+Math.cos(a1)*(R+56),cy+Math.sin(a1)*(R+56)],b2=[cx+Math.cos(a1)*(R-56),cy+Math.sin(a1)*(R-56)];paper([b1,tip,b2],RUST,{seed:910+i,jit:1,ol:7,shadow:false});c.restore()}}
function sFade(tl,tc){const c=G.ctx;cam(1+.04*seg(tc,0,2.4),540,900);nightRoom();const dim=clamp(tl*.45,0,.85);glowDisc(540,1080,520,GL2,.22*(1-dim));
  HERO(540,1330,1.2,{cloth:RUST,tilt:.04,face:{e:"dot",m:tl>1.3?"smile":"flat",b:tl>.6?1:0,look:0},arms:{L:[-6,120],R:[6,120]}});phone(540,1135,.46,{scroll:tl*300,dim});
  const u=eob(seg(tl,.6,1.2));bubble(560,470,260,215,520,780,u);if(u>.4){c.save();c.translate(560,470);c.scale(u*.42,u*.42);brain(0,0,1,{e:"dot",m:"smile",look:0});c.restore()}}
function sAwake(tl,tc){const c=G.ctx;cam(1+.05*seg(tc,0,2.1),540,760);bgY();tape(140,250,-.4);tape(940,300,.5);glowDisc(540,760,780,GL2,.75);const bob=Math.sin(G.q*3)*8;
  brain(540,780+bob,1.05,{e:tl<.5?"half":"wide",m:tl<.5?"flat":"smile",look:0});
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.3,d=470+(i%3)*50,x=540+Math.cos(a)*d,y=780+Math.sin(a)*d*.8,al=.5+.5*Math.sin(G.q*5+i*2);c.save();c.globalAlpha=Math.max(0,al)*seg(tl,.4,.8);c.globalCompositeOperation="lighter";c.fillStyle=GL2;starPath(x,y,38,9,4);c.fill();c.restore()}}
const SHOTS=[
 {t0:0,t1:3.45,draw:sPhone},{t0:3.45,t1:5.15,draw:sClock},{t0:5.15,t1:8.0,draw:sBrain},{t0:8.0,t1:9.85,draw:sBet},{t0:9.85,t1:13.25,draw:sSlot},
 {t0:13.25,t1:15.55,draw:sJack},{t0:15.55,t1:17.65,draw:sBin},{t0:17.65,t1:19.55,draw:sQuest},{t0:19.55,t1:21.3,draw:sSpiral},{t0:21.3,t1:23.95,draw:sDopa},
 {t0:23.95,t1:26.4,draw:sReach},{t0:26.4,t1:28.1,draw:sGraph1},{t0:28.1,t1:30.15,draw:sGraph2},{t0:30.15,t1:32.2,draw:sInf},{t0:32.2,t1:34.2,draw:sBar},
 {t0:34.2,t1:36.15,draw:sSign},{t0:36.15,t1:38.7,draw:sAuto},{t0:38.7,t1:40.8,draw:sThumb},{t0:40.8,t1:43.0,draw:sBulb},{t0:43.0,t1:45.0,draw:sHover},
 {t0:45.0,t1:47.7,draw:sCount},{t0:47.7,t1:49.0,draw:sBub1},{t0:49.0,t1:50.75,draw:sBub2},{t0:50.75,t1:52.35,draw:sFive},{t0:52.35,t1:54.55,draw:sLoop},
 {t0:54.55,t1:56.95,draw:sFade},{t0:56.95,t1:DUR+.1,draw:sAwake}
];
