/* V5: The Hidden Ballroom. Loads after v4.js. Reuses its globals; the song object `au` is never recreated, restarted or replaced. */
(function(){
const BPM=116,art=$('#art'),g=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
/* ---------- 1) the palace in the main world: a secret that "calls" ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
@keyframes pwk{0%,28%{opacity:.06}45%,72%{opacity:.95}100%{opacity:.06}}
@keyframes pwh{0%,28%{opacity:0}45%,72%{opacity:.5}100%{opacity:0}}
@keyframes psh{from{transform:translateX(-6px)}to{transform:translateX(5px)}}
@keyframes pcu{from{transform:scaleX(.5)}to{transform:scaleX(1.6)}}
@keyframes pcl{0%,100%{opacity:0}50%{opacity:.35}}
@keyframes gfl{from{opacity:.78}to{opacity:1}}
#pal{pointer-events:none;transition:opacity 3s}#art.day #pal{opacity:.35}
#pal .w{animation:pwk var(--d) ease-in-out infinite;animation-delay:var(--l)}#pal .h{animation:pwh var(--d) ease-in-out infinite;animation-delay:var(--l)}
#pal .s{animation:psh 15s ease-in-out infinite alternate;opacity:.35}#pal .u{transform-box:fill-box;transform-origin:left;animation:pcu 6s ease-in-out infinite alternate}#pal .y{animation:pcl 5s ease-in-out infinite}
#pal.lit .w{animation:none;opacity:1}#pal.lit .h{animation:none;opacity:.85}#pal.lit .y{animation:none;opacity:.5}
#art #fl,#art #vn,#art #stones{transition:transform 3.8s cubic-bezier(.45,0,.2,1),filter 1s;transform-origin:300px 372px}
#art.dive #fl,#art.dive #vn,#art.dive #stones{transform:scale(1.5)}
#hall{position:absolute;inset:0;z-index:39;background:#0b0612;opacity:0;transition:opacity 1.4s;overflow:hidden}#hall.on{opacity:1}
#hall>*{position:absolute;inset:0;width:100%;height:100%}#hall svg,#hall canvas{pointer-events:none}
#gate,#ball,#fsv,#dsv{transform-origin:50% 61%}.st #ball,.st #fsv,.st #dsv{will-change:transform}
#ball,#fsv,#dsv{transform:scale(.78);transition:transform 6s cubic-bezier(.2,.6,.2,1)}.g2 #ball,.g2 #fsv,.g2 #dsv{transform:scale(1)}
#gate{transform:scale(.55);opacity:0;transition:transform 3.4s cubic-bezier(.3,0,.2,1),opacity 1.6s}.g1 #gate{transform:scale(1);opacity:1}
.g2 #gate{transform:scale(3.6);opacity:0;transition:transform 3.6s cubic-bezier(.55,0,.8,.45),opacity 1.6s 1.8s}
.gw{animation:gfl 3.5s ease-in-out infinite alternate}
#gc,#gi,#gs,#gr{opacity:0;transition:opacity 2.4s}.ck #gc{opacity:.9}.o #gc{opacity:0}.o #gi{opacity:1}.o #gs{opacity:.9}.o #gr{opacity:.3}
#dl,#dr{transform-box:fill-box;transition:transform 4s cubic-bezier(.5,0,.2,1)}#dl{transform-origin:0 50%}#dr{transform-origin:100% 50%}.o #dl,.o #dr{transform:scaleX(.07)}
#vt{background:#2a1050;opacity:.55;transition:opacity 8s;pointer-events:none}.warm #vt{opacity:0}
#cpw{opacity:0;transition:opacity 2.8s}.dn #cpw{opacity:1}
#v5cg{opacity:.5;transition:opacity 1s}#v5cf{opacity:0;transition:opacity 1s}.fl #v5cg{opacity:1}.fl #v5cf{opacity:.2}
#bq{display:grid;place-items:start center;padding:21% 12% 0;text-align:center;font:700 clamp(20px,6vw,26px)/2 Amiri,serif;color:#f3dc9c;text-shadow:0 2px 16px #000,0 0 24px #d9b25f88;opacity:0;transition:opacity 2.6s;pointer-events:none}.q #bq{opacity:1}
#bk{bottom:26px;left:50%;transform:translateX(-50%);width:auto;height:44px;padding:0 20px 0 16px;border-radius:22px;gap:8px;grid-auto-flow:column;font:700 17px Amiri,serif;white-space:nowrap}
body.hall #msg,body.hall #toast{opacity:0!important;pointer-events:none!important}
body.hall .b:not(#bk):not(#snd):not(#musicBtn){opacity:0!important;pointer-events:none!important}
body.hall #sig,body.hall #prog{opacity:0!important}
</style>`);
const WN=[[-6,22,3,5,9,-2],[3,22,3,5,11,-6],[16.5,27,2.5,4,13,-9],[-21,29,2.5,4,8,-4]];
art.insertAdjacentHTML('beforeend',`<g id="pal" transform="translate(300 372)"><circle class="y" cx="0" cy="24" r="30" fill="url(#sg)"/>
${WN.map(([x,y,w,h,d,l])=>`<circle class="h" cx="${x+w/2}" cy="${y+h/2}" r="7" fill="url(#sg)" style="--d:${d}s;--l:${l}s"/><rect class="w" x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd98a" style="--d:${d}s;--l:${l}s"/>`).join('')}
<rect class="u" x="-5.6" y="22" width="1.1" height="5" fill="#8a2a40"/><rect class="s" x="-6" y="23" width="1.6" height="3.6" rx=".8" fill="#4a1a2a"/><circle class="tw" cy="-8" r=".9" fill="#ffe9b0"/><circle class="tw" cx="19" cy="3" r=".7" fill="#ffe9b0" style="animation-delay:-1.4s"/></g><rect id="palHit" x="264" y="342" width="72" height="78" fill="transparent" style="cursor:pointer"/>`);
const pal=$('#pal');
/* ---------- 2) the hall: gate (outside) + ballroom (inside) ---------- */
const WIND=[[52,400],[308,400],[176,232]],gold='#d9b25f';
const gateSVG=`<defs><linearGradient id="v5k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1040"/><stop offset="1" stop-color="#4a2260"/></linearGradient>
<linearGradient id="v5d" x1="0" x2="1"><stop offset="0" stop-color="#3d0a1b"/><stop offset=".5" stop-color="#6e1832"/><stop offset="1" stop-color="#3d0a1b"/></linearGradient>
<linearGradient id="v5l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a0"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient>
<linearGradient id="v5b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></linearGradient>
<linearGradient id="v5x" x1="0" x2="1"><stop offset="0" stop-color="#ffe3a0" stop-opacity="0"/><stop offset=".5" stop-color="#ffe3a0"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></linearGradient>
<clipPath id="v5a"><path d="M120 640V420Q120 330 200 330T280 420V640Z"/></clipPath></defs>
<rect width="400" height="800" fill="url(#v5k)"/><path d="M10 640V210Q45 120 80 210V640ZM320 640V210Q355 120 390 210V640Z" fill="#24153a" stroke="${gold}55"/>
<rect x="40" y="250" width="320" height="400" fill="#2b1a44" stroke="${gold}55"/><path d="M30 250L200 150L370 250Z" fill="#33204f" stroke="${gold}77"/>
${WIND.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path class="gw" d="M0 ${i<2?120:70}V20Q0 0 20 0T40 20V${i<2?120:70}Z" fill="url(#v5l)" style="animation-delay:-${i*1.3}s"/><path d="M20 0V${i<2?120:70}" stroke="#2b1a44" stroke-width="2"/></g>`).join('')}
<rect x="104" y="330" width="12" height="310" fill="#3a2358" stroke="${gold}88"/><rect x="284" y="330" width="12" height="310" fill="#3a2358" stroke="${gold}88"/>
<g clip-path="url(#v5a)"><rect id="gi" x="120" y="330" width="160" height="310" fill="url(#v5l)"/></g>
<path d="M150 335L200 -60L250 335Z" id="gr" fill="#ffe3a0"/>
<g id="dl"><path d="M120 640V420Q120 330 200 330V640Z" fill="url(#v5d)" stroke="${gold}" stroke-width="2"/><path d="M134 620V430Q134 350 190 346V620Z" fill="none" stroke="${gold}66"/><circle cx="188" cy="500" r="4" fill="${gold}"/></g>
<g id="dr"><path d="M200 330Q280 330 280 420V640H200Z" fill="url(#v5d)" stroke="${gold}" stroke-width="2"/><path d="M210 346Q266 350 266 430V620H210Z" fill="none" stroke="${gold}66"/><circle cx="212" cy="500" r="4" fill="${gold}"/></g>
<rect id="gc" x="194" y="338" width="12" height="300" fill="url(#v5x)"/>
<path d="M120 640V420Q120 330 200 330T280 420V640" fill="none" stroke="${gold}" stroke-width="4"/>
<path id="gs" d="M120 640H280L400 800H0Z" fill="url(#v5b)"/>
<path d="M100 640H300L318 668H82ZM82 668H318L336 698H64Z" fill="#3a2358" stroke="${gold}66"/>`;
const WX=[40,172,304];
const ballSVG=`<defs><linearGradient id="v5w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1038"/><stop offset="1" stop-color="#6a2a58"/></linearGradient>
<linearGradient id="v5f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7fb0"/><stop offset="1" stop-color="#2e1a46"/></linearGradient>
<linearGradient id="v5m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9ff" stop-opacity=".5"/><stop offset="1" stop-color="#dfe9ff" stop-opacity="0"/></linearGradient>
<linearGradient id="v5c" x1="0" x2="1"><stop offset="0" stop-color="#4a0d24"/><stop offset=".5" stop-color="#8a1c42"/><stop offset="1" stop-color="#3a0a1c"/></linearGradient>
<radialGradient id="v5g"><stop offset="0" stop-color="#fff2c0" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="612" fill="url(#v5w)"/><rect width="400" height="40" fill="#3a1a4a"/><path d="M0 40H400M0 596H400" stroke="${gold}" stroke-width="2"/>
<rect x="125" y="40" width="10" height="560" fill="#3a1d4e" stroke="${gold}77"/><rect x="265" y="40" width="10" height="560" fill="#3a1d4e" stroke="${gold}77"/>
${WX.map(x=>`<g transform="translate(${x} 100)"><path d="M0 300V30Q0 0 28 0T56 30V300Z" fill="#b9c9f0" opacity=".85" stroke="${gold}" stroke-width="3"/><path d="M28 0V300M0 120H56" stroke="${gold}" stroke-width="1.5" opacity=".7"/></g>`).join('')}
<rect y="612" width="400" height="188" fill="url(#v5f)"/>${g(9,i=>`<path d="M200 600L${-300+i*100} 800" stroke="#fff" stroke-opacity=".08"/>`)}${[650,705,775].map(y=>`<path d="M0 ${y}H400" stroke="#fff" stroke-opacity=".08"/>`).join('')}<ellipse cx="200" cy="705" rx="180" ry="42" fill="url(#v5g)" opacity=".22"/>
`;
const fxSVG=`${WX.map(x=>`<path class="tw" d="M${x} 400H${x+56}L${x+120} 650H${x-60}Z" fill="url(#v5m)" style="animation-duration:9s"/>`).join('')}
<g transform="translate(200 0)"><circle id="v5cg" cy="125" r="125" fill="url(#v5g)"/><path d="M0 0V96" stroke="${gold}" stroke-width="2"/>
${[[100,60,9],[128,42,7],[152,24,5]].map(([y,rx,ry],t)=>`<ellipse cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${gold}" stroke-width="3"/>`+g(8,i=>{const a=i/8*6.283,x=rx*Math.cos(a).toFixed(1),yy=(y+ry*Math.sin(a)).toFixed(1);return `<path d="M${x} ${yy}v9" stroke="#fff2c0" stroke-width="1"/><circle cx="${x}" cy="${+yy+10}" r="2" fill="#fff2c0"/>`+(t<2?`<ellipse class="tw" cx="${x}" cy="${yy-6}" rx="1.8" ry="3.4" fill="#ffd98a" style="animation-delay:-${(i*.7).toFixed(1)}s"/>`:'')})).join('')}</g>
${[82,318].map(x=>`<g transform="translate(${x} 0)"><path d="M0 650V560M-15 560H15M-15 560v-12M0 560v-16M15 560v-12" stroke="${gold}" stroke-width="3" fill="none"/>${[-15,0,15].map(d=>`<circle class="tw" cx="${d}" cy="${d?538:530}" r="17" fill="url(#v5g)"/><ellipse class="tw" cx="${d}" cy="${d?541:535}" rx="2" ry="4" fill="#ffd98a" style="animation-delay:-${d+16}s"/>`).join('')}</g>`).join('')}
${[0,1].map(i=>`<g transform="${i?'translate(400 0) scale(-1 1)':''}"><g class="vn" style="animation-delay:-${i*3+1}s"><path d="M0 0H64Q78 220 54 430Q62 560 38 650H0Z" fill="url(#v5c)"/><path d="M18 0Q26 300 12 650M40 0Q52 280 34 640" stroke="#0005" fill="none"/><path d="M0 410Q30 430 56 410" stroke="${gold}" stroke-width="3" fill="none"/></g></g>`).join('')}
<rect id="v5cf" width="400" height="800" fill="#ffe9b0"/>`;
const dSVG=`<g id="cpw"><g transform="translate(0 1300) scale(1 -1)" opacity=".17"><use href="#cp"/></g><g id="cp"><ellipse cy="2" rx="50" ry="6" fill="#000" opacity=".35"/>
<g id="M" fill="#130a1e" stroke="${gold}77" stroke-width=".7"><path d="M-10 -64H-2L-3 0H-13ZM2 -64H10L13 0H3Z"/><path d="M-17 -146Q0 -154 17 -146L14 -80L11 -58H-11L-14 -80Z"/><circle cy="-160" r="9"/></g>
<g id="Wm" fill="#5a1840" stroke="${gold}88" stroke-width=".7"><g id="sk"><path d="M-8 -96Q-30 -50 -44 -6Q0 8 44 -6Q30 -50 8 -96Z" fill="#7a2150"/></g><path d="M-12 -142Q0 -148 12 -142L8 -94H-8Z"/><circle cy="-154" r="8.5"/><circle cx="-5" cy="-161" r="4.5"/></g>
<g id="ar" fill="none" stroke-linecap="round" stroke-width="4.2"><path id="a1" stroke="#130a1e"/><path id="a2" stroke="#130a1e"/><path id="a3" stroke="#5a1840"/><path id="a4" stroke="#5a1840"/></g><circle id="hh" r="3.2" fill="#2a1030" stroke="${gold}"/></g></g>
`;
st.insertAdjacentHTML('beforeend',`<div id="hall" hidden><svg id="ball" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${ballSVG}</svg><svg id="fsv" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${fxSVG}</svg><svg id="dsv" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${dSVG}</svg><svg id="gate" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${gateSVG}</svg><canvas id="bc"></canvas><div id="vt"></div><div id="bq">«بعض الحكايات لا تحتاج إلى كلمات... يكفي أن نراها.»</div></div><button id="bk" class="b" aria-label="رجوع إلى اللوحة" hidden><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>رجوع</button>`);
const hall=$('#hall'),bk=$('#bk'),bc=$('#bc'),c2=bc.getContext('2d'),cp=$('#cp'),M=$('#M'),Wm=$('#Wm'),sk=$('#sk'),at=n=>$('#'+n);
let busy=0,inside=0,ON=0,LP=0,TM=[],saved=null,last=0,bp=0,off=0,clk=0,lsrc=0,spin=-1,ex=0,fl=0,front=1,newly=0,cw=1,ch=1,mo=[],bf=null,nbf=0;
const later=(f,ms)=>TM.push(setTimeout(f,ms)),pi=Math.PI;
function sz(){const d=Math.min(devicePixelRatio||1,1.5);cw=bc.offsetWidth||1;ch=bc.offsetHeight||1;bc.width=cw*d;bc.height=ch*d;c2.setTransform(d,0,0,d,0,0)}
addEventListener('resize',()=>{if(ON)sz()});
/* ---------- 3) the dance: phase follows the song's own playback position (au.currentTime); free-runs if the music is off ---------- */
function dance(dt){const pl=!au.paused&&au.volume>.02&&!mb.classList.contains('off');clk+=dt/1000;const tg=(pl?au.currentTime:clk)*BPM/60;if(pl!==lsrc){off=bp-tg;lsrc=pl}bp=tg+off;
if(spin>=0){spin+=dt/4600;if(spin>=1){spin=-1;ex=0}else{ex=spin*spin*(3-2*spin)*2*pi;if(spin>.35&&!fl){fl=1;hall.classList.add('fl');later(()=>hall.classList.remove('fl'),1800)}}}
const sf=spin>=0?Math.sin(spin*pi):0,a=Math.pow(.5+.5*Math.sin(bp*.21+1.2),3)*(1-.8*sf),h=14+22*a,th=.9*Math.sin(bp*.35)+ex,dx=h*Math.cos(th),dep=Math.sin(th),sx=.8+.2*Math.abs(Math.cos(th)),
q=bp*pi/2,bob=1.6*Math.sin(q),bw=bob+.7*Math.sin(q+1),X=200+34*Math.sin(bp*.11);
cp.setAttribute('transform',`translate(${X.toFixed(1)} 650) rotate(${(2.2*Math.sin(q+.8)).toFixed(2)}) scale(1.12)`);
M.setAttribute('transform',`translate(${(-dx).toFixed(1)} ${bob.toFixed(1)}) scale(${sx.toFixed(2)} 1)`);Wm.setAttribute('transform',`translate(${dx.toFixed(1)} ${bw.toFixed(1)}) scale(${sx.toFixed(2)} 1)`);
sk.setAttribute('transform',`rotate(${(7*Math.sin(q+1.6)).toFixed(1)} 0 -96)`);
if((dep>0)!==!!front){front=dep>0?1:0;front?cp.insertBefore(M,Wm):cp.insertBefore(Wm,M)}
const xm=-dx,xw=dx,Hx=34+10*a,Hy=-128+bob,ms=-146+bob,ws=-140+bw,m=(xm+xw)/2;
at('a1').setAttribute('d',`M${xm} ${ms}Q${(xm+Hx)/2} ${-112+bob} ${Hx} ${Hy}`);at('a3').setAttribute('d',`M${xw} ${ws}Q${(xw+Hx)/2} ${-108+bw} ${Hx} ${Hy}`);
at('a2').setAttribute('d',`M${xm} ${ms}Q${m-10} ${-118+bob} ${xw} ${-98+bw}`);at('a4').setAttribute('d',`M${xw} ${ws}Q${m+8} ${-152+bw} ${xm+(xw-xm)*.15} ${-148+bob}`);
at('hh').setAttribute('transform',`translate(${Hx} ${Hy.toFixed(1)})`)}
/* ---------- 4) canvas: golden motes + a butterfly that sometimes passes ---------- */
function fx(t,dt){c2.clearRect(0,0,cw,ch);if(!mo.length)mo=Array.from({length:R?14:36},()=>({x:rnd(0,1),y:rnd(0,1),r:rnd(.7,2.2),v:rnd(.008,.03),p:rnd(0,6)}));c2.fillStyle='#ffd98a';
for(const o of mo){o.y-=o.v*dt/1000;if(o.y<-.02)o.y=1.02;c2.globalAlpha=.2+.5*Math.sin(t/800+o.p)**2;c2.beginPath();c2.arc(o.x*cw+Math.sin(t/2600+o.p)*12,o.y*ch,o.r,0,7);c2.fill()}c2.globalAlpha=1;
if(!bf&&inside&&t>nbf){const l=Math.random()<.5;bf={x:l?-20:cw+20,y:ch*rnd(.42,.66),d:l?1:-1,p:rnd(0,6),c:BC[(Math.random()*5)|0]}}
if(bf){bf.x+=bf.d*cw*dt/7000;bf.y+=Math.sin(t/500+bf.p)*.6;const f=.25+.75*Math.abs(Math.sin(t/70));c2.save();c2.translate(bf.x,bf.y);c2.fillStyle=bf.c;c2.shadowBlur=8;c2.shadowColor=bf.c;
for(const d of[-1,1]){c2.beginPath();c2.ellipse(d*5*f,-2,6*f,8,d*.5,0,7);c2.fill();c2.beginPath();c2.ellipse(d*4*f,5,4*f,5.5,-d*.5,0,7);c2.fill()}c2.fillStyle='#3a2230';c2.fillRect(-.8,-6,1.6,13);c2.restore();
if(bf.x<-40||bf.x>cw+40){bf=null;nbf=t+rnd(14000,26000)}}}
function loop(now){if(!ON){LP=0;return}const dt=Math.min(50,now-last);last=now;dance(dt);fx(now,dt);requestAnimationFrame(loop)}
/* ---------- 5) sequence: approach -> doors -> ballroom; back button works at any moment ---------- */
function enter(){if(busy)return;$('#mx').click();busy=1;inside=0;newly=0;bf=null;nbf=0;saved={x:cam.x,y:cam.y,k:cam.k};TM.forEach(clearTimeout);TM=[];
hall.className='';hall.hidden=false;bk.hidden=false;B.classList.add('hall');
const q=P2(300,392);setCam(-3.2*(q[0]-W/2),-3.2*(q[1]-H/2),3.2,1);wd.style.transition='transform 3.8s cubic-bezier(.45,0,.2,1)';art.classList.add('dive');pal.classList.add('lit');chime(.7,5);
later(()=>{sz();hall.classList.add('on','g1');ON=1;last=performance.now();if(!LP){LP=1;requestAnimationFrame(loop)}},2300);
later(()=>wd.style.visibility='hidden',4200);later(()=>hall.classList.add('ck'),4400);later(()=>{hall.classList.add('o');chime(.9,3)},5800);later(()=>hall.classList.add('g2','warm'),7200);
later(()=>hall.classList.add('st'),13500);later(()=>{hall.classList.add('dn');inside=1;if(!D.has('ballroom')){newly=1;disc('ballroom')}later(()=>{spin=0;fl=0},14000);later(()=>{hall.classList.add('q');later(()=>hall.classList.remove('q'),8500)},6000)},10200)}
function leave(){if(!busy)return;TM.forEach(clearTimeout);TM=[];wd.style.visibility='';hall.classList.remove('on');bk.hidden=true;B.classList.remove('hall');
if(saved)setCam(saved.x,saved.y,saved.k,1);art.classList.remove('dive');pal.classList.remove('lit');const n=newly;newly=0;inside=0;
setTimeout(()=>{hall.hidden=true;hall.className='';ON=0;busy=0;spin=-1;ex=0;bf=null},1500);
if(n)setTimeout(()=>{toast('القاعة السرية اتسجّلت في دفتر الأسرار.');jb.classList.add('pl');setTimeout(()=>jb.classList.remove('pl'),3200)},2200)}
$('#palHit').onclick=enter;bk.onclick=leave;
/* while inside, taps must not reach the main world (butterflies, camera, flowers) */
['click','pointerdown','pointerup','pointermove','wheel','touchstart'].forEach(v=>document.addEventListener(v,e=>{if(busy&&!(e.target.closest&&e.target.closest('.b,#ap')))e.stopPropagation()},true));
/* ---------- 6) journal: discovery #24 with 3 graded hints that point at the palace ---------- */
DX.push(['ballroom','القاعة السرية','في اللوحة مكان بيبصّ عليكي من بعيد','قصر صغير فوق الجبال تحت القمر على اليمين، وشبابيكه بتنوّر وتطفي لوحدها','المسي القصر نفسه؛ هتقرّبي منه لحد ما بوابته تتفتح','في حكايات مش محتاجة كلام… يكفي نشوفها.']);jr();
})();
