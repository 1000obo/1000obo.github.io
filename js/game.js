/* Inês Lobo · pixel-art CV — the room game.
   Needs: assets/room/room.js (window.ROOM) and js/content.js loaded first. */
(()=>{
const $=i=>document.getElementById(i);
const W=ROOM.width,H=ROOM.height;
const cv=$('cv'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const img=src=>{const i=new Image();i.src=(window.ASSETS&&ASSETS[src])||src;return i};  // ASSETS: optional inlined images (single-file build)
const BG=img(ROOM.background),IDLE=img('assets/character/amelia_idle.png'),RUN=img('assets/character/amelia_run.png');
IDLE.hl=img('assets/character/amelia_idle_outline.png');RUN.hl=img('assets/character/amelia_run_outline.png');const FW=16,FH=32;


/* ---------- ROOM ---------- */
const O=Object.entries(ROOM.objects).map(([id,o])=>({id,n:names[id],...o,img:img(`assets/room/highlights/${id}.png`)}));
const OCC=ROOM.layers.map(o=>({...o,im:img(o.src)}));
const TOYS=Object.entries(ROOM.toys||{}).map(([id,o])=>({id,...o,img:img(`assets/room/highlights/${id}.png`)}));
const toyNames={lamp:'Floor lamp',plant:'Plant',clock:'Clock',art:'Paintings',printer:'Printer · print my CV'};
const P={x:240,y:186,dir:3,step:0,moving:false,target:null,stuck:0,last:1e9};
const COLS=ROOM.colliders;
const blocked=(x,y)=>x<12||x>W-12||y<118||y>H-7||COLS.some(([cx,cy,cw,ch])=>x+5>cx&&x-5<cx+cw&&y>cy&&y-3<cy+ch);
let hover=null,near=null,tick=0,modal=false;
const keys={};
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const E=["#####","#....","####.","#....","#####"];
function prompt(x,y){r(x-1,y-1,9,9,'#2b1d14');r(x,y,7,7,'#f6efe2');E.forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='#')r(x+1+i,y+1+j,1,1,'#2b1d14')})}
function frameRect(x,y,w,h,c){r(x-1,y-1,w+2,1,c);r(x-1,y+h,w+2,1,c);r(x-1,y,1,h,c);r(x+w,y,1,h,c)}

function frame(){
 tick++;
 g.drawImage(BG,0,0);
 const pulse=(tick>>4)%2;
 if(hover&&hover!=='about'){const o=O.find(o=>o.id===hover)||TOYS.find(o=>o.id===hover);if(o){g.globalAlpha=pulse?1:.6;g.drawImage(o.img,o.x,o.y);g.globalAlpha=1}}
 let dx=0,dy=0;
 if(!modal){if(keys.ArrowLeft||keys.a)dx--;if(keys.ArrowRight||keys.d)dx++;if(keys.ArrowUp||keys.w)dy--;if(keys.ArrowDown||keys.s)dy++}
 if(dx||dy)P.target=null;
 if(P.target){const tx=P.target.x-P.x,ty=P.target.y-P.y,d=Math.hypot(tx,ty);
  if(d<P.last-.05){P.last=d;P.stuck=0}else P.stuck++;
  if(d<1.6||reduce||P.stuck>40){if(reduce||d<1.6){P.x=P.target.x;P.y=P.target.y}const cb=P.target.cb;P.target=null;cb&&cb()}else{dx=tx/d;dy=ty/d}}
 const sp=1.5;P.moving=!!(dx||dy);
 if(P.moving){
  const nx=P.x+dx*sp,ny=P.y+dy*sp;
  if(!blocked(nx,P.y))P.x=nx;
  else if(P.target&&!blocked(P.x,P.y+sp))P.y+=sp;   // furniture in the way: step away from the wall to walk around it
  {const ny2=P.y+dy*sp;if(!blocked(P.x,ny2))P.y=ny2}
  P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy<0?1:3);P.step++}
 near=null;let best=15;O.forEach(o=>{const d=Math.hypot(o.sx-P.x,(o.sy-P.y)*.8);if(d<best){best=d;near=o}});
 const sheet=P.moving?RUN:IDLE,fi=P.dir*6+(P.moving?(P.step>>2)%6:(tick>>3)%6);
 const chars=[[P.y,()=>{const x=Math.round(P.x)-8,y=Math.round(P.y)-FH+1;r(x+3,Math.round(P.y),10,2,'#0003');
   if(hover==='about'&&sheet.hl){g.globalAlpha=pulse?1:.6;g.drawImage(sheet.hl,fi*(FW+6),0,FW+6,FH+6,x-3,y-3,FW+6,FH+6);g.globalAlpha=1}
   g.drawImage(sheet,fi*FW,0,FW,FH,x,y,FW,FH)}]];
 OCC.forEach(o=>chars.push([o.base,()=>o.toy?toyDraw(o):g.drawImage(o.im,o.x,o.y)]));
 chars.sort((a,b)=>a[0]-b[0]).forEach(c=>c[1]());
 drawLeaves();if(lampLit())glow();
 if(near&&!modal)prompt(near.x+Math.round(near.w/2)-4,Math.max(8,near.y-11));
 placeDyn();
 camera();
 if(mobile&&!modal&&!hover){if(near&&near!==tipFor){tipFor=near;showTip(near.x,near.y,near.w,near.h,near.n)}else if(!near&&tipFor){tipFor=null;tip.classList.remove('on')}}
 requestAnimationFrame(frame);
}


