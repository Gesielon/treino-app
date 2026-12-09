
// ---- perfil de treino: as perguntas que um personal faria, e o que elas mudam no app ----
// As 6 primeiras (ess:1) são as que mudam o treino de verdade; as outras afinam o ajuste.
// Nada muda sozinho: a página mostra o que mudaria e só aplica no botão.
const PERG=[
 {id:'nivel',ess:1,q:'Há quanto tempo você treina sem parar?',
  ops:[['novo','Estou começando','primeiros 3 meses'],['6m','Até 6 meses','já pegou o jeito'],['2a','De 6 meses a 2 anos','aguenta mais volume'],['vet','Mais de 2 anos','precisa de mais volume para crescer']]},
 {id:'obj',ess:1,q:'Qual é o seu objetivo principal?',
  ops:[['musculo','Ganhar músculo','mais séries, de 8 a 15 repetições'],['gordura','Perder gordura mantendo o músculo','mesmo treino; a dieta faz o resto'],['forca','Ficar mais forte','menos séries, mais peso'],['saude','Saúde e disposição','treino mais curto']]},
 {id:'semana',ess:1,tipo:'semana',q:'Em quais dias você treina e descansa?',nota:'Toque no dia para trocar.',ops:[]},
 {id:'min',ess:1,q:'Quanto tempo você tem em cada treino?',
  ops:[['30','30 minutos',''],['45','45 minutos',''],['55','55 minutos','o seu plano de hoje'],['70','70 minutos','']]},
 {id:'lesoes',ess:1,multi:1,q:'Você sente dor ou tem lesão em alguma destas partes?',
  nota:'O app deixa de sugerir os exercícios que costumam piorar cada uma. Isso não substitui médico nem fisioterapeuta.',
  ops:[['nada','Nenhuma','estou bem'],['ombro','Ombro',''],['joelho','Joelho',''],['lombar','Lombar (parte baixa das costas)',''],['punho','Punho',''],['cotovelo','Cotovelo',''],['pescoco','Pescoço','']]},
 {id:'prior',ess:1,multi:1,max:2,q:'Quer dar prioridade a algum músculo?',
  nota:'Até 2. Eles ganham mais séries por semana; os outros ficam na meta normal.',
  ops:[['nada','Não, tudo igual',''],['chest','Peito',''],['back','Costas',''],['shoulders','Ombros',''],['legs','Pernas',''],['bi','Bíceps',''],['tri','Tríceps',''],['core','Abdômen','']]},
 {id:'idade',q:'Qual é a sua idade?',
  nota:'Depois dos 40 o corpo demora mais para se recuperar, e a meta de séries baixa um pouco.',
  ops:[['-30','Até 30 anos',''],['30','De 30 a 39',''],['40','De 40 a 49',''],['50','50 anos ou mais','']]},
 {id:'sono',q:'Quantas horas você costuma dormir por noite?',
  nota:'É dormindo que o músculo cresce. Dormindo pouco, muito volume atrapalha em vez de ajudar.',
  ops:[['-6','Menos de 6',''],['6','De 6 a 7',''],['7','De 7 a 8','o ideal'],['8','Mais de 8','']]},
 {id:'rotina',q:'Como é o seu dia fora da academia?',
  ops:[['leve','Parado, trabalho sentado',''],['medio','Em pé ou andando bastante',''],['pesado','Trabalho pesado, carrego peso','o corpo já gasta bastante']]},
 {id:'onde',q:'Como é a sua academia?',
  ops:[['completa','Completa, tem de tudo',''],['simples','Simples, poucas máquinas',''],['casa','Treino em casa','']]},
 {id:'pref',q:'Você prefere máquina ou peso livre?',
  nota:'Liga o mesmo filtro que fica no canto do desenho, em todos os exercícios.',
  ops:[['misto','Misto, o que for melhor','recomendado'],['maq','Só máquina','aparelhos e polias'],['livre','Sem máquina','halteres, barra e peso do corpo']]},
 {id:'chao',q:'Pode fazer exercício no chão, deitado ou ajoelhado?',
  ops:[['sim','Pode',''],['nao','Não quero exercício no chão','liga o filtro "Sem chão"']]},
 {id:'falha',q:'Até onde você leva cada série?',
  nota:'Parar 2 a 3 repetições antes de falhar dá quase o mesmo crescimento, com bem menos cansaço.',
  ops:[['3','Paro 3 a 4 repetições antes de falhar','mais seguro'],['2','Paro 2 a 3 antes','recomendado'],['1','Paro 1 a 2 antes',''],['0','Vou até não conseguir mais','cansa muito']]},
 {id:'anilha',q:'Qual é a menor anilha que a sua academia tem?',
  nota:'Define de quanto em quanto o app sobe a carga nas máquinas de anilha.',
  ops:[['0.5','0,5 kg',''],['1','1 kg',''],['1.25','1,25 kg',''],['2.5','2,5 kg','o mais comum']]},
 {id:'barra',q:'Quanto pesa a barra que você usa na rosca direta?',
  ops:[['20','20 kg','barra olímpica'],['15','15 kg',''],['10','10 kg','barra leve'],['7','Menos de 10 kg','barra de alumínio'],['?','Não sei','']]}
];
const ESS=PERG.filter(p=>p.ess),MAIS=PERG.filter(p=>!p.ess);
const PF=()=>(S.perfil=S.perfil||{});
const pfVal=id=>PF()[id];
const pfTem=id=>{const v=pfVal(id);return Array.isArray(v)?v.length>0:v!==undefined&&v!==''};
const essFalta=()=>ESS.filter(p=>!pfTem(p.id));
const pfPronto=()=>essFalta().length===0;
const opLabel=(p,v)=>{const o=p.ops.find(x=>x[0]===v);return o?o[1]:v};
const pfTexto=p=>{const v=pfVal(p.id);if(!pfTem(p.id))return '';
  if(p.tipo==='semana')return semResumo();
  return Array.isArray(v)?v.map(x=>opLabel(p,x)).join(', '):opLabel(p,v)};

