const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('file://'+process.cwd()+'/out/ch01/index.html');await p.evaluate('window.appReady');
console.log(await p.evaluate(`(()=>{const s=SHOTS[29];return JSON.stringify([s.t0,s.t1,s.pr.length,s.pr.map(x=>x[0]+':'+x.at)])})()`));
console.log(await p.evaluate(`(()=>{try{renderAt(123);G.ctx.save();G.ctx.setTransform(1,0,0,1,0,0);PROP.phone(["phone",960,540,1.25,[{t:"oi"}],{}],0);G.ctx.restore();return 'ok'}catch(e){return e.stack}})()`));
await b.close()})();
