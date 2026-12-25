let lang='en';
const L=o=>o==null?'':(typeof o==='string'?o:(o[lang]??o.en));
const $=s=>document.querySelector(s);
const scr=()=>$('#scr');
const ST={t:new Set(),g:{tries:0,done:false,map:{},sel:null,res:null},
  gaps:new Set(),o1:{m:new Set(),e:new Set()},
  dice:{order:[],cur:null,tries:0,res:{},rolling:false,face:1,ans:null,lock:false},
  o3:{v:new Set(),a:null,o:null,m:null,tries:0,done:false,ok:false},
  quiz:{i:0,score:0,ans:[],pick:[],done:false,att:1},rq:{r1:[],r2:[]},name:''};
let key='r1';
let cur=0, timerId=null;
const SCREENS=['title','game','gaps','o1','dice','r1','o3','r2','quiz','end'];
const unlocked=()=>({
 title:true, game:ST.g.done, gaps:ST.gaps.size===3&&!!(ST.calc&&ST.calc.done), o1:ST.o1.m.size===4&&!!(ST.o1.d&&ST.o1.d.done),
 dice:Object.keys(ST.dice.res).length===4, r1:RQ.r1.every((_,j)=>ST.rq.r1[j]&&ST.rq.r1[j].done), o3:ST.o3.done, r2:RQ.r2.every((_,j)=>ST.rq.r2[j]&&ST.rq.r2[j].done), quiz:ST.quiz.done&&(ST.quiz.score>=5||ST.quiz.att>=2), end:true})[SCREENS[cur]];
function how(t){return `<div class="how"><b>${L(TXT.howto)}</b> ${t}</div>`}
function remind(){return `<div class="remind" onclick="openJA()">${L(TXT.remindJA)} ▸</div>`}
function chrome(){
 $('#ttl').textContent=L(TXT.course);
 $('#jab').textContent=L(TXT.jobaid);
 $('#bk').textContent=L(TXT.back);$('#nx').textContent=L(TXT.next);
 document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
 const r=$('#road');r.innerHTML=SCREENS.map((s,i)=>`<span class="${i<cur?'done':i===cur?'now':''}"></span>`).join('');
 $('#count').textContent=`${cur+1} ${L(TXT.of)} ${SCREENS.length}`;
 const first=cur===0,last=cur===SCREENS.length-1;
 $('#bk').classList.toggle('hide',first);$('#nx').classList.toggle('hide',first||last);
 $('#bot').style.display=first?'none':'flex';$('#scr').style.bottom=first?'0':'62px';
 refreshNext();
}
function refreshNext(){const ok=unlocked();const n=$('#nx');n.disabled=!ok;n.classList.toggle('gogo',!!ok&&SCREENS[cur]!=='r1'&&SCREENS[cur]!=='r2');}
function go(i){clearInterval(timerId);cur=i;closePop();render();}
function render(){chrome();R[SCREENS[cur]]();}
function pop(h,b){closePop();const d=document.createElement('div');d.className='pop';d.id='pop';d.innerHTML=`<div class="box fade"><button class="x" onclick="closePop()">×</button><h3>${h}</h3>${b}</div>`;d.onclick=e=>{if(e.target===d)closePop()};$('#stage').appendChild(d)}
function closePop(){const p=$('#pop');if(p)p.remove()}
function fb(kind,title,text,btn,cb){if(ST.name&&(title===L(TXT.correct)||title===L(TXT.incorrect)))title=title+', '+(ST.first||ST.name);const o=$('.fb');if(o)o.remove();const d=document.createElement('div');d.className='fb '+kind;d.innerHTML=`<div class="ft">${title}</div><p>${text}</p><button class="${kind==='ok'||btn===L(TXT.cont)?'gogo':''}">${btn}</button>`;d.querySelector('button').onclick=()=>{d.remove();cb&&cb()};scr().appendChild(d)}
function openJA(){
 const imgs=['vendor','sourcing','sourcing','vendor',''];
 const b=`<div class="ja2"><div class="jahead"><img src="img/team.jpg" alt=""><p>${lang==='es'?'Usa estos 4 pasos antes de responder. Las devoluciones se corrigen en equipo.':'Use these 4 steps before you answer. Returns get fixed as a team.'}</p></div>
 <div class="jagrid">${TXT.jaSteps.map((s,i)=>`<div class="jastep"><span class="num">${i+1}</span><div>${L(s)}</div></div>`).join('')}</div>
 <table><tr><th>${L(TXT.jaTh[0])}</th><th>${L(TXT.jaTh[1])}</th></tr>${TXT.jaRows.map((r,i)=>`<tr><td>${L(r[0])}</td><td><div class="jaw">${imgs[i]?`<img src="img/${imgs[i]}.jpg" alt="">`:''}<b>${L(r[1])}</b></div></td></tr>`).join('')}</table></div>`;
 pop(L(TXT.jaT),b)}
