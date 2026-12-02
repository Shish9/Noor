// Usage: node render.js            -> ../out/talabat-redesign.mp4 (video + generated SFX)
//        node render.js 2.0 5.6 ... -> preview PNGs at those times into ./frames
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const path=require('path');const fs=require('fs');
const FPS=30;
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280},deviceScaleFactor:1});
  await p.goto('file://'+path.resolve('reel.html'));await p.evaluate(()=>window.ready);
  const shot=async t=>{await p.evaluate(t=>render(t),t);return p.screenshot({type:'png'});};
  const times=process.argv.slice(2).map(Number);
  if(times.length){fs.mkdirSync('frames',{recursive:true});for(const t of times)fs.writeFileSync(`frames/t${t.toFixed(2)}.png`,await shot(t));await b.close();return;}
  const DUR=await p.evaluate(()=>DURATION), SFX=await p.evaluate(()=>SFX);
  fs.mkdirSync('../out',{recursive:true});
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','video.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
  const N=Math.round(DUR*FPS);
  for(let f=0;f<N;f++){const buf=await shot(f/FPS);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();
  // SFX: synthesized locally, placed at timeline events
  const src={click:"aevalsrc='0.9*exp(-t*90)*sin(2*PI*1900*t)+0.35*exp(-t*160)*(random(0)*2-1)':d=0.12:s=48000",
             whoosh:"anoisesrc=d=0.45:c=pink:r=48000:a=0.5,bandpass=f=900:w=1400,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.25,volume=0.35",
             pop:"aevalsrc='0.6*exp(-t*14)*sin(2*PI*(520+500*t)*t)':d=0.45:s=48000"};
  const args=['-y','-loglevel','error'],parts=[];let i=0;
  for(const [k,ts] of Object.entries(SFX))for(const t of ts){args.push('-f','lavfi','-i',src[k]);parts.push(`[${i}]aformat=channel_layouts=stereo,adelay=${Math.round(t*1000)}:all=1[a${i}]`);i++;}
  args.push('-filter_complex',parts.join(';')+';'+[...Array(i).keys()].map(n=>`[a${n}]`).join('')+`amix=inputs=${i}:normalize=0,apad,atrim=0:${DUR}[aout]`,'-map','[aout]','-c:a','pcm_s16le','sfx.tmp.wav');
  execFileSync('ffmpeg',args);
  execFileSync('ffmpeg',['-y','-loglevel','error','-i','video.tmp.mp4','-i','sfx.tmp.wav','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart','../out/talabat-redesign.mp4']);
  fs.unlinkSync('video.tmp.mp4');fs.unlinkSync('sfx.tmp.wav');console.log('frames',N);
})();