// ---- o que as respostas mudam ----
// Meta de séries por semana para cada músculo. Base pelo tempo de treino, ajustada por
// objetivo, dias por semana, sono, rotina e idade. Prioridade soma 4; o resto fica igual.
const METAB={novo:10,'6m':12,'2a':16,vet:18},METAO={musculo:2,gordura:0,forca:-2,saude:-2};
const METAD={3:0.8,4:0.9,5:1,6:1.1};
// Músculo pequeno pede menos séries diretas: braços e ombros já trabalham nos exercícios grandes,
// e o abdômen cansa num volume bem menor.
const GFAT={legs:1,chest:1,back:1,shoulders:.9,tri:.85,bi:.85,core:.6};
// Teto do que o treino comporta: cada exercício vai no máximo a 5 séries.
function tetoDe(g){let n=0;GYMS().forEach(d=>d.items.forEach(it=>{if(GRP[it.ex]===g)n++}));return n*5*WKF()}
function metaVol(){
  const P=PF();if(!P.nivel)return null;
  let b=METAB[P.nivel]??12;
  b+=METAO[P.obj]??0;
  b*=METAD[Math.min(6,Math.max(3,nAcad()))]??1;
  if(P.sono==='-6')b-=2;
  if(P.rotina==='pesado')b-=2;
  if(P.idade==='50')b-=2;else if(P.idade==='40')b-=1;
  b+={'0':-2,'1':-1,'2':0,'3':2}[P.falha]??0;   // treinar até a falha pede menos séries; parar longe pede mais
  const pr=(P.prior||[]).filter(x=>x!=='nada'),t={};
  Object.keys(GN).forEach(g=>{
    let v=b*(GFAT[g]??1)+(pr.includes(g)?4:0);
    t[g]=Math.max(6,Math.min(22,Math.round(Math.min(v,tetoDe(g)||99))))});
  return t;
}
// Mínimo a que dá para chegar sem mexer no treino dos outros músculos: os exercícios deste
// músculo na menor dose útil (2 séries) e o resto como está. O trabalho indireto do supino e da
// puxada não dá para tirar sem cortar peito e costas, então o alvo nunca fica abaixo disso.
function pisoDe(g){const t={};
  GYMS().forEach(d=>d.items.forEach((it,i)=>somaVol(t,exKey(d,i),(GRP[it.ex]===g?2:baseSets(d,i))*WKF())));
  return t[g]||0}
