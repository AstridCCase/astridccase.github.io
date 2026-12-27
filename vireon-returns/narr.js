/* Narration scripts (spoken + readable). {n} = learner's first name */
const NARR={
title:{en:"Welcome to Vireon Energy. Returns from our vendors keep rising, even when the scorecard looks green. A scorecard can't tell you why. It can only tell you where to look. In this course you will practice three skills: spotting the warning signs, choosing where to look and how to confirm it, and planning a team fix. Open the three boxes to see who the course is for, the goal and what happens next. Then press Start the course.",
 es:"Bienvenido a Vireon Energy. Las devoluciones de nuestros proveedores siguen subiendo, aunque el tablero se vea en verde. En este curso vas a aprender a leer los datos, encontrar la causa real y corregirla desde el origen. Abre los cinco recuadros para ver para quién es el curso y lo que necesitas. Luego presiona Comenzar el curso."},
game:{en:"Every return problem starts with one of four roles: the vendor, the sourcing manager, the regional manager, or the customer. In this warm-up, match each description to the right role. Press a dark box, then press the person it describes. When all four are matched, press Check.",
 es:"{n}, cada problema de devoluciones empieza con uno de cuatro roles: el proveedor, el gerente de abastecimiento, el gerente regional o el cliente. Si no sabes qué hace cada rol, las áreas se culpan en vez de trabajar juntas. En este calentamiento, relaciona cada descripción con el rol correcto. Presiona un recuadro oscuro y luego a la persona que describe. Cuando estén los cuatro, presiona Revisar."},
gaps:{en:"Why are you here? Because three numbers are below target. On-time delivery, error rate and compliance. Press Run check on each gauge to see how far we are from the goal. Our business goal: vendor returns under three percent in forty-five days.",
 es:"¿Por qué estás aquí? Porque tres números están debajo de la meta: entregas a tiempo, tasa de error y cumplimiento. Presiona Revisar en cada medidor para ver qué tan lejos estamos. Nuestra meta de negocio: devoluciones de proveedores menores a tres por ciento en cuarenta y cinco días."},
o1:{en:"Here is the problem. Vendor A's scorecard says ninety-eight percent on time, on track. So everyone thinks Vendor A is fine. But the scorecard only measures timing. It does not show how many items come back, or why. That is why we use discovery metrics: the numbers behind the green. Move your mouse over the scorecard. The lens follows your mouse. Put it on each orange question mark, or press it, to uncover the four hidden numbers. Read what each one means on the right.",
 es:"{n}, este es el problema. El tablero del Proveedor A dice noventa y ocho por ciento a tiempo, en orden. Así que todos creen que el Proveedor A está bien. Pero el tablero solo mide el tiempo. No muestra cuántos artículos regresan ni por qué. Por eso usamos métricas de descubrimiento: los números detrás del verde. Mueve el mouse sobre el tablero. La lupa sigue tu mouse. Ponla sobre cada signo de interrogación naranja, o presiónalo, para descubrir los cuatro datos escondidos. Lee lo que significa cada uno a la derecha. Luego abre el ejemplo y el contraejemplo."},
dice:{en:"Now you know how to spot the warning signs. Next, practice deciding where to look first. Each number on the die is a real vendor case. Roll the dice, read the case, and choose where the problem most likely starts before the timer ends. Then choose how you would confirm it. Remember: complaints and refunds are symptoms. You have two tries per case.",
 es:"Ya sabes leer los datos. Vamos a practicar cómo encontrar la causa raíz. Cada número del dado es un caso real de proveedor. Lanza el dado, lee el caso y elige la causa raíz antes de que se acabe el tiempo. Recuerda: las quejas y los reembolsos son síntomas. Busca dónde empieza el problema. Tienes dos intentos por caso."},
r1:{en:"Let's compare. The wrong way reacts to the symptom and spreads blame. The right way reads the data, finds where the problem starts, and brings the right team together. Remember these three ideas before you continue.",
 es:"Comparemos. La forma incorrecta reacciona al síntoma y reparte culpas. La forma correcta lee los datos, encuentra dónde empieza el problema y reúne al equipo correcto. Recuerda estas tres ideas antes de continuar."},
o3:{en:"Knowing where the problem starts is only half the job. If each area works alone, the returns come back. In the Vireon warehouse, four people see the Vendor B problem from different angles. Press each person to read what they say. Then build the fix as a team: one action, everyone on one shared tracker with a clear lead, and one metric you check every week. Watch the projected return rate. A strong plan brings it under five percent in ninety days.",
 es:"{n}, encontrar la causa es solo la mitad del trabajo. Si cada área trabaja sola, las devoluciones regresan. En el almacén de Vireon, cuatro personas ven el problema del Proveedor B desde distintos ángulos. Presiona a cada persona para escuchar lo que ve. Luego arma la solución en equipo: una acción, todos en un tablero compartido con un líder claro, y una métrica. Observa la tasa de devolución proyectada. Un buen plan la baja a menos de tres por ciento."},
r2:{en:"A weak plan leaves one person working alone while the rest of the team doesn't know the status. A strong plan fixes the problem where it starts, puts the whole team on one shared tracker with a clear lead, and measures the result. Next is the final check.",
 es:"Un plan débil deja a una persona trabajando sola mientras el resto del equipo no conoce el estado. Un plan sólido corrige el problema donde empieza, pone a todo el equipo en un tablero compartido con un líder claro y mide el resultado. Sigue la evaluación final."},
quiz:{en:"Final check. Six questions. You need five correct, eighty percent, to earn your certificate. Take your time, and review the job aid if you need it.",
 es:"Evaluación final. Seis preguntas. Necesitas cinco correctas, ochenta por ciento, para recibir tu certificado. Tómate tu tiempo y revisa la guía rápida si la necesitas."},
end:{en:"Thank you for your work in this course. If you passed, your certificate is ready. Either way, the real work begins now. In thirty days, your team brings one real vendor case to the check-in, with the evidence you gathered, tracked together on a shared board. Every week, the team checks the numbers and adjusts. In ninety days, we check the goal: vendor returns under five percent. When you are ready, press Exit the course.",
 es:"¡Felicidades, {n}! Aquí está tu certificado. Ahora empieza la prueba real. En treinta días, tu equipo lleva un caso de proveedor a la reunión de seguimiento, en un tablero compartido. En cuarenta y cinco días revisamos los números: devoluciones de proveedores menores a tres por ciento."}
};
/* narrator */
const VO={on:true,speaking:false,open:false};
function narrText(){const k=SCREENS[cur];const t=NARR[k];if(!t)return '';return L(t).replace(/\{n\}, (\w)/g,(m,c)=>c.toUpperCase()).replace(/, \{n\}!/g,'!').replace(/\{n\}/g,'')}
function pickVoice(){const vs=speechSynthesis.getVoices();const pre=lang==='es'?'es':'en';
 return vs.find(v=>v.lang.toLowerCase().startsWith(pre)&&/natural|neural|google|samantha|aria|jenny|paulina|monica/i.test(v.name))||vs.find(v=>v.lang.toLowerCase().startsWith(pre))}
