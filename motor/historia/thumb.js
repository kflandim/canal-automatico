const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('file://'+process.cwd()+'/out/ch01/index.html');await p.evaluate(()=>window.appReady);
const r=await p.evaluate(()=>{try{
 const s=mkShot({bg:"cafe",a:[["L",430,{f:"h",flip:true,sc:1.05}],["R",1330,{f:"g",p:"up",sc:1.7,y:1130}]],p:[["heart",760,330,150,RUST,.1],["heart",560,250,70,RUST,-.2]],z:[1,1,960,540]});
 s.t0=0;s.t1=10;SHOTS.length=0;SHOTS.push(s);if(window.CAPS)CAPS.length=0;renderAt(2);return 'ok'}catch(e){return e.stack}});
console.log(r);await p.locator('#cv').screenshot({path:'out/thumb_base.png'});await b.close()})();
