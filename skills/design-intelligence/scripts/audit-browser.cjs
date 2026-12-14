// Optional local audit; dependencies resolved from script or target working directory.
'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
function dependency(name){return require(require.resolve(name,{paths:[process.cwd(),__dirname]}));}
const WIDTHS=[320,390,768,1024,1280,1440,1920];
function config(args){
  const url=new URL(args[0]||'http://localhost:3000/');
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password)throw Error('HTTP(S) URL without embedded credentials required');
  const engines=(process.env.DI_BROWSERS||'chromium').split(',').map(s=>s.trim());
  if(!engines.length||engines.some(e=>!['chromium','firefox','webkit'].includes(e)))throw Error('Invalid browser');
  const widths=process.env.DI_WIDTHS?process.env.DI_WIDTHS.split(',').map(Number):WIDTHS;
  if(!widths.length||widths.some(w=>!Number.isInteger(w)||w<320||w>3840))throw Error('Widths must be integers 320–3840');
  return {url:url.href,out:path.resolve(args[1]||'design-audit'),engines:[...new Set(engines)],widths:[...new Set(widths)],themes:process.env.DI_THEMES==='both'?['light','dark']:['light'],axe:process.env.DI_AXE==='1'};
}
async function audit(cfg){
  const pw=dependency('playwright'),axe=cfg.axe?dependency('axe-core'):null;
  await fs.mkdir(cfg.out,{recursive:true});
  const report=[];
  for(const engine of cfg.engines){
    let browser;
    try{browser=await pw[engine].launch();}catch(e){report.push({engine,error:String(e)});continue;}
    try{
      for(const width of cfg.widths)for(const theme of cfg.themes){
        const errors=[],networkFailures=[];
        const page=await browser.newPage({viewport:{width,height:width<768?844:900},colorScheme:theme,reducedMotion:'reduce'});
        page.on('pageerror',e=>errors.push(e.message));
        page.on('requestfailed',r=>networkFailures.push({resourceType:r.resourceType(),error:r.failure()?.errorText}));
        try{
          const response=await page.goto(cfg.url,{waitUntil:'domcontentloaded',timeout:30000});
          await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));
          const metrics=await page.evaluate(()=>{
            const root=document.documentElement;
            const missingImageAlt=[...document.images].filter(el=>!el.hasAttribute('alt')).length;
            return {documentWidth:root.scrollWidth,viewportWidth:root.clientWidth,overflow:root.scrollWidth>root.clientWidth+1,missingImageAlt,title:document.title};
          });
          let accessibility=null;
          if(axe){await page.addScriptTag({content:axe.source});accessibility=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>v.id)};});}
          const screenshot=path.join(cfg.out,engine+'-'+width+'-'+theme+'.png');
          await page.screenshot({path:screenshot,fullPage:true,animations:'disabled',timeout:30000});
          report.push({engine,browserVersion:browser.version(),width,theme,status:response?.status(),...metrics,errors,networkFailures,screenshot,accessibility});
        }catch(e){report.push({engine,width,theme,error:String(e),errors,networkFailures});}
        finally{await page.close();}
      }
    }finally{await browser.close();}
  }
  const failed=report.some(r=>r.error||r.overflow||r.errors?.length||r.status>=400||r.missingImageAlt||r.accessibility?.violations.length);
  const output={schemaVersion:1,notes:'System color preference only; an explicit app theme toggle requires separate testing. Axe is partial evidence. No manual visual, keyboard, journey or field performance judgment is performed. Network failures are diagnostic.',report,failed};
  await fs.writeFile(path.join(cfg.out,'report.json'),JSON.stringify(output,null,2));
  return output;
}
module.exports={config,audit};
if(require.main===module)audit(config(process.argv.slice(2))).then(r=>{console.log(JSON.stringify({scenarios:r.report.length,failed:r.failed}));if(r.failed)process.exitCode=1;}).catch(e=>{console.error(e);process.exitCode=1;});