/* one ready-to-play audio element per clip: no loading delay when a screen or step starts */
const AV='59';const POOL={};
function clipEl(name){if(!POOL[name]){const a=new Audio();a.preload='auto';a.src='audio/'+name+'.mp3?v='+AV;try{a.load()}catch(e){}POOL[name]=a}return POOL[name]}
let VA=clipEl('title');
const PENDING=new Set([]);
function playClip(name,done){if(PENDING.has(name)){VO.speaking=false;updVO();if(done)setTimeout(done,3500);return}try{VA.pause()}catch(e){}VA=clipEl(name);VA.onplay=()=>{VO.speaking=true;updVO()};VA.onerror=()=>{VO.speaking=false;chAll();updVO();if(done)setTimeout(done,600)};VA.ontimeupdate=null;VA.onended=()=>{if(done){done()}else{if(curClip&&name===curClip)HEARD.add(curClip);VO.speaking=false;chAll();updVO()}};
 VA.currentTime=0;VO.speaking=true;updVO();const p=VA.play();if(p&&p.catch)p.catch(()=>{VO.speaking=false;chAll();updVO();if(done)setTimeout(done,2600)})}
function stopClip(){try{VA.pause()}catch(e){}VO.speaking=false;chAll()}
const HEARD=new Set();let curClip=null;
function speak(force){stopClip();updVO();if(!VO.on)return;const k=SCREENS[cur];if(!NARR[k])return;
 if(HEARD.has(k)&&!force){if(!document.querySelector('.amres'))backNote();return}
 curClip=k;playClip(k);if(VO.speaking&&!PENDING.has(k))chSetup(k)}
function backNote(){let m=document.getElementById('vwait');if(!m){m=document.createElement('div');m.id='vwait';document.getElementById('stage').appendChild(m)}
 m.textContent='Welcome back. Your progress on this page is saved. Press ↻ at the top to hear the introduction again.';m.classList.remove('show');void m.offsetWidth;m.classList.add('show')}
