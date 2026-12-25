/** Actual app entry-point test. Requires local built baseline and candidate, not a deployed service. */
import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const modulePath=process.env.PLAYWRIGHT_MODULE||'playwright';
const {chromium,webkit}=await import(modulePath);
const kind=process.env.MORPH_BROWSER||'chromium';
const browser=kind==='webkit'?await webkit.launch({headless:true, ...(process.env.WEBKIT_EXECUTABLE?{executablePath:process.env.WEBKIT_EXECUTABLE}:{})}):await chromium.launch({headless:true, ...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const root=resolve(process.argv[2]),candidate=resolve(process.argv[3]),out=resolve(process.argv[4]);mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.json':'application/json'};
async function serve(dir){
 const srv=createServer((req,res)=>{let f=join(dir,decodeURIComponent(new URL(req.url,'http://x').pathname));if(existsSync(f)&&statSync(f).isDirectory())f=join(f,'index.html');if(!f.startsWith(dir)||!existsSync(f))return res.writeHead(404).end();res.setHeader('content-type',types[extname(f)]??'application/octet-stream');res.end(readFileSync(f));});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));return {srv,url:'http://127.0.0.1:'+srv.address().port+'/'};
}
const a=await serve(root),b=await serve(candidate),errors=[],report={engine:kind,browserVersion:browser.version(),workload:'actual MORPH engine app, fixed seed=1, 90 ticks, materials style, Low, 390x650 CSS and DPR1, frozen world, draw+GPU readback; software/emulated relative only',rows:[],assertions:[]};
const pass=(label,data={})=>{report.assertions.push({label,PASS:true,...data});console.log(kind,label,'PASS',JSON.stringify(data).slice(0,180))};
async function pageAt(url, label){
 const context=await browser.newContext({viewport:{width:390,height:650},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'allow',acceptDownloads:true});
 const page=await context.newPage();page.on('pageerror',e=>{errors.push(label+': '+String(e));console.warn(label,'pageerror',String(e))});await page.goto(url+'?renderer=engine',{waitUntil:'load'});
 await page.waitForFunction(()=>window.__morph&&window.__morph.debug().tick>5,{},{timeout:120000});return {context,page};
}
const mask=1|2|8|16;
async function setup(page){
 await page.evaluate((mask)=>{const m=window.__morph;m.loadExperiment('crystal-garden',1);m.playing=false;m.dbgIdle=true;for(let i=0;i<90;i++)m.engine.tick();m.syncControls();m.setQuality(0);const r=m.renderer;r.v7=true;r.skip.add('particles');r.off7.add('ebr');r.snap();r.view.camera.reset(true);r.fx9=mask;r.skyLook=1;r.s9[0]=1;r.s9[1]=1;r.time=0;r.landscape=0;r.draw(m.engine.world,1000,0);r.readFrame();r.vs.update=()=>false;if(r.dyn6)r.dyn6.update=()=>{};},mask);
}
async function frame(page,{land=0,on=false,fault=false,repeat=1}={}){
 return page.evaluate(({land,on,fault,repeat,mask})=>{
  const m=window.__morph,r=m.renderer,w=m.engine.world,gl=r.gl;
  r.fx9=mask|(on?128:0);r.landscape=land;r.time=0;
  const orig=gl.shaderSource.bind(gl);let injected=0;
  if(fault)gl.shaderSource=(s,src)=>{if(src.includes('#define V9_MATTER 1')){injected++;orig(s,'#version 300 es\n#error planted-optional-fault\n');}else orig(s,src);};
  let switchMs;try{const t=performance.now();r.invalidate7?.();r.draw(w,1000,0);r.readFrame();switchMs=performance.now()-t;}finally{if(fault)gl.shaderSource=orig;}
  const ms=[];let px;
  for(let i=0;i<repeat;i++){r.time=0;const t=performance.now();r.draw(w,1000,0);px=r.readFrame();ms.push(performance.now()-t);}
  let s='';for(let i=0;i<px.length;i+=32768)s+=String.fromCharCode(...px.subarray(i,i+32768));
  return {b64:btoa(s),ms,switchMs,width:r.canvas.width,height:r.canvas.height,hash:m.engine.hash(),fx9:r.fx9,failure:r.matter9Failure??'',injected,draws:r.drawCalls,glError:gl.getError(),skyBakes:r.sky9Bakes,render:r.stats().renderer};
 },{land,on,fault,repeat,mask});
}
const sha=b=>createHash('sha256').update(b).digest('hex');
const med=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
function compare(x,y){const a=Buffer.from(x.b64,'base64'),b=Buffer.from(y.b64,'base64');assert.equal(a.length,b.length);let different=0,abs=0,maxAbsolute=0;for(let i=0;i<a.length;i++){if(a[i]!==b[i])different++;const delta=Math.abs(a[i]-b[i]);abs+=delta;maxAbsolute=Math.max(maxAbsolute,delta);}return {bytes:a.length,different,meanAbsolute:abs/a.length,maxAbsolute,shaA:sha(a),shaB:sha(b)};}
const nearSame=(x)=>{assert(x.different/x.bytes<=0.001&&x.meanAbsolute<=0.03, 'fallback/legacy divergence exceeds 0.1% byte and 0.03 mean absolute threshold: '+JSON.stringify(x));};
const raw=(name,d)=>writeFileSync(join(out,name+'.rgba'),Buffer.from(d.b64,'base64'));
try{
 const base=await pageAt(a.url,'base');await setup(base.page);const originals=[];
 for(let land=0;land<4;land++)originals.push(await frame(base.page,{land,repeat:1}));
 await base.context.close();
 const cand=await pageAt(b.url,'candidate');const p=cand.page;await setup(p);
 const first=await frame(p,{land:0,on:false});const fault=await frame(p,{land:0,on:true,fault:true});
 assert(fault.injected>0);assert.equal(fault.fx9&128,0);assert(fault.failure.includes('planted'));const fp=compare(first,fault);nearSame(fp);pass('actual optional GLSL compile-fault fallback near-equivalent',{injected:fault.injected,comparison:fp});
 for(let land=0;land<4;land++){
  const off=await frame(p,{land,on:false,repeat:5}),on=await frame(p,{land,on:true,repeat:5}),back=await frame(p,{land,on:false,repeat:5});
  assert.equal(off.render,'engine');assert.equal(on.fx9&128,128);assert.equal(on.glError,0);assert.equal(off.glError,0);
  const parity=compare(originals[land],off),change=compare(off,on),restored=compare(off,back);
  nearSame(parity);assert(change.different>0);nearSame(restored);
  assert.equal(off.hash,on.hash);assert.equal(off.hash,originals[land].hash);
  assert.equal(off.draws,on.draws);
  raw('land'+land+'-original',off);raw('land'+land+'-matter',on);
  report.rows.push({land,width:on.width,height:on.height,worldHash:on.hash,parity,change,restored,offMs:off.ms,onMs:on.ms,returnMs:back.ms,offMedian:med(off.ms),onMedian:med(on.ms),switchOnMs:on.switchMs,draws:off.draws,skyBakes:on.skyBakes});
  pass('landscape '+land+' legacy baseline parity within tolerance + visible MATTER + fallback + simulation parity', {changed:change.different,offMedian:med(off.ms),onMedian:med(on.ms),draws:on.draws});
 }
 // Test real menu and file import through the visible app controls.
 await p.locator('#menu-btn').click();await p.locator('#fx9-matter').click();await p.waitForFunction(()=>window.__morph.renderer.fx9&128);
 const material={schema:'matter.author.v3',title:'Gold field',material:{name:'Gold field',color:'#efbf52',metallic:1,roughness:.18,opacity:1,ior:1.5,dispersion:0,pattern:0,normalStrength:0,textureScale:1,anisotropy:0}};
 await p.locator('#mat9-file').setInputFiles({name:'gold.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(material))});
 await p.waitForFunction(()=>window.__morph.renderer.getMatterTerrain().material.name==='Gold field');pass('actual menu switch and scalar native file import');
 await frame(p,{land:0,on:true});const invalid={...material,material:{...material.material,opacity:.1}};
 await p.locator('#mat9-file').setInputFiles({name:'glass.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(invalid))});
 await p.waitForTimeout(250);
 assert.equal(await p.evaluate(()=>window.__morph.renderer.getMatterTerrain().material.name),'Gold field');pass('unsupported transparent import leaves current material unchanged');
 const ev=p.waitForEvent('download',{timeout:15000});await p.locator('#mat9-export').click();
 const download=await ev;const dest=join(out,'morph-matter-terrain.json');await download.saveAs(dest);const exported=JSON.parse(readFileSync(dest,'utf8'));
 assert.equal(exported.document.material.name,'Gold field');const {readEnvelope}=await import('../src/vendor/matter4/material-sdk.js');await readEnvelope(JSON.stringify(exported));pass('actual material export envelope digest verified');
 await p.evaluate(()=>{window.__morph.dbgIdle=false;});
 // Real context recovery path; storage namespace and user preference survive.
 const lost=await p.evaluate(async()=>{const app=window.__morph,r=app.renderer,gl=r.gl;const ext=gl.getExtension('WEBGL_lose_context');if(!ext)return false;ext.loseContext();await new Promise(r=>setTimeout(r,150));ext.restoreContext();return true;});
 if(lost){await p.waitForFunction(()=>window.__morph.renderer.restores>0&&!window.__morph.renderer.lost,{},{timeout:15000});const after=await p.evaluate(()=>window.__morph.renderer.getMatterTerrain().material.name);assert.equal(after,'Gold field');pass('actual graphics context restoration retains imported material');}else report.contextLoss='extension unavailable';
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:20000});await cand.context.setOffline(true);await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__morph&&window.__morph.debug().tick>5,{},{timeout:120000});assert.equal(await p.evaluate(()=>window.__morph.renderer.getMatterTerrain().material.name),'Gold field');assert(await p.evaluate(()=>!!navigator.serviceWorker.controller));pass('actual offline reopen restores candidate and imported material');await cand.context.setOffline(false);
 await cand.context.close();
 assert.deepEqual(errors,[]);pass('no browser page errors');report.status='PASS';
}catch(e){report.status='FAIL';report.error=String(e.stack||e);console.error(report.error);process.exitCode=1;}
finally{report.pageErrors=errors;writeFileSync(join(out,'receipt.json'),JSON.stringify(report,null,2)+'\n');await browser.close();a.srv.close();b.srv.close();}