const R={};
/* 1 TITLE */
R.title=()=>{
 scr().innerHTML=`<div class="t-photo"></div><div class="t-band">
 <h1>${L(TXT.welcome)}</h1><div class="sub">${L(TXT.course)}</div>
 <div class="t-cards">${TXT.tcards.map((c,i)=>`<button class="${ST.t.has(i)?'seen':''}" data-i="${i}">${L(c.k)}<span>${L(TXT.press)}</span></button>`).join('')}</div>
 <div class="t-start"><button class="btn gogo" id="st">${L(TXT.start)}</button></div></div>
 <img class="t-haley fade" src="img/haley.jpg" alt="">
 <div class="bubble l fade" style="right:330px;top:300px;width:300px">${L(TXT.haleyHi)}</div>`;
 scr().querySelectorAll('.t-cards button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ST.t.add(i);b.classList.add('seen');pop(L(TXT.tcards[i].h),L(TXT.tcards[i].b))});
 $('#st').onclick=()=>go(1);
};
/* 2 GAME */
R.game=()=>{
 const g=ST.g;
 scr().innerHTML=`<div class="pad fade"><div class="hdr"><span class="tag">${lang==='es'?'Calentamiento':'Warm-up'}</span><h2>${L(TXT.gTitle)}</h2></div>
 <div class="story">${lang==='es'?'<b>Por qué haces esto:</b> para resolver un problema en equipo (acción 2 del mapa), primero necesitas saber qué le toca a cada rol. Si no, se culpan entre áreas en vez de trabajar juntos.':'<b>Why you are doing this:</b> Vireon is moving to a 100% team approach. Everyone knows what the others do and contributes beyond their own role, and that is also how people grow and get promoted here. Before you solve any case, learn what each role brings to the team.'}</div>${how(L(TXT.gHow))}
 <div class="ggrid">${TXT.roles.map((r,i)=>`<div class="desc ${Object.values(g.map).includes(i)?'used':''} ${g.sel===i?'sel':''}" data-i="${i}" draggable="true">${L(r.d)}</div>`).join('')}
 ${shuffleFixed().map(ri=>{const r=TXT.roles[ri];const di=g.map[r.id];const cls=g.res?(g.res[r.id]?'ok':'bad'):'';
  return `<div class="role"><div class="face"><img src="img/${r.img}.jpg" alt=""></div><div class="lab">${L(r.n)}</div><div class="slot ${cls}" data-r="${r.id}">${di!=null?L(TXT.roles[di].d):'<span class="small">+</span>'}</div></div>`}).join('')}</div>
 <div style="text-align:center;margin-top:12px"><button class="btn d" id="chk" ${Object.keys(g.map).length<4||g.done?'disabled':''}>${L(TXT.check)}</button></div></div>`;
 scr().querySelectorAll('.desc').forEach(d=>{d.onclick=()=>{g.sel=+d.dataset.i;R.game()};d.ondragstart=e=>{g.sel=+d.dataset.i;e.dataTransfer.setData('text','x')}});
 scr().querySelectorAll('.slot').forEach(s=>{const put=()=>{if(g.done)return;const id=s.dataset.r;if(g.sel==null){if(g.map[id]!=null){delete g.map[id];g.res=null;R.game()}return}
   for(const k in g.map)if(g.map[k]===g.sel)delete g.map[k];g.map[id]=g.sel;g.sel=null;g.res=null;R.game()};
  s.onclick=put;s.ondragover=e=>{e.preventDefault();s.classList.add('hot')};s.ondragleave=()=>s.classList.remove('hot');s.ondrop=e=>{e.preventDefault();put()}});
 $('#chk').onclick=()=>{
  g.res={};let all=true;TXT.roles.forEach((r,i)=>{g.res[r.id]=g.map[r.id]===i;if(!g.res[r.id])all=false});g.tries++;R.game();
  if(all){g.done=true;fb('ok',L(TXT.correct),L(TXT.gOk)+learned('game'),L(TXT.cont),refreshNext)}
  else if(g.tries<2){fb('no',L(TXT.incorrect),L(TXT.gNo),L(TXT.again),()=>{for(const k in g.map)if(!g.res[k])delete g.map[k];g.res=null;R.game()})}
  else{fb('no',L(TXT.incorrect),L(TXT.sorry),L(TXT.cont),()=>{TXT.roles.forEach((r,i)=>g.map[r.id]=i);g.res=Object.fromEntries(TXT.roles.map(r=>[r.id,true]));g.done=true;R.game();refreshNext()})}
 };
};
function shuffleFixed(){return [1,3,0,2]}
/* 3 GAPS */
R.gaps=()=>{
 scr().innerHTML=`<div class="pad fade"><div class="hdr"><h2>${L(TXT.gapTitle)}</h2></div>${how(L(TXT.gapHow))}
 <div class="flips">${TXT.flips.map((f,i)=>`<div class="flip ${ST.gaps.has(i)?'on':''}" data-i="${i}"><div class="in">
  <div class="f" style="background:${f.c};${i===0?'color:#1d1406':''}">${L(f.f)}<small>${L(f.s)}</small><small>⟳ ${L(TXT.press)}</small></div>
  <div class="bk">${f.kind==='bars'?barsHTML():L(f.b)}</div></div></div>`).join('')}</div>
 </div>`;
 scr().querySelectorAll('.flip').forEach(f=>f.onclick=()=>{const i=+f.dataset.i;ST.gaps.add(i);f.classList.add('on');if(i===0)setTimeout(animBars,350);refreshNext()});
 if(ST.gaps.has(0))setTimeout(animBars,50);
};
function barsHTML(){return `<h3>${L(TXT.barsH)}</h3>${TXT.bars.map(b=>`<div class="bar"><div class="l"><span>${L(b.n)}</span><span class="blink" style="color:#c26a12">${b.lbl}</span></div><div class="tr"><div class="v" data-v="${b.inv?b.v*4:b.v}"></div><div class="tg" style="left:${b.inv?b.t*4:b.t}%"></div></div></div>`).join('')}<p class="small" style="margin-top:10px">| = ${lang==='es'?'meta':'target'}</p>`}
function animBars(){scr().querySelectorAll('.bar .v').forEach(v=>v.style.width=v.dataset.v+'%')}
/* 4 OBJ 1 */
R.o1=()=>{
 const s=ST.o1;
 scr().innerHTML=`<div class="pad fade">${remind()}<div class="hdr"><span class="tag n">${L(TXT.o1)}</span><h2>${L(TXT.o1t)}</h2></div>
 <div class="obj"><span>${L(TXT.o1p)}</span><span>${L(TXT.o1o)}</span></div>${how(L(TXT.o1how))}
 <div class="small" style="font-weight:800">${L(TXT.vendorA)}</div>
 <div class="sc">${TXT.mets.map((m,i)=>`<div class="met ${m.c} ${s.m.has(i)?'seen':''}" data-i="${i}"><div class="k">${L(m.k)}</div><div class="val ${s.m.has(i)?'':'blink'}">${m.v}</div><div class="st">${L(m.s)}</div>${s.m.has(i)?`<div class="reveal fade">${L(m.r)}</div>`:''}</div>`).join('')}</div>
 <div class="exs"><div class="ex y ${s.e.has(0)?'':'closed'}" data-e="0" data-hint="${L(TXT.exHint)}"><h3>${L(TXT.ex)}</h3><p>${L(TXT.exT)}<br><b>${L(TXT.exWhy)}</b></p></div>
 <div class="ex n ${s.e.has(1)?'':'closed'}" data-e="1" data-hint="${L(TXT.exHint)}" style="background:#5a6b85"><h3>${L(TXT.nex)}</h3><p>${L(TXT.nexT)}<br><b>${L(TXT.nexWhy)}</b></p></div></div></div>`;
 scr().querySelectorAll('.met').forEach(m=>m.onclick=()=>{s.m.add(+m.dataset.i);R.o1();refreshNext()});
 scr().querySelectorAll('.ex').forEach(e=>e.onclick=()=>{s.e.add(+e.dataset.e);R.o1();refreshNext()});
};
/* 5 DICE */
const FACE={1:'rotateX(0deg) rotateY(0deg)',2:'rotateX(-90deg)',3:'rotateY(-90deg)',4:'rotateY(90deg)',5:'rotateX(90deg)',6:'rotateY(180deg)'};
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function cubeHTML(){return `<div class="scene3d"><div class="cube" id="cube" style="transform:${FACE[ST.dice.face]}">${[1,2,3,4,5,6].map(n=>`<div class="fc f${n}">${[...Array(9)].map((_,k)=>`<i class="${PIPS[n].includes(k)?'p':''}"></i>`).join('')}</div>`).join('')}</div></div>`}
R.dice=()=>{
 const d=ST.dice;const c=d.cur!=null?TXT.cases[d.cur]:null;const solved=Object.keys(d.res).length;
 scr().innerHTML=`<div class="pad fade">${remind()}<div class="hdr"><span class="tag n">${L(TXT.o2)}</span><h2>${L(TXT.o2t)}</h2></div>
 <div class="obj"><span>${L(TXT.o2o)}</span></div>${how(L(TXT.o2how))}</div>
 <div class="dicezone">${cubeHTML()}
  <button class="btn ${c&&!d.lock?'':'gogo'}" id="roll" ${(c&&!d.lock)||solved===4||d.rolling?'disabled':''}>${solved?L(TXT.rollAgain):L(TXT.roll)}</button>
  <div class="chips">${TXT.cases.map((_,i)=>`<span class="${d.res[i]===true?'ok':d.res[i]===false?'no':''}">${i+1}</span>`).join('')}</div>
  ${solved===4?`<div class="tag g blink" style="margin-top:10px">${L(TXT.allCases)}</div>`:''}</div>
 <div class="case">${c?`<div class="tag" style="margin-bottom:6px">${L(TXT.rolled)} ${d.cur+1}</div><h3 style="font-size:22px;color:#1e3b36;margin-bottom:6px">${L(c.t)}</h3><div class="cb">${L(c.c)}</div>
  ${d.lock?'':'<div class="timer"><i id="tm"></i></div>'}
  <div class="opts">${c.o.map((o,i)=>`<button class="opt" data-i="${i}" ${d.lock?'disabled':''}><span class="n">0${i+1}</span>${L(o)}</button>`).join('')}</div>`
  :`<img src="img/haley.jpg" style="width:230px;margin:30px 0 0 120px" alt=""><div class="bubble l" style="position:absolute;left:390px;top:70px;width:340px">${lang==='es'?'Cada número del dado es un caso real. ¿Listo? ¡Lanza el dado!':'Each number on the die is a real case. Ready? Roll the dice!'}</div>`}</div>`;
 $('#roll').onclick=rollDice;
 scr().querySelectorAll('.opt').forEach(b=>b.onclick=()=>answerDice(+b.dataset.i));
 if(c&&!d.lock)startTimer();
};
function rollDice(){
 const d=ST.dice;if(d.rolling)return;const left=[0,1,2,3].filter(i=>!(i in d.res));if(!left.length)return;
 d.rolling=true;const pick=left[Math.floor(Math.random()*left.length)];
 const cube=$('#cube');const spins=`rotateX(${720+Math.floor(Math.random()*3)*90}deg) rotateY(${720+Math.floor(Math.random()*3)*90}deg)`;
 cube.style.transition='transform .6s ease-in';cube.style.transform=spins;
 setTimeout(()=>{cube.style.transition='transform .9s cubic-bezier(.2,.9,.3,1.2)';d.face=pick+1;cube.style.transform=FACE[d.face]},600);
 setTimeout(()=>{d.rolling=false;d.cur=pick;d.tries=0;d.lock=false;R.dice()},1600);
}
function startTimer(){clearInterval(timerId);let t=45;const el=$('#tm');timerId=setInterval(()=>{t-=.1;if(el)el.style.width=(t/45*100)+'%';if(t<=0){clearInterval(timerId);answerDice(-1)}},100)}
function answerDice(i){
 const d=ST.dice,c=TXT.cases[d.cur];if(d.lock)return;clearInterval(timerId);d.tries++;
 const btns=scr().querySelectorAll('.opt');
 if(i===c.a){btns[i].classList.add('good');d.res[d.cur]=d.tries===1?true:true;d.lock=true;btns.forEach(b=>b.disabled=true);
  fb('ok',L(TXT.correct),L(c.f[i])+' <b>Next: how would you confirm it?</b>',L(TXT.cont),()=>askConfirm(c));return}
 if(i>=0)btns[i].classList.add('bad');
 const msg=i<0?L(TXT.timeup):L(c.f[i]);
 if(d.tries<2){btns.forEach(b=>b.disabled=true);fb('no',i<0?L(TXT.timeup):L(TXT.incorrect),msg,L(TXT.again),()=>{btns.forEach((b,k)=>{if(!b.classList.contains('bad'))b.disabled=false});startTimer()})}
 else{d.res[d.cur]=false;d.lock=true;btns.forEach(b=>b.disabled=true);btns[c.a].classList.add('good');
  fb('no',L(TXT.incorrect),L(TXT.sorry)+' '+L(c.f[c.a])+' <b>Next: how would you confirm it?</b>',L(TXT.cont),()=>askConfirm(c))}
}
/* 6 & 8 WRONG vs RIGHT + REMEMBER */
function wr(t,w,wy,r,ry,list,nx,tag){
 scr().innerHTML=`<div class="pad fade vc"><div class="hdr"><span class="tag g">${tag}</span><h2>${L(t)}</h2></div>
 <div class="wr"><div class="c w"><h3>✗ ${lang==='es'?'Forma incorrecta':'Wrong way'}</h3><p>${L(w)}</p><div class="why">${L(wy)}</div></div>
 <div class="c r"><h3>✓ ${lang==='es'?'Forma correcta':'Right way'}</h3><p>${L(r)}</p><div class="why">${L(ry)}</div></div></div>
 <div class="rem rq"><h3>Your conclusion<small>Complete each sentence</small></h3><div class="rql">${rqHTML(key)}</div></div>
 <p style="margin-top:12px;font-weight:700;color:#1e3b36">${L(nx)}</p></div>`;
 rqWire(key);
}
/* Learners build their own conclusion: choose the word that completes each sentence */
const RQ={
 r1:[{pre:'Complaints and refunds are',o:['symptoms','the cause'],a:0,post:'.',h:'Look at the wrong way: it reacted to complaints and refunds, and returns kept coming back.'},
     {pre:'The data tells you',o:['what the cause is','where to look first'],a:1,post:'.',h:'Look at the right way: the 11% pointed to packaging, but they still checked before deciding.'},
     {pre:'Before the team acts, confirm the cause with',o:['evidence and the people involved','the vendor\'s word'],a:0,post:'.',h:'Look at the right way: they checked the onboarding file and tested boxes with the warehouse.'}],
 r2:[{pre:'Fix the problem where it',o:['shows up','starts'],a:1,post:', not where people complain.',h:'Look at the strong plan: the vendor updates the spec at the source.'},
     {pre:'The whole team works from',o:['one shared tracker','their own lists'],a:0,post:', with one clear lead.',h:'Look at the weak plan: one person worked alone and nobody knew the status.'},
     {pre:'Check the return rate every',o:['quarter','week'],a:1,post:' and adjust until the fix holds.',h:'Look at the strong plan: the team reviews the tracker every Monday.'}]
};
function rqHTML(key){const st=ST.rq[key];return RQ[key].map((q,i)=>{const s=st[i]||{t:0,done:false};
 return `<div class="rqi ${s.done?(s.ok?'ok':'no'):''}"><span class="rqn">${i+1}</span><div>${q.pre} ${s.done?`<b class="rqa">${q.o[q.a]}</b>`:`<span class="rqb">______</span>`}${q.post}
  ${s.done?'':`<div class="rqo">${q.o.map((o,k)=>`<button class="pill rqp" data-q="${i}" data-k="${k}">${o}</button>`).join('')}</div>`}</div></div>`}).join('')}
function rqWire(key){const st=ST.rq[key];
 scr().querySelectorAll('.rqp').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,k=+b.dataset.k,q=RQ[key][i];st[i]=st[i]||{t:0,done:false};st[i].t++;
  if(k===q.a){st[i].done=true;st[i].ok=st[i].t===1}else if(st[i].t>=2){st[i].done=true;st[i].ok=false}
  else{b.classList.add('bad');b.disabled=true;fb('no','Not quite','<b>Hint:</b> '+q.h,L(TXT.again),()=>{const f=document.querySelector('.fb');if(f)f.remove()});return}
  const box=scr().querySelector('.rql');box.innerHTML=rqHTML(key);rqWire(key);
  if(RQ[key].every((_,j)=>st[j]&&st[j].done)){refreshNext();fb('ok','Your conclusion','You built it yourself: '+RQ[key].map(x=>x.pre+' <b>'+x.o[x.a]+'</b>'+x.post).join(' '),L(TXT.cont),()=>{const f=document.querySelector('.fb');if(f)f.remove()})}
 });}