/* ---------- HOTSPOTS ---------- */
const stage=$('stage'),world=$('world'),tip=$('tip');let tipFor=null;
const pct=(v,t)=>v/t*100+'%';
function mk(id,label){const b=document.createElement('button');b.className='hs';b.setAttribute('aria-label',label);b.dataset.id=id;
 b.onmouseenter=b.onfocus=()=>{hover=id;const o=O.find(o=>o.id===id)||TOYS.find(o=>o.id===id)||{x:P.x-7,y:P.y-FH+4,w:14,h:FH-4};tipFor=null;showTip(o.x,o.y,o.w,o.h,label)};b.onmouseleave=b.onblur=()=>{if(hover===id)hover=null;tip.classList.remove('on')};
 b.onclick=()=>activate(id);world.appendChild(b);return b}
function place(b,x,y,w,h){Object.assign(b.style,{left:pct(x,W),top:pct(y,H),width:pct(w,W),height:pct(h,H)})}
function showTip(x,y,w,h,label){
 tip.textContent=label;const below=y*Z<40;tip.classList.toggle('below',below);
 let cx=x+w/2;if(mobile){const half=tip.offsetWidth/2/Z+2;cx=Math.max(cam+half,Math.min(cam+viewW-half,cx))}
 tip.style.left=pct(cx,W);tip.style.top=below?`calc(${pct(y+h,H)} + 4px)`:`calc(${pct(y,H)} - 4px)`;tip.classList.add('on')}
const meBtn=mk('about','Inês · About me');meBtn.style.zIndex=1;
O.forEach(o=>place(mk(o.id,o.n),o.x,o.y,o.w,o.h));
TOYS.forEach(o=>{const b=mk(o.id,toyNames[o.id]||o.id);b.onclick=()=>toy(o.id);place(b,o.x,o.y,o.w,o.h)});
function placeDyn(){place(meBtn,P.x-7,P.y-20,14,21)}
function activate(id){
 if(id==='about'){open('about');return}
 const o=O.find(o=>o.id===id);P.target={x:o.sx,y:o.sy,cb:()=>open(id)};P.stuck=0;P.last=1e9;
}



/* ---------- TOYS: just-for-fun clicks (not part of the CV or the hints) ----------
   Their small animations play even with 'reduce motion' on: they are tiny and only happen on a click. */
let lampOn=true,flickerAt=-99;const leaves=[];
const LAMP=OCC.find(o=>o.toy==='lamp'),PLANT=OCC.find(o=>o.toy==='plant');
// lamp shade sits in the top-left of the lamp sprite: lit and unlit versions of it
function tint(im,col){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');
 x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,19,19);return c}
