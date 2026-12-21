const {chromium}=require('playwright');const fs=require('fs');
const I='file:///home/user/haybalegames/images/';
function motes(n,seed,x0,x1){let s=seed,r=()=>((s=(s*16807)%2147483647)/2147483647);let h='';
 for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=r()*560+20,z=1.5+r()*3.5,o=.45+r()*.5;
  h+=`<i style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;opacity:${o.toFixed(2)}"></i>`;}return h;}
const panel=(cls,bg,pos,label,col,cast)=>`<div class="pan ${cls}"><img class="bg" src="${I}${bg}" style="object-position:${pos}"><div class="grade"></div><div class="rays"></div><div class="shade"></div>
<div class="cast">${cast.map(([f,h])=>`<div><img src="${I}cast/${f}" style="height:${h}px"></div>`).join('')}</div>
<span class="lab" style="background:${col}">${label}</span></div>`;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&display=swap">
<style>
body{margin:0;width:1200px;height:630px;overflow:hidden}
.c{position:relative;width:1200px;height:630px;overflow:hidden;background:#4a2a18}
.pan{position:absolute;top:0;bottom:0;overflow:hidden}
.l{left:0;width:660px;clip-path:polygon(0 0,100% 0,calc(100% - 120px) 100%,0 100%)}
.r{right:0;width:660px;clip-path:polygon(120px 0,100% 0,100% 100%,0 100%)}
.bg{position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);object-fit:cover;filter:blur(1.6px) saturate(1.18) contrast(1.05)}
.grade{position:absolute;inset:0;background:radial-gradient(ellipse 70% 80% at 80% 0%,rgba(255,236,170,.8),rgba(255,200,110,.25) 40%,transparent 70%),linear-gradient(rgba(255,150,70,.18),rgba(255,150,70,.18));mix-blend-mode:soft-light}
.rays{position:absolute;inset:0;background:repeating-linear-gradient(118deg,rgba(255,235,180,0) 0 70px,rgba(255,235,180,.16) 70px 110px,rgba(255,235,180,0) 110px 190px);-webkit-mask:radial-gradient(ellipse 80% 90% at 80% 0%,#000,transparent 75%);mix-blend-mode:screen;filter:blur(8px)}
.shade{position:absolute;inset:0;background:linear-gradient(rgba(20,10,20,.5),rgba(20,10,20,.12) 40%,rgba(20,10,20,.12) 60%,rgba(20,8,4,.55)),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(10,4,10,.4))}
.cast{position:absolute;bottom:12px;display:flex;align-items:flex-end;z-index:2}
.l .cast{left:14px}.r .cast{right:14px}
.cast div{position:relative;margin-left:-26px}.cast div:first-child{margin-left:0}
.cast div::after{content:"";position:absolute;left:12%;right:12%;bottom:-6px;height:22px;border-radius:50%;background:rgba(25,10,2,.55);filter:blur(6px);z-index:-1}
.cast img{display:block;filter:drop-shadow(-2px -2px 0 rgba(255,220,150,.4)) drop-shadow(0 0 10px rgba(255,190,100,.22)) brightness(1.05)}
.lab{position:absolute;top:150px;z-index:3;font:600 26px Fredoka,sans-serif;padding:7px 18px;border-radius:999px;border:3px solid #4a2a18;box-shadow:0 4px 0 #4a2a18;color:#2b1a10}
.l .lab{left:34px}.r .lab{left:150px}
h1{position:absolute;left:0;right:0;top:26px;margin:0;text-align:center;z-index:5;font:700 96px/1 Fredoka,sans-serif;color:#fff4cf;-webkit-text-stroke:14px #4a2a18;paint-order:stroke fill;text-shadow:0 8px 0 rgba(30,15,5,.45)}
.seam{position:absolute;top:0;bottom:0;left:540px;width:120px;z-index:1;background:linear-gradient(to bottom right,transparent calc(50% - 4px),#4a2a18 calc(50% - 4px),#4a2a18 calc(50% + 4px),transparent calc(50% + 4px))}
.motes{position:absolute;inset:0;z-index:4}
.motes i{position:absolute;border-radius:50%;background:radial-gradient(circle,#fffbe6 0,#ffe7a6 45%,rgba(255,220,140,0) 72%);box-shadow:0 0 6px 2px rgba(255,225,150,.35)}
</style></head><body><div class="c">
${panel('l','test/town-dusk.jpg','100% 40%','Homegrown Diner','#ffb627',[['remake/bea.png',235],['remake/cal.png',268],['remake/june.png',250],['remake/mayor.png',240]])}
${panel('r','slop/town-night.jpg','45% 45%','Slop to Farm','#ff5fa2',[['slop/clover.png',245],['slop/bella.png',330],['slop/sal.png',335],['slop/bandit.png',250]])}
<div class="seam"></div><h1>Haybale Games</h1><div class="motes">${motes(34,11,0,1200)}</div>
</div></body></html>`;
fs.writeFileSync('/tmp/card/split.html',html);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto('file:///tmp/card/split.html');await p.waitForTimeout(1500);
await p.screenshot({path:'/tmp/card/share-split.jpg',type:'jpeg',quality:88});await b.close();})();