// Alvo de séries por semana de um músculo: a meta do perfil, ou a faixa padrão de 10 a 20.
function alvoDe(g){const m=metaVol(),piso=pisoDe(g);
  return m?{min:m[g]-1,max:Math.max(m[g]+1,piso),meta:m[g]}:{min:VMIN,max:Math.max(VMAX,piso),meta:null}}
// Minutos que o treino leva com um número de séries diferente do plano.
function minsCom(d,bs){let t=d.kind==='gym'?300:0;d.items.forEach((it,i)=>{const n=bs(d,i);t+=n*45+(n-1)*it.rest+(i?TRANS[d.kind]:0)});return Math.round(t/60)}
// Quantos minutos você disse ter por treino.
const minDisp=()=>+(PF().min)||55;

// Exercícios que costumam piorar cada dor. Listas curtas de propósito: tirar demais deixa o treino sem opção.
const LESAO={
 ombro:['desenv','desenvHal','arnold','supinc','elev','elevSent','elevCabo'],
 joelho:['agachLivre','afundo','hack','goblet'],
 lombar:['stiff','remCurvHal','agachLivre','goblet','remMochila'],
 punho:['flexao','flexaoMesa','rosca','supHal','barraFixa'],
 cotovelo:['triTesta','triFrances','rosca'],
 pescoco:['encolh','abdChao','abd']
};
const lesoesOn=()=>(PF().lesoes||[]).filter(x=>x!=='nada');
const EVITA=()=>{const s=new Set();lesoesOn().forEach(l=>(LESAO[l]||[]).forEach(k=>s.add(k)));return s};
// Por que este exercício é desaconselhado para você hoje.
function porqueEvita(k){const out=[];lesoesOn().forEach(l=>{if((LESAO[l]||[]).includes(k))out.push(l==='lombar'?'lombar':l==='pescoco'?'pescoço':l)});return out}

// ---- página ----
// Ícone do perfil: cabeça e ombros em traço, sem círculo em volta (o modelo que o usuário enviou),
// desenhado em SVG para ficar nítido em qualquer tela.
const ICO_G='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.6" r="3.6"/>'+
  '<path d="M4.6 19.4a7.4 6.2 0 0 1 14.8 0v.2a1.2 1.2 0 0 1-1.2 1.2H5.8a1.2 1.2 0 0 1-1.2-1.2z"/></svg>';
let _pq=null,_pfDel=false; // pergunta aberta no passo a passo; confirmação de apagar
let _pqRev=false,_pqFim=false;   // revendo respostas já dadas; painel de fim do quiz
// Próxima pergunta de ajuste fino: a seguinte sem resposta (dando a volta na lista);
// revendo, segue a ordem até o fim.
function proxMais(p){
  const j=MAIS.indexOf(p);if(j<0)return null;
  if(_pqRev)return j+1<MAIS.length?MAIS[j+1].id:null;
  const nx=[...MAIS.slice(j+1),...MAIS.slice(0,j)].find(x=>!pfTem(x.id));
  return nx?nx.id:null;
}

// Uma pergunta na tela, com botões grandes.
// Linha da semana: cada dia é academia, casa ou descanso. O personal sugere o melhor dia útil para descansar.
const SEMR={a:'academia',c:'casa',r:'descanso'},SEMC={a:'acad.',c:'casa',r:'desc.'};
function semResumo(){const w=SEM(),n=c=>[...w].filter(x=>x===c).length,t=[];
  t.push(`${n('a')} na academia`);if(n('c'))t.push(`${n('c')} em casa`);t.push(`${n('r')} de descanso`);return t.join(' · ')}