/* preload every clip so the voice starts right away */
['title','game','gaps','o1','dice','r1','o3','r2','quiz','end','map1','map2','map3','map4','map5','map6'].forEach(clipEl);
function updVO(){const w=document.getElementById('vo');if(!w)return;w.classList.toggle('talk',VO.speaking);document.querySelectorAll('#nx,#st,#nmStart').forEach(x=>x.classList.toggle('vlock',VO.speaking));vBlock(VO.speaking);{const sg=document.getElementById('stage');if(sg)sg.classList.toggle('vtalk',VO.speaking)}if(!VO.speaking){const m=document.getElementById('vwait');if(m)m.remove()}
 document.getElementById('voT').textContent=VO.on?(lang==='es'?'Voz: sí':'Voice: on'):(lang==='es'?'Voz: no':'Voice: off');
 document.getElementById('voR').textContent=lang==='es'?'Leer':'Read it';
 const tr=document.getElementById('trn');if(tr){tr.hidden=!VO.open;tr.querySelector('p').textContent=narrText()}}
function setupVO(){
 const top=document.getElementById('top');const jab=document.getElementById('jab');
 const w=document.createElement('div');w.id='vo';w.innerHTML=`<button class="tbtn" id="voP" title="Replay">↻</button><div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="tbtn" id="voT"></button><button class="tbtn" id="voR"></button>`;
 top.insertBefore(w,jab);
 const tr=document.createElement('div');tr.id='trn';tr.hidden=true;tr.innerHTML='<button class="x" id="trX">×</button><b>Transcript</b><p></p>';document.getElementById('stage').appendChild(tr);
 document.getElementById('voP').onclick=()=>{VO.on=true;speak(true)};
 document.getElementById('voT').onclick=()=>{VO.on=!VO.on;if(!VO.on)stopClip();else speak(true);updVO()};
 document.getElementById('voR').onclick=()=>{VO.open=!VO.open;updVO()};
 document.getElementById('trX').onclick=()=>{VO.open=false;updVO()};
 
 updVO();
}
/* hook into render: speak after each screen renders (after first user gesture) */
let VO_ready=false;
document.addEventListener('pointerdown',()=>{if(!VO_ready){VO_ready=true;speak()}},{once:true});
const _render=render;render=function(){_render();updVO();if(VO_ready)speak()};
window.addEventListener('DOMContentLoaded',setupVO);

function showWait(){let m=document.getElementById('vwait');
 if(!m){m=document.createElement('div');m.id='vwait';document.getElementById('stage').appendChild(m)}
 m.textContent='Please listen until the narration finishes. Then you can move on.';m.classList.remove('show');void m.offsetWidth;m.classList.add('show')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nx,#st,#nmStart');if(!b||!VO.speaking)return;
 e.stopImmediatePropagation();e.preventDefault();showWait()},true);
(function(){const _go=go;go=function(i){if(VO.speaking&&i>cur){showWait();return}return _go(i)}})();

