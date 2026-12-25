/* v2 screens: pastel scene, gauges, discovery lens, big dice */
function sceneBg(){return `<div class="bg plain"></div>`}
const trucks=()=>`<div class="truck t1">${TRUCK('#5fae8f')}</div><div class="truck t2">${TRUCK('#7d9bd6')}</div>`;

/* TITLE */
R.title=()=>{
 scr().innerHTML=`<div class="bg plain"></div><img class="thero fade" src="img/team.jpg" alt="">
 <div class="tcard fade">
  <div class="tkick">VIREON ENERGY</div>
  <h1 class="ttl1">${L(TXT.course)}</h1>
  <p class="tsub">${lang==='es'?'Un curso de descubrimiento para gerentes de abastecimiento y regionales':'A discovery course for sourcing and regional managers'}</p>
  <div class="tpills">${TXT.tcards.map((c,i)=>`<button class="tp ${ST.t.has(i)?'seen':'tblink'}" data-i="${i}"><span class="tn">${i+1}</span>${L(c.k)}</button>`).join('')}</div>
  <button class="btn ${ST.t.size>=TXT.tcards.length?'gogo':'stlock'}" id="st" ${ST.t.size>=TXT.tcards.length?'':'disabled'}>${L(TXT.start)}</button><p class="sthint" id="sth">${ST.t.size>=TXT.tcards.length?'You read everything. You can start the course.':'Open all '+TXT.tcards.length+' tabs first. Then you can start the course.'}</p>
 </div>
 <div class="host fade"><div class="bubble r">${L(TXT.haleyHi)}</div><img src="img/haley.jpg" alt=""></div>`;
 scr().querySelectorAll('.tp').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ST.t.add(i);b.classList.add('seen');b.classList.remove('tblink');const all=ST.t.size>=TXT.tcards.length,st=$('#st');st.disabled=!all;st.classList.toggle('stlock',!all);st.classList.toggle('gogo',all);$('#sth').textContent=all?'You read everything. You can start the course.':'Open all '+TXT.tcards.length+' tabs first ('+ST.t.size+' of '+TXT.tcards.length+'). Then you can start the course.';pop(L(TXT.tcards[i].h),L(TXT.tcards[i].b));const bx=document.querySelector('#pop .box');if(bx){bx.classList.add('wipe');bx.querySelectorAll('h2,h3,p,li,table').forEach((e,k)=>{e.classList.add('wl');e.style.animationDelay=(0.9+k*0.35)+'s'})}});
  $('#st').onclick=askName;
};
function askName(){
 const es=lang==='es';
 pop(es?'¡Hola! Antes de empezar':'Hello! Before you start',`<p>${es?'Para recibir tu certificado necesitas:':'To earn your certificate you need to:'}</p>
 <ol><li>${es?'Completar las 10 pantallas en orden.':'Complete all 10 screens in order.'}</li><li>${es?'Terminar cada actividad (Siguiente se desbloquea al terminar).':'Finish every activity (Next unlocks when you do).'}</li><li>${es?'Obtener 80% o más en la evaluación final (5 de 6).':'Score 80% or more on the final check (5 of 6).'}</li></ol>
 <p style="margin-top:8px">${es?'Consejo: revisa la guía rápida antes de responder.':'Tip: review the job aid before you answer.'}</p>
 <p style="margin-top:14px;font-size:19px"><b>${es?'¿Cuál es tu nombre y apellido? Así lo pondremos en tu certificado.':'What is your first and last name? We\'ll put it on your certificate.'}</b></p>
 <div style="display:flex;gap:10px;margin-top:8px"><input id="nmIn" maxlength="50" value="${ST.name||''}" placeholder="${es?'Nombre y apellido':'First and last name'}" style="flex:1;font-size:18px;padding:10px 12px;border:2px solid #c9c5b8;border-radius:10px"><button class="btn gogo" id="nmGo">${es?'Listo':'Done'} ▶</button></div>
 <p class="small" id="nmErr" style="margin-top:6px"></p>`);
 const go1=()=>{const v=$('#nmIn').value.trim().replace(/[<>&"]/g,'');if(!v){$('#nmErr').textContent=es?'Escribe tu nombre y apellido para continuar.':'Type your first and last name to continue.';return}
  ST.name=v;ST.first=v.split(/\s+/)[0];
  pop((es?'¡Hola, ':'Hi, ')+ST.first+'!',`<p style="font-size:19px">${es?'Este nombre aparecerá en tu certificado:':'This is the name that will go on your certificate:'}</p>
   <div style="font-family:Oswald;font-size:38px;color:#c27400;margin:10px 0 16px;border-bottom:2px solid #e4e0d2;padding-bottom:6px">${ST.name}</div>
   <div style="display:flex;gap:10px"><button class="btn d" id="nmEdit">${es?'Cambiar':'Change it'}</button><button class="btn gogo" id="nmStart">${es?'¡Vamos!':'Let\'s go!'} ▶</button></div>`);
  $('#nmEdit').onclick=askName;$('#nmStart').onclick=()=>{closePop();go(1)}};
 $('#nmGo').onclick=go1;$('#nmIn').onkeydown=e=>{if(e.key==='Enter')go1()};setTimeout(()=>{const f=$('#nmIn');if(f)f.focus()},50);
}

/* GAPS: gauges */
const GAUGES=[
 {n:TXT.bars[0].n,v:68,t:90,max:100,unit:'%',good:'up',m:{en:'22 points below target. Late parts slow every station build.',es:'22 puntos debajo de la meta. Las piezas tarde retrasan cada estación.'}},
 {n:TXT.bars[1].n,v:12,t:5,max:25,unit:'%',good:'down',m:{en:'More than twice the target. Every error becomes a return.',es:'Más del doble de la meta. Cada error se vuelve una devolución.'}},
 {n:TXT.bars[2].n,v:74,t:95,max:100,unit:'%',good:'up',m:{en:'21 points below target. Specs and contracts are not being followed.',es:'21 puntos debajo de la meta. No se siguen las especificaciones ni los contratos.'}}];
function gaugeSVG(g,run){
 const ang=v=>-90+180*Math.min(v,g.max)/g.max;
 const pt=(v,r)=>{const a=(ang(v)-90)*Math.PI/180;return [110+r*Math.cos(a),120+r*Math.sin(a)]};
 const [tx,ty]=pt(g.t,92),[tx2,ty2]=pt(g.t,70);
 return `<svg viewBox="0 0 220 140" class="gsvg"><path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="#ece7da" stroke-width="18" stroke-linecap="round"/>
 <path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="${run?'#f6b24a':'#ece7da'}" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="${run?100*Math.min(g.v,g.max)/g.max:0} 100" style="transition:stroke-dasharray 1.4s ease"/>
 <line x1="${tx2}" y1="${ty2}" x2="${tx}" y2="${ty}" stroke="#2f6f5e" stroke-width="5" stroke-linecap="round"/>
 <g class="needle" style="transform:rotate(${run?ang(g.v):-90}deg)"><line x1="110" y1="120" x2="110" y2="44" stroke="#3b3f4a" stroke-width="5" stroke-linecap="round"/></g><circle cx="110" cy="120" r="9" fill="#3b3f4a"/></svg>`;
}
R.gaps=()=>{
 const done=ST.gaps.size===3;
 scr().innerHTML=`${sceneBg('','truck')}<div class="pad fade">
 <div class="hdr"><h2>${L(TXT.gapTitle)}</h2></div>
 ${how(lang==='es'?'Presiona <b>Revisar</b> en cada medidor para ver el número real frente a la meta. Revisa los 3 para desbloquear Siguiente.':'Press <b>Run check</b> on each gauge to see the real number against the target. Run all 3 to unlock Next.')}
 <div class="gauges">${GAUGES.map((g,i)=>{const run=ST.gaps.has(i);return `<div class="gauge ${run?'run':''}">
  <div class="gk">${L(g.n)}</div>${gaugeSVG(g,run)}
  <div class="gv ${run?'blink':''}">${run?g.v+g.unit:'?'}</div><div class="gt">${lang==='es'?'Meta':'Target'}: ${g.good==='down'?(lang==='es'?'menos de ':'under '):''}${g.t}${g.unit}</div>
  ${run?`<p class="gm fade">${L(g.m)}</p>`:`<button class="btn gogo gbtn" data-i="${i}">${lang==='es'?'Revisar':'Run check'}</button>`}</div>`}).join('')}</div>
 ${done?`<div class="gnotes fade"><div><b>${lang==='es'?'El mapa de acción':'The action map'}</b>${lang==='es'?'Con el mapeo de acciones de Cathy Moore partimos de la meta del negocio: <b>menos de 3% de devoluciones en 45 días</b>. Luego mapeamos lo que la gente debe <b>hacer</b>: leer los datos, encontrar la causa y resolverla en equipo. Los problemas no se reportan y los registros están incompletos, así que practicarás esas acciones.':'Using action mapping, we started with the business goal: <b>returns under 5% in 90 days</b>. Then we mapped what people need to <b>do</b>: spot the warning signs, decide where to look, confirm it, and fix it as a team week by week. Issues go unreported and records are incomplete, so you will practice those actions.'}</div>
 <div><b>${lang==='es'?'Después del curso':'After this course'}</b>${lang==='es'?'Discusión en línea en el LMS y reuniones de seguimiento con las partes interesadas para cerrar cada brecha.':'Online discussion in the LMS and check-in meetings with stakeholders to close every gap.'}</div></div>`:''}
 </div>`;
 scr().querySelectorAll('.gbtn').forEach(b=>b.onclick=()=>{ST.gaps.add(+b.dataset.i);R.gaps();refreshNext()});
};

/* OBJ 1: discovery lens */
const CLUES=[{x:150,y:110},{x:430,y:95},{x:560,y:200},{x:250,y:220}];
R.o1=()=>{
 const s=ST.o1;const all=s.m.size===4;
 scr().innerHTML=`${sceneBg('','team')}<div class="pad fade">${remind()}<div class="hdr"><span class="tag n">${L(TXT.o1)}</span><h2>${lang==='es'?'La lupa del descubrimiento':'The discovery lens'}</h2></div>
 <div class="obj"><span>${L(TXT.o1p)}</span><span>${L(TXT.o1o)}</span></div>
 ${all?'':`<div class="story">${lang==='es'?'<b>Por qué haces esto (acción 1 del mapa):</b> el tablero del Proveedor A dice <b>SLA 98% · En orden</b>. Pero las devoluciones de este proveedor siguen llegando. Un número verde puede esconder el problema real. La <b>lupa del descubrimiento</b> te deja ver los datos que el tablero no muestra.':'<b>Why you are doing this (action 1 on the map):</b> Vendor A\'s scorecard says <b>SLA 98% · On track</b>. But returns from this vendor keep coming in. A green number can hide the real problem. The <b>discovery lens</b> lets you see the data the scorecard does not show.'}</div>`}
 ${how(lang==='es'?'1. Mueve el mouse sobre el tablero. La <b>lupa sigue tu mouse</b>. 2. Pon la lupa sobre cada <b>?</b> naranja (o presiona el <b>?</b>). 3. Cada dato escondido aparece a la derecha con su explicación. 4. Cuando tengas los 4, presiona el <b>Ejemplo</b> verde y el <b>Contraejemplo</b> gris. Siguiente se desbloquea después.':'1. Move your mouse over the scorecard. The <b>lens follows your mouse</b>. 2. Put the lens on each orange <b>?</b> (or just press the <b>?</b>). 3. Each hidden number appears on the right with what it means. 4. When you have all 4, a new vendor appears: decide what to do. Next unlocks after that.')}
 <div class="lenswrap ${all?'o1all':''} ${ST.o1.d&&ST.o1.d.started?'gone':''}">
  <div class="board" id="board">
   <div class="surf"><div class="sh">${L(TXT.vendorA)}</div><div class="bigok">SLA 98%</div><div class="ok2">✓ ${lang==='es'?'En orden':'On track'}</div>
    <div class="fakerows"><i></i><i></i><i></i></div>${CLUES.map((c,i)=>s.m.has(i)?'':`<div class="qmark" data-i="${i}" style="left:${c.x-20}px;top:${c.y-20}px">?</div>`).join('')}</div>
   <div class="hid" id="hid"><div class="sh">${L(TXT.vendorA)} · ${lang==='es'?'datos de descubrimiento':'discovery data'}</div>
    ${TXT.mets.map((m,i)=>`<div class="clue ${s.m.has(i)?'got':''}" style="left:${CLUES[i].x-80}px;top:${CLUES[i].y-38}px"><div class="ck">${L(m.k)}</div><div class="cv ${m.c}">${m.v}</div><div class="cs">${L(m.s)}</div></div>`).join('')}</div>
   <div class="lens" id="lens"><span></span></div>
  </div>
  <div class="found"><div class="fh">${lang==='es'?'Pistas encontradas':'Clues found'} <b>${s.m.size}/4</b></div>
   ${TXT.mets.map((m,i)=>`<div class="fi ${s.m.has(i)?'on fade':''}">${s.m.has(i)?`<b>${L(m.k)} · ${m.v}</b><br>${L(m.r)}`:'<span>?</span>'}</div>`).join('')}</div>
 </div>
 ${all?(ST.o1.d&&ST.o1.d.started?decHTML():`<div class="dgo fade"><button class="btn gogo" id="dstart">Your turn: a new vendor ▶</button></div>`):''}
 </div>`;
 const board=$('#board'),hid=$('#hid'),lens=$('#lens');
 let lx=s.lx??80,ly=s.ly??80;const R0=78;
 const place=()=>{lens.style.left=(lx-R0)+'px';lens.style.top=(ly-R0)+'px';hid.style.clipPath=`circle(${R0-4}px at ${lx}px ${ly}px)`;
  CLUES.forEach((c,i)=>{if(!s.m.has(i)&&Math.hypot(c.x-lx,c.y-ly)<60){s.m.add(i);s.lx=lx;s.ly=ly;R.o1();refreshNext()}})};
 place();
 let drag=false;const sc=()=>board.getBoundingClientRect().width/board.offsetWidth;
 const mv=e=>{const r=board.getBoundingClientRect(),k=sc();lx=Math.max(0,Math.min(board.offsetWidth,(e.clientX-r.left)/k));ly=Math.max(0,Math.min(board.offsetHeight,(e.clientY-r.top)/k));place()};
 board.onpointerdown=e=>{drag=true;board.setPointerCapture(e.pointerId);mv(e)};board.onpointermove=mv;board.onpointerup=()=>{drag=false};
 scr().querySelectorAll('.qmark').forEach((q,ii)=>q.onclick=ev=>{ev.stopPropagation();const i=+q.dataset.i;lx=CLUES[i].x;ly=CLUES[i].y;place()});
 if(all){const ds=$('#dstart');if(ds)ds.onclick=()=>{ST.o1.d=ST.o1.d||{tries:0,done:false,last:null};ST.o1.d.started=true;R.o1()};decWire()}
};

/* DICE: big die, same format */
R.dice=()=>{
 const d=ST.dice;const c=d.cur!=null?TXT.cases[d.cur]:null;const solved=Object.keys(d.res).length;
 scr().innerHTML=`${sceneBg('','warehouse')}<div class="pad fade">${remind()}<div class="hdr"><span class="tag n">${L(TXT.o2)}</span><h2>${L(TXT.o2t)}</h2></div>
 <div class="obj"><span>${L(TXT.o2o)}</span></div><div class="story">${lang==='es'?'<b>Por qué haces esto (acción 2 del mapa):</b> cuando las devoluciones suben, la tentación es culpar al almacén o a Servicio al Cliente. Estos 4 casos reales te entrenan a buscar dónde empieza el problema antes de decidir quién del equipo lidera.':'<b>Why you are doing this (action 2 on the map):</b> when returns go up, people blame the warehouse or Customer Service. Data does not give you the answer. It shows you where to look first. These 4 real cases train you to choose where to investigate and how to confirm it.'}</div>${how(L(TXT.o2how))}</div>
 <div class="table2"><div class="felt">${cubeHTML()}</div>
  <button class="btn ${c&&!d.lock?'':'gogo'} rollbig" id="roll" ${(c&&!d.lock)||solved===4||d.rolling?'disabled':''}>${solved?L(TXT.rollAgain):L(TXT.roll)}</button>
  <div class="chips">${TXT.cases.map((_,i)=>`<span class="${d.res[i]===true?'ok':d.res[i]===false?'no':''}">${i+1}</span>`).join('')}</div>
  ${solved===4?`<div class="tag g blink" style="margin-top:8px">${L(TXT.allCases)}</div>`:''}</div>
 <div class="case2">${c?`<div class="cpanel slidein"><img class="cimg" src="img/case${d.cur+1}.jpg" alt=""><div class="tag" style="margin-bottom:6px">${L(TXT.rolled)} ${d.cur+1}</div><h3>${L(c.t)}</h3><div class="cb">${L(c.c)}</div>
  ${d.lock?'':'<div class="timer"><i id="tm"></i></div>'}
  <div class="opts">${c.o.map((o,i)=>`<button class="opt" data-i="${i}" ${d.lock?'disabled':''}><span class="n">0${i+1}</span>${L(o)}</button>`).join('')}</div></div>`
  :`<div class="cwait">${TXT.cases.map((k,i)=>`<div class="ctok ${i in d.res?'done':''}" style="background-image:linear-gradient(90deg,#fff 45%,rgba(255,255,255,.2)),url(img/case${i+1}.jpg)"><span>${i+1}</span>${L(k.t)}</div>`).join('')}<p>${lang==='es'?'Cada número es un caso real de proveedor.':'Each number is a real vendor case.'}</p></div>`}</div>`;
 $('#roll').onclick=rollDice;
 scr().querySelectorAll('.opt').forEach(b=>b.onclick=()=>answerDice(+b.dataset.i));
 if(c&&!d.lock)startTimer();
};

/* Objective 1 practice: a new all-green vendor. Show, don't tell. */
const DEC={
 q:'Your director asks: <b>"Vendor D looks great. Should we renew their contract for another year?"</b> What do you do?',
 o:[{t:'Renew it. 98% on time means they are doing a great job.',ok:false,
     c:'You trusted the green number. <b>90 days later:</b> Vendor D\'s return rate climbed from 3% to 9%, complaints are up 30%, and 4 in 10 return records have no reason code, so nobody saw it coming. The 98% only measured timing.'},
    {t:'Renew it and give them a bonus for on-time delivery.',ok:false,
     c:'You rewarded the only number that was green. <b>90 days later:</b> returns are at 9% and complaints are up 30%. The bonus paid for speed while quality got worse, and nobody was looking.'},
    {t:'Before deciding, look behind the 98%: the return rate, the top return reasons, records with no reason code and complaints.',ok:true,
     c:'Right. Behind the green, Vendor D\'s return rate went from 3% to 6% in two months and is still rising, and complaints are up 18%. You caught it early, before renewing, and now the team knows where to look.'},
    {t:'Replace Vendor D right away, just to be safe.',ok:false,
     c:'There is no evidence of a problem yet. Acting without data is as risky as trusting the green. First look behind the number, then decide.'}],
 trend:[3,3,4,5,6,8,9]
};
function decHTML(){const d=ST.o1.d||(ST.o1.d={tries:0,done:false,last:null});
 const res=d.last!=null?DEC.o[d.last]:null;
 return `<div class="dec fade"><div class="dvend"><div class="dk">Your turn · a new vendor</div><div class="dn">Vendor D</div><div class="dbig">SLA 98%</div><div class="dok">✓ On track · on budget</div></div>
 <div class="dq"><p>${DEC.q}</p>${res?`<div class="dres ${res.ok?'ok':'no'}"><div class="dbars">${(res.ok?DEC.trend.slice(0,5):DEC.trend).map((v,i)=>`<i style="height:${v*9}px;animation-delay:${i*0.15}s"><em>${v}%</em></i>`).join('')}<span>Return rate behind the 98%</span></div><p>${res.c}</p>
  ${d.done?'':`<button class="btn gogo" id="dagain">Try again (2 of 2)</button>`}</div>`
 :`<div class="dopts">${DEC.o.map((o,i)=>`<button class="opt dopt" data-i="${i}"><span class="n">${'ABCD'[i]}</span>${o.t}</button>`).join('')}</div>`}</div></div>`}
function decWire(){const d=ST.o1.d;if(!d)return;
 scr().querySelectorAll('.dopt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,o=DEC.o[i];d.tries++;d.last=i;
  if(o.ok||d.tries>=2){d.done=true}
  R.o1();refreshNext();
  if(d.done){const right=o.ok;setTimeout(()=>fb(right?'ok':'no',right?L(TXT.correct):L(TXT.sorry),
   (right?'':'The right move was to look behind the 98% before deciding. ')+'<b>Remember this:</b> the green target is not the whole story. Behind a good number, problems can creep up that nobody sees: returns, reasons, missing records and complaints. Don\'t trust one number. Look behind it, then decide.'+learned('o1'),
   L(TXT.cont),()=>{const f=document.querySelector('.fb');if(f)f.remove()}),2200)}
 });
 const ag=$('#dagain');if(ag)ag.onclick=()=>{d.last=null;R.o1()};
}