function semanaHTML(p,n,tot){
  const w=SEM(),sg=sugDescanso();
  return `<div class="note quiz"><div class="qtop">${n?`<span class="qn">Pergunta ${n} de ${tot}</span>`:''}<button type="button" class="linkbtn" data-act="pqclose">Fechar</button></div>
  <h3>${p.q}</h3><p class="flag">${p.nota}</p>
  <div class="semsel">${[...w].map((c,i)=>`<button type="button" class="sd ${c}${sg&&sg.k===i?' sug':''}" data-act="semtog" data-k="${i}" aria-label="${DSEM[i]}: ${SEMR[c]}"><b>${DSEM[i]}</b>${SEMC[c]}</button>`).join('')}</div>
  <p class="flag">${semResumo()}</p>
  ${w.includes('r')?'':'<p class="semrec semsem"><b>Sem dia de descanso.</b> O músculo cresce na recuperação. Marque pelo menos 1.</p>'}
  ${sg?`<p class="semrec"><b>Sugestão:</b> ${sg.txt}</p>`:''}
  <span class="actions"><button type="button" class="prim" data-act="pqnext" data-id="${p.id}">Continuar</button></span></div>`;
}
function pergHTML(p,n,tot){
  if(p.tipo==='semana')return semanaHTML(p,n,tot);
  const v=pfVal(p.id),sel=x=>Array.isArray(v)?v.includes(x):v===x;
  return `<div class="note quiz"><div class="qtop">${n?`<span class="qn">Pergunta ${n} de ${tot}</span>`:''}<button type="button" class="linkbtn" data-act="pqclose">Fechar</button></div>
  <h3>${p.q}</h3>${p.nota?`<p class="flag">${p.nota}</p>`:''}
  <div class="qops">${p.ops.map(([val,rot,dica])=>
    `<button type="button" class="qop${sel(val)?' on':''}" data-act="pqset" data-id="${p.id}" data-v="${val}">
      <span class="mk">${sel(val)?'✓':''}</span><span>${rot}${dica?`<small>${dica}</small>`:''}</span></button>`).join('')}</div>
  ${p.multi?`<span class="actions"><button type="button" class="prim" data-act="pqnext" data-id="${p.id}">${pfTem(p.id)?'Continuar':'Pular esta'}</button></span>`:''}</div>`;
}
// Assinatura das respostas: muda sempre que você mexe em alguma, para o botão Aplicar voltar.
const pfSig=()=>JSON.stringify(S.perfil||{});
// Resumo do que mudaria se as respostas de hoje valessem.
function pfDiffHTML(){
  const m=metaVol();if(!m)return '';
  const at=weekVol(),ks=Object.keys(m).filter(g=>at[g]!==undefined),lin=[];
  ks.forEach(g=>{if(Math.abs(at[g]-m[g])>1.01)lin.push(`<li><b>${cap(GN[g])}:</b> ${n1(at[g])} → meta ${m[g]} séries por semana</li>`)});
  const ev=[...EVITA()].filter(k=>DAYS.some(d=>d.items.some((it,i)=>exKey(d,i)===k)));
  if(ev.length)lin.push(`<li><b>Por causa da dor:</b> sai ${ev.map(k=>EX[k].n).join(', ')} do seu treino de hoje</li>`);
  const P=PF();
  if(P.pref&&P.pref!=='misto')lin.push(`<li><b>Modo de execução:</b> ${P.pref==='maq'?'só máquina':'sem máquina'}</li>`);
  if(P.chao==='nao')lin.push('<li><b>Sem chão:</b> nada deitado nem ajoelhado</li>');
  if(P.falha)lin.push(`<li><b>Até onde ir na série:</b> ${opLabel(PERG.find(x=>x.id==='falha'),P.falha).toLowerCase()}</li>`);
  if(P.onde==='simples'&&(!P.pref||P.pref==='misto'))lin.push('<li><b>Academia simples:</b> liga o modo sem máquina</li>');
  if(P.barra&&P.barra!=='?')lin.push(`<li><b>Barra de ${P.barra} kg:</b> é a carga inicial da rosca direta</li>`);
  if(!lin.length)return `<div class="ev up"><b>Tudo certo.</b> Com as suas respostas, o treino de hoje já está do jeito que eu montaria.</div>`;
  if(S.pfOk===pfSig())return `<div class="ev up"><b>✓ Plano aplicado ao seu perfil.</b>${S.pfMsg?` ${S.pfMsg}`:''}
   <p class="fpn">Vale a partir do próximo treino que você começar. Mudando qualquer resposta, o botão de aplicar volta.</p>
   <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="vertreino">Ver o treino</button></span></div>`;
  return `<div class="ev swap"><b>O que muda com as suas respostas</b><ul class="adj">${lin.join('')}</ul>
   <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="pfaplicar">Aplicar no plano</button><button type="button" class="ghostbtn" data-act="pqclose">Agora não</button></span></div>`;
}
function perfilHTML(){
  if(_pq){const p=PERG.find(x=>x.id===_pq);if(p){const fa=essFalta();
    const n=p.ess?ESS.indexOf(p)+1:MAIS.indexOf(p)+1,tot=p.ess?ESS.length:MAIS.length;
    const sub=p.ess?(fa.length?`Faltam ${fa.length} de ${ESS.length} perguntas principais`:'Mudando uma resposta')
      :(_pqRev?'Revendo as respostas de ajuste fino':'Para afinar o ajuste');
    return `<section class="list"><div class="dayhead"><div><h2>Meu perfil</h2><p>${sub}</p></div></div>${pergHTML(p,n,tot)}</section>`}}
  if(_pqFim){const fal=MAIS.filter(x=>!pfTem(x.id)).length;
    return `<section class="list"><div class="dayhead"><div><h2>Meu perfil</h2><p>Ajuste fino</p></div></div>
    <div class="note quiz"><h3>${fal?`Faltam ${fal} perguntas de ajuste`:'Tudo respondido.'}</h3>
    <p class="fpn">${fal?'Você pode responder o resto agora ou deixar para depois.':`Você já respondeu as ${MAIS.length} perguntas de ajuste fino. Quer rever as respostas e mudar o que quiser?`}</p>
    <span class="actions" style="margin-top:10px"><button type="button" class="prim" data-act="pqrever">${fal?'Continuar respondendo':'Rever as respostas'}</button><button type="button" class="ghostbtn" data-act="pqclose">Voltar para a lista</button></span></div></section>`}
  const fa=essFalta(),m=metaVol();
  let h=`<section class="list"><div class="dayhead"><div><h2>Meu perfil</h2><p>As respostas montam a meta de séries, os exercícios e os saltos de carga</p></div></div>`;
  if(fa.length)h+=`<div class="ev up"><b>${fa.length===ESS.length?'Vamos montar o seu treino.':`Faltam ${fa.length} perguntas.`}</b> São ${ESS.length} perguntas principais, uma por tela, com botões. Leva menos de 2 minutos.
    <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="pqopen" data-id="${fa[0].id}">${fa.length===ESS.length?'Começar':'Continuar'}</button></span></div>`;
  else h+=pfDiffHTML();
  h+=bwHTML()+protHTML()+volHTML();
  const bloco=(tit,lista)=>`<div class="note"><h3>${tit}</h3><ul class="resp">${lista.map(p=>
    `<li><button type="button" class="respb" data-act="pqopen" data-id="${p.id}"><span>${p.q}<small>${pfTem(p.id)?pfTexto(p):'sem resposta'}</small></span><span class="chev">›</span></button></li>`).join('')}</ul></div>`;
  h+=bloco('Perguntas principais',ESS);
  h+=bloco('Para afinar o ajuste',MAIS);
  h+=figPickHTML()+stallHTML()+remHTML()+bkHTML();
  h+=`<div class="note"><h3>Apagar o perfil</h3><p class="flag">Tira todas as respostas. O treino volta para a meta padrão de ${VMIN} a ${VMAX} séries por semana.</p>
    <span class="actions">${_pfDel?`<button type="button" class="prim" data-act="pfzerar2">Tem certeza? Apagar</button><button type="button" class="ghostbtn" data-act="pfnodel">Deixar como está</button>`
      :`<button type="button" class="ghostbtn" data-act="pfzerar">Apagar respostas</button>`}</span></div>`;
  return h+'</section>';
}
// Aplica o perfil: metas de volume, filtros e exercícios a evitar.
function pfAplicar(){
  const m=metaVol();if(!m)return;
  const P=PF(),f=F_();
  f.maq=P.pref==='maq';f.livre=P.pref==='livre'||(!P.pref||P.pref==='misto')&&P.onde==='simples';f.chao=P.chao==='nao';
  const v=volPlan();if(v)Object.assign(S.fix,v.prop);
  _pc={};
  const mv=v?v.moves:[],tx=mv.slice(0,3).map(x=>`${EX[exKey(x.d,x.i)].n}: ${x.de} → ${x.para} séries`).join('; ');
  S.pfMsg=mv.length?tx+(mv.length>3?`; e mais ${mv.length-3} exercício${mv.length-3>1?'s':''}.`:'.')
    :'As metas já valem para os avisos da semana.';
  S.pfOk=pfSig();touch();
  S.flash='<b>Plano ajustado ao seu perfil.</b> '+S.pfMsg;
}

