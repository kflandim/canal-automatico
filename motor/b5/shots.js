const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>console.log('C:',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/test.html?render=1');await p.evaluate(()=>window.appReady);
const ts=process.argv.slice(2).map(Number);
for(const t of ts){try{await p.evaluate(t=>window.renderAt(t),t);await p.locator('#cv').screenshot({path:`../out5/s_${t.toFixed(2).replace('.','_')}.png`});}catch(e){console.log('fail',t,e.message)}}
await b.close()})();