if(LAMP)LAMP.im.decode().then(()=>{LAMP.lit=tint(LAMP.im,'rgba(255,236,160,.12)');LAMP.dark=tint(LAMP.im,'rgba(60,24,8,.5)')}).catch(()=>{});
const FLICK=[1,0,1,1,0,0,1,0,1,1];
const lampLit=()=>lampOn&&(tick-flickerAt>=FLICK.length*2||FLICK[(tick-flickerAt)>>1]);
function drawLamp(o){g.drawImage(lampLit()?(o.lit||o.im):(o.dark||o.im),o.x,o.y)}
function glow(){
 if(!LAMP)return;const cx=LAMP.x+9,cy=LAMP.y+11;
 g.save();g.globalCompositeOperation='screen';
 let gr=g.createRadialGradient(cx,cy,2,cx,cy,90);gr.addColorStop(0,'rgba(255,200,120,.55)');gr.addColorStop(.35,'rgba(255,170,90,.18)');gr.addColorStop(1,'rgba(255,160,80,0)');
 g.fillStyle=gr;g.fillRect(cx-90,cy-90,180,180);
 g.translate(cx+6,H-12);g.scale(2.6,1);gr=g.createRadialGradient(0,0,0,0,0,22);gr.addColorStop(0,'rgba(255,210,130,.35)');gr.addColorStop(1,'rgba(255,210,130,0)');
 g.fillStyle=gr;g.fillRect(-22,-22,44,44);g.restore();
}
// plant: stays still; each click drops a leaf that drifts down to the floor
function drawPlant(o){g.drawImage(o.im,o.x,o.y)}
function drawLeaves(){
 for(let i=leaves.length-1;i>=0;i--){const l=leaves[i];
  if(l.y<l.floor){l.y+=.35;l.x+=Math.sin((tick+l.p)/9)*.45}else if(++l.rest>240){leaves.splice(i,1);continue}
  const x=Math.round(l.x),y=Math.round(l.y);r(x-1,y-1,4,3,'#000');r(x,y,2,1,'#4fae5e');r(x+1,y-1,1,1,'#2e6b33')}
}
// clock: two hands, stands still at 10:10; each click moves the minute hand on 5 minutes (the hour hand follows)
let mins=10*60+10,tickAt=-999;
function hand(cx,cy,a,len,col){for(let t=0;t<=len;t+=.5)r(Math.floor(cx+Math.sin(a)*t),Math.floor(cy-Math.cos(a)*t),1,1,col)}
function drawClock(o){
 g.drawImage(o.im,o.x,o.y);
 const T=Math.PI*2,t=tick-tickAt;
 const ease=t<10?1-(1-t/10)**2:1,m=mins-5*(1-ease);   // the hand glides into its new place
 const bounce=t>=10&&t<18?Math.sin((t-10)/8*Math.PI)*.08:0;
 const cx=o.x+9,cy=o.y+9;
 hand(cx,cy,(m/60%12)/12*T,3,'#2b2b2b');
 hand(cx,cy,(m%60)/60*T+bounce,6,'#2b2b2b');
 r(cx-1,cy-1,2,2,'#000');
}
// paintings: swing on their nail and settle back straight
const swing={};
function drawArt(o){
 const t=tick-(swing[o.toy]??-999);
 if(t>200){g.drawImage(o.im,o.x,o.y);return}
 if(t<0){g.drawImage(o.im,o.x,o.y);return}
 const a=.17*Math.exp(-t/55)*Math.sin(t/7),w=o.im.width,px=o.x+w/2,py=o.y-3;
 g.save();g.translate(px,py);g.rotate(a);g.drawImage(o.im,-w/2,3);g.restore();
 r(Math.round(px)-1,py,2,2,'#2b2b2b');   // the nail shows while it swings
}
// printer: a click "prints" the CV: the printer shakes, a page slides out, then a note links to the PDF
let printAt=-999;const CV_PDF='assets/cv/Ines_Lobo_CV.pdf';
function drawPrinter(o){
 const t=tick-printAt,busy=t>=0&&t<70,sh=busy&&(t>>1)%2?1:0;
 if(t>=0){                                   // the page, growing out of the top slot (stays there afterwards)
  const h=Math.min(15,Math.max(0,Math.floor((t-8)/4))),x=o.x+7,y=o.y+3-h;
  if(h>0){r(x-1,y-1,15,h+1,'#000');r(x,y,13,h,'#fffdf7');for(let j=y+2;j<y+h-1;j+=2)r(x+2,j,j%4?9:6,1,'#9a948a');if(h>12)r(x+2,y+1,5,1,'#ec7a27')}
 }
 g.drawImage(o.im,o.x+sh,o.y);
 if(busy&&(t>>3)%2)r(o.x+20,o.y+13,2,2,'#6fe36f');   // blinking status light
}
function toyDraw(o){({plant:drawPlant,lamp:drawLamp,clock:drawClock,printer:drawPrinter}[o.toy]||drawArt)(o)}
function toy(id){
 if(id==='clock'){mins+=5;tickAt=tick}
 if(id==='printer'&&tick-printAt>70){printAt=tick;setTimeout(()=>note(`CV printed. <a href="${asset(CV_PDF)}" target="_blank" rel="noopener">Open the PDF ↗</a>`),1200)}
 if(id==='art')['art1','art2','art3'].forEach((k,i)=>swing[k]=tick+i*5);   // a little one after the other
 if(id==='lamp'){lampOn=!lampOn;if(lampOn)flickerAt=tick}
 if(id==='plant'&&PLANT){if(leaves.length<8)leaves.push({x:PLANT.x+6+Math.random()*20,y:PLANT.y+8+Math.random()*20,floor:PLANT.y+PLANT.im.height-2+Math.random()*6,p:Math.random()*60,rest:0})}
}

