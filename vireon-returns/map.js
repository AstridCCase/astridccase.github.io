/* Screen 3: Cathy Moore action map that grows step by step, with flowing lines and sound */
const AM={
 goal:{x:20,y:150,w:210,h:190},
 act:[{x:300,y:30},{x:300,y:190},{x:300,y:350}],
 hard:[{x:300,y:118},{x:300,y:278},{x:300,y:438}],
 prac:[{x:620,y:30},{x:620,y:190},{x:620,y:350}],
 trn:{x:920,y:60,w:240,h:150},
 non:{x:920,y:300,w:240,h:170}};
const AMT={
 goalH:{en:'Business goal',es:'Meta del negocio'},
 goal:{en:'Vendor returns under 5% in 90 days',es:'Devoluciones de proveedores menores a 3% en 45 días'},
 acts:[{en:'Read the discovery metrics, not just the SLA',es:'Leer las métricas de descubrimiento, no solo el SLA'},{en:'Decide where to look first, then confirm it with evidence',es:'Encontrar dónde empieza el problema y quién debe participar'},{en:'Fix it as a team and check the numbers every week',es:'Resolverlo en equipo: tablero compartido, un líder, una métrica'}],
 hards:[{en:'Why it\'s hard: return records are incomplete or entered wrong',es:'Por qué cuesta: registros incompletos o mal capturados'},{en:'Why it\'s hard: roles are unclear and areas blame each other',es:'Por qué cuesta: los roles no están claros y las áreas se culpan'},{en:'Why it\'s hard: each area works alone; no one sees the others\' status',es:'Por qué cuesta: cada área trabaja sola; nadie ve el estado de los demás'}],
 pracs:[{en:'Practice: the discovery lens',es:'Práctica: la lupa del descubrimiento'},{en:'Practice: roll the dice, 4 vendor cases',es:'Práctica: lanza el dado, 4 casos'},{en:'Practice: build the fix in the warehouse',es:'Práctica: arma la solución en el almacén'}],
 trnH:{en:'Training intervention',es:'Intervención de capacitación'},
 trn:{en:'This course + the job aid: Find it, fix it together',es:'Este curso + la guía Mapa de causa raíz'},
 nonH:{en:'Also needed (not training)',es:'También se necesita (no es capacitación)'},
 non:{en:'One standard for return records with required reason codes · a weekly vendor review · spec check at onboarding · volume limits in contracts',es:'Un estándar para registros con motivo obligatorio · revisión de especificaciones al incorporar · límites de volumen en contratos'},
 steps:[
  {en:'We start with the business goal: vendor returns under five percent in ninety days.',es:'Empezamos con la meta del negocio: devoluciones de proveedores menores a tres por ciento en cuarenta y cinco días.'},
  {en:'Then we ask: what must people do on the job to reach it? Three actions.',es:'Luego preguntamos: ¿qué debe hacer la gente en el trabajo para lograrla? Tres acciones.'},
  {en:'For each action, why is it hard today? Incomplete records, unclear roles, and areas that work alone.',es:'Para cada acción, ¿por qué cuesta hoy? Registros incompletos, roles poco claros y áreas que trabajan solas.'},
  {en:'Each action gets realistic practice. These are the activities you will do in this course.',es:'Cada acción tiene práctica realista. Son las actividades que harás en este curso.'},
  {en:'The practice becomes the training intervention: this course and one job aid.',es:'La práctica se convierte en la intervención de capacitación: este curso y una guía rápida.'},
  {en:'Training alone is not enough. Some barriers are not about skills, so they need process fixes too.',es:'La capacitación sola no basta. Algunas barreras no son de habilidades, así que también necesitan cambios de proceso.'}]};
