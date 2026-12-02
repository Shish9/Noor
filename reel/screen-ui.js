// Shared redesign UI: used by screen.html (stills) and reel.html (live morphs).
// Screen space is 360x734 CSS px; sections stack vertically at fixed offsets.
window.SECTIONS = [ // id, top, height
  ['header', 0, 139], ['promos', 139, 140], ['order', 279, 132], ['cats', 411, 184], ['list', 595, 139]];

window.SCREEN_CSS = `
.scr *{box-sizing:border-box;margin:0;padding:0}
.scr{position:relative;width:360px;height:734px;overflow:hidden;background:#fff;font-family:Inter,sans-serif;color:#17171a;
  --o:#ff5a00;--soft:#f4f4f5;--line:#ececef;--mute:#76767f}
.scr section{position:absolute;left:0;width:360px;overflow:hidden}
.scr .old,.scr .new{position:absolute;left:0;top:0;width:360px;height:100%}
.scr .old img.strip{display:block;width:360px}
.scr .ghost{position:absolute;display:block}
.hd{padding:14px 16px 0}
.row{display:flex;align-items:center;justify-content:space-between}
.loc small{display:block;font-size:10.5px;color:var(--mute);font-weight:500}
.loc b{font-size:15px;font-weight:700;display:flex;align-items:center;gap:4px}
.loc b i{width:7px;height:7px;border-right:2px solid #17171a;border-bottom:2px solid #17171a;transform:rotate(45deg) translateY(-2px);display:inline-block}
.ic{width:34px;height:34px;border-radius:50%;background:var(--soft);display:grid;place-items:center}
.search{margin-top:11px;height:42px;border-radius:14px;background:var(--soft);display:flex;align-items:center;gap:9px;padding:0 13px;font-size:13px;color:var(--mute)}
.chal{margin-top:9px;height:28px;border-radius:9px;background:#fff1e8;display:flex;align-items:center;gap:7px;padding:0 10px;font-size:11.5px;font-weight:600;color:#7a2e00}
.chal span{margin-left:auto;background:var(--o);color:#fff;border-radius:6px;padding:2px 7px;font-size:10.5px}
.hero{margin:6px 16px 0;height:116px;border-radius:18px;background:var(--o);position:relative;overflow:hidden;display:flex}
.hero .t{padding:16px 0 0 16px;color:#fff;flex:1}
.hero .t small{font-size:10.5px;font-weight:600;opacity:.85;letter-spacing:.06em}
.hero .t h3{font-size:24px;font-weight:800;line-height:1.05;margin-top:4px}
.hero .t em{font-style:normal;display:inline-block;margin-top:9px;background:#fff;color:var(--o);border-radius:8px;font-size:11px;font-weight:700;padding:4px 9px}
.hp{width:128px;height:128px;border-radius:50%;background:#ffd9c2;margin:6px -18px 0 0;display:grid;place-items:center;flex:none}
.hp img{width:104px;height:104px;border-radius:50%;object-fit:cover}
.dots{display:flex;gap:4px;justify-content:center;margin-top:8px}
.dots i{width:5px;height:5px;border-radius:3px;background:#d6d6da}.dots i:first-child{width:16px;background:var(--o)}
.cats{padding:12px 0 0 16px}
.cats h2{font-size:17px;font-weight:700}
.chips{display:flex;gap:8px;margin-top:11px;white-space:nowrap}
.chip{display:flex;align-items:center;gap:7px;padding:4px 12px 4px 4px;border-radius:22px;background:var(--soft);font-size:12.5px;font-weight:600;flex:none}
.chip img{width:30px;height:30px;border-radius:50%;object-fit:cover;background:#fff}
.chip.on{background:#17171a;color:#fff}
.filters{display:flex;gap:7px;margin-top:12px;white-space:nowrap}
.f{height:30px;padding:0 12px;border-radius:9px;border:1px solid var(--line);font-size:12px;font-weight:500;display:flex;align-items:center;gap:5px;flex:none}
.sub{font-size:11.5px;color:var(--mute);margin-top:12px}
.cards{padding:0 16px}
.card{border-radius:16px;overflow:hidden;border:1px solid var(--line);margin-top:4px;background:#fff}
.card .ph{height:74px;position:relative}
.card .ph img.bg{width:100%;height:100%;object-fit:cover}
.card .ph .lg{position:absolute;left:10px;bottom:-14px;width:36px;height:36px;border-radius:10px;border:2px solid #fff;background:#fff;object-fit:cover}
.card .ph .tag{position:absolute;right:8px;top:8px;background:#fff;border-radius:7px;font-size:10px;font-weight:700;color:var(--o);padding:3px 7px}
.card .in{padding:17px 10px 9px}
.card .in b{font-size:14px;font-weight:700}
.meta{display:flex;gap:10px;font-size:11px;color:var(--mute);margin-top:3px}
.meta .st{color:#17171a;font-weight:600}`;

