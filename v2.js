/* V2 interactive layer. Loaded after index.html's inline script; shares its globals (T, tg, bfs, pts, burst, P2, toast...). */
const st=$('#stage'),wd=$('#world'),cam={x:0,y:0,k:1},PT={},TOT=19,vol={m:.55,a:.35,c:.5};
let drag=0,ptr=null,lt=0,d0=1,k0=1,kc=0,AC,GA,GC;const CD={},D=new Set();
try{JSON.parse(localStorage.getItem('hm')||'[]').forEach(x=>D.add(x))}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>
#stage{touch-action:none}#world{transform-origin:50% 50%}#flower{pointer-events:auto!important}
#flower .halo{animation:pu 2.4s ease-in-out infinite}#flower.bloom .halo{animation:none}
#sunBtn .m,body.dy #sunBtn .s{display:none}body.dy #sunBtn .m{display:block}
.rp{fill:none;stroke:#cfe8ff;stroke-width:1.4;opacity:.9;transform-box:fill-box;transform-origin:center;animation:rpl 2.2s ease-out forwards}
@keyframes rpl{to{transform:scale(7);opacity:0}}
#fl{transition:filter 1s}#fl.gl{filter:drop-shadow(0 0 5px #ffe9a8)}
#rb.hot{filter:drop-shadow(0 0 8px #fff8)}#rb.hot path{opacity:.95}.rbl #pool{opacity:1}
.sf{cursor:pointer;transition:opacity 2.5s}
.kb{animation:kb 2.4s ease-in-out infinite alternate}@keyframes kb{to{transform:translateY(-6px)}}
.lid{transform-box:fill-box;transform-origin:left bottom;transition:transform 1s}.open .lid{transform:rotate(-38deg)}
#endBtn{bottom:24px;left:50%;margin-left:38px;visibility:hidden}body.bl #endBtn{visibility:visible}
#home{right:24px;bottom:24px;visibility:hidden}#home.on,body.fin #home{visibility:visible}
#prog{position:absolute;z-index:45;top:34px;left:24px;font:700 12px Amiri,serif;direction:ltr;text-align:center;opacity:0;transition:opacity 3s;pointer-events:none}
body.ui #prog{opacity:.8}body.fin #prog{opacity:0}
#prog u{display:block;width:44px;height:2px;background:#d9b25f44;margin-bottom:3px;text-decoration:none}
#prog b{display:block;height:100%;background:var(--gold);width:0;transition:width 1s}
#ap{position:absolute;z-index:46;top:76px;right:16px;width:150px;padding:12px;background:#1a0c10ee;border:1px solid var(--gold);display:none;font:700 14px Amiri,serif}
#ap.on{display:grid;gap:8px}#ap input{width:100%;accent-color:#d9b25f}
</style>`);
st.insertAdjacentHTML('beforeend',`<button id="endBtn" class="b" aria-label="النهاية"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg></button>
<button id="home" class="b" aria-label="العودة للوحة كاملة"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
<div id="prog"><u><b></b></u><span></span></div>
<div id="ap"><label id="lm" hidden>موسيقى<input id="vm" type="range" min="0" max="1" step=".05" value=".55"></label><label>طبيعة<input id="va" type="range" min="0" max="1" step=".05" value=".35"></label><label>رنين<input id="vc" type="range" min="0" max="1" step=".05" value=".5"></label></div>`);
$('#sunBtn svg').classList.add('s');
$('#sunBtn').insertAdjacentHTML('beforeend','<svg class="m" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>');
/* discovery (saved in localStorage) */
function prog(){const n=[...D].filter(x=>x!='all').length;$('#prog b').style.width=n/TOT*100+'%';$('#prog span').textContent=n.toLocaleString('ar-EG')+'/'+TOT.toLocaleString('ar-EG')}
function disc(id){if(D.has(id))return;D.add(id);try{localStorage.setItem('hm',JSON.stringify([...D]))}catch(e){}prog();
if(!D.has('all')&&[...D].length>=10){D.add('all');setTimeout(()=>toast('اتفتحلك سرّ: كل حاجة هنا اتعملت عشانك.'),2600)}}
const cool=(k,ms=700)=>{const n=performance.now();if(CD[k]>n)return 0;CD[k]=n+ms;return 1};
/* audio: independent volumes; ambience + chimes are generated, music is assets/piano.mp3 */
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume();GC=AC.createGain();GC.gain.value=vol.c;GC.connect(AC.destination);GA=AC.createGain();GA.gain.value=vol.a;GA.connect(AC.destination);
const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
[['lowpass',420,.5,.2],['bandpass',2600,.7,.09]].forEach(([t,f,q,g])=>{const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const fl=AC.createBiquadFilter();fl.type=t;fl.frequency.value=f;fl.Q.value=q;const gn=AC.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(GA);s.start();
if(t=='lowpass'){const o=AC.createOscillator(),og=AC.createGain();o.frequency.value=.12;og.gain.value=.12;o.connect(og);og.connect(gn.gain);o.start()}})}catch(e){}}
function chime(v=1,n){if(!AC)return;const f=[523.25,587.33,659.25,783.99,880,1046.5][n??Math.floor(Math.random()*6)],t=AC.currentTime;
for(const[m,g]of[[1,.22],[2.01,.07]]){const o=AC.createOscillator(),e=AC.createGain();o.frequency.value=f*m;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*v,t+.01);e.gain.exponentialRampToValueAtTime(.0005,t+2);o.connect(e);e.connect(GC);o.start(t);o.stop(t+2.1)}}
const oe=$('#enter').onclick;$('#enter').onclick=e=>{initAudio();oe(e)};
$('#snd').hidden=false;au.addEventListener('loadedmetadata',()=>{$('#lm').hidden=false},{once:true});
$('#snd').onclick=()=>$('#ap').classList.toggle('on');
const sl=(id,f)=>$(id).oninput=e=>f(+e.target.value);
sl('#vm',v=>{vol.m=v;if(v&&au.paused)au.play().catch(()=>{});fade(v)});sl('#va',v=>{vol.a=v;if(GA)GA.gain.value=v});sl('#vc',v=>{vol.c=v;if(GC)GC.gain.value=v});
/* camera: pinch, drag, wheel, double-tap, reset */
const loc=(X,Y)=>{const r=st.getBoundingClientRect();return{x:W/2+(X-r.left-W/2-cam.x)/cam.k,y:H/2+(Y-r.top-H/2-cam.y)/cam.k}};
const sv=p=>[(p.x-OX)/S,(p.y-OY)/S];
function setCam(x,y,k,sm){cam.k=Math.min(3.2,Math.max(1,k));const a=(cam.k-1)*W/2,b=(cam.k-1)*H/2;cam.x=Math.min(a,Math.max(-a,x));cam.y=Math.min(b,Math.max(-b,y));
wd.style.transition=sm?'transform 1.4s cubic-bezier(.4,0,.2,1)':'none';wd.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.k})`;$('#home').classList.toggle('on',cam.k>1.01)}
const focus=(x,y,k)=>setCam(-k*(x-W/2),-k*(y-H/2),k,1);
st.addEventListener('pointerdown',e=>{if(e.target.closest('button,#ap,#jr,#msg'))return;if(!Object.keys(PT).length)drag=0;PT[e.pointerId]={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY};
if(Object.keys(PT).length==2){const[a,b]=Object.values(PT);d0=Math.hypot(a.x-b.x,a.y-b.y)||1;k0=cam.k}});
st.addEventListener('pointermove',e=>{ptr=loc(e.clientX,e.clientY);const p=PT[e.pointerId];if(!p)return;
if(Object.keys(PT).length==2){p.x=e.clientX;p.y=e.clientY;const[a,b]=Object.values(PT);drag=1;setCam(cam.x,cam.y,k0*Math.hypot(a.x-b.x,a.y-b.y)/d0)}
else if(cam.k>1){if(Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>8){drag=1;setCam(cam.x+e.clientX-p.x,cam.y+e.clientY-p.y,cam.k)}p.x=e.clientX;p.y=e.clientY}});
st.addEventListener('pointerup',e=>{const p=PT[e.pointerId];delete PT[e.pointerId];
if(p&&!Object.keys(PT).length&&!drag&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)<8){const n=performance.now();if(n-lt<320){const q=loc(e.clientX,e.clientY);cam.k>1.2?setCam(0,0,1,1):focus(q.x,q.y,2.4);lt=0}else lt=n}});
st.addEventListener('pointercancel',e=>{delete PT[e.pointerId]});
st.addEventListener('wheel',e=>{e.preventDefault();setCam(cam.x,cam.y,cam.k*(e.deltaY<0?1.15:.87))},{passive:false});
$('#home').onclick=()=>{setCam(0,0,1,1);gather=0;$('#warm').style.opacity=0;B.classList.remove('fin')};
/* butterflies: 7 personalities */
spawnBf=function(x,y){const k=kc<7?kc++:-1,b={x,y,th:rnd(0,6.28),ph:rnd(0,6),a:0,c:BC[bfs.length%5],s:rnd(9,15)*S/1.5,o:rnd(0,6.28),rad:rnd(50,110)*S/1.5,k};
if(k==4&&!D.has('b4')){const q=P2(122,716);b.x=q[0];b.y=q[1];b.hid=1}bfs.push(b)};
function stepBf(b,t,dt,e){let sp=0;
if(b.dead){bfs.splice(bfs.indexOf(b),1);return 1}
if(b.hid){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t/350));cx.fillStyle='#fff3c0';cx.beginPath();cx.arc(b.x,b.y,2.4,0,7);cx.fill();cx.globalAlpha=1;return 1}
b.ph+=dt*.02;
if(b.arc){const u=b.arc.u+=dt/4200,r=152+b.arc.d;if(u>1){b.dead=1;return 1}const q=P2(200-r*Math.cos(u*Math.PI),500-r*Math.sin(u*Math.PI));b.x=q[0];b.y=q[1];b.th=Math.atan2(-Math.cos(u*Math.PI),Math.sin(u*Math.PI))}
else if(b.tgt){const dx=b.tgt.x-b.x,dy=b.tgt.y-b.y;b.th=Math.atan2(dy,dx);if(Math.hypot(dx,dy)<14*S){const c=b.tgt.cb;b.tgt=0;c&&c();return 1}sp=2.4}
else if(b.spin>0){b.spin-=dt;b.th+=dt*.012;sp=1.2}
else if(b.fol>0&&ptr){b.fol-=dt;const dx=ptr.x-b.x,dy=ptr.y-b.y;b.th=Math.atan2(dy,dx);sp=Math.hypot(dx,dy)>40*S?2.2:.2}
else return 0;
if(sp){b.x+=Math.cos(b.th)*sp*S*dt/16;b.y+=Math.sin(b.th)*sp*S*dt/16}
b.a=Math.min(1,b.a+dt/600);drawBf(b);return 1}
const go=(b,q,cb)=>{b.tgt={x:q[0],y:q[1],cb}};
function petals(x,y,n){for(let i=0;i<n;i++)pts.push({x,y,vx:rnd(-1.4,1.4),vy:rnd(-2.2,-.4),g:.02,l:rnd(3500,6000),r:rnd(2.5,4.5),c:['#f2b8c6','#e58aa4','#f8d9e0'][i%3],pet:1})}
function onBf(b){if(!cool('b'+b.k))return;chime();disc('b'+b.k);const k=b.k;
if(k==0)go(b,P2(200,430),()=>toast('إنتِ أحلى حاجة في اللوحة دي.'));
else if(k==1){burst(b.x,b.y,'#ffd98a',60,2,2200);petals(b.x,b.y,14)}
else if(k==2){b.spin=1400;toast('أنا فراشة جادة جدًا… بس بدوخ لما بتبصّي عليّا.')}
else if(k==3){const m=P2(290,170);go(b,m,()=>{burst(m[0],m[1],'#fff4d0',50,1.8,2400);toast('أتمنى كل يوم يعدّي عليكي يبقى أحلى من اللي قبله.')})}
else if(k==4){b.th=-1.2;toast('لقيتيني! كنت مستخبية ورا الورد.')}
else if(k==5)[0,2,4,3].forEach((n,i)=>setTimeout(()=>chime(1,n),i*180));
else if(k==6){b.fol=5000;toast('تعالي… هاجي معاكي شوية.')}}
function revealHidden(){const f=SP[4];f.style.opacity=1;f.style.pointerEvents='';setTimeout(()=>chime(.8,5),700)}
st.addEventListener('click',e=>{if(e.target.closest('button,#ap,#jr,#msg'))return;if(drag){drag=0;e.stopPropagation();e.preventDefault();return}
const p=loc(e.clientX,e.clientY);let h=null,dm=1e9;for(const b of bfs){if(b.k<0||(b.a<.05&&!b.hid))continue;const d=Math.hypot(b.x-p.x,b.y-p.y);if(d<Math.max(30,b.s*1.8)&&d<dm){h=b;dm=d}}
if(h){e.stopPropagation();e.preventDefault();if(h.hid){h.hid=0;h.a=.2;disc('b4');revealHidden()}onBf(h)}},true);
/* flowers: 6 of the nearest garden flowers get their own personality */
const fls=[...document.querySelectorAll('#fl>g')].slice(-36).sort((a,b)=>a.getBoundingClientRect().x-b.getBoundingClientRect().x);
const SP=[0,1,2,3,4,5].map(i=>fls[Math.round(i*(fls.length-1)/5)]);
SP.forEach((g,n)=>{const h=g.querySelector('.hd').parentNode;el('circle',{r:26,fill:'transparent'},h);el('circle',{cy:-20,r:1.6,fill:'#fff3c0',class:'tw'},h);g.classList.add('sf');g.onclick=()=>onFl(n)});
if(!D.has('b4')){SP[4].style.opacity=0;SP[4].style.pointerEvents='none'}
function onFl(n){if(!cool('f'+n,900))return;chime();disc('f'+n);const r=SP[n].getBoundingClientRect(),p=loc(r.x+r.width/2,r.y+r.height*.3),s=sv(p);
if(n==0){const h=SP[0].querySelector('.hd');h.style.transition='transform 1.4s cubic-bezier(.2,.9,.3,1.3)';h.style.transform='rotate(120deg) scale(1.7)';setTimeout(()=>h.style.transform='',3500)}
else if(n==1)toast('الورد هنا بيتفتح لما حد جميل يعدّي جنبه.');
else if(n==2)petals(p.x,p.y,26);
else if(n==3){const w=el('g',{transform:`translate(${s[0]} ${s[1]})`},$('#art'));ring(el('circle',{r:10,class:'rg'},w));setTimeout(()=>w.remove(),2600);burst(p.x,p.y,'#e8d3ff',30,1.4,2000)}
else if(n==4)showKey(s[0],s[1]);
else if(n==5){const m=P2(290,170);for(let i=0;i<16;i++)setTimeout(()=>pts.push({x:p.x,y:p.y,vx:(m[0]-p.x)/80,vy:(m[1]-p.y)/80,g:0,l:1300,r:1.8,c:'#ffe9a8'}),i*70);toast('اتمنّي… السما سامعاكي.')}}
function showKey(x,y){if(D.has('key')||$('#key'))return;const g=el('g',{id:'key',transform:`translate(${x} ${y-34})`},$('#art'),'cursor:pointer'),k=el('g',{class:'kb'},g);
el('circle',{r:6,fill:'none',stroke:'#f3c64f','stroke-width':2.4},k);el('path',{d:'M6 0H22M16 0V6M21 0V5',stroke:'#f3c64f','stroke-width':2.4,fill:'none'},k);el('circle',{r:26,fill:'transparent'},g);
g.onclick=()=>{if(!cool('key',800))return;g.remove();disc('key');showChest();chime(1,5);toast('مفتاح دهبي… يا ترى بيفتح إيه؟')}}
function showChest(){if($('#chest'))return;const g=el('g',{id:'chest',transform:'translate(318 655)'},$('#art'),'cursor:pointer');
el('rect',{x:-16,width:32,height:20,rx:2,fill:'#5a0f26',stroke:'#d9b25f','stroke-width':1.4},g);el('path',{d:'M-16 0Q0-18 16 0Z',fill:'#6e1832',stroke:'#d9b25f','stroke-width':1.4,class:'lid'},g);
el('rect',{x:-3,y:5,width:6,height:7,fill:'#f3c64f'},g);el('rect',{x:-22,y:-22,width:44,height:46,fill:'transparent'},g);
g.onclick=()=>{if(!cool('ch',1500))return;g.classList.add('open');disc('chest');chime(1,4);const q=P2(318,650);burst(q[0],q[1],'#ffd98a',80,2.4,2600);toast('السر اللي جوّه الصندوق: إنتِ أثمن حاجة في اللوحة دي.')}}
/* sky: fully reversible */
$('#sunBtn').onclick=()=>{tg=tg?0:1;B.classList.toggle('dy',!!tg);$('#art').classList.toggle('day',!!tg);chime(.6,1)};
setInterval(()=>{if(rbOn&&T<.6){rbOn=0;$('#rb').classList.remove('draw','hot');$('#art').classList.remove('rbw')}},400);
const om=$('#moon').onclick;$('#moon').onclick=e=>{om(e);if(T<=.3){chime(.8,3);disc('moon')}};
/* rainbow + fountain */
el('path',{id:'rbHit',d:'M48 500A152 152 0 0 1 352 500',stroke:'transparent','stroke-width':44,fill:'none'},$('#art'),'pointer-events:stroke;cursor:pointer');
$('#art').insertBefore($('#rbHit'),$('#rb').nextSibling);
$('#rbHit').onclick=()=>{if(!rbOn||!cool('rb',3000))return;chime();disc('rainbow');$('#rb').classList.add('hot');$('#art').classList.add('rbl');setTimeout(()=>{$('#rb').classList.remove('hot');$('#art').classList.remove('rbl')},4500);
for(let i=0;i<5;i++)setTimeout(()=>{spawnBf(0,0);const b=bfs[bfs.length-1];b.k=-1;b.arc={u:0,d:rnd(-14,14)};b.a=1},i*350);
for(let i=0;i<40;i++)setTimeout(()=>{const u=i/40,q=P2(200-152*Math.cos(u*Math.PI),500-152*Math.sin(u*Math.PI));pts.push({x:q[0],y:q[1],vx:0,vy:-.2,g:0,l:1600,r:1.8,c:'#ffd98a'})},i*60);
toast('حتى قوس قزح بيستنّاكي تعدّي تحته.')};
el('ellipse',{id:'fHit',cx:92,cy:630,rx:52,ry:38,fill:'transparent'},$('#art'),'cursor:pointer');
$('#fHit').onclick=()=>{if(!cool('fo',350))return;chime(.5);disc('fountain');const w=el('ellipse',{cx:92,cy:652,rx:10,ry:3,class:'rp'},$('#art'));setTimeout(()=>w.remove(),2300);
const q=P2(92,600);burst(q[0],q[1],'#cfe8ff',24,1.2,1800);const f=$('#fl');f.classList.add('gl');setTimeout(()=>f.classList.remove('gl'),1500)};
/* central flower opens/closes freely; the ending is only on the visitor's request */
$('#flower').onclick=()=>{const o=$('#flower').classList.toggle('bloom');B.classList.toggle('bl',o);if(!o)return;const q=P2(200,640);ring($('#frg'));setTimeout(()=>burst(q[0],q[1],'#ffd98a',70,2.2,2600),900);
for(let i=0;i<3;i++)setTimeout(()=>{if(bfs.length<16)spawnBf(q[0],q[1])},1200+i*400)};
finale=function(){gather=1;B.classList.add('fin');$('#warm').style.opacity=1;const q=P2(200,640);focus(q[0],q[1]-40,2.1)};
$('#endBtn').onclick=finale;
if(D.has('key')||D.has('chest'))showChest();else if(D.has('f4')){const r=SP[4].getBoundingClientRect(),s=sv(loc(r.x+r.width/2,r.y+r.height*.3));showKey(s[0],s[1])}
prog();