// ---- o que já foi feito nesta semana ----
// Conta todas as séries registradas de segunda até hoje, inclusive as do treino de casa:
// o que foi feito, foi feito. Soma também as séries do treino que está em andamento agora.
function feitoSemana(){
  const seg=monday(today()),t={};
  const add=(k,n)=>somaVol(t,k,n);
  Object.keys(S.exlog||{}).forEach(k=>(S.exlog[k]||[]).forEach(x=>{if(x.date>=seg)add(k,(x.sets||[]).length)}));
  DAYS.forEach(d=>{const p=S.prog[d.id];if(!p||!p.start)return;
    if(S.hist.some(h=>h.d===d.id&&h.date===today()))return;      // já finalizado: está no histórico
    d.items.forEach((it,i)=>{const n=p.sets[i]||0;if(n>0&&!(S.exlog[exKey(d,i)]||[]).some(x=>x.date===today()&&x.day===d.id))add(exKey(d,i),n)})});
  return t;
}
// Dias de treino que ainda restam nesta semana, contando hoje. Zero = a semana já acabou.
function diasRestam(){const fim=addD(monday(today()),6);let n=0;
  for(let s=today();s<=fim;s=addD(s,1))if(isTrainDay(s))n++;return n}
// Quantas sessões ainda pegam este músculo (um grupo que só está num dos treinos aparece na metade dos dias).
function sessRest(g){const gy=GYMS().filter(d=>d.items.some(it=>GRP[it.ex]===g)).length;
  return Math.max(1,Math.round(diasRestam()*(gy||1)/GYMS().length))}
// Fora dos dias de treino da semana (sábado, domingo, feriado), o treino é extra: segue o plano normal.
// Séries deste exercício hoje para a semana fechar na meta. null = sem perfil, segue o plano normal.
function cotaHoje(d,i){
  const m=metaVol();if(!m||d.kind!=='gym'||!diasRestam())return null;
  const g=GRP[d.items[i].ex],meta=m[g];if(!meta)return null;
  const falta=meta-(feitoSemana()[g]||0);
  if(falta<=0)return 0;
  const base=baseSets(d,i),mesmo=GYMS().find(x=>x.id===d.id).items.filter(it=>GRP[it.ex]===g).length||1;
  return Math.max(1,Math.min(base+2,5,Math.ceil(falta/sessRest(g)/mesmo)));
}
// Músculo mais longe da meta da semana (para sugerir a troca quando o do dia já fechou).
function grupoAtrasado(menos){
  const m=metaVol();if(!m)return null;const f=feitoSemana();
  const gs=Object.keys(m).filter(g=>g!==menos&&GYMS().some(d=>d.items.some(it=>GRP[it.ex]===g)));
  gs.sort((a,b)=>((f[a]||0)/m[a])-((f[b]||0)/m[b]));
  return gs.length?gs[0]:null;
}
