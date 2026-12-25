// Chromium replay, synthetic strategy decisions. Real publication, journal and audit code.
// Run after npm run build:web with NODE_PATH and CHROMIUM_PATH set. REALTIME=1 uses wall time.
const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict');
const setup=`
wsConnect=wsSync=scheduleWsSync=startAnalysis=monitorTick=runOpportunityRefresh=()=>{};
window.isUp=()=>monitorInitialized;
window.replay43=async real=>{
  const start=Date.UTC(2026,10,10,12,0),wall=performance.now();
  let now=start,decision=false,success=0;Date.now=()=>now;
  Object.assign(prefs,{costAssumptionsConfirmed:true,feeRate:.0012,sellFeeRate:.0012,slippageRate:.0015,minRR:2,maxSpread:.0036});
  const coin={id:'x',rank:1,symbol:'TST',nobitexSymbol:'TSTUSDT',bestAsk:100,bestBid:99.9,quoteAt:now,price:100,volume:200000};
  const record={tfMap:{},mtf:{},snapshotId:'fixture'};
  const alertOps=[];const send=notifyEntryOpportunity;notifyEntryOpportunity=op=>alertOps.push(send(op));
  scheduleRender=()=>{};marketHealthy=true;analysisPaused=false;notif.enabled=true;
  Object.defineProperty(window,'Notification',{value:{permission:'granted'},configurable:true});
  webAlertRegistration=async()=>({active:true,showNotification:async(t,o)=>window.notes.push([o.tag,o.body])});
  const box=$('life43Detail');if(box.checked)throw Error('details not private by default');
  computeEntryOpportunity=(coin,analysis)=>({coin,analysis,state:decision?'ready':'wait',executionEligible:decision,triggerReady:decision,triggerCandleAt:now-now%300000-300000,entryReference:100,entryLow:99.7,entryHigh:100.8,stopLoss:98,target:109,spread:.001,rrNet:3,positionSize:1,opportunityScore:90,strategy:'fixture',strategyId:'fixture',executionBlockers:decision?[]:['spread-test'],reasons:[]});
  for(let s=0;s<=1800;s++){
    if(real)await new Promise(r=>setTimeout(r,Math.max(0,wall+s*1000-performance.now())));
    now=start+s*1000;const off=s%300;
    lastMarketAt=now;marketHealthy=true;
    if(s===300){box.checked=true;box.onchange();}
    decision=off>=30&&off<55;
    if(off%3===0)coin.quoteAt=now;
    const op=publishOpportunity(coin,record,true);
    if(!!op.triggerReady!==(off>=36&&off<55))throw Error('unexpected gate '+s);
    if(op.triggerReady)success++;
    if(alertOps.length)await Promise.all(alertOps.splice(0));
    life43.sweep(now,true);
    if(s%60===0)renderLife43();
  }
  $('life43Panel').open=true;const windows=[];
  for(const m of [5,15,30,60,1440]){$('life43Window').value=String(m);$('life43Window').onchange();windows.push(($('life43Rows').textContent.match(/TSTUSDT/g)||[]).length);}
  let payload;downloadBlob=async(name,blob)=>{payload=JSON.parse(await blob.text())};await $('permitExport').onclick();
  const d=payload.life43;
  return {steps:1801,success,windows,unique:d.unique24h,episodes:d.episodes24h,expired:d.expired24h,mean:d.meanObservedMs,causes:d.rows.every(r=>r.reason==='spread-test'),error:d.error,notes:window.notes,closed:window.closedTags.length,elapsedMs:Math.round(performance.now()-wall)};
};
`;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try{
 await Promise.all(['web/index.html','www/index.html','www/scanner.html'].map(async file=>{
 const [root,name]=file.split('/'),p=await b.newPage({serviceWorkers:'block',viewport:{width:root==='web'?1366:390,height:844}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(name=>{window.notes=[];window.closedTags=[];
 if(name==='scanner.html')window.ScannerEntry={channel:()=>'ready',post(s,t,ok,v){if(ok)window.notes.push([t,v]);return ok?'posted':'unconfirmed'},closeEntry(tag){window.closedTags.push(tag)}};
 },name);
 await p.route('**/*',r=>{const u=new URL(r.request().url()),path=root+u.pathname;
 if(u.origin!=='https://localhost'||!fs.existsSync(path))return r.abort();
 if(u.pathname==='/app.js')return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path,'utf8').replace("if(document.readyState==='loading')",()=>setup+"\nif(document.readyState==='loading')")});
 if(root==='www'&&u.pathname==='/native-bridge.js')return r.fulfill({contentType:'text/javascript',body:`window.NobitexNativeBridge={isAndroid:true,async getBackgroundMonitorStatus(){return {active:true,entryChannel:'ready'}},async updateBackgroundMonitorStatus(){},async onEntryTap(){},async notifyEntry(o){notes.push([o.tag,o.body]);return {status:'posted'}},async closeEntry(tag){closedTags.push(tag)}};window.Capacitor={isNativePlatform:()=>true,Plugins:{LocalNotifications:{checkPermissions:async()=>({display:'granted'})}}}`});
 return r.fulfill({path})});
 await p.goto('https://localhost/'+name);await p.waitForFunction(()=>window.isUp?.(),null,{timeout:8000});
 const d=await p.evaluate(real=>window.replay43(real),process.env.REALTIME==='1');console.log(file,JSON.stringify(d));
 assert.deepEqual(errors,[]);assert.equal(d.success,114);assert.deepEqual(d.windows,[1,3,6,6,6]);assert.equal(d.unique,6);assert.equal(d.expired,6);assert.equal(d.mean,18000);assert.ok(d.causes&&!d.error);assert.equal(d.notes.length,6);assert.equal(d.notes[0][1],'');assert.ok(d.notes.slice(1).every(x=>x[1].includes('99.7')));if(root==='www')assert.equal(d.closed,6);
 await p.close();}));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