R.r1=()=>{key='r1';wr(TXT.r1t,TXT.r1w,TXT.r1wy,TXT.r1r,TXT.r1ry,TXT.r1l,TXT.r1n,L(TXT.remember))};
R.r2=()=>{key='r2';wr(TXT.r2t,TXT.r2w,TXT.r2wy,TXT.r2r,TXT.r2ry,TXT.r2l,TXT.r2n,L(TXT.remember))};
/* 7 OBJ 3 */
R.o3=()=>{
 const s=ST.o3;const last=[...s.v].pop();
 const rate=s.ok?'4.6%':'11%';
 scr().innerHTML=`<div class="wh"></div><div class="whp fade">${remind()}
 <div class="hdr"><span class="tag n">${L(TXT.o3)}</span><h2>${L(TXT.o3t)}</h2></div>
 <div class="obj"><span>${L(TXT.o3o)}</span></div>
 <div class="story">${lang==='es'?'<b>Por qué haces esto (acción 3 del mapa):</b> encontrar la causa es solo la mitad del trabajo. Si cada área trabaja por su lado y nadie ve el estado de los demás, las devoluciones regresan. Aquí practicas armar un plan en equipo que de verdad funcione.':'<b>Why you are doing this (action 3 on the map):</b> knowing where the problem starts is only half the job. <b>The case:</b> Vendor B\'s fragile items break inside boxes that arrive intact, and returns are at 11%. Four people see it differently: press each one to read what they say. Your job is to build <b>one plan the whole team can work from</b>, with a weekly check so the team can adjust.'}</div>
 ${how(L(TXT.o3how))}
 <div class="o3g"><div>
  <div class="rolebar">${TXT.roles.map(r=>`<button class="rb ${s.v.has(r.id)?'seen':''} ${s.v.has(r.id)?'':'blink'}" data-r="${r.id}"><img src="img/${r.img}.jpg" alt=""><div>${L(r.n)}</div></button>`).join('')}</div>
  <div class="quote">${last?`<b>${L(TXT.roles.find(r=>r.id===last).n)}:</b> ${L(TXT.views.find(v=>v.id===last).q)}`:`<span class="small">${L(TXT.pressRole)}</span>`}</div><div class="meter2"><div class="small" style="font-weight:800;flex:1">${L(TXT.proj)} · ${lang==='es'?'Proveedor B':'Vendor B'}<br>${lang==='es'?'Meta: menos de 3%':'Target: under 5% in 90 days'}</div><div class="big ${s.ok?'ok blink':''}">${rate}</div></div></div>
 <div>
 ${s.v.size===4?`<div class="builder fade">
  <div class="lb">${L(TXT.lAct)}</div><div class="pills">${TXT.acts.map((a,i)=>`<button class="pill ${s.a===i?'on':''}" data-k="a" data-i="${i}">${L(a)}</button>`).join('')}</div>
  <div class="lb">${L(TXT.lOwn)}</div><div class="pills">${TXT.owns.map((a,i)=>`<button class="pill ${s.o===i?'on':''}" data-k="o" data-i="${i}">${L(a)}</button>`).join('')}</div>
  <div class="lb">${L(TXT.lMet)}</div><div class="pills">${TXT.mtrs.map((a,i)=>`<button class="pill ${s.m===i?'on':''}" data-k="m" data-i="${i}">${L(a)}</button>`).join('')}</div>
  <div></div><div><button class="btn ${s.a!=null&&s.o!=null&&s.m!=null&&!s.done?'gogo':''}" id="sub" ${s.a==null||s.o==null||s.m==null||s.done?'disabled':''}>${L(TXT.submit)}</button></div></div>`:`<div class="builder small" style="display:block">${lang==='es'?'Escucha a las 4 personas para armar tu plan.':'Read what all 4 people say to build your plan.'}</div>`}
 </div></div></div>`;
 scr().querySelectorAll('.rb').forEach(b=>b.onclick=()=>{s.v.delete(b.dataset.r);s.v.add(b.dataset.r);R.o3()});
 scr().querySelectorAll('.pill').forEach(p=>p.onclick=()=>{if(s.done)return;s[p.dataset.k]=+p.dataset.i;R.o3()});
 const sub=$('#sub');if(sub)sub.onclick=()=>{
  s.tries++;const ok=s.a===0&&s.o===0&&s.m===0;
  if(ok){s.ok=true;s.done=true;R.o3();fb('ok',L(TXT.correct),L(TXT.o3ok)+learned('o3'),L(TXT.cont),refreshNext);return}
  const why=[];if(s.a===1)why.push(L(TXT.o3bad.a1));if(s.a===2)why.push(L(TXT.o3bad.a2));if(s.o!==0)why.push(L(TXT.o3bad.own));if(s.m!==0)why.push(L(TXT.o3bad.met));
  if(s.tries<2)fb('no',L(TXT.incorrect),why.join(' '),L(TXT.again),()=>{});
  else{s.a=0;s.o=0;s.m=0;s.ok=true;s.done=true;R.o3();fb('no',L(TXT.incorrect),L(TXT.sorry)+' '+L(TXT.o3ok)+learned('o3'),L(TXT.cont),refreshNext)}
 };
};
/* 9 QUIZ */
R.quiz=()=>{
 const q=ST.quiz;
 if(q.done){const pass=q.score>=5,last=q.att>=2;
  const rev=TXT.qs.map((it,k)=>{const ok=q.ans[k];return `<div class="rv ${ok?'ok':'no'}"><span class="rk">${ok?'✓':'✗'}</span><div><b>${k+1}. ${L(it.q)}</b><br>${ok?'':`Your answer: <s>${L(it.o[q.pick[k]])}</s><br>`}Right answer: <b>${L(it.o[it.a])}</b><br><i>Why:</i> ${L(it.f)}</div></div>`}).join('');
  const msg=pass?L(TXT.pass):last?'Sorry, we have to keep going. Nice try!':'Not yet. You have one more try.';
  const sub=pass?'Great work. Review your answers, then see your certificate.':last?'What happens now: you do not get the certificate yet. The course stays open in the LMS, your manager gets a reminder, and you can review the job aid and talk through a real case with your team at the 30-day check-in.':'You need 5 of 6. Read why each answer is right or wrong below, then try the final check one more time (attempt 2 of 2).';
  scr().innerHTML=`<div class="pad fade"><div class="hdr"><h2>${L(TXT.qt)}</h2><span class="tag ${pass?'g':'n'}">Attempt ${q.att} of 2</span></div>
  <div class="qres"><div class="qsum"><div class="score ${pass?'ok':'no'}">${q.score} / 6</div><p class="qmsg">${msg}</p><p class="small">${sub}</p>
  <div class="qbtns">${pass?`<button class="btn gogo" onclick="go(9)">${L(TXT.see)} ▶</button>`:last?`<button class="btn d" onclick="openJA()">${L(TXT.jobaid)}</button><button class="btn gogo" onclick="go(9)">Continue ▶</button>`:`<button class="btn d" onclick="openJA()">${L(TXT.jobaid)}</button><button class="btn gogo" id="rt">Try again (2 of 2)</button>`}</div></div>
  <div class="qrev">${rev}</div></div></div>`;
  const rt=$('#rt');if(rt)rt.onclick=()=>{ST.quiz={i:0,score:0,ans:[],pick:[],done:false,att:2};R.quiz();refreshNext()};return}
 const it=TXT.qs[q.i];
 scr().innerHTML=`<div class="pad fade">${remind()}<div class="hdr"><span class="tag n">${L(TXT.qn)} ${q.i+1}/6 · Attempt ${q.att} of 2</span><h2>${L(TXT.qt)}</h2></div>${how(L(TXT.qhow))}
 <div class="q"><h3>${L(it.q)}</h3><div class="opts">${it.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="n">${String.fromCharCode(65+i)}</span>${L(o)}</button>`).join('')}</div></div>
 <div class="chips" style="margin-top:14px">${TXT.qs.map((_,i)=>`<span class="${q.ans[i]===true?'ok':q.ans[i]===false?'no':''}">${i+1}</span>`).join('')}</div></div>`;
 scr().querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,ok=i===it.a;scr().querySelectorAll('.opt').forEach(x=>x.disabled=true);
  b.classList.add(ok?'good':'bad');if(!ok)scr().querySelectorAll('.opt')[it.a].classList.add('good');
  q.ans[q.i]=ok;q.pick[q.i]=i;if(ok)q.score++;
  fb(ok?'ok':'no',ok?L(TXT.correct):L(TXT.incorrect),L(it.f),L(TXT.cont),()=>{q.i++;if(q.i>=6){q.done=true;refreshNext()}R.quiz()})});
};
/* 10 END */
R.end=()=>{
 const q=ST.quiz,pass=q.done&&q.score>=5;
 const fn=ST.first||ST.name||'';scr().innerHTML=`<div class="pad fade" style="padding-top:18px">
 <div class="thx ${pass?'ok':'no'}"><b>${pass?`Thank you${fn?', '+fn:''}! You completed the course.`:`Thank you for your work${fn?', '+fn:''}.`}</b><span>${pass?'Here is your certificate. Your next step is below: the real work starts with your team.':'You did not get the certificate yet. Here is what happens now.'}</span></div>
 ${!pass?`<ol class="nowlist"><li><b>The course stays open</b> in the LMS, so you can come back to it.</li><li><b>Your manager gets a reminder</b> and will set a short time to talk with you.</li><li><b>Review the job aid</b> and the answers you missed in the final check.</li><li><b>Join your team's 30-day check-in</b> and bring one real vendor case. Practice on real work counts.</li></ol>`:''}
 ${pass?`<div class="cert"><div class="small" style="letter-spacing:3px;font-weight:800">VIREON ENERGY</div><h2>${L(TXT.certT)}</h2><div class="nm" id="nm">${ST.name||(lang==='es'?'Participante':'Learner')}</div><p>${L(TXT.certB)}</p>
  <p class="small" style="margin-top:6px">${L(TXT.qt)}: <b class="blink" style="color:#3f8f3a">${q.score}/6</b></p></div>
`
  :''}
 <h3 style="margin-top:14px;font-size:24px;color:#1e3b36">${L(TXT.nextT)}</h3>
 <div class="next3">${TXT.n3.map(n=>`<div><b>${L(n.h)}</b>${L(n.b)}</div>`).join('')}</div>
 <button class="btn" id="refs" style="margin-top:8px;background:#1e3b36;color:#fff">References</button> <button class="btn rcase" style="margin-top:8px">A real case</button> <button class="btn gogo" id="exitc" style="margin-top:8px">Exit the course ▶</button></div>
 <img src="img/haley.jpg" style="position:absolute;right:40px;top:24px;width:120px;height:120px;border-radius:50%;object-fit:cover;border:4px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,.2)" alt="">`;
 const ni=$('#nmi');if(ni)ni.oninput=()=>{ST.name=ni.value;$('#nm').textContent=ni.value||'\u00a0'};
};
/* boot */
function fit(){const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;const s=Math.min(w/1280,h/720)*0.98;$('#stage').style.transform=`translate(-50%,-50%) scale(${s})`}
addEventListener('resize',fit);
window.addEventListener('DOMContentLoaded',()=>{
 fit();
 $('#bk').onclick=()=>{if(cur>0)go(cur-1)};
 $('#nx').onclick=()=>{if(unlocked()&&cur<SCREENS.length-1)go(cur+1)};
 $('#jab').onclick=openJA;
 document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;closePop();const f=$('.fb');if(f)f.remove();if(SCREENS[cur]==='dice'){clearInterval(timerId)}render()});
 render();
});

/* dice step 2: choose how to confirm the likely cause */
function askConfirm(c){const d=ST.dice;
 const opts=[{t:L(c.v),ok:true},{t:'Ask the vendor if everything is fine, and close the case if they say yes.',ok:false},{t:"Wait for next quarter's scorecard to see if the number changes.",ok:false}];
 const order=[[0,1,2],[1,0,2],[2,1,0],[1,2,0]][d.cur%4];
 const rb=document.getElementById('roll');if(rb){rb.disabled=true;rb.classList.remove('gogo')}const box=scr().querySelector('.opts');const tm=scr().querySelector('.timer');if(tm)tm.remove();
 box.innerHTML='<div class="cq"><b>Step 2:</b> How would you confirm it before the team acts?</div>'+order.map(k=>`<button class="opt cf" data-k="${k}"><span class="n">${"ABC"[order.indexOf(k)]}</span>${opts[k].t}</button>`).join('');
 box.querySelectorAll('.cf').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=opts[k].ok;box.querySelectorAll('.cf').forEach(x=>x.disabled=true);
  b.classList.add(ok?'good':'bad');if(!ok)box.querySelector('.cf[data-k="0"]').classList.add('good');
  fb(ok?'ok':'no',ok?L(TXT.correct):L(TXT.incorrect),ok?'Yes. Gather evidence and talk to the people involved before the team decides on a fix.':'That is not evidence. A yes from the vendor, or waiting a quarter, does not confirm anything. The right way: '+L(c.v),L(TXT.cont),()=>{d.cur=null;d.lock=false;R.dice();refreshNext();if(Object.keys(d.res).length===4)setTimeout(()=>learnFb('dice'),300)})});
}

/* "In this section you learned" summaries */
const LEARN={
 game:['Warm-up','what each of the 4 roles (vendor, sourcing manager, regional manager, customer) brings to the team, so everyone knows what the others do and can contribute beyond their own role'],
 gaps:['Why you are here','the business goal (vendor returns under 5% in 90 days), the three actions that reach it, and how to do the math behind the goal: return rate, the limit and the gap'],
 o1:['Objective 1: Identify the warning signs','that a green SLA only measures timing, which hidden signals to look for (return rate, top reasons, records with no reason code, complaints), and to look behind the number before you decide'],
 dice:['Objective 2: Select where to investigate and how to confirm it','to use the data to choose where the problem most likely starts, and to confirm it with evidence (sample returns, the onboarding file, the contract) before the team acts'],
 o3:['Objective 3: Plan a team fix','to build one plan with a fix at the source, the whole team on one shared tracker with a clear lead, and one metric you check every week']
};
function learned(k){const x=LEARN[k];return `<br><span class="learn"><b>In this section you learned</b> (${x[0]}): ${x[1]}.</span>`}
function learnFb(k,cb){const x=LEARN[k];fb('ok','Section complete',`<b>In this section you learned</b> (${x[0]}): ${x[1]}.`,L(TXT.cont),cb||(()=>{const f=document.querySelector('.fb');if(f)f.remove()}))}