/* ---------- CAMERA (phones: zoomed-in room that follows Inês) ---------- */
let Z=1,mobile=false,viewW=W,cam=0,camGoal=0,manualAt=0;
const clampCam=x=>Math.max(0,Math.min(W-viewW,x));
function layout(){
 const sw=stage.clientWidth,fit=sw/W;
 mobile=fit<1.2;document.body.classList.toggle('mobile',mobile);
 if(mobile){Z=2;world.style.width=W*Z+'px';world.style.height=H*Z+'px'}
 else{Z=fit;world.style.width='';world.style.height='';world.style.transform=''}
 viewW=Math.min(W,sw/Z);cam=camGoal=clampCam(P.x-viewW/2);
}
function camera(){
 if(!mobile)return;
 const following=!manualAt||P.moving;   // the view stays where you dragged it until Inês moves again
 if(following){manualAt=0;camGoal=clampCam(P.x-viewW/2)}
 cam=drag&&drag.pan||reduce?camGoal:cam+(camGoal-cam)*.15;
 world.style.transform=`translateX(${-Math.round(cam*Z)}px)`;
 $('panL').hidden=camGoal<1;$('panR').hidden=camGoal>W-viewW-1;
}
const panBy=f=>{camGoal=clampCam(camGoal+viewW*f);manualAt=Date.now()};
$('panL').onclick=()=>panBy(-.6);$('panR').onclick=()=>panBy(.6);

/* drag sideways to look around; vertical swipes still scroll the page */
let drag=null,dragged=false;
stage.addEventListener('pointerdown',e=>{if(!mobile||e.button>0||e.target.classList.contains('pan'))return;drag={x:e.clientX,y:e.clientY,cam:camGoal,pan:false};dragged=false});
stage.addEventListener('pointermove',e=>{
 if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.pan){if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){drag.pan=dragged=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}}else if(Math.abs(dy)>8){drag=null;return}}
 if(drag.pan){camGoal=clampCam(drag.cam-dx/Z);manualAt=Date.now()}});
['pointerup','pointercancel'].forEach(t=>stage.addEventListener(t,()=>{drag=null}));
stage.addEventListener('click',e=>{if(dragged){e.stopPropagation();e.preventDefault();dragged=false}},true);

/* tap / click the floor to walk there */
cv.addEventListener('click',e=>{
 const rc=cv.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*W,y=(e.clientY-rc.top)/rc.height*H;
 if(y<108)return;P.target={x:Math.max(12,Math.min(W-12,x)),y:Math.max(118,Math.min(H-7,y))};P.stuck=0;P.last=1e9});

