'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium,firefox,webkit}=require('playwright');
const url=pathToFileURL(path.resolve(__dirname,'../skills/design-intelligence/examples/gallery.html')).href;
(async()=>{
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
  const browser=await engine.launch();
  try{
   for(const width of [320,390,768,1440,1920]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    try{
     await page.goto(url);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true,name+' overflow '+width);
     await page.locator('#query').fill('Север');assert.equal(await page.locator('#rows tr:visible').count(),1);
     await page.locator('#query').fill('нет совпадения');assert.equal(await page.locator('#empty').isVisible(),true);
     await page.locator('#reset').click();assert.equal(await page.locator('#rows tr:visible').count(),3);
     await page.locator('#request button').click();assert.equal(await page.locator('#supplier-error').isVisible(),true);
     await page.locator('#supplier').fill('ООО Учебная поставка');await page.locator('#amount').fill('12345');
     await page.locator('#request button').click();assert.equal(await page.locator('#review').isVisible(),true);
     await page.locator('#edit').click();assert.equal(await page.locator('#amount').inputValue(),'12345');
     await page.locator('#request button').click();await page.locator('#confirm').click();
     assert.match(await page.locator('#success').textContent(),/Данные не отправлялись/);
     await page.locator('#theme').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
     console.log(name,width,'PASS');
    }finally{await page.close();}
   }
  }finally{await browser.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
