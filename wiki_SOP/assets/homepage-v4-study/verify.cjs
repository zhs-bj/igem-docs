const { chromium } = require('C:/Users/91587/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'msedge'});
 const page=await browser.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const results=[];
 for(const width of [320,375,414,768,1440]){
  await page.setViewportSize({width,height:1000});await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
  for(let step=0;step<5;step++){
   await page.locator('[data-step="'+step+'"]').click();
   const data=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,readout:!document.querySelector('#readout').hidden,pressed:document.querySelectorAll('[aria-pressed=true]').length}));
   if(data.overflow||data.pressed!==1||data.readout!==(step===4))throw Error(JSON.stringify({width,step,...data}));
  }
  results.push({width,phases:5,overflow:false});
  if(width===1440||width===375){await page.locator('[data-step="1"]').click();await page.waitForTimeout(950);await page.screenshot({path:path.join(__dirname,'preview-'+width+'.png'),fullPage:true});}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('[data-step="2"]').click();
 const duration=await page.locator('.specimen').first().evaluate(e=>getComputedStyle(e).transitionDuration);
 if(duration!=='0s')throw Error('Reduced motion failed');
 await page.locator('[data-step="4"]').focus();await page.keyboard.press('Enter');
 if(!await page.locator('#readout').isVisible())throw Error('Keyboard activation failed');
 console.log(JSON.stringify({results,errors,reducedMotion:duration,keyboard:true}));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
