const {chromium}=require('playwright');
(async()=>{const [ch,...ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+`/out/ch${ch}/index.html`);await p.waitForFunction('window.appReady').catch(()=>{});await p.evaluate('window.appReady');
for(const t of ts){await p.evaluate(`renderAt(${t})`);await p.locator('#cv').screenshot({path:`out/ch${ch}/s_${t}.png`})}
console.log('errs',errs.slice(0,5));await b.close()})();