function vBlock(on){const st=document.getElementById('stage'),sc=document.getElementById('scr');if(!st||!sc)return;
 let o=document.getElementById('vblock');
 if(!o){o=document.createElement('div');o.id='vblock';o.innerHTML='<span>Listen first</span>';
  ['click','mousedown','pointerdown','touchstart','dragstart'].forEach(ev=>o.addEventListener(ev,e=>{e.preventDefault();e.stopPropagation();if(ev==='click'){const s=o.querySelector('span');s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')}}));st.appendChild(o)}
 o.style.top=sc.offsetTop+'px';o.style.height=sc.offsetHeight+'px';o.hidden=!on}

const REFS=['Chevalier, R. (2003). Updating the behavior engineering model. <i>Performance Improvement, 42</i>(5), 8–14.',
'Gilbert, T. F. (1978). <i>Human competence: Engineering worthy performance.</i> McGraw-Hill.',
"Kirkpatrick, J. D., & Kirkpatrick, W. K. (2016). <i>Kirkpatrick's four levels of training evaluation.</i> ATD Press.",
'Langley, G. J., Moen, R. D., Nolan, K. M., Nolan, T. W., Norman, C. L., & Provost, L. P. (2009). <i>The improvement guide: A practical approach to enhancing organizational performance</i> (2nd ed.). Jossey-Bass.',
'Mager, R. F., & Pipe, P. (1997). <i>Analyzing performance problems: Or, you really oughta wanna</i> (3rd ed.). Center for Effective Performance.',
'Merrill, M. D. (2002). First principles of instruction. <i>Educational Technology Research and Development, 50</i>(3), 43–59.',
'Hoyt, D., Lee, H., & Tseng, M. (2008). <i>Unsafe for children: Mattel\'s toy recalls and supply chain management</i> (Case No. GS63). Stanford Graduate School of Business.',
'Computer Weekly. (n.d.). Watermelon SLAs: Making sense of green and red alerts. <i>Computer Weekly</i>. https://www.computerweekly.com/opinion/Watermelon-SLAs-making-sense-of-green-and-red-alerts',
'Moore, C. (2017). <i>Map it: The hands-on guide to strategic training design.</i> Montesa Press.',
'Rossett, A. (1987). <i>Training needs assessment.</i> Educational Technology Publications.'];
document.addEventListener('click',e=>{if(e.target.id==='refs'){pop('References','<p class="refi">This course was designed with action mapping, built on a needs assessment that used the Behavior Engineering Model, and is evaluated with Kirkpatrick\'s four levels.</p><ul class="refl">'+REFS.map(r=>'<li>'+r+'</li>').join('')+'</ul><p class="refi"><a href="#" class="rcase">Read the real case (Mattel, 2007)</a> · <a href="Vireon-References.pdf" target="_blank">Open the references as a PDF</a></p>')}});

REFS.sort((a,b)=>a.replace(/<[^>]+>/g,'').localeCompare(b.replace(/<[^>]+>/g,'')));
function showCase(){pop('A real case: green reports, red reality',
'<p class="refi" style="font-size:14px;color:#33403d"><b>Mattel, 2007.</b> In August and September 2007, Mattel recalled more than 20 million toys. Most of the recalled toys had a magnet design problem. The other part of the recall was lead paint, and that part is a supplier story: Mattel\'s supplier subcontracted the painting, and the subcontractor used paint from a supplier that was not authorized, instead of the approved paint.</p>'+
'<p class="refi" style="font-size:14px;color:#33403d"><b>Why it matters here:</b> the reports looked fine, but the spec was not checked where the work was actually done. Afterwards, safety checks were strengthened at the supplier and subcontractor level. It is the same pattern as Vendor B in this course: a green report, a spec nobody verified, and a problem that shows up later as returns.</p>'+
'<p class="refi" style="font-size:14px;color:#33403d"><b>The name for it:</b> the "watermelon effect." Service reports are green on the outside, but the real service, and the experience of the people who receive it, is red on the inside.</p>'+
'<div class="cnotes"><b>After you read it, take notes and bring them to the online meeting:</b><ol><li>What looked fine in the reports?</li><li>What was not checked, and where was the work really done?</li><li>Which of your vendors could have the same risk, and what would you check first?</li></ol></div>'+
'<p class="refi"><a href="https://www.gsb.stanford.edu/faculty-research/case-studies/unsafe-children-mattels-toy-recalls-supply-chain-management" target="_blank">Read the Stanford case study</a> · <a href="https://www.computerweekly.com/opinion/Watermelon-SLAs-making-sense-of-green-and-red-alerts" target="_blank">Read about watermelon SLAs</a></p>')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#rcase,.rcase')){e.preventDefault();showCase()}});

/* Segmenting (Clark & Mayer): show each part when the voice reaches it */
const CH={
 game:[['.story',0],['.role:has(.slot[data-r="vendor"])',3.5],['.role:has(.slot[data-r="sourcing"])',4.5],['.role:has(.slot[data-r="regional"])',5.8],['.role:has(.slot[data-r="customer"])',7.1],['.how',8.2],['.desc',9.6],['.ggrid+div',15]],
 o1:[['.obj',0],['.story',0.5],['.lenswrap .board',8.6],['.how',19.2],['.lenswrap .found',28.5]],
 r1:[['.wr .c.w',1.3],['.wr .c.r',4.7],['.rem',10.2],['.pad>p',12]],
 r2:[['.wr .c.w',0.1],['.wr .c.r',5.6],['.rem',12],['.pad>p',13.6]]
};
let chList=[];
function chSetup(k){chList=[];const spec=CH[k];if(!spec)return;
 spec.forEach(([sel,at])=>{scr().querySelectorAll(sel).forEach(el=>{if(at>0){el.classList.add('chw');chList.push([el,at])}})});VA.ontimeupdate=chTick}
function chTick(){const t=VA.currentTime;chList.forEach(([el,at])=>{if(t>=at&&el.classList.contains('chw')){el.classList.remove('chw');el.classList.add('chin')}})}
function chAll(){chList.forEach(([el])=>{el.classList.remove('chw')});chList=[];VA.ontimeupdate=null}

/* Exit: thank-you screen for everyone, pass or not */
document.addEventListener('click',e=>{if(e.target.id!=='exitc')return;stopClip();updVO();
 const fn=ST.first||'';const pass=ST.quiz.done&&ST.quiz.score>=5;
 const o=document.createElement('div');o.id='bye';o.innerHTML=`<div class="byebox"><div class="byek">VIREON ENERGY</div><h2>Thank you${fn?', '+fn:''}!</h2><p>${pass?'You completed <b>Reducing Returns Through Discovery Metrics</b>. Your certificate is saved in the LMS.':'Thank you for your time and your work. The course stays open in the LMS, and your manager will reach out to plan your next step.'}</p><p>Your next step: bring one real vendor case to your team\'s 30-day check-in.</p><p class="byes">You can close this window now.</p></div>`;
 document.getElementById('stage').appendChild(o);
 try{if(window.parent&&window.parent!==window)window.parent.postMessage({vireon:'exit',pass},'*')}catch(_){}
 try{window.close()}catch(_){}
});
