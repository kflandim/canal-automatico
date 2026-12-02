/* ------------------------------------------------------------------ legendas (terco inferior) */
const CAPS=__CAPS__;
function drawCaption(t){const c=G.ctx;let cur=null;for(const r of CAPS)if(t>=r[0]&&t<r[1]){cur=r;break}if(!cur)return;
  const age=t-cur[0];const sc=age<.08?lerp(.92,1.04,age/.08):age<.14?lerp(1.04,1,(age-.08)/.06):1;
  const words=cur[2].split(" ").map(w=>w[0]==="*"?{t:w.slice(1),k:1}:{t:w,k:0});
  c.save();c.font="92px Anton, Impact, sans-serif";c.letterSpacing="2px";const sp=c.measureText(" ").width+6;const ws=words.map(w=>c.measureText(w.t).width);const total=ws.reduce((a,b)=>a+b,0)+sp*(words.length-1);
  const k=total>1500?1500/total:1;c.translate(W/2,935);c.scale(sc*k,sc*k);c.textBaseline="middle";c.textAlign="left";c.lineJoin="round";let x=-total/2;
  words.forEach((w,i)=>{if(w.k){c.save();c.fillStyle=GOLD;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.roundRect(x-14,-72,ws[i]+28,118,30);c.fill();c.stroke();c.restore()}
    if(!w.k){c.lineWidth=14;c.strokeStyle=INK;c.strokeText(w.t,x,0)}c.fillStyle=w.k?INK:CRM;c.fillText(w.t,x,0);x+=ws[i]+sp});c.restore()}
__POST__
function renderAt(t){const ctx=G.ctx;t=Math.min(Math.max(t,0),DUR-.001);G.t=t;G.q=Math.floor(t*12+1e-4)/12;G.v=Math.floor(t*6)%3;
  let sh=SHOTS[SHOTS.length-1];for(const s of SHOTS)if(t>=s.t0&&t<s.t1){sh=s;break}
  const tl=Math.max(0,G.q-sh.t0),tc=Math.max(0,t-sh.t0);
  ctx.save();ctx.setTransform(G.S,0,0,G.S,0,0);ctx.fillStyle=SAND;ctx.fillRect(0,0,W,H);ctx.save();sh.draw(tl,tc);ctx.restore();ctx.restore();post(t);
  ctx.save();ctx.setTransform(G.S,0,0,G.S,0,0);drawCaption(t);ctx.restore()}
/* ------------------------------------------------------------------ audio: so efeitos sonoros */
__SFX__
const CUTS=SHOTS.map(s=>s.t0).filter(t=>t>0);
const EV=[];(()=>{const e=(t,k,v,d)=>EV.push({t:Math.max(0,t),k,v:v==null?1:v,d});CUTS.forEach(t=>e(t,"tick"));
  SHOTS.forEach(s=>{(s.s||[]).forEach(x=>e(s.t0+x[0],x[1],x[2],x[3]));(s.pr||[]).forEach(p=>{if(p[0]==="big"||p[0]==="stamp")e(s.t0+(p.ta||0)+.12,"pop");else if(p[0]==="x")e(s.t0+(p.ta||0)+.1,"crack");else if(p[0]==="num")e(s.t0+(p.ta||0)+.1,"stinger",.6);else if(p[0]==="phone")e(s.t0+(p.ta||0)+.15,"blip");else if(p[0]==="heart")e(s.t0+(p.ta||0)+.1,"bell",.5);else if(p[0]==="ok")e(s.t0+(p.ta||0)+.1,"shimmer",.6)})})})();
async function prepareAudio(){if(A.ready)return A;const oc=new OfflineAudioContext(2,Math.ceil(DUR*SR),SR);buildSfx(oc);A.sfx=await oc.startRendering();A.ready=true;return A}
const cv=document.getElementById("cv");G.S=1;cv.width=W;cv.height=H;G.ctx=cv.getContext("2d");FPAT=G.ctx.createPattern(FIBRE,"repeat");GPAT=G.ctx.createPattern(GRAIN,"repeat");
window.renderAt=renderAt;window.DUR=DUR;window.stems=async()=>{await prepareAudio();return{sfx:wavFromBuffer(A.sfx)}};window.SHOTS=SHOTS;
window.appReady=(async()=>{try{await document.fonts.load("120px Anton","ÚLTIMO LÚCIDO");await document.fonts.ready}catch(e){}renderAt(0);return true})();
})();
</script>
