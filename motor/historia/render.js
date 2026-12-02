// uso: node render.js NN [maxFrames]  -> out/chNN/video.mp4 (sem audio)
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const ch=process.argv[2];const lim=+process.argv[3]||0;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+`/out/ch${ch}/index.html`);await p.evaluate(()=>window.appReady);
const dur=await p.evaluate(()=>window.DUR);let N=Math.ceil(dur*30);if(lim)N=Math.min(N,lim);
const out=`out/ch${ch}/video.tmp.mp4`;
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();
for(let i=0;i<N;i++){const d=await p.evaluate(i=>{window.renderAt(i/30);return document.getElementById('cv').toDataURL('image/jpeg',.92).slice(23)},i);
 if(!ff.stdin.write(Buffer.from(d,'base64')))await new Promise(r=>ff.stdin.once('drain',r));
 if(i%300==0)console.log(i,N,((Date.now()-t0)/1000).toFixed(0)+'s')}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();
fs.renameSync(out,`out/ch${ch}/video.mp4`);console.log('done',((Date.now()-t0)/1000).toFixed(0)+'s')})();
