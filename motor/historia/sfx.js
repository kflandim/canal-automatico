const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const ch=process.argv[2];const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+`/out/ch${ch}/index.html`);await p.evaluate(()=>window.appReady);
const r=await p.evaluate(async()=>(await window.stems()).sfx);
fs.writeFileSync(`out/ch${ch}/sfx.wav`,Buffer.from(r,'base64'));console.log('sfx ok',r.length);await b.close()})();