/* shortcut strip under the room (phones) */
const strip=$('strip');
strip.innerHTML=order.map(id=>`<button data-go="${id}">${short[id]}</button>`).join('');
strip.onclick=e=>{const b=e.target.closest('[data-go]');if(b)activate(b.dataset.go)};
new ResizeObserver(layout).observe(stage);layout();

/* ---------- DIALOG ---------- */
const dlg=$('dlg'),dbody=$('dbody');
let visited=new Set();
try{visited=new Set(JSON.parse(localStorage.getItem('lab-visited')||'[]'))}catch(e){}
function save(){try{localStorage.setItem('lab-visited',JSON.stringify([...visited]))}catch(e){}}
function open(id){
 const s=S[id];if(!s)return;
 $('dt').textContent=s.t;dbody.innerHTML=s.b();dlg.scrollTop=0;
 bind();modal=true;Object.keys(keys).forEach(k=>keys[k]=false);
 if(!dlg.open)dlg.showModal();
 const was=visited.size;visited.add(id);save();count();
 if(visited.size===order.length&&was<order.length)setTimeout(()=>toast('Achievement unlocked: whole lab explored'),400);
}
function playClips(){dbody.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{})})}
function bind(){
 setTimeout(playClips,0);
 dbody.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
  dbody.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f;$('carts').innerHTML=projects.filter(p=>f==='all'||p.d===f).map(cart).join('');playClips()});
 const cm=$('copyMail');if(cm)cm.onclick=async()=>{try{await navigator.clipboard.writeText('ines.lobo@tecnico.ulisboa.pt');cm.textContent='Copied!'}catch(e){cm.textContent='Select the address above to copy'}};
}
$('dx').onclick=()=>dlg.close();
/* project media: click a picture to enlarge it; ‹ › move through a card's gallery */
dbody.addEventListener('click',e=>{
 const sh=e.target.closest('.shot');
 if(sh){$('lbimg').src=asset(sh.dataset.full);$('lb').showModal();return}
 const mb=e.target.closest('[data-m]');
 if(mb){const m=mb.closest('.cart').querySelector('.media');m.scrollBy({left:m.clientWidth*+mb.dataset.m,behavior:reduce?'auto':'smooth'})}
});
$('lbx').onclick=()=>$('lb').close();
$('lb').addEventListener('click',e=>{if(e.target.id==='lb')$('lb').close()});
dlg.addEventListener('close',()=>{modal=false;hint()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
/* ---------- HINTS ---------- */
let hi=0;document.querySelector('.talk').onclick=()=>hint(true);
function hint(force){
 const left=order.filter(i=>!visited.has(i)),say=$('say');
 if(!visited.size&&!force){say.textContent='Click anything in the room, or walk with the arrow keys.';return}
 if(!left.length){say.textContent=`All ${order.length} explored.`;return}
 if(force)hi=(hi+1)%left.length;
 say.textContent=(visited.size?`${visited.size}/${order.length} · `:'')+'Next: '+tips[left[hi%left.length]];
}
function count(){$('count').textContent=`${visited.size} / ${order.length} explored`;strip.querySelectorAll('[data-go]').forEach(b=>b.classList.toggle('done',visited.has(b.dataset.go)))}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3500)}
function note(html){const t=$('toast');t.innerHTML=html;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),9000)}

/* ---------- INPUT ---------- */
addEventListener('keydown',e=>{
 if(modal)return;
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d'].includes(k)){
  if(document.activeElement&&document.activeElement.classList.contains('hs'))document.activeElement.blur();
  keys[k]=true;e.preventDefault()}
 const ae=document.activeElement,onBtn=ae&&ae.tagName==='BUTTON',onHs=onBtn&&ae.classList.contains('hs');
 if(near&&(k==='e'&&(!onBtn||onHs)||(k==='Enter'||k===' ')&&!onBtn)){e.preventDefault();if(onHs)ae.blur();open(near.id)}
});
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=false});
addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));

count();hint();
Promise.all([BG,IDLE,RUN].map(i=>i.decode().catch(()=>{}))).then(()=>requestAnimationFrame(frame));
const h=location.hash.slice(1);if(S[h])open(h);
})();