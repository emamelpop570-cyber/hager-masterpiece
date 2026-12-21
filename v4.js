/* V4: top-bar layout, butterfly message card, Secrets Journal (23 discoveries). Loads after v3.js */
const DX=[
['b0','رسول الحب','ساعي بريد من نوع خاص، يطير','الفراشة الوردية بين أول الفراشات','المسي الفراشة الوردية؛ هتطير للمنتصف وتقول كلمة','الحب هنا بيطير بجناحين.'],
['b1','شرارة الذهب','شيء ذهبي ينفجر ضوءًا','الفراشة الذهبية ذات الوهج الأكبر','المسي الفراشة الذهبية ليتطاير الذهب والبتلات','السحر بدأ بلمسة منك.'],
['b2','دوّامة الضحك','فراشة مش جدية أبدًا','البرتقالية العريضة الجناحين','المسي الفراشة البرتقالية وشوفيها بتلف','أحيانًا الدوخة أجمل طريقة للفرح.'],
['b3','أمنية القمر','حد بيسافر للسما','الفراشة الفضية ذات الذيل الطويل','المسيها فتطير ناحية القمر أعلى اليمين','الأمنية وصلت.'],
['b4','النقطة المتوهّجة','في الأرض نور بيرمش لوحده','نقطة ذهبية صغيرة بين الورود أسفل يسار اللوحة','المسي النقطة المتوهجة لتظهر الفراشة البنفسجية','الأسرار تحب اللي بيدوّر.'],
['b5','هاربة الورد','اللي بيتكسف منك بيهرب','الفراشة الفيروزية الصغيرة','المسيها فتهرب لوردة وتستخبّى','حتى الخجل ليه جمال.'],
['b6','ظل الخطوات','رفيقة في الطريق','الفراشة الخضراء ذات الذيل','المسيها ثم حرّكي إصبعك ببطء لتتبعك','مش هتمشي لوحدك.'],
['b7','عبّارة الألوان','لونها مش بيثبت','فراشة متغيّرة الألوان تظهر بعد البداية بقليل','المسيها؛ وفي النهار هتعبر على قوس قزح','كل الألوان جمعتها فيكي.'],
['f0','الوردة الدوّارة','ورود بتتلألأ بنقطة ضوء صغيرة','واحدة من الورود الأمامية الكبيرة، من اليسار','المسي أقصى وردة يسارًا في الصف الأمامي','فتحت قلبها ليكي.'],
['f1','الوردة القريبة','وردة بتحب تتشاف عن قرب','التانية من اليسار في الورود الأمامية','المسيها فتقرّب الكاميرا؛ ارجعي بزر الإطار','التفاصيل الصغيرة هي الأجمل.'],
['f2','مطر البتلات','بتلات بتتساقط من غير ريح','وردة وسط الصف الأمامي من ناحية اليسار','المسيها لتتطاير البتلات الوردية','الجمال بيتساقط ناعم.'],
['f3','بوابة البنفسجي','باب مش مرسوم','وردة في الصف الأمامي ناحية اليمين','المسيها لتفتح حلقة ضوء بنفسجية','في بوابات مش بتتشاف إلا بالقلب.'],
['f4','وردة المفتاح','وردة مش بتظهر من الأول','بتظهر بعد لمس النقطة المتوهجة (اكتشاف ٥)','بعد ظهورها المسيها لتحمل مفتاحًا ذهبيًا','الوردة اللي بتخبّي مفتاح.'],
['f5','وردة الأمنية','وردة بتكلّم السما','أقصى اليمين في الصف الأمامي','المسيها لتنطلق الشرارات نحو القمر','السما سامعاكي.'],
['f6','حضن الفراشات','وردة مخبّية سرب','في الثلث الأيسر من الورود الأمامية','المسيها فتطلع الفراشات','في كل وردة حياة مستخبية.'],
['f7','وردة الغيم','وردة بتنده الغيوم','في الثلث الأيمن من الورود الأمامية','المسيها لتبدأ المطر (أو زر السحابة)','حتى المطر بيجي بدعوة.'],
['key','المفتاح الذهبي','حاجة صغيرة بتطفو وتلمع','بتظهر فوق وردة المفتاح بعد لمسها','المسي المفتاح الذهبي العايم','المفتاح كان دايمًا في إيدك.'],
['chest','صندوق الأسرار','قفل مستني مفتاحه','صندوق صغير جنب الممر بعد أخذ المفتاح','المسي الصندوق أسفل اللوحة ليفتح غطاءه','إنتِ أثمن حاجة في اللوحة.'],
['moon','نور القمر','ضوء بارد في الأعالي','القمر أعلى اليمين في الليل','المسي القمر (لو كان نهار بيرجّع الليل)','القمر بيسهر عشانك.'],
['sun','شمس الصباح','اللي بييجي بعد الليل','زر الشمس أسفل المنتصف','اضغطي زر الشمس لتشرق ويصحى الورد','الصباح بدأ.'],
['rain','سحابة الرحمة','غيم بيتجمّع','زر السحابة على يسار زر الشمس','اضغطي زر السحابة ليبدأ المطر','المطر بيغسل ويسقي.'],
['rainbow','قوس الوعد','وعد ملوّن بعد المطر','بيظهر مع الشروق خلف الجبال','لما يكتمل في النهار المسيه فتعبر الفراشات','بعد كل مطر ألوان.'],
['fountain','همس الماء','ماء بيحكي لو لمسته','النافورة على يسار اللوحة','المسيها؛ كل لمسة تعمل موجة','الماء حفظ ضحكتك.']];
const MS=[['فراشة الحب',['في اللوحات القديمة بيرسموا النور حوالين القدّيسين… وأنا شايفاه حواليكي من غير ما حد يرسمه.','في ناس بتدخل المكان فيتغيّر هواه. إنتِ منهم، وأنا شاهدة.','لو الجمال له صوت، هيبقى شبه ضحكتك لما بتنسي إن حد بيبص.','أنا بحمل رسايل من القلب للقلب… وكل رسايل النهارده عنوانها إنتِ.']],
['فراشة السحر',['اتفرّجي… الدهب ده كان نايم في جناحي من قرون، وصحّته لمسة إيدك.','السحر الحقيقي مش في الشرارة، في اللي بيلمسها بنيّة حلوة.','كل شرارة طلعت دلوقتي اتسمّت باسم حاجة حلوة فيكي.']],
['الفراشة المرحة',['أنا مش بدوخ… أنا بلف حوالين الجمال عشان أحفظه!','سر صغير: الفراشات بتغير من ضحكتك، وأنا أولهم.','لو الدنيا بقت جد زيادة، افتكري إني لفّيت عشرين لفّة بس عشان أضحّكك.','الوردة اللي هناك قالتلي إنها بتغير منك. مش هقولها إني صدّقتها.']],
['فراشة الأمنيات',['طلعت للقمر وقلتله أمنيتك قبل ما تقوليها… ابتسم، يعني قبلها.','الأمنية اللي بتتقال بقلب صافي بتوصل أسرع من النجوم.','القمر مش بيسهر عشان الليل… بيسهر عشان يشوف ناس زيك.','اتمنّي كتير ومتخافيش؛ السما واسعة وفيها مكان لكل أحلامك.']],
['حارسة السر',['ششش… كنت مستخبية ورا الورد. لقيتيني، يبقى تستاهلي باقي الأسرار.','الأسرار الحلوة مبتتقالش بصوت عالي، بتتلمس بهدوء زي ما عملتي.','في اللوحة دي أبواب مش مرسومة… بس اللي عنده فضول بيلاقيها.','فتّحي عنيكي، حتى النور الصغير ممكن يبقى مفتاح.']],
['الفراشة الخجولة',['أنا مكسوفة… بتبصّي عليّا كأني فنانة في لوحة.','الخجل مش ضعف، ده احترام لحاجة أكبر مني… زيّك.','استخبّيت ورا الورد عشان أبصلك من بعيد؛ بحب أشوف ضحكتك من غير ما تحسّي.','ارجعي بعد شوية… ممكن أبقى أجرأ.']],
['الفراشة الرفيقة',['هاجي وراكي خطوة بخطوة… مش بحب أسيب نور من غير ما أرافقه.','الدنيا أحلى لما حد يمشي جنبك من غير ما يسأل رايحة فين.','امشي براحتك، أنا عارفة الطريق… لأنه دايمًا بيعدّي عندك.','لو تهتي، دوّري على جناح صغير بيلمع… ده أنا.']],
['فراشة قوس القزح',['عدّيت من أول لون لآخر لون… ولقيت إن أحلى لون هنا هو إنتِ.','قوس القزح وعد صغير من السما: بعد كل مطر في ألوان.','كل لون في جناحي له حكاية… ولونك إنتِ بيكمّلها.','ارفعي راسك… الألوان دايمًا بتظهر لمن يستنّى.']]];
const RX=[[/^إنتِ أحلى/,0],[/^أنا فراشة جادة/,2],[/^أتمنى كل يوم/,3],[/^لقيتيني/,4],[/^تعالي… هاجي/,6],[/^أنا مكسوفة/,5]],bag=[];
const bfm=k=>{if(!bag[k]||!bag[k].length){bag[k]=MS[k][1].map((_,i)=>i).sort(()=>Math.random()-.5);if(bag[k].last===bag[k][bag[k].length-1]&&bag[k].length>1)bag[k].reverse()}const i=bag[k].pop();bag[k].last=i;return{n:MS[k][0],t:MS[k][1][i]}};
document.head.insertAdjacentHTML('beforeend',`<style>
#sig{top:70px;font-size:17px}#prog{display:none}#snd{top:14px;right:16px}#musicBtn{top:14px;right:70px}#jBtn{top:14px;left:16px}#ap{top:128px}
#jBtn b{position:absolute;bottom:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:var(--gold);color:#1a0c10;font:700 12px/20px Amiri,serif;text-align:center}
#jBtn.pl{animation:jp 1s 3}@keyframes jp{50%{box-shadow:0 0 18px 4px #f3dc9c}}
#msg{position:absolute;z-index:47;left:50%;top:106px;width:88%;pointer-events:none;transform:translateX(-50%);padding:18px 18px 16px;text-align:center;background:linear-gradient(#2a0f1a,#1a0c10);border:1px solid var(--gold);box-shadow:0 0 0 3px #1a0c10,0 0 0 4px #d9b25f88,0 8px 30px #000a;transition:opacity .9s;max-height:34%;overflow:auto}
#msg.off{opacity:0;pointer-events:none}
#msg button{pointer-events:auto}
#msg small{display:block;font:600 13px Amiri,serif;color:var(--gold);margin-bottom:6px}#msg p{font:700 19px/1.9 Amiri,serif;margin:0 14px}
#msg button{position:absolute;background:none;border:0;color:var(--g2);font:700 15px Amiri,serif;cursor:pointer;padding:8px 10px}#mx{top:0;left:2px;font-size:24px!important}#mn{bottom:2px;left:4px}
#msg u{display:block;height:2px;background:#d9b25f33;margin-top:12px}#msg i{display:block;height:100%;background:var(--gold)}
#jr{position:absolute;z-index:48;left:0;right:0;bottom:0;max-height:56%;overflow-y:auto;touch-action:pan-y;background:linear-gradient(#2a0f1a,#150a10);border-top:2px solid var(--gold);transform:translateY(105%);transition:transform .6s;padding:0 14px 18px}
#jr.on{transform:none}#jh{position:sticky;top:0;background:#2a0f1a;display:flex;justify-content:space-between;align-items:center;padding:12px 4px;font:700 20px Amiri,serif;color:var(--g2)}
#jh button{background:none;border:1px solid var(--gold);color:var(--g2);width:34px;height:34px;border-radius:50%;font-size:20px;cursor:pointer}
.ji{display:flex;gap:12px;width:100%;text-align:start;background:#ffffff08;border:1px solid #d9b25f44;margin-bottom:8px;padding:10px;color:var(--g2);font:700 16px/1.7 Amiri,serif;cursor:pointer;align-items:center}
.ji i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;border:1px solid #d9b25f66;display:grid;place-items:center;color:#d9b25f99}
.ji span{flex:1}.ji em{display:block;font-style:normal;font-weight:400;font-size:14px;opacity:.8}.ji u{flex:none;text-decoration:none;font-size:11px;color:var(--gold);letter-spacing:2px}
.ji:not(.f) b{opacity:.65}.ji.f{background:#d9b25f22;border-color:var(--gold)}.ji.f i{background:var(--gold);color:#1a0c10}.ji.f em{opacity:1}
</style>`);
st.insertAdjacentHTML('beforeend','<div id="msg" class="off" role="status"><button id="mx" aria-label="إغلاق">×</button><small></small><p></p><button id="mn" hidden></button><u><i></i></u></div><button id="jBtn" class="b" aria-label="دفتر الأسرار"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/></svg><b>٠</b></button><div id="jr"><div id="jh"><span>دفتر الأسرار <small id="jc"></small></span><button id="jx" aria-label="إغلاق الدفتر">×</button></div><div id="jl"></div></div>');
/* message card: queue, min 7s (longer for long text), never vanishes mid-read */
const Q=[];let cur=null,ct=0;
function show(m){clearTimeout(ct);cur=m;const e=$('#msg'),sm=e.querySelector('small');sm.textContent=m.n||'';sm.hidden=!m.n;e.querySelector('p').textContent=m.t;
const d=Math.min(18000,Math.max(7000,5500+m.t.length*95)),bar=e.querySelector('i');bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;bar.style.transition=`width ${d}ms linear`;bar.style.width='0';e.classList.remove('off');nb();ct=setTimeout(nx,d)}
function nx(){clearTimeout(ct);if(Q.length)show(Q.shift());else{cur=null;$('#msg').classList.add('off')}}
function nb(){const b=$('#mn');b.hidden=!Q.length;b.textContent='التالية ('+Q.length.toLocaleString('ar-EG')+')'}
function say(m){if(!cur)return show(m);if(cur.t==m.t||Q.some(x=>x.t==m.t))return;Q.push(m);if(Q.length>3)Q.shift();nb()}
toast=function(t){const r=RX.find(x=>x[0].test(t));say(r?bfm(r[1]):{t})};
$('#mx').onclick=()=>{Q.length=0;nx()};$('#mn').onclick=nx;
const o4=onBf;onBf=function(b){o4(b);if(b.k==1&&cool('m1',900))say(bfm(1));if(b.k==7&&cool('m7',3000))say(bfm(7))};
/* journal */
let HL={};try{HL=JSON.parse(localStorage.getItem('hm_h')||'{}')}catch(e){}
const jb=$('#jBtn'),ar=n=>n.toLocaleString('ar-EG');
function jr(){const n=DX.filter(d=>D.has(d[0])).length;jb.querySelector('b').textContent=ar(n);$('#jc').textContent=ar(n)+' / '+ar(DX.length);
$('#jl').innerHTML=DX.map((d,i)=>{const f=D.has(d[0]),l=HL[d[0]]||0;return `<button class="ji${f?' f':''}" data-i="${i}"><i>${ar(i+1)}</i><span><b>${d[1]}</b><em>${f?d[5]:l?d.slice(2,2+l).map(h=>'• '+h).join('<br>'):'سرّ لم يُكتشف بعد — المسي لتلميح'}</em></span><u>${f?'✦':'●'.repeat(l)+'○'.repeat(3-l)}</u></button>`}).join('')}
$('#jl').onclick=e=>{const b=e.target.closest('.ji');if(!b)return;const id=DX[+b.dataset.i][0];if(D.has(id))return;if((HL[id]||0)<3){HL[id]=(HL[id]||0)+1;try{localStorage.setItem('hm_h',JSON.stringify(HL))}catch(x){}jr()}};
const jt=o=>{$('#jr').classList.toggle('on',o);B.classList.toggle('jo',o)};jb.onclick=()=>jt(!$('#jr').classList.contains('on'));$('#jx').onclick=()=>jt(0);
['pointerdown','pointerup','click','wheel','touchstart'].forEach(v=>$('#jr').addEventListener(v,e=>e.stopPropagation(),{passive:true}));
const d4=disc;disc=function(id){const had=D.has(id);d4(id);if(!had&&D.has(id)){jr();jb.classList.add('pl');setTimeout(()=>jb.classList.remove('pl'),3200)}};
jr();
/* fix: some special flowers sat outside the visible painting (cropped by the slice) -> re-pick 8 reachable flowers, left to right */
(function(){const r0=st.getBoundingClientRect(),hc=g=>{const r=g.getBoundingClientRect();return[r.x+r.width/2-r0.x,r.y+r.height*.3-r0.y]};
const bx=['#sunBtn','#rainBtn','#endBtn','#home','#orn'].map(q=>$(q).getBoundingClientRect()),cand=fls.filter(g=>{const[x,y]=hc(g),X=x+r0.x,Y=y+r0.y;return x>24&&x<r0.width-26&&y>r0.height*.6&&y<r0.height-8&&!bx.some(r=>X>r.left-4&&X<r.right+4&&Y>r.top-4&&Y<r.bottom+4)});let sp=[];for(const gap of[40,34,28,22]){sp=[];cand.forEach(g=>{const[x,y]=hc(g);if(sp.every(o=>{const[a,b]=hc(o);return Math.hypot(a-x,b-y)>=gap}))sp.push(g)});if(sp.length>=8)break}if(sp.length<8)return;
const pick=Array.from({length:8},(_,i)=>sp[Math.round(i*(sp.length-1)/7)]).filter((g,i,a)=>a.indexOf(g)==i).sort((a,b)=>hc(a)[0]-hc(b)[0]);if(pick.length<8)return;
SP.forEach(g=>{g.classList.remove('sf');g.onclick=null;g.style.opacity='';g.style.pointerEvents='';g.querySelectorAll('.hd')[0].parentNode.querySelectorAll(':scope>circle[fill="transparent"],:scope>.tw').forEach(e=>e.remove())});
pick.forEach((g,n)=>{SP[n]=g;const h=g.querySelector('.hd').parentNode;el('circle',{r:19,fill:'transparent'},h);el('circle',{cy:-20,r:1.6,fill:'#fff3c0',class:'tw'},h);g.classList.add('sf');g.onclick=()=>onFl(n);g.parentNode.appendChild(g)});
if(!D.has('b4')){SP[4].style.opacity=0;SP[4].style.pointerEvents='none'}
const O=['الأولى من اليسار','التانية من اليسار','التالتة من اليسار','الرابعة من اليسار','الخامسة من اليسار','السادسة من اليسار','السابعة من اليسار','أقصى اليمين'];
O.forEach((o,n)=>{DX[8+n][3]='الوردة '+o+' بين الورود الأمامية المتلألئة'});DX[12][3]='الخامسة من اليسار، لكنها لا تظهر قبل لمس النقطة المتوهجة (اكتشاف ٥)';
const k=$('#key');if(k)k.remove();if(D.has('f4')&&!D.has('key')&&!D.has('chest')){const s=sv(loc(...(()=>{const r=SP[4].getBoundingClientRect();return[r.x+r.width/2,r.y+r.height*.3]})()));showKey(s[0],s[1])}jr()})();
