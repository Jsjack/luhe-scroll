const {chromium}=require('/private/tmp/luhe-browser/node_modules/playwright');
const path=require('path');
const {pathToFileURL}=require('url');
(async()=>{
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.join(__dirname,'../index.html')).href+'?capture=1');
  await page.waitForFunction(()=>typeof window.captureFrame==='function');
  for(let i=0;i<240;i++){
   await page.evaluate(t=>window.captureFrame(t),i/24);
   await page.locator('canvas').screenshot({path:path.join(__dirname,'frames',String(i).padStart(4,'0')+'.png')});
   if((i+1)%48===0)console.log(i+1,'/ 240');
  }
  if(errors.length)throw Error(errors.join('\n'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
