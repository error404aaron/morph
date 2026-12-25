/** WebKit WPE targeted offline check with server stopped, not browser emulated offline flag. */
import {createServer} from 'node:http';
import {readFileSync,writeFileSync,existsSync,statSync} from 'node:fs';
import {resolve,join,extname} from 'node:path';
import assert from 'node:assert/strict';
const {webkit}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json'};
let srv=createServer((req,res)=>{let f=join(root,decodeURIComponent(new URL(req.url,'http://x').pathname));if(existsSync(f)&&statSync(f).isDirectory())f=join(f,'index.html');if(!f.startsWith(root)||!existsSync(f))return res.writeHead(404).end();res.setHeader('content-type',mime[extname(f)]??'application/octet-stream');res.end(readFileSync(f));});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/';
const browser=await webkit.launch({headless:true,...(process.env.WEBKIT_EXECUTABLE?{executablePath:process.env.WEBKIT_EXECUTABLE}:{})});const ctx=await browser.newContext({viewport:{width:390,height:650},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'allow'});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));const rep={engine:browser.version(),network:'stopped localhost origin; actual service worker cache, fresh page in same browser context',assertions:[]};
try{
 await p.goto(url+'?renderer=engine');await p.waitForFunction(()=>window.__morph&&window.__morph.debug().tick>5,{},{timeout:120000});await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:20000});
 await p.locator('#menu-btn').click();
 const material={schema:'matter.author.v3',title:'Gold offline',material:{name:'Gold offline',color:'#efbf52',metallic:1,roughness:.18,opacity:1,ior:1.5,dispersion:0,pattern:0,normalStrength:0,textureScale:1,anisotropy:0}};
 await p.locator('#mat9-file').setInputFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(material))});await p.waitForFunction(()=>window.__morph.renderer.getMatterTerrain().material.name==='Gold offline');
 assert(await p.evaluate(()=>navigator.serviceWorker.controller!=null));rep.assertions.push('material imported and service worker active');
 // Await server closure without changing WPE network state; verify independent network request fails.
 srv.closeAllConnections();await new Promise(r=>srv.close(r));let offline=false;try{await fetch(url+'uncached-check?x='+Date.now())}catch{offline=true;}assert(offline);rep.assertions.push('local origin unavailable');
 const next=await ctx.newPage();next.on('pageerror',e=>errors.push(String(e)));await next.goto(url+'?renderer=engine',{waitUntil:'load',timeout:30000});await next.waitForFunction(()=>window.__morph&&window.__morph.debug().tick>5,{},{timeout:120000});const info=await next.evaluate(()=>({sw:!!navigator.serviceWorker.controller,name:window.__morph.renderer.getMatterTerrain().material.name,mode:window.__morph.renderer.fx9&128,renderer:window.__morph.renderer.kind}));assert.deepEqual(info,{sw:true,name:'Gold offline',mode:128,renderer:'engine'});rep.assertions.push('fresh offline page reopened actual renderer and persisted imported MATTER material');assert.deepEqual(errors,[]);rep.assertions.push('zero browser page errors');rep.status='PASS';rep.info=info;console.log(rep);
}catch(e){rep.status='FAIL';rep.error=String(e.stack||e);console.error(rep.error);process.exitCode=1;}
finally{rep.pageErrors=errors;writeFileSync(out,JSON.stringify(rep,null,2)+'\n');await browser.close();if(srv.listening)srv.close();}