let amStep=0,amTimer=null;
function tick(f=520){try{const A=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)());const o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.setValueAtTime(f,A.currentTime);o.frequency.exponentialRampToValueAtTime(f*1.8,A.currentTime+.35);g.gain.setValueAtTime(.0001,A.currentTime);g.gain.exponentialRampToValueAtTime(.18,A.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+.45);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+.5)}catch(e){}}
function nodeBox(x,y,w,h,cls,html,step,key){return `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}" class="amn s${step}"><div xmlns="http://www.w3.org/1999/xhtml" class="ambox ${cls}" data-k="${key||''}">${html}</div></foreignObject>`}
function line(x1,y1,x2,y2,step){const mx=(x1+x2)/2;return `<path class="aml s${step}" d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}"/>`}
R.gaps=()=>{
 const g=AM.goal,done=amStep>=6;
 let svg='';
 AM.act.forEach((a,i)=>{svg+=line(g.x+g.w,g.y+g.h/2,a.x,a.y+38,1)});
 AM.act.forEach((a,i)=>{svg+=line(a.x+250,a.y+38,AM.prac[i].x,AM.prac[i].y+38,3)});
 AM.prac.forEach((p,i)=>{svg+=line(p.x+250,p.y+38,AM.trn.x,AM.trn.y+75,4)});
 AM.hard.forEach((h,i)=>{svg+=`<path class="aml s5" d="M${h.x+250} ${h.y+22} H592 V492 H1040 V${AM.non.y+AM.non.h}"/>`});
 svg+=nodeBox(g.x,g.y,g.w,g.h,'goal',`<small>${L(AMT.goalH)}</small><b>${L(AMT.goal)}</b><div class="gchips"><span>68%→90%</span><span>12%→&lt;5%</span><span>74%→95%</span></div>`,0);
 AM.act.forEach((a,i)=>svg+=nodeBox(a.x,a.y,250,76,'act',`<span class="an">${i+1}</span>${L(AMT.acts[i])}`,1));
 AM.hard.forEach((h,i)=>svg+=nodeBox(h.x,h.y,250,52,'hard',L(AMT.hards[i]),2));
 AM.prac.forEach((p,i)=>svg+=nodeBox(p.x,p.y,250,76,'prac',L(AMT.pracs[i]),3));
 svg+=nodeBox(AM.trn.x,AM.trn.y,AM.trn.w,AM.trn.h,'trn',`<small>${L(AMT.trnH)}</small><b>${L(AMT.trn)}</b>`,4);
 svg+=nodeBox(AM.non.x,AM.non.y,AM.non.w,AM.non.h,'non',`<small>${L(AMT.nonH)}</small>${L(AMT.non)}`,5);
 scr().innerHTML=`${sceneBg()}<div class="pad fade">
 <div class="hdr"><h2>${lang==='es'?'¿Por qué estás aquí? El mapa de acción':'Why are you here? The action map'}</h2></div>
 ${how(lang==='es'?'Presiona <b>Ver cómo crece el mapa</b>. El mapa se arma paso a paso, como lo diseñamos con el método de Cathy Moore: de la meta del negocio a lo que la gente debe hacer, por qué cuesta, la práctica y la solución. Escucha o lee cada paso.':'1. Listen to the introduction. 2. When it ends, the <b>Watch the map grow</b> button appears: press it. 3. The map builds one step at a time: the business goal, what people must do on the job, why it is hard, the practice in this course and the fixes that are not training. Listen to or read each step.')}
 <div class="amwrap"><svg viewBox="0 0 1180 500" class="amsvg" id="amsvg">${svg}</svg>
  <div class="amcap" id="amcap">${amStep?L(AMT.steps[Math.min(amStep,6)-1]):''}</div>
  ${amStep===0?`<div class="amintro"><img src="img/truck.jpg" alt=""><div class="aitext"><small>WHY ARE YOU HERE?</small><b>Three numbers are below target</b><div class="aik"><span><em>68%</em>On-time delivery<i>target 90%</i></span><span><em>12%</em>Error rate<i>target under 5%</i></span><span><em>74%</em>Compliance<i>target 95%</i></span></div></div></div>`:''}
  ${amStep===0?`<button class="btn gogo amgo" id="amgo">▶ ${lang==='es'?'Ver cómo crece el mapa':'Watch the map grow'}</button>`:''}
  ${done?`<button class="btn d amre" id="amre">↻ ${lang==='es'?'Ver otra vez':'Watch again'}</button>`:''}</div></div>`;
 const svgEl=$('#amsvg');for(let s=0;s<6;s++)if(s<amStep)svgEl.classList.add('on'+s);
 if(amStep===6)ST.gaps=new Set([0,1,2]);
 const play=()=>{clearTimeout(amTimer);
  const next=()=>{if(SCREENS[cur]!=='gaps')return;const s=amStep;if(s>=6){ST.gaps=new Set([0,1,2]);VO.speaking=false;R.gaps();updVO();refreshNext();return}
   svgEl.classList.add('on'+s);tick(420+s*70);amStep=s+1;$('#amcap').textContent=L(AMT.steps[s]);$('#amcap').classList.remove('fade');void $('#amcap').offsetWidth;$('#amcap').classList.add('fade');
   let waited=false;const go2=()=>{if(waited)return;waited=true;amTimer=setTimeout(next,600)};
   if(VO.on){playClip('map'+(s+1),go2);setTimeout(go2,12000)}
   else amTimer=setTimeout(go2,2600)};
  next()};
 const b=$('#amgo');if(b)b.onclick=()=>{b.remove();const ai=document.querySelector('.amintro');if(ai)ai.remove();play()};
 const r=$('#amre');if(r)r.onclick=()=>{amStep=0;R.gaps();setTimeout(()=>{const bb=$('#amgo');bb&&bb.click()},50)};
};
NARR.gaps={en:"Why are you here? Our numbers are below target. On-time delivery is sixty-eight percent, the error rate is twelve percent, and compliance is seventy-four percent. To decide what this course should teach, we used action mapping. Press Watch the map grow, and follow it step by step.",
 es:"¿Por qué estás aquí? Nuestros números están debajo de la meta. Las entregas a tiempo están en sesenta y ocho por ciento, la tasa de error en doce por ciento y el cumplimiento en setenta y cuatro por ciento. Para decidir qué enseñar en este curso usamos el mapeo de acciones de Cathy Moore. Presiona Ver cómo crece el mapa y síguelo paso a paso."};
