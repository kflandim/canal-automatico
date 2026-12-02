const {chromium}=require('playwright');
(async()=>{const ch=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+`/out/ch${ch}/index.html`);await p.evaluate('window.appReady');
const st=await p.evaluate('SHOTS.map(s=>[s.t0,s.t1])');let i=0;
for(const [a,c] of st){const t=+(a+(c-a)*.6).toFixed(2);try{await p.evaluate(`renderAt(${t})`);await p.locator('#cv').screenshot({path:`out/ch${ch}/sh_${String(i).padStart(2,'0')}.jpg`,type:'jpeg',quality:70})}catch(e){errs.push(`shot ${i} t${t}: ${e.message.split('\n')[0]}`)}i++}
console.log(errs);await b.close()})();
