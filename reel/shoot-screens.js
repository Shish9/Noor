const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:734},deviceScaleFactor:3});
const names={2:'02-step',3:'03-step',4:'04-step',5:'05-final'};
for(const s of [2,3,4,5]){await p.goto('file://'+path.resolve('screen.html')+'?step='+s);await p.waitForLoadState('networkidle');
await p.screenshot({path:`../screens/${names[s]}.png`});}
await b.close();})();