const svgSearch='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#76767f" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const svgHeart='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#17171a" stroke-width="2.2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

// data-m = morph source rect (x,y,w,h in the section, from the original screenshot) for FLIP.
// data-in = order for staggered entrance of elements without a morph source.
window.NEW_HTML = {
  header: `<div class="hd">
    <div class="row"><div class="loc" data-m="64,20,103,15"><small>Deliver to</small><b>botan <i></i></b></div><div class="ic" data-m="308,8,36,36">${svgHeart}</div></div>
    <div class="search" data-m="15,98,329,33">${svgSearch}Search restaurants or dishes</div>
    <div class="chal" data-m="15,57,329,29">🏆 Order &amp; earn IQD 7000<span>5 days left</span></div></div>`,
  promos: `<div class="hero" data-m="139,14,116,117"><div class="t"><small>FLASH SALE</small><h3>50% off<br>today</h3><em>Shop deals →</em></div><div class="hp"><img src="assets/bucket.png"></div></div>
    <div class="dots" data-in="1"><i></i><i></i><i></i></div>`,
  cats: `<div class="cats"><h2 data-m="15,18,121,21">All restaurants</h2>
    <div class="chips"><div class="chip on" data-in="1"><img src="assets/cat-burger.png" data-m="22,51,53,57">Burgers</div><div class="chip" data-in="2"><img src="assets/cat-fastfood.png" data-m="95,51,58,57">Fast food</div><div class="chip" data-in="3"><img src="assets/cat-iraqi.png" data-m="170,51,58,57">Iraqi</div><div class="chip" data-in="4"><img src="assets/cat-dessert.png" data-m="245,51,58,57">Desserts</div></div>
    <div class="filters" data-m="15,145,345,31"><div class="f">⇅ Sort</div><div class="f">◷ Schedule</div><div class="f">Offers</div><div class="f">★ 4.0+</div></div>
    <div class="sub" data-in="5">48 restaurants near you</div></div>`,
  list: `<div class="cards"><div class="card" data-m="15,7,104,86"><div class="ph"><img class="bg" src="assets/shiknz-hero.png"><img class="lg" src="assets/shiknz-logo.png"><span class="tag">20% off</span></div>
    <div class="in"><b>Shiknz</b><div class="meta"><span class="st">★ 4.0</span><span>15–25 min</span><span>IQD 1000</span></div></div></div></div>`,
};
// Pieces of the old UI that leave (rather than morph) during a step: [section, src, x,y,w,h, dx,dy]
window.GHOSTS = [
  ['promos','assets/newfinds.png',15,14,116,116,-70,0],
  ['promos','assets/saver.png',262,14,98,116,80,0],
  ['list','assets/pill.png',95,57,170,59,0,70],
];

// Build the screen into root. mode: 'step' (n = 1..5, static) or 'layers' (old+new for morphing).
window.buildScreen = function(root, mode, n){
  root.classList.add('scr');
  for(const [id,top,h] of SECTIONS){
    const s=document.createElement('section'); s.id='s-'+id; s.style.top=top+'px'; s.style.height=h+'px';
    const idx={header:2,promos:3,cats:4,list:5}[id];
    const old=`<div class="old"><img class="strip" src="assets/strip-${id}.png"></div>`;
    if(!idx){ s.innerHTML=old; }
    else if(mode==='step'){ s.innerHTML = n>=idx ? `<div class="new">${NEW_HTML[id]}</div>` : old; }
    else {
      s.innerHTML = old + `<div class="new">${NEW_HTML[id]}</div>`;
      for(const g of GHOSTS.filter(g=>g[0]===id)){const im=document.createElement('img');im.className='ghost';im.src=g[1];
        Object.assign(im.style,{left:g[2]+'px',top:g[3]+'px',width:g[4]+'px',height:g[5]+'px'});im.dataset.d=g[6]+','+g[7];s.appendChild(im);}
    }
    root.appendChild(s);
  }
};
