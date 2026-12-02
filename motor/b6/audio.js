const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/test.html?render=1');await p.evaluate(()=>window.appReady);
const st=await p.evaluate(()=>window.stems());for(const k of ['sfx','voice'])fs.writeFileSync(`../out6/${k}.wav`,Buffer.from(st[k],'base64'));await b.close()})();
