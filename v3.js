/* V3 layer: loads after v2.js, reuses its globals. Original music = assets/Lovesong_MP3_160K_.mp3 */
const BF=[{c:'#f08aa0',w:1,l:.9},{c:'#ffd98a',w:1.15,l:1,g:1},{c:'#f3a45a',w:1.3,l:.8},{c:'#cfe3ff',w:.8,l:1.3,t:1},{c:'#9a7ae0',w:1,l:1},{c:'#7fd6c8',w:.75,l:.8},{c:'#8ccf9a',w:1,l:1.1,t:1},{c:'rainbow',w:1.2,l:1.2,g:1}],TOT3=23;
drawBf=function(b){const C=BF[b.k]||{c:b.c,w:1,l:1},c=C.c=='rainbow'?`hsl(${performance.now()/8%360},85%,70%)`:C.c;cx.save();if(b.k>=0){cx.shadowBlur=C.g?16:9;cx.shadowColor=c}
cx.translate(b.x,b.y);cx.rotate(b.th+Math.PI/2);const f=Math.abs(Math.sin(b.ph))*.9+.1,s=b.s,w=C.w,L=C.l;cx.fillStyle=c;cx.globalAlpha=b.a;
for(const d of[-1,1]){cx.beginPath();cx.ellipse(d*s*.55*f*w,-s*.3,s*.6*f*w,s*.9*L,d*.4,0,7);cx.fill();cx.beginPath();cx.ellipse(d*s*.4*f*w,s*.55,s*.4*f*w,s*.55*L,-d*.4,0,7);cx.fill();cx.fillStyle='#ffffff66';cx.beginPath();cx.arc(d*s*.6*f*w,-s*.4,s*.14,0,7);cx.fill();cx.fillStyle=c}
if(C.t){cx.strokeStyle=c;cx.lineWidth=1;cx.beginPath();cx.moveTo(0,s*.8);cx.quadraticCurveTo(s*.6,s*1.6,0,s*2.4);cx.stroke()}
cx.fillStyle='#3a2230';cx.fillRect(-s*.06,-s*.7,s*.12,s*1.5);cx.restore()};
/* 8th butterfly (rainbow) + shy butterfly hiding */
const sp0=spawnBf;spawnBf=function(x,y){sp0(x,y);if(spawnBf.r){bfs[bfs.length-1].k=7;spawnBf.r=0}};
const sb=stepBf;stepBf=function(b,t,dt,e){if(b.hide>t)return 1;if(b.hide){b.hide=0}return sb(b,t,dt,e)};
const fp=g=>{const r=g.getBoundingClientRect();return loc(r.x+r.width/2,r.y+r.height*.3)};
const ob=onBf;onBf=function(b){
if(b.k==5){if(!cool('b5'))return;chime();disc('b5');const p=fp(SP[(Math.random()*SP.length)|0]);b.fol=0;go(b,[p.x,p.y],()=>{b.hide=performance.now()+4500;b.a=0;toast('أنا مكسوفة… بستخبّى ورا الورد.')});return}
if(b.k==7){if(!cool('b7'))return;chime(1,5);disc('b7');go(b,P2(200,350),()=>{if(rbOn)$('#rbHit').dispatchEvent(new MouseEvent('click'));else toast('أنا بستنّى الشمس عشان قوس القزح يظهر.')});return}
ob(b)};
/* flowers 7 and 8 */
const rest=fls.filter(g=>!SP.includes(g));[rest[Math.floor(rest.length*.3)],rest[Math.floor(rest.length*.7)]].forEach((g,i)=>{const n=6+i;SP[n]=g;const h=g.querySelector('.hd').parentNode;el('circle',{r:26,fill:'transparent'},h);el('circle',{cy:-20,r:1.6,fill:'#fff3c0',class:'tw'},h);g.classList.add('sf');g.onclick=()=>onFl(n)});
const of=onFl;onFl=function(n){if(n<6){of(n);if(n==1&&cool('z',2500)){const p=fp(SP[1]);focus(p.x,p.y,2.6)}return}
if(!cool('f'+n,900))return;chime();disc('f'+n);const p=fp(SP[n]);
if(n==6){for(let i=0;i<5;i++)setTimeout(()=>{if(bfs.length<26)spawnBf(p.x,p.y)},i*260);burst(p.x,p.y,'#ffd98a',24,1.4,1600);toast('الورد دي كانت مخبّية فراشات.')}else rain(!R3)};
/* rain */
let R3=0,rl=0,rt=0,nr=0;const dp=Array.from({length:R?40:110},()=>({x:rnd(0,1),y:rnd(0,1),v:rnd(.6,1.1)}));
const cl=el('g',{opacity:0},$('#art'),'pointer-events:none');[[90,70,70,16],[200,52,90,18],[310,75,70,15]].forEach(([x,y,a,b])=>el('ellipse',{cx:x,cy:y,rx:a,ry:b,fill:'#46566a'},cl));
$('#world').insertAdjacentHTML('beforeend','<div id="gl" style="background:#2b3d52;opacity:0;pointer-events:none;mix-blend-mode:multiply"></div>');
st.insertAdjacentHTML('beforeend','<button id="rainBtn" class="b" aria-label="مطر"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 14a4 4 0 010-8 5 5 0 019.5 1A3.5 3.5 0 0117 14zM8 17l-1 3M12 17l-1 3M16 17l-1 3"/></svg></button><button id="musicBtn" class="b" aria-label="الموسيقى"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="16" r="2.2"/><path class="x" d="M3 3l18 18"/></svg></button>');
document.head.insertAdjacentHTML('beforeend','<style>#rainBtn{bottom:24px;left:50%;margin-left:-82px}body.fin #rainBtn{visibility:hidden}#rainBtn.on{background:#3a5a7acc}#musicBtn{top:20px;right:76px}#musicBtn .x{opacity:0}#musicBtn.off .x{opacity:1}#sunG{cursor:pointer}</style>');
function rain(on){if(!!on==!!R3)return;R3=on?1:0;$('#rainBtn').classList.toggle('on',!!on);clearTimeout(rt);
if(on){disc('rain');chime(.6,2);toast('الغيم بيتجمّع… استنّي.');rt=setTimeout(()=>rain(0),30000)}
else if(T>.6){if(!rbOn){rbOn=1;rainbow()}setTimeout(()=>toast('وبعد المطر… ظهر قوس قزح.'),1500)}else toast('الشمس هتطلّع قوس قزح بعد المطر.')}
$('#rainBtn').onclick=()=>rain(!R3);
const dr0=draw,gl=$('#gl');draw=function(t,dt){dr0(t,dt);rl+=(R3-rl)*Math.min(1,dt/1800);gl.style.opacity=rl*.55;cl.setAttribute('opacity',rl);cl.setAttribute('transform',`translate(0 ${(rl-1)*70})`);
if(rl>.02){cx.strokeStyle='#cfe8ff';cx.lineWidth=1;cx.globalAlpha=.45*rl;cx.beginPath();for(const d of dp){d.y+=d.v*dt/650;if(d.y>1){d.y=-.05;d.x=rnd(0,1)}const x=d.x*W,y=d.y*H;cx.moveTo(x,y);cx.lineTo(x-3,y+14*S/1.5)}cx.stroke();cx.globalAlpha=1}
if(rl>.5&&t>nr){nr=t+280;const q=Math.random()<.5;const w=el('ellipse',{cx:q?92+rnd(-30,30):200+rnd(-45,45),cy:q?652+rnd(-5,5):704+rnd(-9,9),rx:6,ry:2,class:'rp'},$('#art'));setTimeout(()=>w.remove(),2300)}};
/* sun + moon taps (reversible) */
const sunC=$('#sunG').querySelectorAll('circle');sunC[0].style.pointerEvents='none';$('#sunG').style.pointerEvents='none';
setInterval(()=>{sunC[1].style.pointerEvents=T>.25?'visiblePainted':'none'},300);sunC[1].onclick=()=>$('#sunBtn').click();
const osb=$('#sunBtn').onclick;$('#sunBtn').onclick=e=>{osb(e);if(tg){disc('sun');setTimeout(()=>{if(tg)toast('الشروق صحّى الورد.')},2500)}};
function shoot(){const p=P2(rnd(30,160),rnd(30,140));for(let i=0;i<14;i++)setTimeout(()=>pts.push({x:p[0],y:p[1],vx:6*S/1.5,vy:3*S/1.5,g:0,l:520,r:1.8,c:'#fff4d0'}),i*22)}
const om3=$('#moon').onclick;$('#moon').onclick=e=>{if(tg&&T<.7){$('#sunBtn').click();return}om3(e);if(T<=.3){shoot();setTimeout(shoot,500)}};
/* music toggle + errors + lifecycle */
const mb=$('#musicBtn');mb.onclick=()=>{const on=!au.paused&&au.volume>.01&&!mb.classList.contains('off');mb.classList.toggle('off',on);if(on)fade(0);else au.play().then(()=>fade(vol.m||.55)).catch(()=>toast('تعذّر تشغيل الموسيقى'))};
au.addEventListener('error',()=>toast('تعذّر تحميل ملف الموسيقى (كود '+(au.error?au.error.code:'?')+')'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(B.classList.contains('open')&&!mb.classList.contains('off'))au.play().catch(()=>{})});
/* story + progress + hidden scene */
const oe3=$('#enter').onclick;$('#enter').onclick=e=>{oe3(e);setTimeout(()=>{kc=7;spawnBf.r=1;const q=P2(200,430);spawnBf(q[0],q[1])},6000);setTimeout(()=>toast('أول فراشة وصلت… أهلاً بيكي في الجنينة.'),10500)};
prog=function(){const n=[...D].filter(x=>x!='all'&&x!='scene').length;$('#prog b').style.width=Math.min(100,n/TOT3*100)+'%';$('#prog span').textContent=n.toLocaleString('ar-EG')+'/'+TOT3.toLocaleString('ar-EG')};
const dc=disc;disc=function(id){const had=D.has('all');dc(id);if(!had&&D.has('all')){let s=0;try{s=localStorage.getItem('hm_scene');localStorage.setItem('hm_scene',1)}catch(e){}if(!s)setTimeout(()=>{const q=P2(200,380);burst(q[0],q[1],'#ffd98a',90,2.4,2800);for(let i=0;i<8;i++)setTimeout(()=>{if(bfs.length<26)spawnBf(q[0],q[1])},i*250);toast('هاجر… جميلة ومميزة كلوحة أثرية.')},4200)}};
prog();
