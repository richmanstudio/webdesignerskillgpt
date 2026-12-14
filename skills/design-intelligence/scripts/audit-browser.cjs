// Optional Playwright diagnostic. Run from a target project with Playwright installed.
// Only use on authorized URLs. Does not submit forms or bypass authentication.
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const widths = [320,390,768,1024,1280,1440,1920];
(async () => {
  const url = new URL(process.argv[2] || 'http://localhost:3000/');
  if (!['http:','https:'].includes(url.protocol)) throw new Error('HTTP(S) URL required');
  const out = path.resolve(process.argv[3] || 'design-audit');
  await fs.mkdir(out,{recursive:true});
  const browser = await chromium.launch();
  const report = [];
  try {
    for (const width of widths) {
      const page = await browser.newPage({viewport:{width,height:width<768?844:900},reducedMotion:'reduce'});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      try {
        const response = await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:30000});
        await page.evaluate(() => document.fonts.ready);
        const metrics = await page.evaluate(() => {
          const root=document.documentElement;
          const unnamed=[...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea')].filter(el=> {
            if (!el.getClientRects().length) return false;
            return !((el.textContent||'').trim() || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.labels?.length || el.getAttribute('alt') || el.querySelector('img[alt]') || (el.tagName==='INPUT' && ['button','submit','reset','image'].includes(el.type) && el.value));
          }).length;
          return {documentWidth:root.scrollWidth, viewportWidth:root.clientWidth, overflow:root.scrollWidth>root.clientWidth+1, possibleUnnamedControls:unnamed, title:document.title};
        });
        const screenshot=path.join(out,width+'.png');
        await page.screenshot({path:screenshot,fullPage:true,animations:'disabled',timeout:30000});
        report.push({width,status:response?.status(),finalUrl:page.url(),...metrics,errors,screenshot});
      } catch(e) { report.push({width,error:String(e),errors}); }
      finally { await page.close(); }
    }
  } finally { await browser.close(); }
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify({url:url.href,browser:'chromium',notes:'Viewport diagnostics only; inspect screenshots manually. No WCAG or real-device guarantee. No journey, axe or performance test performed.',report},null,2));
  if(report.some(r=>r.error||r.overflow||r.errors.length||r.status>=400)) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
