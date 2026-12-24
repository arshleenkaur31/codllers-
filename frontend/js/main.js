document.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.tick div').forEach(d=>d.textContent='SCRIBBLES ✦ IDEAS ✦ SOLUTIONS ✦ '.repeat(12));
const menu=document.getElementById('menu'),orb=document.getElementById('orb');
function toggle(o){menu.classList.toggle('open',o);orb.setAttribute('aria-expanded',o);orb.textContent=o?'Close':'Menu'}
orb.onclick=()=>toggle(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('click',e=>{if(still||!e.target.closest('.btn,.tile,.card,#orb'))return;
['✨','🚀','💡','🎉','✨','🔴'].forEach((s,i)=>{const n=document.createElement('span');n.className='pop';n.textContent=s;n.style.left=e.clientX+'px';n.style.top=e.clientY+'px';n.style.setProperty('--x',Math.cos(i)*90+'px');n.style.setProperty('--y',Math.sin(i)*90+'px');document.body.append(n);setTimeout(()=>n.remove(),800)})});
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const F=[...document.querySelectorAll('h2,.card,.tile,.perk,details,.big')];
function fly(){if(still)return;F.forEach((el,i)=>{
const top=el.getBoundingClientRect().top;
const end=scrollY+innerHeight>=document.body.scrollHeight-300;
const p=end&&top<innerHeight?1:Math.max(0,Math.min(1,(innerHeight-top)/(innerHeight*.45))),q=(1-p)**2;
const d=i%3-1;
el.style.translate=`${(d||-1)*q*(d?60:0)}vw ${q*120}px`;
el.style.scale=1-q*(d?.2:.6);
el.style.rotate=`${d*q*14}deg`;
el.style.opacity=.1+p*.9;
})}
addEventListener('scroll',fly,{passive:true});addEventListener('resize',fly);fly();
addEventListener('scroll',()=>prog.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight||1)})`,{passive:true});
document.querySelectorAll('.btn,.tile').forEach(b=>{
b.onpointermove=e=>{if(still)return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform=`perspective(600px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`};
b.onpointerleave=()=>b.style.transform=''});
const c=document.querySelector('canvas'),g=c.getContext('2d');
let P=[],W,H,m={x:-999,y:-999};
function setup(){
W=c.width=c.clientWidth;H=c.height=c.clientHeight;
g.clearRect(0,0,W,H);g.font='900 100px Unbounded, sans-serif';
const size=Math.min(100*W*.94/g.measureText('CODLLERS').width,H*.8);
g.font=`900 ${size}px Unbounded, sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('CODLLERS',W/2,H/2);
const d=g.getImageData(0,0,W,H).data,s=W<600?3:5;P=[];
for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s)if(d[(y*W+x)*4+3]>128)P.push({tx:x,ty:y,x:still?x:Math.random()*W,y:still?y:Math.random()*H,vx:0,vy:0,c:x<W/8?'#ff1010':Math.random()<.12?'#ff1010':'#fff',s:s-1.5});
}
function draw(){
g.clearRect(0,0,W,H);
for(const p of P){
const dx=p.x-m.x,dy=p.y-m.y,q=Math.hypot(dx,dy);
if(q<80&&q>0){p.vx+=dx/q*2;p.vy+=dy/q*2}
p.vx=(p.vx+(p.tx-p.x)*.02)*.86;p.vy=(p.vy+(p.ty-p.y)*.02)*.86;p.x+=p.vx;p.y+=p.vy;
g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s)}
if(!still)requestAnimationFrame(draw)}
c.onpointermove=e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}};
c.onpointerleave=()=>m={x:-999,y:-999};
(()=>{
const L=[["a college club","a corner café","a night-shift nurse","a shy robot","a street musician","a gym buddy"],["An app","A chatbot","A game","A dashboard","A browser extension","A smart badge"],["powered by memes","that runs on one button","with a retro terminal vibe","that celebrates tiny wins","that works offline","controlled by your voice"]];
const reels=[...document.querySelectorAll('.reel span')],say=document.getElementById('say'),pull=document.getElementById('pull'),mk=document.getElementById('make'),cp=document.getElementById('copy'),term=document.getElementById('term'),rig=document.querySelector('.rig');
const r=a=>a[Math.floor(Math.random()*a.length)];
let idea='',busy=false;
function burst(el){if(still)return;const b=el.getBoundingClientRect();['</>','{ }',';','=>','#'].forEach((t,i)=>{const n=document.createElement('span');n.className='pop';n.textContent=t;n.style.left=b.left+b.width/2+'px';n.style.top=b.top+b.height/2+'px';n.style.setProperty('--x',Math.cos(i*1.3)*80+'px');n.style.setProperty('--y',Math.sin(i*1.3)*80+'px');document.body.append(n);setTimeout(()=>n.remove(),800)})}
pull.onclick=()=>{if(busy)return;busy=true;mk.hidden=cp.hidden=term.hidden=true;say.textContent='Spinning…';
const pick=L.map(r);idea=pick[1]+' for '+pick[0]+', '+pick[2]+'.';
rig.classList.add('shake');setTimeout(()=>rig.classList.remove('shake'),400);
reels.forEach((s,i)=>{const rl=s.parentNode;rl.classList.remove('stop');rl.classList.add('spin');
const t=setInterval(()=>s.textContent=r(L[i]),70);
setTimeout(()=>{clearInterval(t);s.textContent=pick[i];rl.classList.remove('spin');rl.classList.add('stop');burst(rl);
if(i===2){busy=false;say.textContent=idea;mk.hidden=false}},still?0:900+i*600)})};
mk.onclick=()=>{term.hidden=false;term.textContent='';cp.hidden=true;
const ln=['$ git init scribble','> compiling your idea...','> adding the first feature','> breaking it on purpose','> fixing it better','\u2713 solution ready. Now go build it with Codllers.'];
ln.forEach((t,i)=>setTimeout(()=>{term.textContent+=t+'\n';if(i===ln.length-1)cp.hidden=false},still?0:i*450))};
cp.onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(idea+' #Codllers'):Promise.reject()).then(()=>say.textContent='Copied! Send it to a teammate.').catch(()=>say.textContent='Copy failed. Select the idea text instead.')};
})();
(()=>{
const cv=document.getElementById('bg'),b=cv.getContext('2d'),btn=document.getElementById('bgs'),N=['Code rain','Network','Warp grid','Off'];
let M=3,w,h,drops,nodes,mx=-999,my=-999,loop=0;
const ch='01{}<>/;=()[]$#';
function init(){w=cv.width=innerWidth;h=cv.height=innerHeight;drops=Array.from({length:Math.ceil(w/18)},()=>Math.random()*h/18);nodes=Array.from({length:Math.min(90,w*h/14000|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}));b.fillStyle='#000';b.fillRect(0,0,w,h)}
function frame(t,id){if(id!==loop||M===3)return;
if(M===0){b.fillStyle='rgba(0,0,0,.12)';b.fillRect(0,0,w,h);b.font='16px monospace';
drops.forEach((d,i)=>{const x=i*18,y=d*18;b.fillStyle='#ff8a80';b.fillText(ch[Math.random()*ch.length|0],x,y);b.fillStyle='#ffffff90';b.fillText(ch[Math.random()*ch.length|0],x,y-18);
drops[i]+=Math.abs(x-mx)<90?1.6:.55;if(y>h&&Math.random()>.975)drops[i]=0})}
else if(M===1){b.fillStyle='#000';b.fillRect(0,0,w,h);b.lineWidth=1;const pts=[...nodes,{x:mx,y:my,m:1}];
nodes.forEach(n=>{n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>w)n.vx*=-1;if(n.y<0||n.y>h)n.vy*=-1});
for(let i=0;i<pts.length;i++){const p=pts[i];b.fillStyle='#fff';b.fillRect(p.x-1.5,p.y-1.5,3,3);
for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y),lim=(p.m||q.m)?190:130;
if(d<lim){b.strokeStyle=(p.m||q.m)?`rgba(255,138,128,${1-d/lim})`:`rgba(255,255,255,${(1-d/lim)*.6})`;b.beginPath();b.moveTo(p.x,p.y);b.lineTo(q.x,q.y);b.stroke()}}}}
else{b.fillStyle='#000';b.fillRect(0,0,w,h);
for(let gx=18;gx<w;gx+=36)for(let gy=18;gy<h;gy+=36){const dx=gx-mx,dy=gy-my,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/170);
const x=gx+dx/d*f*44,y=gy+dy/d*f*44+Math.sin(t/600+gx*.02)*4;
b.fillStyle=f>.05?`rgba(255,138,128,${.4+f*.6})`:'#ffffff80';b.beginPath();b.arc(x,y,1.5+f*3.5,0,7);b.fill()}}
requestAnimationFrame(x=>frame(x,id))}
function start(){loop++;init();btn.textContent='Background: '+N[M]+' \u25B8';if(M===3){b.clearRect(0,0,w,h);return}requestAnimationFrame(x=>frame(x,loop))}
btn.onclick=()=>{M=(M+1)%4;start()};
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;start()}});
start();
})();
document.querySelectorAll('.perk').forEach(p=>p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')}));
const api=async(url,body)=>{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Something went wrong. Please try again.');return d};
document.getElementById('nl').onsubmit=async e=>{e.preventDefault();const m=document.getElementById('nlm'),f=e.target;m.textContent='Sending...';try{const d=await api('/api/newsletter',Object.fromEntries(new FormData(f)));m.textContent=d.message;f.reset()}catch(x){m.textContent=x.message}};
document.querySelectorAll('a[href="#nl"]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>document.querySelector('#nl input').focus({preventScroll:true}),700)));
const dlg=document.getElementById('hello'),hm=document.getElementById('hm');
document.getElementById('sayhi').onclick=e=>{e.preventDefault();hm.textContent='';dlg.showModal()};
document.getElementById('hx').onclick=()=>dlg.close();
document.getElementById('helloform').onsubmit=async e=>{e.preventDefault();const f=e.target;hm.textContent='Sending...';try{const d=await api('/api/contact',Object.fromEntries(new FormData(f)));hm.textContent=d.message;f.reset()}catch(x){hm.textContent=x.message}};
fetch('/api/faq').then(r=>r.ok?r.json():Promise.reject()).then(list=>{if(!Array.isArray(list)||!list.length)return;const box=document.getElementById('faqlist');box.textContent='';list.forEach(q=>{const d=document.createElement('details'),m=document.createElement('summary'),p=document.createElement('p');m.textContent=q.q;p.textContent=q.a;d.append(m,p);box.append(d)})}).catch(()=>{});
document.fonts.load('900 100px Unbounded').catch(()=>{}).then(()=>{setup();draw();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;setup();if(still)draw()}})});
