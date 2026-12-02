// Usage: node render.js            -> ../out/talabat-redesign.mp4
//        node render.js 2.0 5.6 ... -> preview PNGs at those times into ./frames
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');const fs=require('fs');
const FPS=30, DUR=29.5;
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280},deviceScaleFactor:1});
  await p.goto('file://'+path.resolve('reel.html'));await p.evaluate(()=>window.ready);
  const shot=async t=>{await p.evaluate(async t=>{render(t);await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));},t);return p.screenshot({type:'png'});};
  const times=process.argv.slice(2).map(Number);
  if(times.length){fs.mkdirSync('frames',{recursive:true});for(const t of times)fs.writeFileSync(`frames/t${t.toFixed(2)}.png`,await shot(t));await b.close();return;}
  fs.mkdirSync('../out',{recursive:true});
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-movflags','+faststart','../out/talabat-redesign.mp4'],{stdio:['pipe','inherit','inherit']});
  const N=Math.round(DUR*FPS);
  for(let f=0;f<N;f++){const buf=await shot(f/FPS);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('frames',N);
})();
