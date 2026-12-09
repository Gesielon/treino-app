// Versão publicada (gravada por scripts/montar.sh) e o que mudou nela.
const APPV='__VERSAO__';
const NOVO={'treino-v11':'O app agora se atualiza sozinho quando você abre fora do treino, sem precisar fechar e abrir. Durante o treino ele não mexe em nada.',
 'treino-v12':'O desenho volta a animar depois de trocar a variação; as perguntas de ajuste fino vêm em sequência; quando um músculo fecha a meta da semana, entra no lugar um exercício do que está mais atrás. O cartão ficou mais enxuto: botões maiores, o ✓ no lugar de "Feita" e série, descanso e falha numa linha só.',
 'treino-v13':'Cartão mais enxuto: os botões foram para os lados do desenho; o "?" abre o Como fazer; tocando nas etiquetas de cima você vê como está indo (Manter e Meta), o motivo da mudança de hoje e a regra da falha. O + fica ao lado do ✓ e o Desfazer na linha das feitas.',
 'treino-v14':'O cartão do exercício agora sempre cabe entre as abas e a barra de baixo. As dicas rápidas aparecem no 1º exercício e voltam a cada versão nova.',
 'treino-v15':'O treino agora começa direto no 1º exercício. Avisos, ajustes do dia e aquecimento ficam numa janela em partes (setas › e ‹ para passar); o pensador, na barra de baixo, reabre essa janela. Botões da barra só com ícone e novo ícone do perfil.',
 'treino-v16':'No Meu perfil, escolha em quais dias você treina na academia, em casa ou descansa. O app sugere o melhor dia útil para descansar e adapta o treino da semana.'};
// Treino começado (academia ou casa) ou descanso rodando: a atualização espera.
const treinando=()=>!!(S.timer||DAYS.some(d=>S.prog[d.id]&&S.prog[d.id].start));

// ---- treinos ----
// Alternativas para quando o aparelho estiver ocupado (a 1ª da lista do cartão é a principal)
const ALT={legpress:['hack','legpressAlto','goblet'],stiff:['flexora','legpressAlto','ponte'],
 supMaq:['supino','supHal','peck','flexao'],supinc:['supHal','supMaq','supino','peck','cruciHal'],pulley:['pulleySup','serrote','remada'],remada:['cavalinho','serrote','remCurvHal'],
 desenv:['desenvHal','arnold','facepull','crucinv'],elev:['elevCabo','elevSent','facepull','crucinv'],crucinv:['facepull','crucInvHal'],
 tricorda:['tripulley','triFrances','triTesta'],tripulley:['tricorda','triFrances','triTesta'],rosca:['roscaPolia','roscaAlt','roscaHal','martelo'],martelo:['marteloPolia','roscaHal','rosca','roscaAlt','roscaPolia'],
 abCaboPe:['abCabo','abd','elevPerna','abdChao'],abCabo:['abCaboPe','abd','elevPerna','abdChao'],agachLivre:['afundo'],barraFixa:['barraSup','barraNeg','remMochila'],
 flexao:['flexaoMesa','supHal','cruciHal'],ponte:['afundo','agachLivre','stiff'],prancha:['joelhoBarra','elevPerna','abdChao']};
const X=(ex,sets,reps,rest)=>({ex,sets,reps,rest});
// Treino A e B alternados, com prioridade para a parte de cima (ombro, costas, peito, braço, antebraço).
// Pernas: 1 exercício grande por dia. Braço: tríceps e bíceps nos dois dias (12 séries de cada por semana).
const DAYS=[
 {id:'A',tab:'A',title:'Treino A',kind:'gym',items:[
  X('legpress',3,'8–12',90),X('supMaq',3,'8–10',90),X('pulley',3,'8–12',90),X('desenv',3,'8–12',90),
  X('elev',3,'12–15',60),X('tricorda',3,'10–12',60),X('martelo',3,'10–12',60)]},
 {id:'B',tab:'B',title:'Treino B',kind:'gym',items:[
  X('stiff',3,'8–10',90),X('remada',3,'10–12',90),X('supinc',3,'8–12',90),X('crucinv',3,'12–15',60),
  X('rosca',3,'10–12',60),X('tripulley',3,'10–12',60),X('abCaboPe',3,'10–15',45)]},
 {id:'H',tab:'Casa',title:'Treino em casa',kind:'home',items:[
  X('agachLivre',2,'12–15',30),X('barraFixa',2,'4–10',45),X('flexao',2,'8–15',30),X('ponte',2,'15',30),X('prancha',2,'30–45 s',30)]}
];
// Grupo muscular de cada lugar do treino, e quais grupos os exercícios grandes também cansam.
const GRP={legpress:'legs',stiff:'legs',supMaq:'chest',supinc:'chest',pulley:'back',remada:'back',desenv:'shoulders',elev:'shoulders',crucinv:'shoulders',
 tricorda:'tri',tripulley:'tri',martelo:'bi',rosca:'bi',abCaboPe:'core',roscaPolia:'bi',marteloPolia:'bi',flexaoMesa:'chest',joelhoBarra:'core',abCabo:'core',agachLivre:'legs',barraFixa:'back',flexao:'chest',ponte:'legs',prancha:'core'};
const HITS={legpress:['legs'],stiff:['legs'],supMaq:['chest','tri','shoulders'],supinc:['chest','tri','shoulders'],pulley:['back','bi'],remada:['back','bi'],desenv:['shoulders','tri']};
const GN={legs:'pernas',chest:'peito',back:'costas',shoulders:'ombros',tri:'tríceps',bi:'bíceps',core:'abdômen'};
const DONOR=['core','bi','tri','shoulders'];
const isComp=ex=>!!HITS[ex];
// Equipamento de cada exercício e quais pedem para deitar ou ajoelhar no chão.
const EQ={};
'supino remada peck desenv pulley pulleySup tricorda tripulley hack legpress legpressAlto extensora flexora adutora abdutora pant cavalinho crucinv abd facepull elevCabo supMaq abCabo abCaboPe roscaPolia marteloPolia'
  .split(' ').forEach(k=>EQ[k]='maq');
'elev elevSent rosca roscaAlt roscaHal martelo supinc supHal cruciHal serrote remCurvHal desenvHal arnold encolh stiff goblet afundo triFrances triTesta pantDegrau flexao prancha abdChao ponte agachLivre elevPerna remMochila barraFixa barraSup barraNeg crucInvHal flexaoMesa joelhoBarra'
  .split(' ').forEach(k=>EQ[k]='livre');
const CHAO=new Set(['flexao','prancha','abdChao','ponte','elevPerna','abCabo']);
// Filtros de execução (valem na academia e em casa). "Só máquina" e "sem máquina" não podem juntos.
const FILT=[['maq','Só máquina','aparelhos e polias'],['livre','Sem máquina','halteres, barra e peso do corpo'],['chao','Sem chão','nada deitado ou ajoelhado']];
const F_=()=>(S.filters=S.filters||{});
function allowEx(k){const f=F_();
  if(EVITA().has(k))return false;
  if(f.chao&&CHAO.has(k))return false;
  if(f.maq&&EQ[k]!=='maq')return false;
  if(f.livre&&EQ[k]!=='livre')return false;
  return true}
const TRANS={gym:60,home:30};
const ROT=['A','B'];

// Cargas iniciais (as que você informou); o resto você preenche.
const START={supMaq:30,supino:30,peck:60,remada:50,pulley:50,cavalinho:24,rosca:7,roscaAlt:9,roscaHal:9,martelo:9,legpress:140,legpressAlto:140,hack:80,
 extensora:55,flexora:40,pant:55,elev:8,desenv:24,tricorda:40,tripulley:40,triFrances:17.5,cruciHal:12.5};
// Degrau de carga: halteres 1 kg; máquinas de anilha 2 kg (trocar anilha de 4 por 5 de cada lado); máquinas de pino e polias 5 kg.
const DUMB=['elev','supinc','supHal','cruciHal','serrote','remCurvHal','desenvHal','triFrances','triTesta','roscaHal','martelo','roscaAlt','goblet','afundo','stiff','pantDegrau','rosca','arnold','elevSent','crucInvHal'];
const PLATE=['legpress','legpressAlto','hack','supino','supMaq','desenv','cavalinho'];
// Supino na máquina: anilhas nas laterais (2 kg). Polias e máquinas de pino: 5 kg.
const STEP=k=>{const a=+((S.perfil||{}).anilha)||0;
  return DUMB.includes(k)?1:PLATE.includes(k)?(a?Math.max(1,a*2):2):5};
// Aumento sugerido: cerca de 5% da carga, arredondado ao degrau (no mínimo 1 degrau).
const INC=(k,w)=>{const st=STEP(k);return Math.max(st,Math.round(w*0.05/st)*st)};
// Exercícios só com o peso do corpo (sem campo de carga)
const BW=['flexao','prancha','agachLivre','ponte','abdChao','elevPerna','abd','barraFixa','barraSup','barraNeg','remMochila'];
// Até onde ir em cada série
const FAIL={
 legpress:'2-3',legpressAlto:'2-3',hack:'2-3',goblet:'2-3',afundo:'2-3',stiff:'2-3',cavalinho:'2-3',remCurvHal:'2-3',
 supHal:'1-2',arnold:'1-2',supinc:'1-2',cruciHal:'1-2',desenvHal:'1-2',triFrances:'1-2',triTesta:'1-2',serrote:'1-2'};
const FAILTXT={
 'sim':['Falha na última','Exercício seguro para ir até a falha na última série. Nas anteriores, pare 1 repetição antes.'],
 '1-2':['Pare 1–2 antes','Halter perto do rosto ou do peito sem ajudante: falhar no meio da repetição é arriscado.'],
 '2-3':['Pare 2–3 antes','Perna pesada ou lombar envolvida: a falha aqui cansa demais e aumenta o risco. Também garante a caminhada depois do treino.'],
 'casa':['Pare 3 antes','Treino de casa é para manter o corpo ativo sem atrapalhar a academia.']};
const FORD=['sim','1-2','2-3','casa'];   // do mais perto da falha para o mais longe
const FPREF={'0':'sim','1':'1-2','2':'1-2','3':'2-3'};
// Limite do exercício e o seu limite, o que for mais conservador.
const failOf=(k,d)=>{const base=d.kind==='home'?'casa':(typeof deloadOn==='function'&&deloadOn())?'2-3':(FAIL[k]||'sim');
  const meu=FPREF[(S.perfil||{}).falha];
  return meu&&FORD.indexOf(meu)>FORD.indexOf(base)?meu:base};

const range=s=>{const m=s.match(/(\d+)(?:–(\d+))?/);return [+m[1],+(m[2]||m[1])]};
const isSec=s=>/s$/.test(s);
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const kg=n=>(n===''||n==null||isNaN(n))?'':(+n).toLocaleString('pt-BR',{maximumFractionDigits:2});
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?'':n};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const br=iso=>iso.split('-').reverse().slice(0,2).join('/');
function estMin(d){const pl=planOf(d);let t=d.kind==='gym'?300:0;d.items.forEach((it,i)=>{const n=pl.sets[i];t+=n*45+(n-1)*it.rest+(i?TRANS[d.kind]:0)});return Math.round(t/60)}

// ---- estado (salvo só neste aparelho) ----
const KEY='treino-abcd-v2';
let S={prog:{},hist:[],exlog:{},varCount:{},order:{},debt:null,off:[],bw:[],deload:null,deloadSnooze:'',stallReset:'',win:null,wakeAt:'06:30',rem:{},lastBackup:'',firstUse:'',prot:{},perfil:{},fix:{},xtra:{},volSnooze:'',figStyle:'line',anim:true,sound:true,vib:true,timer:null,view:null,updatedAt:0,ver:4};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object')S=Object.assign(S,v)}catch(e){}
S.exlog=S.exlog||{};S.varCount=S.varCount||{};S.order=S.order||{};S.off=S.off||[];S.bw=S.bw||[];S.rem=S.rem||{};S.prot=S.prot||{};S.fix=S.fix||{};S.xtra=S.xtra||{};S.perfil=S.perfil||{};if(!S.firstUse)S.firstUse=new Date().toISOString().slice(0,10);
// Perfil antigo (quantos dias por semana) vira a linha da semana.
function migraSemana(){const P=S.perfil;if(P&&P.dias){if(!P.semana)P.semana={3:'araracr',4:'aaraacr',5:'aaaaacr',6:'aaaaaar'}[P.dias]||'aaaaacr';delete P.dias}}
migraSemana();
// Treinos mudaram nesta versão: descarta treino em andamento da versão antiga (histórico fica).
if(S.ver!==4){S.prog={};S.timer=null;S.ver=4}
const save=()=>{xkClear();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const P_=id=>{const p=(S.prog[id]=S.prog[id]||{sets:{},vars:{},cur:0,warm:false,start:null});p.base=p.base||{};p.w=p.w||{};p.r=p.r||{};return p};
const dayById=id=>DAYS.find(d=>d.id===id);
function nextGym(){const h=[...S.hist].reverse().find(x=>ROT.includes(x.d));return h?ROT[(ROT.indexOf(h.d)+1)%ROT.length]:'A'}
if(!S.view||!dayById(S.view)&&S.view!=='G'&&S.view!=='P'){const act=Object.keys(S.prog).find(k=>dayById(k)&&S.prog[k].start);S.view=act||nextGym()}

// ---- datas, feriados e dias de treino (segunda a sexta) ----
const pISO=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const toISO=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
const addD=(s,n)=>{const t=pISO(s);t.setDate(t.getDate()+n);return toISO(t)};
const diffD=(a,b)=>Math.round((pISO(b)-pISO(a))/864e5);
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return toISO(new Date(y,mo-1,da))}
// Feriados nacionais + Carnaval e Corpus Christi (pontos facultativos no calendário nacional, tratados como folga).
const _hol={};
function holidays(y){if(_hol[y])return _hol[y];const H={},e=easter(y);
  [['01-01','Confraternização Universal'],['04-21','Tiradentes'],['05-01','Dia do Trabalho'],['09-07','Independência'],['10-12','Nossa Senhora Aparecida'],['11-02','Finados'],['11-15','Proclamação da República'],['11-20','Dia da Consciência Negra'],['12-25','Natal']].forEach(([md,n])=>H[y+'-'+md]=n);
  H[addD(e,-48)]='Carnaval';H[addD(e,-47)]='Carnaval';H[addD(e,-2)]='Sexta-feira Santa';H[addD(e,60)]='Corpus Christi';
  return _hol[y]=H}
const holidayName=s=>holidays(+s.slice(0,4))[s]||'';
const isWeekday=s=>{const w=pISO(s).getDay();return w>=1&&w<=5};
// Semana do perfil: 7 letras de segunda a domingo (a = academia, c = casa, r = descanso).
const SEM_PAD='aaaaacr',DSEM=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],DSEML=['segunda','terça','quarta','quinta','sexta','sábado','domingo'];
const SEM=()=>{const v=S.perfil&&S.perfil.semana;return typeof v==='string'&&/^[acr]{7}$/.test(v)?v:SEM_PAD};
const diaSem=s=>SEM()[(pISO(s).getDay()+6)%7];
const nAcad=()=>[...SEM()].filter(x=>x==='a').length;
const isTrainDay=s=>diaSem(s)==='a'&&!holidayName(s)&&!S.off.includes(s);
// Personal: sugere o dia útil de descanso. Primeiro pelo histórico (o dia útil em que você menos treinou
// nas últimas 8 semanas); sem histórico que diga algo, o dia que deixa os blocos de treino mais curtos.
function sugDescanso(){
  const w=SEM(),td=today(),ini=[addD(td,-56),S.firstUse||td].sort()[1],faltas=[0,0,0,0,0],treinou=new Set(S.hist.filter(x=>ROT.includes(x.d)).map(x=>x.date));
  if(diffD(ini,td)>=21){for(let s=ini;s<td;s=addD(s,1)){const k=(pISO(s).getDay()+6)%7;if(k<5&&!holidayName(s)&&!treinou.has(s))faltas[k]++}
    const mx=Math.max(...faltas);
    if(mx>=2&&faltas.filter(x=>x===mx).length===1){const k=faltas.indexOf(mx);
      return {k,txt:`${w[k]==='r'?'continuar descansando':'descansar'} na ${DSEML[k]}. É o dia útil em que você menos treinou (${mx} faltas em 8 semanas).`}}}
  const run=v=>{let m=0,c=0;for(let j=0;j<14;j++){if(v[j%7]!=='r'){c++;m=Math.max(m,Math.min(c,7))}else c=0}return m};
  let best=null;
  // compara os dias úteis como se o descanso de dia útil fosse só aquele
  const base=[...w].map((c,i)=>i<5&&c==='r'?'a':c).join('');
  for(let k=0;k<5;k++){const v=base.slice(0,k)+'r'+base.slice(k+1),sc=run(v)*10+Math.abs(k-2);if(!best||sc<best.sc)best={k,sc}}
  const k=best.k;return {k,txt:`${w[k]==='r'?'continuar descansando':'descansar'} na ${DSEML[k]}. Divide a semana em blocos curtos de treino, e o corpo recupera melhor.`};
}
const gymHist=()=>S.hist.filter(x=>ROT.includes(x.d));
const lastGymDate=()=>{const g=gymHist();return g.length?g[g.length-1].date:''};
// Dias de treino sem registro entre o último treino e ontem.
function missedDays(){const last=lastGymDate();if(!last)return 0;let n=0;for(let s=addD(last,1);s<today();s=addD(s,1))if(isTrainDay(s))n++;return n}
// Dias seguidos com treino (academia ou casa). Conta até hoje se já treinou hoje; senão, até ontem.
function streak(){const days=new Set(S.hist.map(x=>x.date));const td=today();
  if(DAYS.some(d=>S.prog[d.id]&&S.prog[d.id].start&&Object.values(S.prog[d.id].sets||{}).some(v=>v>0)))days.add(td);
  const on=days.has(td);let s=on?td:addD(td,-1),n=0;while(days.has(s)){n++;s=addD(s,-1)}return {n,today:on}}
// Volta depois de 7+ dias sem academia: cargas sugeridas 10% menores no 1º treino.
const gapDays=()=>{const l=lastGymDate();return l?diffD(l,today()):0};
const returnMode=()=>gapDays()>=7;
// Semana leve (deload)
const deloadOn=()=>!!(S.deload&&today()<S.deload.until);

// ---- séries de base: o plano original, ou o número que você fixou nos botões + e − ----
const fixKey=(d,i)=>d.id+'|'+d.items[i].ex;
const baseSets=(d,i)=>{const v=(S.fix||{})[fixKey(d,i)];return v>=1?v:d.items[i].sets};
// ---- plano do dia: ordem e séries ----
// 1) Ordem: a mesma em que você fez esse treino da última vez.
// 2) Compensação: o que ficou faltando no último treino ganha séries extras hoje (máx. +2),
//    tiradas de exercícios pequenos (abdômen, bíceps, tríceps, ombro isolado), para não aumentar o tempo.
// 3) Correção: exercício grande vem antes do pequeno do mesmo músculo (ex.: supino antes do tríceps).
// Músculo de um exercício qualquer (as alternativas não estão em GRP, só em MUS).
const grpOf=k=>GRP[k]||MUS[k];
let _swOpen={};   // avisos de troca que você deixou abertos
// Meta da semana batida neste músculo: escolhe um exercício do músculo mais atrasado
// para ocupar a vaga, com as séries que faltam para fechar a semana.
function escolheSub(d,k,sets,usadosG){
  const m=metaVol();if(!m)return null;
  const g=GRP[d.items[k].ex],f=feitoSemana();
  // Quantas séries cada músculo já leva hoje: ninguém passa do teto do dia
  // (pernas param antes, porque o treino não é de exaustão).
  const hoje={};d.items.forEach((it,j)=>{if(j!==k&&sets[j]>0)hoje[GRP[it.ex]]=(hoje[GRP[it.ex]]||0)+sets[j]});
  const teto=x=>x==='legs'?5:6;
  const gs=Object.keys(m).filter(x=>x!==g&&!usadosG[x]&&GYMS().some(y=>y.items.some(it=>GRP[it.ex]===x)));
  gs.sort((a,b)=>((f[a]||0)/m[a])-((f[b]||0)/m[b]));   // o mais atrás da meta vem primeiro
  const seg=monday(today());
  for(const at of gs){
    if(!m[at])continue;
    const falta=m[at]-(f[at]||0);
    if(falta<=.5)continue;                     // esse também já fechou a semana
    const espaco=teto(at)-(hoje[at]||0);
    if(espaco<1)continue;                      // já leva o bastante hoje
    const usados=new Set();d.items.forEach((it,j)=>{if(j!==k&&sets[j]>0)usados.add(exKey(d,j))});
    const cand=[];
    GYMS().forEach(x=>x.items.forEach((it,j)=>{if(GRP[it.ex]!==at)return;
      allOpts(x)(j).forEach(c=>{if(grpOf(c)===at&&allowEx(c)&&!usados.has(c)&&!cand.includes(c))cand.push(c)})}));
    if(!cand.length)continue;
    const novos=cand.filter(c=>!(S.exlog[c]||[]).some(x=>x.date>=seg));
    const ex=(novos.length?novos:cand)[0];
    let reps=d.items[k].reps,rest=d.items[k].rest;
    GYMS().some(x=>x.items.some((it,j)=>{
      if(it.ex===ex||allOpts(x)(j).includes(ex)){reps=it.reps;rest=it.rest;return true}return false}));
    const n=Math.max(1,Math.min(3,espaco,Math.ceil(falta/sessRest(at))));
    return {ex,reps,rest,sets:n,de:exKey(d,k),g:at};
  }
  return null;
}
function computePlan(d){
  const n=d.items.length,sets=d.items.map((it,k)=>baseSets(d,k)),notes=[],carry=[];
  let order=[...Array(n).keys()];
  const last=S.order[d.id];
  if(last&&last.length){const pos=ex=>{const k=last.indexOf(ex);return k<0?999:k};order.sort((a,b)=>pos(d.items[a].ex)-pos(d.items[b].ex)||a-b)}
  // Com o perfil respondido, as séries de hoje saem do que ainda falta para fechar a meta da semana.
  if(metaVol()&&d.kind==='gym'){
    d.items.forEach((it,k)=>{const c=cotaHoje(d,k);if(c!==null)sets[k]=c});
    // Vaga aberta pela meta batida: entra um exercício do músculo que está mais atrás.
    const pr=P_(d.id),troca=[],usadosG={},mantidos=[];
    pr.sub=pr.sub||{};pr.nosub=pr.nosub||{};pr.fim=pr.fim||{};pr.keep=pr.keep||{};
    // Você pediu para manter este exercício mesmo com a meta fechada: 2 séries leves.
    d.items.forEach((it,k)=>{if(sets[k]===0&&pr.keep[k]){sets[k]=2;mantidos.push(k)}});
    // A troca escolhida hoje fica de pé o dia todo; só cai se o músculo voltar a precisar de séries.
    Object.keys(pr.sub).forEach(j=>{if(sets[j]!==0&&!(pr.sets[j]>0)){delete pr.sub[j];xkClear()}});
    d.items.forEach((it,k)=>{
      if(pr.sub[k]){sets[k]=pr.sub[k].sets;usadosG[pr.sub[k].g]=1;troca.push([k,pr.sub[k]]);return}
      if(sets[k]!==0||pr.nosub[k]||pr.keep[k]||(pr.sets[k]||0)>0)return;
      const sb=escolheSub(d,k,sets,usadosG);
      if(sb){pr.sub[k]=sb;sets[k]=sb.sets;usadosG[sb.g]=1;troca.push([k,sb]);xkClear()}});
    // Não passar do tempo que você disse ter: corta séries dos exercícios pequenos até caber.
    let g2=0,cort=0;const bs=(x,k)=>sets[k];
    while(minsCom(d,bs)>minDisp()&&g2++<24){
      const liv=d.items.map((it,k)=>k).filter(k=>sets[k]>2),peq=liv.filter(k=>!isComp(d.items[k].ex));
      const k=(peq.length?peq:liv).sort((a,b)=>sets[b]-sets[a])[0];
      if(k===undefined)break;sets[k]--;cort++}
    const sub=[],zer=[];
    d.items.forEach((it,k)=>{const b=baseSets(d,k);
      if(sets[k]===0)zer.push(k);
      else if(sets[k]!==b&&!pr.sub[k])sub.push([k,b,sets[k]])});
    // mesma mudança em vários exercícios: uma linha só
    {const gr={};sub.forEach(([k,de,para])=>{(gr[de+'|'+para]=gr[de+'|'+para]||[]).push(k)});
     Object.entries(gr).forEach(([c,ks])=>{const [de,para]=c.split('|').map(Number);
      notes.push(`<b>${para} série${para>1?'s':''} hoje</b> (o plano tem ${de}) em ${ks.map(k=>EX[exKey(d,k)].n).join(', ')}: assim cada músculo fecha a meta da semana sem passar dela.`)})}
    if(cort)notes.push(`<b>Cortei ${cort} série${cort>1?'s':''}</b> para o treino caber nos ${minDisp()} minutos que você tem. O que faltar entra nos próximos dias da semana.`);
    mantidos.forEach(k=>notes.push(`<b>${EX[exKey(d,k)].n}: 2 séries</b> hoje porque você pediu para manter, mesmo com ${GN[GRP[d.items[k].ex]]} já tendo fechado a meta da semana.`));
    troca.forEach(([k,sb])=>notes.push(`<b>${EX[sb.ex].n} entrou no lugar de ${EX[sb.de].n}.</b> ${cap(GN[grpOf(sb.de)])} já fechou a meta da semana; ${GN[sb.g]} é quem está mais atrás, e ${sb.sets>1?`estas ${sb.sets} séries ajudam`:'esta série ajuda'} a fechar.`));
    if(zer.length){const gps=zer.map(k=>GN[GRP[d.items[k].ex]]).filter((v,j,a)=>a.indexOf(v)===j);
      notes.push(`<b>Meta da semana já batida:</b> ${gps.join(', ')}. ${zer.map(k=>EX[exKey(d,k)].n).join(' e ')} ${zer.length>1?'saem':'sai'} do treino de hoje; mais séries aí não fazem crescer e atrapalham a recuperação.`);
      order=order.filter(k=>!zer.includes(k))}}
  if(d.kind==='gym'&&deloadOn()){d.items.forEach((it,k)=>{sets[k]=Math.min(2,sets[k])});notes.push(`<b>Semana leve até ${br(addD(S.deload.until,-1))}:</b> 2 séries por exercício, mesma carga, parando 2 a 3 repetições antes da falha.`)}
  const debt=d.kind==='gym'&&S.debt&&!deloadOn()?S.debt.items:[],tot={},front=[],noSlot=[],noTime=[];
  debt.forEach(x=>{tot[x.g]=(tot[x.g]||0)+x.miss});
  // Tempo: usa primeiro a folga até 55 min (com 3 min de margem para esperar aparelho); depois tira séries de exercícios pequenos.
  const secs=()=>{let t=d.kind==='gym'?300:0;d.items.forEach((it,k)=>{t+=sets[k]*45+(sets[k]-1)*it.rest+(k?TRANS[d.kind]:0)});return t};
  let budget=55*60-180-secs();
  const RANK=['legs','back','chest','shoulders','tri','bi','core'],groups=RANK.filter(g=>tot[g]),tgt={},add={},gave={};
  groups.forEach(g=>{const c=order.filter(i=>GRP[d.items[i].ex]===g).sort((a,b)=>isComp(d.items[b].ex)-isComp(d.items[a].ex));
    if(c.length){tgt[g]=c[0];add[g]=0;gave[g]=[]}else noSlot.push(g)});
  const targets=Object.values(tgt);
  for(const pass of [1,2])for(const g of groups){const t=tgt[g];if(t===undefined||Math.min(2,tot[g])<pass||sets[t]+add[g]>=5)continue;
    const cost=45+d.items[t].rest;
    if(budget>=cost){budget-=cost;add[g]++;continue}
    let j=-1;for(const dg of DONOR){if(tot[dg])continue;j=order.find(k=>!targets.includes(k)&&!isComp(d.items[k].ex)&&GRP[d.items[k].ex]===dg&&sets[k]>2);if(j!==undefined&&j>=0)break;j=-1}
    if(j<0)continue;
    sets[j]--;budget+=45+d.items[j].rest-cost;add[g]++;gave[g].push(j)}
  groups.forEach(g=>{const t=tgt[g];if(t===undefined)return;
    if(!add[g]){noTime.push(g);return}
    sets[t]+=add[g];front.push(t);
    notes.push(`<b>+${add[g]} série${add[g]>1?'s':''} em ${EX[exKey(d,t)].n}</b> para compensar ${GN[g]}, que ficou faltando no último treino. ${gave[g].length?`Para caber em 55 min: −1 série em ${gave[g].map(j=>EX[exKey(d,j)].n).join(' e ')}.`:'Cabe na folga dos 55 min.'} Vem no começo do treino, para não ficar de fora de novo.`)});
  noSlot.forEach(g=>carry.push(...debt.filter(x=>x.g===g)));
  noTime.forEach(g=>carry.push(...debt.filter(x=>x.g===g)));
  if(noSlot.length)notes.push(`${noSlot.map(g=>GN[g]).join(' e ')}: não há exercício desse grupo neste treino; a compensação fica para o próximo.`);
  if(noTime.length)notes.push(`${noTime.map(g=>GN[g]).join(' e ')}: não coube hoje sem passar de 55 min; a compensação fica para o próximo.`);
  front.reverse().forEach(t=>{order=[t,...order.filter(x=>x!==t)]});
  const moved=[];let changed=true,guard=0;
  while(changed&&guard++<20){changed=false;
    for(let x=0;x<order.length&&!changed;x++){const I=d.items[order[x]].ex;if(isComp(I))continue;
      for(let y=x+1;y<order.length;y++){const C=d.items[order[y]].ex;
        if(isComp(C)&&HITS[C].includes(GRP[I])){const c=order.splice(y,1)[0];order.splice(x,0,c);moved.push([c,order[x+1]]);changed=true;break}}}}
  if(moved.length)notes.push('Ordem ajustada: '+moved.map(([c,i])=>`<b>${EX[exKey(d,c)].n}</b> antes de ${EX[exKey(d,i)].n}`).join('; ')+'. O exercício grande vem antes, para o músculo menor não chegar cansado nele.');
  // Quem você mandou para o fim como extra vai mesmo para o fim, depois de toda a ordenação.
  {const q=S.prog[d.id];if(q&&q.fim&&q.sub){const f=order.filter(k=>q.fim[k]&&q.sub[k]);
    if(f.length)order=[...order.filter(k=>!f.includes(k)),...f]}}
  return {order,sets,notes,carry};
}
let _pc={};
function planOf(d){const p=S.prog[d.id];if(p&&p.plan)return p.plan;return _pc[d.id]||(_pc[d.id]=computePlan(d))}
const itemOf=(d,i)=>{const n=planOf(d).sets[i],p=S.prog[d.id],sb=p&&p.sub&&p.sub[i];
  return {...d.items[i],...(sb?{reps:sb.reps,rest:sb.rest}:{}),sets:n}};
function startSession(d){const p=P_(d.id);if(!p.start){p.start=Date.now();p.plan=computePlan(d);p.seq=[]}}

// ---- regra de progressão (dupla progressão) ----
// Avalia pelo peso da 1ª série. Todas as séries no topo da faixa → sobe a carga.
// 1ª série abaixo do mínimo → baixa a carga. No meio → mantém e tenta +1 repetição.
// Estimativa de carga para outra faixa de repetições (fórmula de Epley). É aproximada, menos precisa acima de ~15 repetições;
// por isso a mudança é limitada a +50% ou −30% por treino, e o histórico corrige no treino seguinte.
const roundStep=(k,w)=>Math.round(w/STEP(k))*STEP(k);
function estW(key,w,r,target){const st=STEP(key);let nw=w*(1+r/30)/(1+target/30);
  if(r>target){nw=Math.min(nw,w*1.5);nw=Math.max(roundStep(key,nw),w+st,w>0?0:st*2)}else{nw=Math.max(w*0.7,nw);nw=Math.min(roundStep(key,nw),w-st);nw=Math.max(0,nw)}
  return Math.round(nw*100)/100}
function evaluate(key,it,sets,pre){
  const [mn,mx]=range(it.reps),sec=isSec(it.reps),bw=BW.includes(key),u=sec?' s':'',st=w0x=>INC(key,w0x);
  const reps=sets.map(s=>+s.r||0),w0=sets[0].w,wDrop=!bw&&sets.some(s=>s.w!==''&&w0!==''&&s.w<w0);
  if(bw){
    if(key==='abd'&&reps.every(r=>r>=mx))return {dir:'up',w:'',meta:'trocar para o Abdominal na Polia, onde dá para pôr peso',msg:`Sem carga, o Remador só progride com mais repetições, e ${mx}+ já passa da faixa de crescimento. Prefira o Abdominal na Polia, onde dá para pôr peso.`};
    if(key==='barraNeg'&&reps.every(r=>r>=mx))return {dir:'up',w:'',meta:'tentar a Barra Fixa completa',msg:`Fez ${mx} descidas em todas. Próximo: tente a Barra Fixa completa.`};
    if(reps.every(r=>r>=mx))return {dir:'up',w:'',meta:sec?`chegar a ${mx+10} s`:'fazer mais devagar (3 s para descer) ou passar para uma versão mais difícil',msg:sec?`Bateu ${mx} s em todas. Próximo: tente ${mx+10} s.`:`Bateu ${mx} em todas. Próximo: faça mais devagar (3 s para descer) ou passe para uma versão mais difícil.`};
    if(reps[0]<mn)return {dir:'down',w:'',meta:`chegar a ${mn}${u} ${EX[key]&&EX[key].easy?'na '+EX[key].easy:'numa versão mais fácil'}`,msg:`Abaixo de ${mn}${u} na 1ª série. Use ${EX[key]&&EX[key].easy?'a '+EX[key].easy:'uma versão mais fácil'} até chegar a ${mn}${u}.`};
    return {dir:'keep',w:'',meta:`+1${sec?'0 s':' repetição'} nas séries abaixo de ${mx}${u}`,msg:`Mantenha e tente +1${sec?'0 s':' repetição'} nas séries abaixo de ${mx}${u}.`};
  }
  if(w0===''||w0==null)return {dir:'keep',w:'',meta:'anotar o peso para o app sugerir a carga',msg:'Anote o peso para o app conseguir sugerir a carga.'};
  if(!wDrop&&reps[0]>=mx+3){const nw=estW(key,w0,reps[0],(mn+mx)/2);return {dir:'up',w:nw,meta:`subir para cerca de ${kg(nw)} kg`,msg:`Repetições demais: ${reps[0]} na 1ª série, e a faixa é ${mn}–${mx}. Muito acima da faixa, o exercício treina mais resistência do que crescimento. Suba para cerca de ${kg(nw)} kg (estimativa); no próximo treino o app corrige com o que você fizer.`}}
  if(!wDrop&&reps.every(r=>r>=mx)){const nw=w0+st(w0);return {dir:'up',w:nw,meta:`${kg(nw)} kg mirando ${mn}+ repetições`,msg:`Fez ${mx} ou mais em todas. Suba para ${kg(nw)} kg e volte a mirar ${mn}+.`}}
  if(pre&&reps[0]<mn)return {dir:'keep',w:w0,meta:`chegar a ${mn}+ repetições; a ordem é corrigida no próximo treino`,msg:`Ficou abaixo de ${mn} porque veio depois de ${pre}, que cansa o mesmo músculo. Mantenha ${kg(w0)} kg; no próximo treino a ordem é corrigida.`};
  if(reps[0]<=mn-3){const nw=estW(key,w0,reps[0],mn+1);return {dir:'down',w:nw,meta:`baixar para cerca de ${kg(nw)} kg e fazer de ${mn} a ${mx} com boa técnica`,msg:`Poucas repetições: ${reps[0]} na 1ª série, e a faixa é ${mn}–${mx}. Baixe para cerca de ${kg(nw)} kg (estimativa) para fazer de ${mn} a ${mx} com boa técnica.`}}
  if(reps[0]<mn){const nw=Math.max(0,w0-st(w0));return {dir:'down',w:nw,meta:`chegar a ${mn}+ repetições com ${kg(nw)} kg`,msg:`A 1ª série ficou abaixo de ${mn}. Baixe para ${kg(nw)} kg.`}}
  if(wDrop)return {dir:'keep',w:w0,meta:`fazer todas as séries com ${kg(w0)} kg`,msg:`Você baixou o peso no meio. Mantenha ${kg(w0)} kg e tente fazer todas as séries com ele.`};
  const lo=reps.filter(r=>r<mn).length;
  return {dir:'keep',w:w0,meta:`+1 repetição${lo?` (e pelo menos ${mn} em todas as séries)`:''} até chegar a ${mx} em todas`,msg:`Mantenha ${kg(w0)} kg. Meta: +1 repetição${lo?` (e pelo menos ${mn} em todas as séries)`:''} até chegar a ${mx} em todas.`};
}
// Histórico separado por dia e por exercício escolhido: o Peck Deck no A tem a própria carga, diferente do Peck Deck no B.
// Se ainda não houver registro naquele dia, usa o do outro dia como ponto de partida.
const lastLog=(key,day,strict)=>{const l=S.exlog[key]||[];for(let j=l.length-1;j>=0;j--)if(l[j].day===day)return l[j];return strict||!l.length?null:l[l.length-1]};
const BARRA=['rosca'];
function sugW(key,day){const l=lastLog(key,day),bq=+((S.perfil||{}).barra)||0;
  let w=(l&&l.ev&&l.ev.w!==''&&l.ev.w!=null)?l.ev.w:(BARRA.includes(key)&&bq?bq:(START[key]??''));
  if(w!==''&&l&&returnMode())w=Math.max(0,roundStep(key,+w*0.9));return w}
// Peso da série: o que você digitou; senão, o da série anterior; na 1ª, a carga sugerida.
function wAt(p,i,s,key,day){for(let k=s;k>=0;k--){const v=p.w[i]?.[k];if(v!==undefined)return v}return sugW(key,day)}
// Algum exercício feito antes, hoje, cansou o músculo deste? (só exercício pequeno antes de um que usa o mesmo músculo)
function preOf(d,i){const p=P_(d.id),me=d.items[i].ex,hits=HITS[me]||[GRP[me]];
  const j=(p.seq||[]).find(j=>j!==i&&!isComp(d.items[j].ex)&&hits.includes(GRP[d.items[j].ex]));return j===undefined?null:EX[exKey(d,j)].n}
function logExercise(d,i){
  const p=P_(d.id),it=itemOf(d,i),key=exKey(d,i),[mn]=range(it.reps);
  const sets=[];for(let s=0;s<it.sets;s++)sets.push({w:BW.includes(key)?'':wAt(p,i,s,key,d.id),r:p.r[i]?.[s]??mn});
  const dl=d.kind==='gym'&&deloadOn();
  const ev=dl?{dir:'keep',w:BW.includes(key)?'':sets[0].w,msg:'Semana leve: carga mantida. Na semana seguinte, volta a progressão normal.'}:evaluate(key,it,sets,preOf(d,i)),date=today();
  const L=(S.exlog[key]=S.exlog[key]||[]);
  if(L.length&&L[L.length-1].date===date&&L[L.length-1].day===d.id)L.pop();
  L.push({date,day:d.id,sets,ev,...(dl?{deload:1}:{})});S.exlog[key]=L.slice(-20);touch();
}

// ---- som, vibração e tela ligada ----
let ac=null,wl=null;
function ensureAudio(){try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
function beep(){
  try{S.vib!==false&&navigator.vibrate&&navigator.vibrate([250,120,250,120,400])}catch(e){}
  if(!S.sound||!ac)return;
  try{[0,.28,.56].forEach((o,k)=>{const os=ac.createOscillator(),g=ac.createGain();os.type='square';os.frequency.value=k===2?1320:880;
    g.gain.setValueAtTime(.0001,ac.currentTime+o);g.gain.exponentialRampToValueAtTime(.25,ac.currentTime+o+.02);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+o+.22);
    os.connect(g).connect(ac.destination);os.start(ac.currentTime+o);os.stop(ac.currentTime+o+.25)})}catch(e){}
}
async function keepAwake(){try{if('wakeLock' in navigator&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.timer)keepAwake()});

// ---- cronômetro ----
function startTimer(sec,label,sub){S.timer={end:Date.now()+sec*1000,dur:sec,label,sub,beeped:false};keepAwake();save();tick()}
function stopTimer(){S.timer=null;save();tick()}
const $=id=>document.getElementById(id);
// Só mexe na tela quando algo mudou (deixa a rolagem leve).
const _t={};
function put(id,v,prop='textContent'){const k=id+prop;if(_t[k]===v)return;_t[k]=v;const el=$(id);if(el)el[prop]=v}
// Quanto falta do treino do dia (exercícios e minutos), sempre visível na barra de baixo.
function remInfo(){
  const d=dayById(S.view);if(!d)return null;
  const p=S.prog[d.id]||{sets:{}},pl=planOf(d),now=Date.now();
  const left=pl.order.filter(i=>(p.sets[i]||0)<pl.sets[i]);
  let t=(d.kind==='gym'&&!p.warm)?300:0;
  left.forEach((i,k)=>{const r=pl.sets[i]-(p.sets[i]||0),rest=d.items[i].rest;t+=r*45+(r-1)*rest+(k?TRANS[d.kind]:0)});
  if(S.timer)t+=Math.max(0,(S.timer.end-now)/1000);
  const el=p.start?(now-p.start)/1000:0,lim=d.kind==='gym'?55*60:15*60;
  return {n:left.length,min:Math.ceil(t/60),late:el+t>lim,over:Math.ceil((el+t-lim)/60),lim:lim/60};
}
function tick(){
  const t=S.timer,pr=S.prog[S.view],sc=$('sessClock');
  const ri=remInfo();
  if(!ri)put('tRem','');else if(!ri.n)put('tRem','✓ Treino completo');
  else put('tRem',`Faltam ${ri.n} · ~${ri.min}\u00a0min${ri.late?` · ${ri.over} min além dos ${ri.lim}`:''}`);
  put('tRem',ri&&ri.late&&ri.n?'trem late':'trem','className');
  {const bt=$('bigT');if(bt){let txt='--:--',cls='bigt idle';if(t){const rem=(t.end-Date.now())/1000;if(rem>0){txt=fmt(Math.ceil(rem));cls='bigt'}else{txt='+'+fmt(-rem);cls='bigt over'}}
    if(bt.textContent!==txt)bt.textContent=txt;if(bt.className!==cls)bt.className=cls}}
  if(sc){const el=pr&&pr.start?(Date.now()-pr.start)/1000:0,txt='Treino '+fmt(el)+' / 55:00';if(sc.textContent!==txt)sc.textContent=txt;const late=el>55*60;if(sc.classList.contains('late')!==late)sc.classList.toggle('late',late)}
  if(!t){put('timer','timer idle','className');put('tLabel','');put('tSub','');put('tBig','--:--');if(_t.bar!=='scaleX(0)'){_t.bar='scaleX(0)';$('tBar').style.transform='scaleX(0)'}put('tBtns',true,'hidden');return}
  put('tBtns',false,'hidden');
  const rem=(t.end-Date.now())/1000;
  if(rem>0){put('timer','timer','className');put('tLabel',t.label);put('tSub',t.sub);put('tBig',fmt(Math.ceil(rem)));
    const tf='scaleX('+Math.min(1,Math.max(0,1-rem/t.dur)).toFixed(3)+')';if(_t.bar!==tf){_t.bar=tf;$('tBar').style.transform=tf}put('tSkip','Pular')}
  else{if(!t.beeped){t.beeped=true;save();beep();
      // Acabou o descanso entre séries: se você está noutro ponto da tela, volta ao exercício já começado.
      const d=dayById(S.view),p=d&&S.prog[d.id],a=document.activeElement;
      if(p&&!p.awaitPick&&p.cur>=0&&(p.sets[p.cur]||0)>=1&&!(a&&a.matches&&a.matches('input,select'))){const el=$('ex-'+p.cur);
        if(el&&Math.abs(el.getBoundingClientRect().top-$('tabs').getBoundingClientRect().bottom)>8)scrollToEl('ex-'+p.cur,true)}}
    put('timer','timer over','className');put('tLabel','Passou do descanso');put('tSub',t.sub);put('tBig','+'+fmt(-rem));if(_t.bar!=='scaleX(1)'){_t.bar='scaleX(1)';$('tBar').style.transform='scaleX(1)'}put('tSkip','Parar')}
}
setInterval(()=>{if(document.visibilityState==='visible')tick()},250);
$('tPlus').onclick=()=>{if(S.timer){const now=Date.now();if(S.timer.end<now){S.timer.end=now;S.timer.dur=0}S.timer.end+=15000;S.timer.dur+=15;S.timer.beeped=false;save();tick()}};
$('tSkip').onclick=stopTimer;

// ---- ações ----
// Exercício preferido = o que você mais usou em séries feitas naquele lugar do treino (empate: o principal).
const allOpts=d=>i=>{const q=S.prog[d.id],sb=q&&q.sub&&q.sub[i];
  const base=sb?sb.ex:d.items[i].ex;return [base,...(ALT[base]||[])]};
// Se o filtro não deixar nenhuma opção, usa a lista inteira (melhor fazer do que ficar sem exercício).
// Também não deixa o mesmo exercício aparecer duas vezes no dia (dois cartões iguais).
const optsOf=d=>i=>{const all=allOpts(d)(i),usados=new Set();
  for(let j=0;j<i;j++)usados.add(exKey(d,j));
  const ok=all.filter(k=>allowEx(k)&&!usados.has(k));
  if(ok.length)return ok;
  const livre=all.filter(k=>!usados.has(k));
  return livre.length?livre:all};
const slot=(d,i)=>d.id+':'+d.items[i].ex;
function prefKey(d,i){const o=optsOf(d)(i),c=S.varCount[slot(d,i)]||{};let best=o[0];o.forEach(k=>{if((c[k]||0)>(c[best]||0))best=k});return best}
// A escolha de cada exercício depende das anteriores (para não repetir no dia), então guardamos
// o resultado até a próxima mudança de estado — sem isso a conta cresce muito a cada exercício do dia.
let _xk={};
const xkClear=()=>{_xk={}};
function exKey(d,i){const ck=d.id+'|'+i;return _xk[ck]!==undefined?_xk[ck]:(_xk[ck]=exKey_(d,i))}
function exKey_(d,i){const p=P_(d.id),o=optsOf(d)(i);let v=p.vars[i];if(typeof v==='number')v=o[v];
  // Já começou este exercício: o filtro não troca no meio do caminho.
  if(v&&(p.sets[i]||0)>0&&allOpts(d)(i).includes(v))return v;
  if(v&&o.includes(v))return v;
  const sb=p.sub&&p.sub[i];if(sb)return sb.ex;   // exercício que entrou no lugar
  return prefKey(d,i)}
function countVar(d,i,delta){const sl=slot(d,i),k=exKey(d,i),c=(S.varCount[sl]=S.varCount[sl]||{});c[k]=Math.max(0,(c[k]||0)+delta)}
// Fecha o exercício: registra, avalia e aponta o próximo (ou o fim do treino).
function finishEx(d,i){
  const p=P_(d.id);
  logExercise(d,i);(p.seq=p.seq||[]).includes(i)||p.seq.push(i);
  const pl=planOf(d),ord=pl.order,ps=ord.indexOf(i);
  let j=-1;for(let k=1;k<=ord.length;k++){const c=ord[(ps+k)%ord.length];if((p.sets[c]||0)<pl.sets[c]){j=c;break}}
  // Só falta um exercício: não há o que escolher, vai direto para ele.
  if(j>=0){const rk=rankNext(d);j=rk.length?rk[0]:j;p.cur=j;p.awaitPick=rk.length>1;startTimer(TRANS[d.kind],'Troca de exercício',(p.awaitPick?'Recomendado: ':'Último: ')+EX[exKey(d,j)].n)}
  else{p.cur=-1;p.awaitPick=false;stopTimer()}
}
// ---- botões + e − da última série: mudam as séries só de hoje ----
// O peso da série extra é o da série anterior (o app corrige no próximo treino, pelo que você fizer).
// Nunca deixa abaixo do que você já fez, nem acima de 6. Depois de 3 treinos aumentando, o app pergunta se quer fixar.
function setSets(d,i,v){
  startSession(d);
  const p=P_(d.id),pl=p.plan,n=p.sets[i]||0,old=pl.sets[i];
  v=Math.min(6,Math.max(Math.max(1,n),v));
  if(v===old)return;
  pl.sets[i]=v;
  if(v>old&&v>baseSets(d,i)){const k=fixKey(d,i),x=S.xtra[k]||{n:0,last:'',v:0};
    if(x.last!==today()||x.v!==v){x.n=x.v===v?x.n+1:1;x.v=v;x.last=today();S.xtra[k]=x}}
  if(n>=v)finishEx(d,i);else{p.cur=i;p.awaitPick=false}
  save();render();scrollToEl(p.awaitPick?'pickBox':p.cur>=0?'ex-'+p.cur:'finishBox');
}
// ---- volume da semana: séries por músculo ----
// Com 5 dias de academia, os treinos A e B rodam cerca de 2,5 vezes cada. Faixa de crescimento: 10 a 20 séries por semana.
// Vezes que cada treino (A, B) roda por semana: dias de academia ÷ 2.
const WKF=()=>Math.max(1,nAcad())/ROT.length,VMIN=10,VMAX=20,IND=.5;
// Músculos que trabalham junto no exercício. Cada série vale meia para eles.
const SEC={};
'supino supMaq supinc supHal flexao flexaoMesa'.split(' ').forEach(k=>SEC[k]=['tri','shoulders']);
'pulley pulleySup remada serrote cavalinho remCurvHal barraFixa barraSup barraNeg remMochila'.split(' ').forEach(k=>SEC[k]=['bi']);
'desenv desenvHal arnold'.split(' ').forEach(k=>SEC[k]=['tri']);
// Soma as séries de um exercício na conta do músculo principal e dos que trabalham junto.
function somaVol(t,k,n){const g=GRP[k]||MUS[k];if(g)t[g]=(t[g]||0)+n;
  (SEC[k]||[]).forEach(x=>{if(x!==g)t[x]=(t[x]||0)+n*IND})}
const GYMS=()=>DAYS.filter(d=>d.kind==='gym');
function weekVol(get){const t={};GYMS().forEach(d=>d.items.forEach((it,i)=>somaVol(t,exKey(d,i),(get?get(d,i):baseSets(d,i))*WKF())));return t}
// Monta o ajuste: tira séries de quem passou de 20 (primeiro dos exercícios isolados) e põe em quem está abaixo de 10.
function volPlan(){
  const prop={},gy=GYMS();
  const bs=(d,i)=>{const k=fixKey(d,i);return prop[k]!==undefined?prop[k]:baseSets(d,i)};
  const vol=g=>{const t={};gy.forEach(d=>d.items.forEach((it,i)=>somaVol(t,exKey(d,i),bs(d,i)*WKF())));return t[g]||0};
  const list=g=>{const o=[];gy.forEach(d=>d.items.forEach((it,i)=>{if(GRP[it.ex]===g)o.push([d,i])}));return o};
  const gs={};gy.forEach(d=>d.items.forEach(it=>gs[GRP[it.ex]]=1));
  const cmp=x=>isComp(x[0].items[x[1]].ex)?1:0,moves=[];
  Object.keys(gs).forEach(g=>{let guard=0;
    const al=alvoDe(g);
    while(vol(g)>al.max+0.01&&guard++<8){
      const c=list(g).filter(x=>bs(x[0],x[1])>2).sort((a,b)=>cmp(a)-cmp(b)||bs(b[0],b[1])-bs(a[0],a[1]))[0];
      if(!c)break;prop[fixKey(c[0],c[1])]=bs(c[0],c[1])-1}
    while(vol(g)<al.min-0.01&&guard++<8){
      const c=list(g).filter(x=>bs(x[0],x[1])<5&&minsCom(x[0],bs)<minDisp()).sort((a,b)=>cmp(b)-cmp(a)||bs(a[0],a[1])-bs(b[0],b[1]))[0];
      if(!c)break;prop[fixKey(c[0],c[1])]=bs(c[0],c[1])+1}});
  if(!Object.keys(prop).length)return null;
  gy.forEach(d=>d.items.forEach((it,i)=>{const k=fixKey(d,i);if(prop[k]!==undefined&&prop[k]!==baseSets(d,i))moves.push({d,i,de:baseSets(d,i),para:prop[k]})}));
  if(!moves.length)return null;
  const before=weekVol(),after=weekVol(bs),txt=[];
  Object.keys(gs).forEach(g=>{if(Math.abs((before[g]||0)-(after[g]||0))<0.01)return;
    const m=moves.filter(x=>GRP[x.d.items[x.i].ex]===g),al=alvoDe(g);
    txt.push(`<b>${cap(GN[g])}:</b> ${n1(before[g])} séries por semana (${before[g]>al.max?'acima de '+(al.meta??VMAX):'abaixo de '+(al.meta??VMIN)}). `+
      m.map(x=>`${x.para>x.de?'+':'−'}1 série em ${EX[exKey(x.d,x.i)].n} (Treino ${x.d.id})`).join(', ')+` → ${n1(after[g])}.`)});
  return {prop,moves,txt,after}
}
const n1=n=>(Math.round(n*10)/10).toString().replace('.',',');
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
function tapSet(d,i,s){
  const p=P_(d.id),it=itemOf(d,i),n=p.sets[i]||0;
  if(s<n){for(let q=s;q<n;q++)countVar(d,i,-1);if(n>=it.sets&&p.seq)p.seq=p.seq.filter(x=>x!==i);p.sets[i]=s;p.cur=i;p.awaitPick=false;stopTimer();save();render();scrollToEl('ex-'+i);return}
  if(s!==n)return;
  startSession(d);
  p.sets[i]=n+1;p.cur=i;p.awaitPick=false;countVar(d,i,1);
  if(n+1<it.sets){startTimer(it.rest,'Descanso',`Próxima: série ${n+2} de ${it.sets} · ${EX[exKey(d,i)].n}`)}
  else finishEx(d,i);
  save();render();
  // Mantém na tela o exercício que você está fazendo (o redesenho não pode pular para outro cartão).
  scrollToEl(p.awaitPick?'pickBox':p.cur>=0?'ex-'+p.cur:'finishBox');
}
// ---- próximos exercícios recomendados (1°, 2°, 3°) ----
// Prioridade: séries de compensação > grande antes do pequeno do mesmo músculo > não repetir o músculo que acabou de trabalhar > sua ordem de costume.
function rankNext(d){
  const p=P_(d.id),pl=planOf(d),left=pl.order.filter(i=>(p.sets[i]||0)<pl.sets[i]);
  const lastJ=(p.seq||[]).length?p.seq[p.seq.length-1]:null,lastEx=lastJ==null?null:d.items[lastJ].ex;
  const lastG=lastEx?[GRP[lastEx],...(HITS[lastEx]||[])]:[];
  const score=i=>{const ex=d.items[i].ex,g=GRP[ex];let s=0;
    if(pl.sets[i]>baseSets(d,i))s+=100;
    if(isComp(ex))s+=20;else if(left.some(j=>j!==i&&isComp(d.items[j].ex)&&HITS[d.items[j].ex].includes(g)))s-=50;
    if(lastEx&&(lastG.includes(g)||(HITS[ex]||[]).includes(GRP[lastEx])))s-=30;
    if((p.sets[i]||0)>0)s+=200; // já começado: termine primeiro
    return s-pl.order.indexOf(i)};
  return left.map(i=>[i,score(i)]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
}
// Ordem para virar o cartão: o preferido primeiro, depois os mais usados por você; empate segue a lista de alternativas.
function flipOrder(d,i){const o=optsOf(d)(i),c=S.varCount[slot(d,i)]||{},pf=prefKey(d,i);
  return o.map((k,j)=>[k,(k===pf?1e9:0)+(c[k]||0)*100-j]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function pcardHTML(d,i,k){const p=P_(d.id),key=exKey(d,i),fo=flipOrder(d,i),pos=fo.indexOf(key),canFlip=fo.length>1&&!(p.sets[i]||0);
  return `<div class="pcard${k===0?' best':''}" id="pc-${i}"><button type="button" class="pmain" data-act="pick" data-i="${i}" aria-label="Fazer agora: ${EX[key].n}"><span class="ord">${k+1}°</span>${figSVG(key,false)}<span class="pn">${EX[key].n}</span>${k===0?'<span class="pr">mais recomendado</span>':''}</button>${canFlip?`<button type="button" class="flip" data-act="flip" data-i="${i}" aria-label="Aparelho ocupado: mostrar a opção ${(pos+1)%fo.length+1} de ${fo.length}">↻ Outra opção <small>${pos+1}/${fo.length}</small></button>`:''}</div>`}
function pickHTML(d){
  const p=P_(d.id);if(!p.awaitPick)return '';const r=rankNext(d).slice(0,3);if(r.length<2)return '';
  return `<div class="pick snap" id="pickBox"><div class="pickhead"><b>Escolha o próximo</b><span class="bigt" id="bigT"></span></div>
  <div class="pickrow">${r.map((i,k)=>pcardHTML(d,i,k)).join('')}</div><p class="flag">Aparelho ocupado? Toque em ↻ para ver a próxima opção daquele exercício.</p></div>`;
}
function flipCard(d,i){const p=P_(d.id);if(p.sets[i])return;const fo=flipOrder(d,i),nx=fo[(fo.indexOf(exKey(d,i))+1)%fo.length];
  p.vars[i]=nx;delete p.w[i];save();
  const k=rankNext(d).slice(0,3).indexOf(i),el=$('pc-'+i);if(el&&k>=0){el.outerHTML=pcardHTML(d,i,k);const n=$('pc-'+i);n&&n.classList.add('flipped')}
  const c=$('ex-'+i);if(c)c.outerHTML=card(d,i);
  armAnim();   // o desenho novo precisa voltar a animar
  if(S.timer&&k===0){S.timer.sub='Recomendado: '+EX[nx].n;save();tick()}}
// Rola até o elemento depois que a tela termina de se desenhar (os cartões fora da tela só são desenhados ao chegar perto).
function scrollToEl(id,smooth){let k=0;const go=()=>{const el=$(id);if(!el)return;el.scrollIntoView({block:'start',behavior:smooth&&!k&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'});if(!smooth&&++k<4)requestAnimationFrame(go)};requestAnimationFrame(go)}
function renderCard(d,i){const el=$('ex-'+i);if(el){el.outerHTML=card(d,i);armAnim();drawMod();delete _t['bigTtextContent'];delete _t['bigTclassName']}else render()}
// Ao finalizar: guarda a ordem que você fez e o que ficou faltando (para compensar no próximo treino).
// Fecha o treino. Gym: com menos de 1/3 das séries feitas, o treino não conta e o próximo é o mesmo.
function finishCore(d,date){
  const p=P_(d.id),pl=planOf(d);let tot=0,done=0;
  d.items.forEach((it,i)=>{tot+=pl.sets[i];done+=Math.min(p.sets[i]||0,pl.sets[i])});
  let msg='';
  if(d.kind==='gym'){
    if(done===0)msg=`${d.title} sem nenhuma série: não contou. O próximo continua sendo o Treino ${nextGym()}.`;
    else if(done<tot/3)msg=`${d.title} com menos de 1/3 das séries (${done} de ${tot}): não contou. O próximo continua sendo o Treino ${nextGym()}, completo.`;
    else{const miss=[];
      d.items.forEach((it,i)=>{const m=pl.sets[i]-(p.sets[i]||0);if(m>0)miss.push({g:GRP[it.ex],ex:it.ex,miss:m})});
      const items=[...miss,...(pl.carry||[]).filter(x=>!miss.some(y=>y.g===x.g))];
      S.debt=deloadOn()?null:(items.length?{date,from:d.id,items}:null);
      if(p.seq&&p.seq.length)S.order[d.id]=p.seq.map(i=>d.items[i].ex);
      S.hist.push({d:d.id,date});}
  }else if(done>0)S.hist.push({d:d.id,date});
  S.hist=S.hist.slice(-120);delete S.prog[d.id];return msg}
function finish(d){const m=finishCore(d,today());S.flash=m;touch();stopTimer();for(const k in _diaVisto)delete _diaVisto[k];
  if(d.kind==='gym')S.view=nextGym();save();render();window.scrollTo({top:0})}
// Treino começado num dia anterior e não finalizado: fecha sozinho com a data em que foi feito.
function autoClose(){let any=false;DAYS.forEach(d=>{const p=S.prog[d.id];if(p&&p.start&&toISO(new Date(p.start))<today()){const m=finishCore(d,toISO(new Date(p.start)));if(m)S.flash=m;any=true}});
  if(any){if(S.timer)S.timer=null;touch()}}

// ---- sugestão de troca ----
// Tipo de movimento de cada exercício, para checar o equilíbrio da semana.
const TAG={supMaq:'chestPress',pulleySup:'vPull',supino:'chestPress',supHal:'chestPress',supinc:'chestPress',flexao:'chestPress',peck:'chestFly',cruciHal:'chestFly',
 pulley:'vPull',serrote:'row',remada:'row',cavalinho:'row',remCurvHal:'row',stiff:'hinge',flexora:'hamIso',legpressAlto:'quad',legpress:'quad',hack:'quad',goblet:'quad'};
// Movimentos que precisam aparecer pelo menos 1 vez em 7 dias.
const NEED={
 chestPress:'Nenhum supino nos últimos 7 dias. O supino trabalha o peito com mais carga que o peck deck ou o crucifixo.',
 vPull:'Nenhuma puxada nos últimos 7 dias. A puxada é o principal exercício para alargar as costas.',
 hinge:'Nenhum stiff nos últimos 7 dias. Ele trabalha posterior de coxa e glúteo de um jeito que a flexora não cobre.'};
const daysAgo=n=>{const t=new Date();t.setDate(t.getDate()-n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
function didTag(tag,since){return Object.keys(S.exlog).some(k=>TAG[k]===tag&&S.exlog[k].some(x=>x.date>=since))}
const perf=(k,x)=>BW.includes(k)?x.sets.reduce((s,y)=>s+(+y.r||0),0):(+x.sets[0].w||0)*(1+(+x.sets[0].r||0)/30);
const STALL=()=>Math.min(10,Math.max(2,+S.stallN||3));
// Estagnou: nos últimos N treinos daquele exercício naquele dia, nenhum superou o primeiro deles.
function stalled(k,day){const N=STALL(),L=(S.exlog[k]||[]).filter(x=>x.day===day&&!x.deload&&(!S.stallReset||x.date>=S.stallReset)).slice(-N);if(L.length<N)return false;
  const p=L.map(x=>perf(k,x));return p.slice(1).every(v=>v<=p[0])}
function stallAdvice(n){const sem=(n/2.5).toLocaleString('pt-BR',{maximumFractionDigits:1});
  if(n<=2)return ['low',`Baixo. Dois treinos ruins podem ser só cansaço ou sono, e o app vai sugerir troca cedo demais. Recomendado: 3 a 4.`];
  if(n<=4)return ['ok',`Bom. Cada exercício aparece 2 a 3 vezes por semana, então isso dá cerca de ${sem} semanas sem evoluir antes do aviso.`];
  if(n===5)return ['mid',`Um pouco alto: cerca de ${sem} semanas sem evoluir antes do aviso. Recomendado: 3 a 4.`];
  return ['high',`Alto. Você ficaria cerca de ${sem} semanas parado no mesmo exercício antes do aviso. Recomendado: 3 a 4.`]}
// Devolve até 3 opções da lista do cartão, da melhor para a pior, e o motivo.
function advise(d,i){
  if(d.kind!=='gym')return null;
  // Músculo que já bateu a meta da semana não entra em sugestão.
  const m0=metaVol(),f0=m0?feitoSemana():null;
  const livre=k=>{const g=grpOf(k);return !m0||!m0[g]||(f0[g]||0)<m0[g]};
  const o=optsOf(d)(i),cur=exKey(d,i),since=daysAgo(6),others=o.filter(k=>k!==cur&&livre(k));
  // Meta da semana batida neste músculo: manda para o que está mais atrasado.
  {const m=metaVol(),g=GRP[d.items[i].ex];
   if(m&&m[g]&&(feitoSemana()[g]||0)>=m[g]){const at=grupoAtrasado(g);
     if(at){const c=[];GYMS().forEach(x=>x.items.forEach((it,j)=>{if(GRP[it.ex]===at)optsOf(x)(j).forEach(k=>{if(!c.includes(k))c.push(k)})}));
       if(c.length)return {to:c.filter(livre).slice(0,3),why:`${cap(GN[g])} já fechou a meta da semana (${n1(feitoSemana()[g])} de ${m[g]} séries). ${cap(GN[at])} é quem está mais atrás: troque para lá hoje.`}}}}
  for(const need in NEED){
    if(TAG[cur]===need||didTag(need,since))continue;
    const c=others.filter(k=>TAG[k]===need);
    if(c.length)return {to:c.slice(0,3),why:NEED[need]}}
  if(stalled(cur,d.id)){
    const fresh=others.filter(k=>!stalled(k,d.id));
    const c=[...fresh.filter(k=>TAG[k]&&TAG[k]===TAG[cur]),...fresh.filter(k=>!(TAG[k]&&TAG[k]===TAG[cur]))].slice(0,3);
    if(c.length)return {to:c,why:`${STALL()} treinos seguidos sem evoluir em ${EX[cur].n}. Trocar por algumas semanas ajuda a voltar a progredir.`}}
  return null;
}

// ---- telas ----
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const DIR={up:['⬆','Aumentar'],keep:['=','Manter'],down:['⬇','Diminuir']};
function stepper(act,i,s,val,unit,lbl,cls){
  return `<div class="stp ${cls||''}" role="group" aria-label="${lbl}"><button type="button" data-act="${act}-" data-i="${i}" data-s="${s}" aria-label="Diminuir ${lbl}">−</button><input type="text" inputmode="decimal" id="${act}-${i}-${s}" data-act="${act}" data-i="${i}" data-s="${s}" value="${kg(val)}" aria-label="${lbl}"><span class="u">${unit}</span><button type="button" data-act="${act}+" data-i="${i}" data-s="${s}" aria-label="Aumentar ${lbl}">+</button></div>`;
}
// Troca de aparelho num controle só: toque em "↻" = próxima opção (preferido primeiro); "☰" abre a lista com todas. Some depois da 1ª série.
function swapCtl(d,i,key,n){const fo=flipOrder(d,i);if(fo.length<2||n)return '';const ps=fo.indexOf(key),pref=prefKey(d,i);
  return `<button type="button" class="mini flipc" data-act="flip" data-i="${i}" title="Trocar de aparelho (opção ${ps+1} de ${fo.length})" aria-label="Aparelho ocupado: mostrar a opção ${(ps+1)%fo.length+1} de ${fo.length}">↻</button><label class="mini lsel" title="Ver todas as opções">☰<select data-act="var" data-i="${i}" id="var-${d.id}-${i}" aria-label="Ver todas as opções de aparelho">${fo.map(o=>`<option value="${o}" ${o===key?'selected':''}>${EX[o].n}${o===pref?' ★':''}</option>`).join('')}</select></label>`}
// ---- botões pequenos no canto do desenho: modo de execução e estilo do desenho ----
const ICO_F='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="12" r="2.4"/><circle cx="8" cy="17" r="2.4"/></svg>';
const ICO_D='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.6"/><path d="M12 8v7M6 10h12M9 21l3-6 3 6"/></svg>';
let _panel=null; // {t:'filt'|'fig', i:cartão} — não é salvo: some ao sair
const filtOn=()=>{const f=F_();return FILT.filter(([k])=>f[k]).map(([,n])=>n)};
const modoTxt=()=>{const on=filtOn();return on.length?on.join(' · '):'Recomendado'};
function miniBtns(i){
  const ab=_panel&&_panel.i===i?_panel.t:null;
  return `<span class="figbtns r">
   <button type="button" class="mini${ab==='filt'?' ab':''}${filtOn().length?' dot':''}" data-act="panel" data-p="filt" data-i="${i}" aria-expanded="${ab==='filt'}" aria-label="Modo de execução: ${modoTxt()}">${ICO_F}</button>
   <button type="button" class="mini${ab==='fig'?' ab':''}" data-act="panel" data-p="fig" data-i="${i}" aria-expanded="${ab==='fig'}" aria-label="Estilo do desenho: ${FIGST[stNow()]}">${ICO_D}</button>
  </span>${ab?panelHTML(ab):''}`;
}
function cx(on,nome,dica,act,extra,dis){
  return `<button type="button" class="fcx${on?' on':''}${dis?' dis':''}" ${act}${dis?' disabled':''}><span class="mk">${on?'✓':''}</span><span>${nome}<small>${dis?'desligado pela outra opção':dica}</small></span></button>`;
}
function panelHTML(t){
  if(t==='fig')return `<div class="fpop p2"><div class="fph">Desenho dos exercícios</div>
    ${Object.keys(FIGST).map(k=>cx(stNow()===k,FIGST[k],{line:'início e fim',trail:'caminho do movimento',sil:'corpo cheio'}[k],`data-act="figst" data-v="${k}"`)).join('')}
    <p class="fpn">Vale para todos os exercícios.</p></div>`;
  const f=F_(),base=!f.maq&&!f.livre;
  return `<div class="fpop"><div class="fph">Modo de execução</div>
   ${cx(base,'Recomendado','mescla máquina e peso livre','data-act="filtbase"')}
   ${FILT.map(([k,n,d])=>cx(!!f[k],n,d,`data-act="filt" data-k="${k}"`,'',(k==='maq'&&f.livre)||(k==='livre'&&f.maq))).join('')}
   <p class="fpn">Vale para todos os exercícios, na academia e em casa.</p></div>`;
}
function card(d,i){
  const p=P_(d.id),it=itemOf(d,i),n=p.sets[i]||0,done=n>=it.sets,cur=p.cur===i&&!done&&!p.awaitPick,rec=p.cur===i&&!done&&p.awaitPick,key=exKey(d,i),pref=prefKey(d,i),e=EX[key],pos=planOf(d).order.indexOf(i)+1,extra=it.sets-baseSets(d,i);
  const opts=[it.ex,...(ALT[it.ex]||[])],bw=BW.includes(key),[mn,mx]=range(it.reps),sec=isSec(it.reps);
  const sb=p.sub&&p.sub[i];   // exercício que entrou no lugar de outro que bateu a meta
  const fl=FAILTXT[failOf(key,d)],last=lastLog(key,d.id);
  let h=`<article class="card snap${cur?' cur':''}${done?' done':''}" id="ex-${i}"><div class="chead"><h3><span class="num">${pos}</span>${e.n}</h3>${cur?'<span class="badge now">Fazendo</span>':rec?'<span class="badge ok">Recomendado</span>':done?'<span class="badge ok">✓ Feito</span>':''}</div>`;
  // Etiquetas do topo: tocar abre a janela com a explicação.
  h+=`<div class="dose"><button type="button" class="pill tap" data-act="mop" data-t="dose" data-i="${i}" aria-label="${it.sets} séries de ${it.reps}: como está indo">${it.sets} × ${it.reps}</button>`
   +`${extra&&!sb?`<button type="button" class="pill tap ${extra>0?'plus':'minus'}" data-act="mop" data-t="hoje" data-i="${i}" aria-label="${extra>0?extra+' série a mais':Math.abs(extra)+' série a menos'} só hoje: por quê">${extra>0?'+':''}${extra}</button>`:''}`
   +`<span class="pill rest" title="Descanso entre as séries" aria-label="Descanso de ${it.rest} segundos"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>${it.rest}s</span>`
   +`<button type="button" class="pill tap fail f${failOf(key,d)}" data-act="mop" data-t="falha" data-i="${i}" aria-label="${fl[0]}: ver a explicação">${fl[0]}</button></div>`;
  if(done){
    const l=last&&last.date===today()?last:null;
    if(l)h+=`<div class="ev ${l.ev.dir}"><b>${DIR[l.ev.dir][0]} ${DIR[l.ev.dir][1]}</b> ${l.ev.msg}<div class="evsets">Hoje: ${l.sets.map(s=>(bw?'':kg(s.w)+' kg × ')+s.r+(sec?' s':'')).join(' · ')}</div></div>`;
    h+=`<div class="crow"><button type="button" class="linkbtn" data-act="set" data-i="${i}" data-s="${it.sets-1}">Desfazer última série</button></div>`;
    return h+'</article>';
  }
  // Botões nas laterais do desenho: não ocupam linha.
  h+=`<div class="figwrap"><span class="figbtns l">${swapCtl(d,i,key,n)}<button type="button" class="mini" data-act="mop" data-t="tips" data-i="${i}" title="Como fazer" aria-label="Como fazer ${e.n}">?</button></span>`
   +`${cur?`<div class="figrow">${figSVG(key,true)}<span class="bigt" id="bigT"></span></div>`:figSVG(key,true)}${miniBtns(i)}${tutAlvo(d)===i?tutHTML(i):''}</div>`;
  if(sb&&!n)h+=`<details class="ev swap swapdet" data-i="${i}"${_swOpen[i]?' open':''}><summary title="Entrou no lugar de ${EX[sb.de].n}"><span>↻ Entrou no lugar de ${EX[sb.de].n}</span></summary>
    <p>${cap(GN[grpOf(sb.de)])} já fechou a meta da semana; ${GN[sb.g]} é quem está mais atrás. Manter: volta ${EX[sb.de].n} com 2 séries. Remover: fica um exercício a menos hoje.</p>
    <span class="actions" style="margin-top:8px"><button type="button" class="ghostbtn" data-act="keepsub" data-i="${i}" aria-label="Manter ${EX[sb.de].n} no treino de hoje">Manter</button><button type="button" class="ghostbtn" data-act="nosub" data-i="${i}" aria-label="Remover este exercício do treino de hoje">Remover</button><button type="button" class="ghostbtn" data-act="subfim" data-i="${i}">${p.fim&&p.fim[i]?'Voltar para cá':'Mover para o fim'}</button></span></details>`;
  const adv=sb?null:(!n?advise(d,i):null);
  if(adv)h+=`<div class="ev swap"><b>↻ Troque hoje.</b> <button type="button" class="linkbtn" data-act="mop" data-t="troca" data-i="${i}">por quê?</button><div class="swaps"><button type="button" class="vbtn" data-act="swap" data-i="${i}" data-k="${adv.to[0]}"><b>Melhor:</b> ${EX[adv.to[0]].n}</button></div></div>`;
  if(!bw&&n>0&&n<it.sets){const r0=+(p.r[i]?.[n-1]??mn),w0=wAt(p,i,n-1,key,d.id);
    if(w0!==''&&(r0>=mx+3||r0<=mn-3)){const up=r0>=mx+3,nw=estW(key,+w0,r0,up?(mn+mx)/2:mn+1),cur=wAt(p,i,n,key,d.id);
      if(+cur!==nw)h+=`<div class="ev ${up?'up':'down'}"><b>${up?'⬆ Repetições demais':'⬇ Poucas repetições'}</b> na série ${n} (${r0}; faixa ${mn}–${mx}). Na próxima série, tente cerca de ${kg(nw)} kg. <button type="button" class="linkbtn" data-act="usew" data-i="${i}" data-s="${n}" data-w="${nw}">Usar ${kg(nw)} kg</button></div>`}}
  {const x=S.xtra[fixKey(d,i)];
   if(x&&x.n>=3&&x.v!==baseSets(d,i)&&x.v===it.sets)h+=`<div class="ev swap"><b>Você já fez ${x.v} séries aqui em ${x.n} treinos.</b> Fixar ${x.v} séries no plano? O app recalcula o volume da semana e o tempo do treino. <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="fixset" data-i="${i}" data-v="${x.v}">Fixar ${x.v} séries</button><button type="button" class="ghostbtn" data-act="nofixset" data-i="${i}">Deixar como está</button></span></div>`}
  // Uma série por vez: só a próxima fica na tela; as feitas viram um resumo.
  const s=n,hasP=s===it.sets-1,mod=hasP?' hasp':'';
  h+=`<div class="rows">`;
  if(n)h+=`<div class="setsum"><span>Feitas: ${Array.from({length:n},(_,k)=>(bw?'':kg(wAt(p,i,k,key,d.id))+' kg × ')+(p.r[i]?.[k]??mn)+(sec?' s':'')).join(' · ')}</span><button type="button" class="undob" data-act="set" data-i="${i}" data-s="${n-1}" aria-label="Desfazer a série ${n}">↶ Desfazer</button></div>`;
  h+=`<div class="rhead${bw?' bw':''}${mod}">${bw?'':'<span class="h w">Peso (kg)</span>'}<span class="h">${sec?'Tempo':'Repetições'}</span><span class="hb"></span>${hasP?'<span class="hs"></span>':''}</div>`;
  {const w=wAt(p,i,s,key,d.id),r=p.r[i]?.[s]??mn;
    h+=`<div class="row next${bw?' bw':''}${mod}">${bw?'':stepper('w',i,s,w,'',`peso da série ${s+1} em kg`,'w')}${stepper('r',i,s,r,sec?'s':'',`${sec?'segundos':'repetições'} da série ${s+1}`)}`
     +`<button type="button" class="chk" data-act="set" data-i="${i}" data-s="${s}" title="Série feita" aria-label="Marcar série ${s+1} como feita"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5.2 5.2L20 7"/></svg></button>`
     +`${hasP?`<button type="button" class="adjb" data-act="addset" data-i="${i}" ${it.sets>=6?'disabled':''} title="Mais uma série" aria-label="Fazer uma série extra hoje: ${it.sets+1} no total">+</button>`:''}</div>`;
  }
  return h+'</div></article>';
}
// ---- dicas rápidas: aparecem uma vez cada, no cartão da vez, sem empurrar nada ----
const TUT=[
 ['etq','Toque nas <b>etiquetas acima</b> para ver os detalhes.'],
 ['lat','<b>Ao lado do desenho:</b> ↻ troca o aparelho, ☰ lista as opções, ? explica como fazer. Do outro lado: modo de execução e boneco.'],
 ['dia','O botão <b>Hoje</b>, na barra de baixo, reabre os avisos, os ajustes do dia e o aquecimento.']];
// Vistas valem só para a versão atual: a cada atualização do app, as dicas voltam.
const tutVistas=()=>S.tut&&S.tut.v===APPV?S.tut:{};
const tutMarca=k=>{if(!S.tut||S.tut.v!==APPV)S.tut={v:APPV};S.tut[k]=1;save()};
const tutNow=()=>{const v=tutVistas(),k=TUT.findIndex(([id])=>!v[id]);return k<0?null:k};
// As dicas aparecem no primeiro exercício da lista (o primeiro que ainda falta).
const tutAlvo=d=>{const p=P_(d.id),fal=j=>(p.sets[j]||0)<itemOf(d,j).sets;return planOf(d).order.find(fal)};
function tutHTML(i){const k=tutNow();if(k==null)return '';
  return `<div class="tut t${TUT[k][0]}" role="note"><p>${TUT[k][1]}</p><span class="tutf"><small>Dica ${k+1} de ${TUT.length}</small><button type="button" class="tutok" data-act="tutok" data-i="${i}" data-k="${TUT[k][0]}">Entendi</button></span></div>`}
// ---- janela flutuante: explicação e ações de cada etiqueta ----
const LEG='<div class="legend"><span>No desenho:</span><span><i style="background:var(--ghost)"></i>início</span><span><i style="background:var(--ink)"></i>fim</span><span><i style="background:var(--accent)"></i>movimento</span></div>';
let _mod=null;   // {t:'tips'|'dose'|'hoje'|'troca', i}
function closeMod(){if(_mod&&_mod.t==='dia'){_diaVisto[S.view]=1;if(S.flash){S.flash='';save()}}_mod=null;const m=$('modal');if(m){m.innerHTML='';m.hidden=true}document.documentElement.classList.remove('modon')}
function modalHTML(){
  if(!_mod)return '';
  const d=dayById(S.view);if(!d)return '';
  if(_mod.t==='dia')return diaHTML(d);
  const i=_mod.i,p=P_(d.id),it=itemOf(d,i),key=exKey(d,i),e=EX[key],n=p.sets[i]||0;
  const bw=BW.includes(key),[mn,mx]=range(it.reps),sec=isSec(it.reps),fl=FAILTXT[failOf(key,d)];
  let t='',b='';
  if(_mod.t==='tips'){t=e.n;
    b=`<ul>${e.t.map(x=>`<li>${x}</li>`).join('')}</ul><p class="flag"><b>${fl[0]}.</b> ${fl[1]}</p>${d.kind==='gym'?LEG:''}<a class="vid" href="${yt(e.q)}" target="_blank" rel="noopener">Ver vídeo ↗</a>`}
  else if(_mod.t==='falha'){t=fl[0];b=`<p class="mline">${fl[1]}</p>`}
  else if(_mod.t==='dose'){const last=lastLog(key,d.id);t='Como está indo';
    b=`<p class="mline"><b>Hoje:</b> ${it.sets} ${it.sets>1?'séries':'série'} de ${it.reps}${sec?'':' repetições'}.</p>`;
    if(last){const dr=DIR[last.ev.dir];
      b+=`<p class="mline"><b>Último (${br(last.date)}${last.day!==d.id?`, no Treino ${last.day==='H'?'em casa':last.day}`:''}):</b> ${last.sets.map(x=>(bw?'':kg(x.w)+'×')+x.r).join(' · ')}</p>
        <p class="mline"><b>${dr[1]}:</b> ${last.ev.w===''||last.ev.w==null?'peso do corpo':kg(last.ev.w)+' kg'}</p>
        <p class="mline"><b>Meta:</b> ${last.ev.meta?last.ev.meta+'.':last.ev.msg}</p>
        ${last.ev.meta?'':`<p class="fpn">${last.ev.msg}</p>`}`}
    else b+=`<p class="mline">Primeira vez neste exercício. Escolha uma carga em que você consiga pelo menos ${mn}${sec?' s':' repetições'} com boa técnica.</p>`}
  else if(_mod.t==='hoje'){const extra=it.sets-baseSets(d,i),up=extra>0;t='Por que hoje muda';
    b=`<p class="mline"><b>Hoje:</b> ${up?'':'apenas '}${it.sets} ${it.sets>1?'séries':'série'} (o plano pede ${baseSets(d,i)}).</p>
     <p class="fpn">${bw?'':`Com o peso da série anterior (${kg(wAt(p,i,Math.max(0,n-1),key,d.id))} kg). `}No próximo treino o app corrige pelo que você fizer. Treino ≈ ${estMin(d)} min${estMin(d)>55?' (passou dos 55 min)':''}.</p>
     <span class="actions" style="margin-top:10px"><button type="button" class="prim" data-act="undoadj" data-i="${i}">Voltar para ${baseSets(d,i)}</button><button type="button" class="ghostbtn" data-act="mclose">Deixar assim</button></span>`}
  else if(_mod.t==='troca'){const a=advise(d,i);t='Por que trocar hoje';
    if(!a)b='<p class="mline">A sugestão saiu.</p>';
    else b=`<p class="mline">${a.why}</p><p class="fpn">Tocando numa opção, o cartão troca de exercício só hoje.</p>
      <div class="swaps" style="margin-top:8px">${a.to.map((k,j)=>`<button type="button" class="vbtn" data-act="swap" data-i="${i}" data-k="${k}">${j===0?'<b>Melhor:</b> ':''}${EX[k].n}</button>`).join('')}</div>`}
  return `<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mttl"><div class="mhead"><h3 id="mttl">${t}</h3><button type="button" class="mx" data-act="mclose" aria-label="Fechar">×</button></div><div class="mbody">${b}</div></div>`;
}
// Janela "Antes de começar": avisos do dia, ajustes do treino e o aquecimento (rodapé sempre à vista).
const _diaVisto={};
// Setas das partes da janela (chevron grosso, no modelo enviado pelo usuário).
const SETA_D='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5l7.5 7.5L9 19.5"/></svg>',
      SETA_E='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4.5L7.5 12l7.5 7.5"/></svg>';
function diaHTML(d){
  const p=P_(d.id),pl=planOf(d),gym=d.kind==='gym';
  const ps=notices(d.id,true);
  // cada ajuste é uma parte; ajustes seguidos na mesma tela aparecem num quadro só
  const aj=pl.notes.map((x,i)=>({c:i?'cont':'',h:`<div class="ev swap"><b${i?' class="ch"':''}>Treino ajustado hoje${i?' (continuação)':''}</b><ul class="adj"><li>${x}</li></ul></div>`}));
  if(!ps.length&&!aj.length)ps.push(`<p class="mline">${gym?'Nenhum ajuste hoje: o treino segue o plano.':'Nenhum aviso hoje.'}</p>`);
  const sub=`<p class="msub">${gym?'Corpo inteiro':'Dias sem academia'} · ≈ ${estMin(d)} min · ${pl.order.length} exercícios</p>`;
  const ant=`<button type="button" class="navb ant" data-act="diaprev" aria-label="Voltar à parte anterior">${SETA_E}</button>`;
  let f;
  if(gym&&!p.warm)f=`<div class="wrow">${ant}<p class="wtxt"><b>Aquecimento · 5 min</b> · bike ou esteira leve + 1 série leve do 1º exercício.</p></div><span class="actions"><button type="button" class="prim" data-act="warm">Iniciar 5 min</button><button type="button" class="ghostbtn" data-act="warmok">Já fiz</button><button type="button" class="ghostbtn" data-act="warmskip">Pular</button></span>`;
  else if(gym)f=`<div class="wrow">${ant}<p class="wtxt">${p.warm==='pulou'?'Aquecimento pulado.':'✓ Aquecimento feito.'}</p></div><span class="actions"><button type="button" class="prim" data-act="mclose">Ver o exercício</button></span>`;
  else f=`<span class="actions">${ant}<button type="button" class="prim" data-act="mclose">Entendi</button></span>`;
  return `<div class="mbox dia" role="dialog" aria-modal="true" aria-labelledby="mttl"><div class="mhead"><h3 id="mttl">Antes de começar · ${d.title}</h3><span class="mpg" id="mPg"></span><button type="button" class="mx" data-act="mclose" aria-label="Fechar">×</button></div>`+
    `<div class="mbody">${[...ps.map(h=>({c:'',h})),...aj].map((x,i)=>`<div class="mpart ${x.c}">${i?'':sub}${x.h}</div>`).join('')}<div class="mpart vazio"><p class="mline">Pronto. Agora é o aquecimento.</p></div></div>`+
    `<div class="mfoot mid">${ant}<button type="button" class="navb prox" data-act="dianext" aria-label="Próxima parte">${SETA_D}</button></div><div class="mfoot fim">${f}</div></div>`;
}
// Divide os avisos em partes que cabem na tela sem rolar (como um quiz): "Continuar" mostra a próxima;
// a última parte traz o aquecimento.
function diaPartes(){
  const bx=document.querySelector('#modal .mbox.dia');if(!bx)return;
  const body=bx.querySelector('.mbody'),all=[...body.querySelectorAll('.mpart')],vz=all.pop(),fm=bx.querySelector('.mfoot.mid'),ff=bx.querySelector('.mfoot.fim');
  all.forEach(x=>x.hidden=false);vz.hidden=true;bx.classList.add('medir');
  const cs=getComputedStyle(body),pad=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom),gap=parseFloat(cs.rowGap)||0;
  fm.hidden=false;ff.hidden=true;const limM=body.clientHeight-pad;
  fm.hidden=true;ff.hidden=false;const limF=body.clientHeight-pad;
  const hs=all.map(x=>x.getBoundingClientRect().height);
  bx.classList.remove('medir');
  const soma=a=>a.reduce((t,i)=>t+hs[i],0)+gap*Math.max(0,a.length-1);
  const pg=[];let cur=[];
  hs.forEach((h,i)=>{if(cur.length&&soma([...cur,i])>limM){pg.push(cur);cur=[]}cur.push(i)});
  // a última parte divide espaço com o aquecimento
  while(soma(cur)>limF){if(cur.length===1){pg.push(cur);cur=[];break}
    const t=[];while(cur.length>1&&soma(cur)>limF)t.unshift(cur.pop());pg.push(cur);cur=t}
  pg.push(cur);
  const n=pg.length,k=Math.min(_mod.pg||0,n-1);_mod.pg=k;
  all.forEach((x,i)=>{x.hidden=!pg[k].includes(i);x.classList.remove('junta','segue')});
  pg[k].forEach((i,j)=>{if(j&&all[i].classList.contains('cont')){all[i].classList.add('junta');all[pg[k][j-1]].classList.add('segue')}});
  vz.hidden=!(k===n-1&&!pg[k].length);
  fm.hidden=k===n-1;ff.hidden=k!==n-1;
  bx.querySelectorAll('.navb.ant').forEach(x=>x.hidden=k===0);
  const mp=$('mPg');mp.textContent=n>1?`${k+1} de ${n}`:'';mp.hidden=n<2;
}
// Abre sozinha ao entrar no treino do dia enquanto o aquecimento não foi marcado (e quando há recado novo).
function diaAuto(d){
  if(!d||_mod)return false;
  if(S.flash)return true;
  if(_diaVisto[d.id])return false;
  const p=S.prog[d.id];
  if(d.kind==='gym'){if(p&&(p.warm||Object.values(p.sets||{}).some(n=>n>0)))return false;return true}
  return !!notices(d.id);
}
function drawMod(){
  const m=$('modal');if(!m)return;
  const h=modalHTML();
  if(!h){_mod=null;m.innerHTML='';m.hidden=true;document.documentElement.classList.remove('modon');return}
  m.innerHTML=h;m.hidden=false;document.documentElement.classList.add('modon');
  if(_mod.t==='dia')diaPartes();
  const f=m.querySelector('.mx');if(f)f.focus();
}
// ---- avisos (aparecem dentro do seu horário de treino) ----
const HM=/^([01]\d|2[0-3]):[0-5]\d$/;
const mins=s=>+s.slice(0,2)*60+ +s.slice(3);
function inWin(){if(!S.win||!HM.test(S.win.a||'')||!HM.test(S.win.b||''))return true;const t=new Date(),n=t.getHours()*60+t.getMinutes(),a=mins(S.win.a),b=mins(S.win.b);return a<=b?(n>=a&&n<=b):(n>=a||n<=b)}
const monday=s=>{const w=(pISO(s).getDay()+6)%7;return addD(s,-w)};
const bwThisWeek=()=>S.bw.some(x=>x.date>=monday(today()));
function stalledCount(){let n=0;DAYS.filter(d=>d.kind==='gym').forEach(d=>d.items.forEach((_,i)=>{if(stalled(exKey(d,i),d.id))n++}));return n}
function notices(view,lista){
  const out=[],td=today(),win=inWin(),gym=dayById(view)&&dayById(view).kind==='gym';
  if(S.flash)out.push(`<div class="ev swap">${S.flash}</div>`);
  if(NOVO[APPV]&&S.vvista!==APPV)out.push(`<div class="ev up"><b>App atualizado.</b> ${NOVO[APPV]} <button type="button" class="linkbtn" data-act="novok">Entendi</button></div>`);
  {const st=streak();if(st.n>=7)out.push(`<div class="ev down"><b>${st.n} dias seguidos de treino.</b> Descanse hoje: o músculo cresce na recuperação, e sem descanso o rendimento cai. Bike leve ou caminhada estão liberadas.</div>`);
   else if(st.n>=6)out.push(`<div class="ev down"><b>${st.n} dias seguidos de treino.</b> ${st.today?'Amanhã, descanse':'Hoje é um bom dia para descansar'}: o músculo cresce na recuperação.</div>`)}
  if(gym&&returnMode())out.push(`<div class="ev down"><b>Primeiro treino depois de ${gapDays()} dias.</b> As cargas sugeridas estão cerca de 10% menores para o corpo se readaptar. No próximo treino, a progressão volta ao normal.</div>`);
  if(gym&&deloadOn())out.push(`<div class="ev swap"><b>Semana leve até ${br(addD(S.deload.until,-1))}.</b> 2 séries por exercício, mesma carga, parando 2 a 3 repetições antes da falha.</div>`);
  if(!win)return lista?out:out.join('');
  const hol=holidayName(td),last=lastGymDate(),mis=missedDays(),doneToday=S.hist.some(x=>x.date===td&&ROT.includes(x.d)),started=ROT.some(id=>S.prog[id]&&S.prog[id].start);
  if(isTrainDay(td)&&!doneToday&&!started)out.push(`<div class="ev up"><b>Hoje é dia de treino: Treino ${nextGym()}.</b>${last?` Último treino: ${br(last)}.`:''}${mis?` Você faltou ${mis} dia${mis>1?'s':''} de treino; seguimos do Treino ${nextGym()}, sem séries extras.`:''} <button type="button" class="linkbtn" data-act="dayoff">Hoje é folga</button></div>`);
  else if(hol||S.off.includes(td))out.push(`<div class="ev">${hol?`Feriado: ${hol}. `:'Hoje marcado como folga. '}Dia de descanso ou treino em casa.${S.off.includes(td)?' <button type="button" class="linkbtn" data-act="dayon">Desfazer folga</button>':''}</div>`);
  else if(diaSem(td)==='r')out.push(`<div class="ev up"><b>Hoje é o seu dia de descanso.</b> O músculo cresce na recuperação. Bike leve ou caminhada estão liberadas. Se quiser treinar mesmo assim, é só começar${gym?' o aquecimento':''}.</div>`);
  else if(diaSem(td)==='c'&&view!=='H')out.push(`<div class="ev up"><b>Hoje é treino em casa.</b> <button type="button" class="linkbtn" data-act="vercasa">Abrir o treino em casa</button></div>`);
  if(!bwThisWeek())out.push(`<div class="ev up"><b>Pesagem da semana.</b> Anote o peso de segunda de manhã (em jejum). <span class="bwq"><input type="text" inputmode="decimal" id="bwQuick" placeholder="ex.: 85,2" aria-label="Peso em kg"> kg <button type="button" class="prim" data-act="bwsave" data-src="bwQuick">Salvar</button></span></div>`);
  if(!deloadOn()&&!(S.deloadSnooze&&td<S.deloadSnooze)){const n=stalledCount();if(n>=3)out.push(`<div class="ev down"><b>${n} exercícios estagnados ao mesmo tempo.</b> Isso costuma ser cansaço acumulado. Sugestão: uma semana leve (2 séries por exercício, mesma carga, parando 2 a 3 antes da falha) e depois volta ao normal. <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="deloadyes">Fazer semana leve</button><button type="button" class="ghostbtn" data-act="deloadno">Agora não</button></span></div>`)}
  if(gym&&!pfPronto())out.push(`<div class="ev up"><b>Monte o seu treino em 2 minutos.</b> São 6 perguntas com botões (tempo de treino, objetivo, dias, dores e músculo prioritário). Com elas o app calcula a sua meta de séries por semana, tira o que machuca e acerta os saltos de carga. <span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="pqopen">Responder agora</button></span></div>`);
  if(gym&&pfPronto()&&!(S.volSnooze&&td<S.volSnooze)){const v=volPlan();
    if(v)out.push(`<div class="ev swap"><b>Volume da semana fora da faixa</b><p class="fpn">Para crescer, cada músculo pede de ${VMIN} a ${VMAX} séries por semana. Com ${nAcad()} dias de academia, os treinos A e B rodam cerca de ${n1(WKF())} vezes cada.</p><ul class="adj">${v.txt.map(t=>`<li>${t}</li>`).join('')}</ul><span class="actions" style="margin-top:6px"><button type="button" class="prim" data-act="volok">Aplicar no plano</button><button type="button" class="ghostbtn" data-act="volno">Agora não</button></span></div>`)}
  {const ref=S.lastBackup||S.firstUse;if(ref&&diffD(ref,td)>=14&&Object.keys(S.exlog).length)out.push(`<div class="ev down"><b>Hora do backup.</b> ${S.lastBackup?`O último foi em ${br(S.lastBackup)}.`:'Você ainda não fez nenhum.'} Seus treinos ficam só neste celular. <button type="button" class="linkbtn" data-act="export">Fazer backup agora</button></div>`)}
  return lista?out:out.join('');
}
function dayHTML(d){
  const p=P_(d.id),pl=planOf(d),total=pl.order.length,doneN=pl.order.filter(i=>(p.sets[i]||0)>=pl.sets[i]).length;
  let h='<section class="list">';
  {const lastJ=(p.seq||[]).length?p.seq[p.seq.length-1]:null,ph=pickHTML(d);let put_=false;
   pl.order.forEach(i=>{h+=card(d,i);if(i===lastJ&&ph){h+=ph;put_=true}});if(ph&&!put_)h=h.replace('<article','PH_'+'<article').replace('PH_',ph)}
  if(doneN===total)h+=`<div class="finish snap" id="finishBox"><b>Treino concluído</b><span>Toque em finalizar para o app sugerir o próximo treino.</span><button type="button" class="prim" data-act="finish">Finalizar treino</button></div>`;
  else h+=`<div class="actions snap" id="finishBox"><button type="button" class="ghostbtn" data-act="finish">Finalizar mesmo incompleto</button><button type="button" class="ghostbtn" data-act="reset" id="resetBtn">Zerar este treino</button></div>`;
  return h+'</section>';
}
function evoHTML(){
  const groups=[];
  Object.keys(S.exlog).filter(k=>EX[k]).forEach(k=>{const by={};S.exlog[k].forEach(x=>{(by[x.day]=by[x.day]||[]).push(x)});Object.keys(by).forEach(dy=>groups.push({k,dy,L:by[dy]}))});
  if(!groups.length)return `<div class="note"><h3>Evolução</h3><p>Ainda sem registros. Quando você terminar as séries de um exercício, ele aparece aqui com a carga do primeiro e do último treino.</p></div>`;
  groups.sort((a,b)=>a.dy.localeCompare(b.dy)||EX[a.k].n.localeCompare(EX[b.k].n));
  const rows=groups.map(({k,dy,L})=>{const f=L[0],l=L[L.length-1],bw=BW.includes(k);
    const a=bw?f.sets.reduce((s,x)=>s+(+x.r||0),0):f.sets[0].w,b=bw?l.sets.reduce((s,x)=>s+(+x.r||0),0):l.sets[0].w;
    const diff=(a!==''&&b!=='')?b-a:0;
    return `<tr><td>${dy==='H'?'Casa':dy}</td><td>${EX[k].n}</td><td>${L.length}</td><td>${bw?a+' reps':kg(a)+' kg'}</td><td>${bw?b+' reps':kg(b)+' kg'}</td><td class="${diff>0?'pos':diff<0?'neg':''}">${diff>0?'+':''}${bw?diff:kg(diff)}</td><td><span class="dot ${l.ev.dir}">${DIR[l.ev.dir][1]}</span></td></tr>`}).join('');
  return `<div class="note"><h3>Evolução</h3><p class="flag">Por treino e por exercício escolhido. Carga da 1ª série no primeiro e no último registro${groups.some(g=>BW.includes(g.k))?' (peso do corpo: soma das repetições)':''}.</p><div class="tw"><table><thead><tr><th>Dia</th><th>Exercício</th><th>Vezes</th><th>Início</th><th>Último</th><th>Dif.</th><th>Próximo</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function guideHTML(){
  const last=[...S.hist].reverse().find(x=>ROT.includes(x.d));
  const days=[...SEM()].map((c,i)=>[DSEM[i],c==='a'?'A/B':c==='c'?'Casa + bike':'Descanso',c==='a'?1:0]);
  return `<section class="list"><div class="dayhead"><div><h2>Guia</h2><p>${last?`Último treino: ${last.d} em ${br(last.date)} · `:''}Próximo: ${nextGym()}</p></div></div>
  ${evoHTML()}
  <div class="note"><h3>Como o app ajusta a carga</h3><ul>
  <li>Cada exercício tem uma faixa de repetições (ex.: 8–12). Em cada série, ajuste o peso e quantas repetições você fez e toque no <b>✓</b>.</li>
  <li>Ao terminar a última série, o app olha a <b>1ª série</b>, que é a mais forte:
   <br>⬆ <b>Fez o máximo da faixa em todas as séries</b> → sobe cerca de 5% de carga. Se passou 3 ou mais do máximo, sobe mais, calculado pelas repetições.
   <br>= <b>Ficou dentro da faixa</b> → mantém a carga e tenta +1 repetição.
   <br>⬇ <b>1ª série abaixo do mínimo</b> → baixa 1 degrau. Se ficou 3 ou mais abaixo, baixa mais.</li>
  <li>No próximo treino, a 1ª série já vem com a carga sugerida. Cada série seguinte repete o peso da anterior; mude qualquer uma com + e − ou digitando.</li>
  <li>Aumento sugerido: cerca de 5% da carga. Botões + e −: halteres 1 kg; leg press, hack, supino articulado, supino na máquina, desenvolvimento articulado e cavalinho 2 kg (trocar uma anilha de 4 por uma de 5 de cada lado); máquinas de pino e polias 5 kg. Se a máquina tiver outro degrau, digite o valor.</li>
  <li>Nas máquinas de anilha, anote sempre do mesmo jeito (por exemplo, o total dos dois lados) para o app comparar certo.</li>
  <li>Carga inicial: as que você informou (você falha por volta da 10ª repetição). Nos exercícios novos, o campo vem vazio: escolha uma carga em que consiga o mínimo da faixa.</li></ul></div>
  <div class="note"><h3>Ordem e compensação</h3><ul>
  <li><b>Ordem:</b> o treino aparece na ordem em que você fez da última vez (por exemplo, começar pelo leg press porque o supino estava ocupado).</li>
  <li><b>Correção da ordem:</b> se um exercício pequeno ficou antes do grande que usa o mesmo músculo (tríceps antes do supino, elevação lateral antes do desenvolvimento, rosca antes da puxada), o app coloca o grande antes e avisa.</li>
  <li><b>Carga:</b> se você fez o exercício grande depois do pequeno e ficou abaixo da faixa, o app não baixa a carga; ele entende que foi o cansaço da ordem.</li>
  <li><b>Compensação:</b> se você finalizar o treino sem fazer algum exercício, o próximo treino (A ou B) dá até +2 séries ao exercício do mesmo grupo e tira 1 série de exercícios pequenos. O total de séries fica igual, então o tempo não aumenta. O exercício compensado vem primeiro.</li>
  <li>Se o próximo treino não tiver exercício daquele grupo, a compensação passa para o treino seguinte.</li></ul></div>
  <div class="note"><h3>Quando o app sugere trocar</h3><ul>
  <li><b>Equilíbrio da semana:</b> se em 7 dias você não fez nenhum supino, nenhuma puxada ou nenhum stiff (por ter escolhido sempre uma alternativa), o cartão sugere voltar a ele e diz o motivo.</li>
  <li><b>Estagnou:</b> se um exercício passou o número de treinos abaixo, naquele dia, sem evoluir na carga nem nas repetições, o app sugere outra opção da lista por algumas semanas. Conta treinos daquele exercício, não dias do calendário.</li>
  <li>O número de treinos sem evoluir para o app sugerir a troca é ajustável em <b>Meu perfil</b> (engrenagem no topo).</li>
  <li>É só uma sugestão: a escolha continua sendo sua, e o ★ preferido só muda se você usar a outra opção mais vezes.</li>
  <li><b>Semana leve:</b> se 3 ou mais exercícios estagnarem ao mesmo tempo, o app sugere uma semana mais leve. Muitos treinadores usam isso; os estudos ainda não são conclusivos. Depois dela, a contagem de estagnação recomeça do zero.</li></ul></div>
  <div class="note"><h3>Repetições demais ou de menos</h3><ul>
  <li>Se a 1ª série passar 3 ou mais repetições do máximo da faixa (ex.: 70 repetições no abdominal, com faixa de 12–20), o app sugere um aumento maior de carga, calculado pelas repetições que você fez.</li>
  <li>Se ficar 3 ou mais abaixo do mínimo, sugere baixar a carga do mesmo jeito.</li>
  <li>Isso vale também durante o treino: depois de uma série fora da faixa, aparece no cartão "Usar X kg" para a próxima série.</li>
  <li>O cálculo é uma estimativa (fórmula de Epley), menos precisa com muitas repetições. Por isso a mudança tem limite por treino, e o seu histórico corrige a carga nos treinos seguintes.</li></ul></div>
  <div class="note"><h3>Abdômen definido e cintura fina</h3><ul>
  <li>O abdominal faz o músculo crescer, mas não queima a gordura da barriga. O abdômen aparece e a cintura afina quando a gordura do corpo todo diminui, na fase de definição que você planejou para depois.</li>
  <li>Por isso, trate o abdômen como os outros músculos: com carga, na faixa de 10–15 repetições. O principal agora é o <b>Abdominal na Polia</b>, onde dá para colocar peso. O Remador da sua academia não tem carga, então só progride com mais repetições; ele ficou como alternativa. O abdômen fica no Treino B (6 séries por semana).</li>
  <li>Ombro largo e costas largas também deixam a cintura com aparência mais fina, por isso o treino dá prioridade a desenvolvimento, elevação lateral, puxada e remada.</li></ul></div>
  <div class="note"><h3>Até a falha ou não?</h3><ul>
  <li><b>${FAILTXT.sim[0]}:</b> máquinas e polias de braço, ombro, peito e costas, extensora, flexora, panturrilha e abdômen. Nas séries anteriores, pare 1 repetição antes.</li>
  <li><b>${FAILTXT['1-2'][0]}:</b> supino e crucifixo com halteres, desenvolvimento com halteres, tríceps francês e testa, serrote. ${FAILTXT['1-2'][1]}</li>
  <li><b>${FAILTXT['2-3'][0]}:</b> leg press, hack, agachamento, afundo, stiff e remada cavalinho. ${FAILTXT['2-3'][1]}</li>
  <li>Os estudos mostram ganho de músculo parecido treinando perto da falha ou até a falha, mas a falha em todas as séries cansa mais. Por isso o app sugere a falha só na última série, nos exercícios seguros.</li>
  <li>Cada cartão mostra a regra daquele exercício na etiqueta ao lado do descanso.</li></ul></div>
  <div class="note"><h3>Semana sugerida</h3><div class="week">${days.map(x=>`<div class="${x[2]?'g':''}">${x[0]}<b>${x[1].length<4?x[1]:''}</b>${x[1].length<4?'':x[1]}</div>`).join('')}</div>
  <ul><li>Os treinos se alternam: <b>A → B → A → B</b>. Faltou por feriado? Continue de onde parou; a aba com a etiqueta "próximo" mostra qual é.</li>
  <li>Cada exercício aparece 2 a 3 vezes por semana. Assim o app ajusta a carga mais rápido e você aprende a técnica mais depressa.</li>
  <li><b>Prioridade na parte de cima:</b> peito, costas, ombros, braço, antebraço (rosca martelo) e abdômen. Tríceps e bíceps entram nos dois treinos (12 séries de cada por semana); o tríceps é a maior parte do braço. As pernas ficam com 1 exercício grande por dia (leg press no A, stiff no B), o suficiente para continuar evoluindo e caminhar tranquilo depois. Extensora, flexora e panturrilha saíram; se sobrar tempo, faça uma delas no fim.</li>
  <li>No seletor "Aparelho ocupado?", o app deixa marcado o exercício que você mais fez naquele lugar (★ preferido), não o último. Uma troca de vez em quando, por máquina ocupada, não muda o preferido. O preferido é separado por dia: o do Treino A não vale para o B.</li>
  <li>Peso e repetições ficam gravados por dia e por exercício escolhido. O Peck Deck feito no A tem a própria sugestão de carga, diferente do Peck Deck feito no B. Na primeira vez num dia, o app parte do registro do outro dia, se houver.</li>
  <li>Cada treino trabalha o corpo todo, e você termina todas as séries de um exercício no mesmo aparelho antes de trocar.</li>
  <li>Academia de segunda a sexta, alternando A e B (A, B, A, B, A; na semana seguinte começa pelo B). Sábado: casa e bike, se quiser. Domingo: descanso.</li>
  <li><b>Faltou?</b> O app percebe sozinho pela data. Ele continua do treino em que você parou, sem séries extras: uma falta de vez em quando não atrapalha o ganho de massa, e espremer o treino perdido no seguinte só aumenta o cansaço.</li>
  <li><b>Fez só uma parte:</b> com menos de 1/3 das séries, o treino não conta e o próximo é o mesmo. Com 1/3 ou mais, conta, e o seguinte compensa o que faltou (sem passar de 55 min).</li>
  <li><b>Dias seguidos:</b> treino na academia e em casa contam (a bike não). Com 6 dias seguidos, o app avisa para descansar no dia seguinte; com 7 ou mais, para descansar hoje.</li>
  <li><b>Próximo exercício:</b> ao terminar um exercício, o app mostra os 3 recomendados (1°, 2° e 3°), com o 1° contornado. A ordem segue: séries de compensação, exercício grande antes do pequeno do mesmo músculo, não repetir o músculo que acabou de trabalhar e, para desempatar, a sua ordem de costume.</li>
  <li><b>Treino esquecido aberto:</b> se você começou e não finalizou, no dia seguinte o app fecha sozinho com essa regra.</li>
  <li><b>Pausa de 7 dias ou mais:</b> no primeiro treino de volta, as cargas sugeridas vêm cerca de 10% menores (regra prática usada por treinadores, não um número exato de estudo).</li>
  <li><b>Feriados:</b> os nacionais são reconhecidos sozinhos, inclusive Carnaval, Sexta-feira Santa e Corpus Christi (estes dois, Carnaval e Corpus Christi, são pontos facultativos no calendário nacional; o app trata como folga). Feriados de Barueri e outras folgas: toque em "Hoje é folga" no aviso do dia.</li>
  <li>Nos dias sem academia, a bike de 30 min em ritmo moderado pode continuar. Na véspera de treino, se as pernas estiverem pesadas, pedale mais leve. No dia de descanso, descanso total.</li></ul></div>
  <div class="note"><h3>Como usar o cronômetro</h3><ol>
  <li>Toque no <b>✓</b> ao terminar uma série. O descanso começa sozinho.</li>
  <li>Na última série, começa o tempo de troca (90 s) e o próximo exercício fica marcado como <b>Fazendo</b>.</li>
  <li>Quando o descanso zera, toca um bipe e vibra. A barra fica laranja e conta quanto tempo passou.</li>
  <li>Marcou sem querer? Use <b>Desfazer série</b>, logo acima da série atual.</li></ol>
  <p class="flag" style="margin-top:8px">O tempo continua certo se a tela apagar, mas o bipe só toca com o app aberto na tela.</p></div>
  ${""}
  <div class="note"><h3>Alimentação</h3><ul>
  <li><b>Pão com ovo sem margarina:</b> ótima troca. Use 2 a 3 ovos.</li>
  <li><b>Lanche das 15h:</b> 1 a 2 bananas. Se tiver leite em casa, um copo junto ajuda na proteína.</li>
  <li><b>Yakult:</b> tem pouca proteína (cerca de 1 g por frasco; confira no rótulo). Pode manter, mas um copo de leite rende bem mais.</li>
  <li><b>Chás:</b> camomila, erva-doce, hortelã e cidreira não têm cafeína.</li>
  <li><b>Açúcar no chá:</b> 1 a 2 canecas com 1 colher de chá cada dão cerca de 5 a 10 g de açúcar por dia (uns 20 a 40 kcal; valores aproximados). Isso não atrapalha o ganho de massa. Se quiser tirar, use meia colher por 2 semanas e depois um quarto; o paladar costuma se acostumar.</li>
  <li><b>Jantar:</b> ovos, sardinha, atum ou frango, mais arroz ou pão.</li>
  <li><b>Meta estimada:</b> 140 a 160 g de proteína por dia.</li></ul></div>
  <div class="actions"><button type="button" class="ghostbtn" data-act="wipe" id="wipeBtn">Apagar histórico deste celular</button></div></section>`;
}

const tabsEl=$('tabs'),content=$('content');
// Mede as abas e a barra de baixo: o encaixe da rolagem desconta essas alturas para o cartão caber inteiro.
// Tudo que fica congelado (abas em cima, barra embaixo) sai da altura do cartão. A medida é refeita
// sempre: uma medida velha (por exemplo, tirada no meio de uma atualização) fazia o cartão passar por baixo da barra.
const rs_=document.documentElement.style;
function medeTela(){rs_.setProperty('--tabsh',$('tabs').offsetHeight+'px');rs_.setProperty('--barh',$('timer').offsetHeight+'px');rs_.setProperty('--vh',window.innerHeight+'px')}
{medeTela();if(window.ResizeObserver){const ro=new ResizeObserver(medeTela);ro.observe($('tabs'));ro.observe($('timer'))}
 addEventListener('resize',medeTela);addEventListener('orientationchange',medeTela);addEventListener('pageshow',medeTela);
 if(window.visualViewport)visualViewport.addEventListener('resize',medeTela);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)medeTela()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{medeTela();redivide()})}
// Quando a tela muda de tamanho (girar o celular), refaz as partes da janela; com o teclado aberto, não mexe.
function redivide(){const a=document.activeElement;if(_mod&&_mod.t==='dia'&&!(a&&a.matches&&a.matches('input,select')))drawMod()}
addEventListener('orientationchange',()=>setTimeout(redivide,300));
function render(){xkClear();
  _pc={};
  const nx=nextGym();
  tabsEl.innerHTML=[...DAYS.map(d=>({id:d.id,t:d.tab,s:'≈ '+estMin(d)+' min'})),{id:'G',t:'Guia',s:'evolução'}].map(t=>`<button type="button" class="tab" role="tab" id="tab-${t.id}" data-id="${t.id}" aria-selected="${S.view===t.id}">${t.t}<small>${t.id===nx?'<span class="nx">próximo</span>':t.s}</small></button>`).join('');
  tabsEl.insertAdjacentHTML('beforeend',`<button type="button" class="gear${S.view==='P'?' on':''}${pfPronto()?'':' dot'}" id="bCfg" aria-label="Meu perfil de treino" aria-pressed="${S.view==='P'}">${ICO_G}</button>`);
  content.innerHTML=S.view==='P'?perfilHTML():S.view==='G'?guideHTML():dayHTML(dayById(S.view));
  for(const k in _t)delete _t[k];
  document.documentElement.classList.toggle('snapon',S.view!=='G'&&S.view!=='P');
  {const dd=dayById(S.view);if(S.view!=='P'&&S.view!=='G'&&diaAuto(dd))_mod={t:'dia'}}
  tools();armAnim();drawMod();
  tick();medeTela();
}
let armed=null;
document.addEventListener('click',ensureAudio,{capture:true});
// Toque fora fecha a caixa aberta.
document.addEventListener('click',e=>{if(!_panel)return;if(e.target.closest('.fpop,[data-act=panel]'))return;_panel=null;render()});
tabsEl.addEventListener('click',e=>{
  if(e.target.closest('.gear')){if(_mod)closeMod();_pq=null;_pqFim=false;_pqRev=false;S.view=S.view==='P'?nextGym():'P';save();render();window.scrollTo({top:0});return}
  const b=e.target.closest('.tab');if(!b)return;if(_mod)closeMod();delete _diaVisto[b.dataset.id];_pq=null;_pqFim=false;_pqRev=false;S.view=b.dataset.id;save();render();window.scrollTo({top:0})});
// Barra de baixo: som, vibração e atalho para o exercício em andamento.
function tools(){
  const sb=$('bSound'),vb=$('bVib'),gb=$('bGo'),d=dayById(S.view),p=d&&S.prog[d.id];
  sb.setAttribute('aria-pressed',!!S.sound);sb.classList.toggle('off',!S.sound);sb.setAttribute('aria-label',S.sound?'Som do alarme ligado':'Som do alarme desligado');
  vb.setAttribute('aria-pressed',S.vib!==false);vb.classList.toggle('off',S.vib===false);vb.setAttribute('aria-label',S.vib!==false?'Vibração ligada':'Vibração desligada');
  gb.hidden=!goTarget();
  $('bDia').hidden=!dayById(S.view);
}
function goTarget(){const d=dayById(S.view);if(!d)return null;const p=S.prog[d.id];if(!p||!p.start)return null;
  if(p.awaitPick&&$('pickBox'))return 'pickBox';return p.cur>=0&&$('ex-'+p.cur)?'ex-'+p.cur:null}
$('bSound').onclick=()=>{S.sound=!S.sound;save();tools();if(S.sound){ensureAudio()}};
$('bVib').onclick=()=>{S.vib=S.vib===false;save();tools();if(S.vib)try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}};
$('bDia').onclick=()=>{if(!dayById(S.view))return;_mod={t:'dia'};drawMod()};
$('bGo').onclick=()=>{const t=goTarget();if(t)scrollToEl(t,true)};

function setVal(d,act,i,s,v){
  const p=P_(d.id);
  const o=act==='w'?p.w:p.r;o[i]=o[i]||{};o[i][s]=v;
  save();
}
function curVal(d,act,i,s){const p=P_(d.id),key=exKey(d,i),[mn]=range(d.items[i].reps);
  if(act==='w')return wAt(p,i,s,key,d.id);return p.r[i]?.[s]??mn}
// Aviso da troca aberto ou fechado: o redesenho da tela respeita o que você deixou.
content.addEventListener('toggle',e=>{const t=e.target;
  if(t.classList&&t.classList.contains('swapdet'))_swOpen[t.dataset.i]=t.open},true);
const onCard=e=>{
  const b=e.target.closest('button[data-act]');if(!b)return;
  const naJan=b.closest('#modal');
  if(naJan&&_mod&&_mod.t==='dia'&&/^(warm|warmok|warmskip|pqopen|export)$/.test(b.dataset.act))closeMod();
  else if(b.dataset.act!=='mop'&&b.dataset.act!=='mclose'&&naJan&&!(_mod&&_mod.t==='dia'))closeMod();
  const d=dayById(S.view),act=b.dataset.act,i=+b.dataset.i,s=+b.dataset.s;
  if(S.flash&&act!=='set'&&!naJan){S.flash=''}
  if(/^(w|r)[+-]$/.test(act)){
    const f=act.slice(0,-1),sign=act.endsWith('+')?1:-1,key=exKey(d,i);
    const st=f==='r'?(isSec(d.items[i].reps)?5:1):STEP(key);
    const cur=curVal(d,f,i,s);const nv=Math.max(0,Math.round(((cur===''?0:+cur)+sign*st)*100)/100);
    setVal(d,f,i,s,nv);
    if(f==='w')renderCard(d,i);else{const inp=$(`${f}-${i}-${s}`);inp&&(inp.value=kg(nv))}
    return;
  }
  if(act==='dayoff'){if(!S.off.includes(today()))S.off.push(today());S.off=S.off.slice(-60);touch();render();return}
  if(act==='dayon'){S.off=S.off.filter(x=>x!==today());touch();render();return}
  if(act==='bwsave'){const v=num(($(b.dataset.src)||{}).value);if(v===''||v<30||v>250){const el=$(b.dataset.src);el&&el.focus();return}
    const dt=($('bwDate')&&b.dataset.src==='bwInput'&&$('bwDate').value)||today();S.bw=S.bw.filter(x=>x.date!==dt);S.bw.push({date:dt,kg:v});S.bw.sort((x,y)=>x.date<y.date?-1:1);S.bw=S.bw.slice(-104);touch();render();return}
  if(act==='bwdel'){S.bw=S.bw.filter(x=>x.date!==b.dataset.date);touch();render();return}
  if(act==='deloadyes'){S.deload={start:today(),until:addD(today(),7)};S.stallReset=addD(today(),7);touch();render();return}
  if(act==='deloadno'){S.deloadSnooze=addD(today(),7);touch();render();return}
  if(act==='deloadstop'){S.deload=null;touch();render();return}
  if(act==='prot'){const t=today(),k=+b.dataset.k,a2=(S.prot[t]=S.prot[t]||[0,0,0,0]);a2[k]=a2[k]?0:1;const ks=Object.keys(S.prot).sort();if(ks.length>60)delete S.prot[ks[0]];touch();renderProt();return}
  if(act==='pqopen'){_pq=b.dataset.id;_pqFim=false;_pqRev=false;S.view='P';save();render();window.scrollTo({top:0});return}
  if(act==='pqclose'){_pq=null;_pqFim=false;_pqRev=false;render();window.scrollTo({top:0});return}
  if(act==='pqrever'){const fal=MAIS.find(x=>!pfTem(x.id));_pqRev=!fal;_pqFim=false;_pq=(fal||MAIS[0]).id;render();window.scrollTo({top:0});return}
  if(act==='pqset'){const id=b.dataset.id,v=b.dataset.v,p=PERG.find(x=>x.id===id);
    if(p.multi){let cur=(S.perfil[id]||[]).slice();
      if(v==='nada')cur=['nada'];
      else{cur=cur.filter(x=>x!=='nada');cur.includes(v)?cur=cur.filter(x=>x!==v):cur.push(v);
        if(p.max&&cur.length>p.max)cur=cur.slice(-p.max)}
      S.perfil[id]=cur}
    else{S.perfil[id]=v;
      if(p.ess){const fa=essFalta();_pq=fa.length?fa[0].id:null}
      else{const nx=proxMais(p);_pq=nx;_pqFim=!nx;if(!nx)_pqRev=false}}
    _pc={};touch();render();window.scrollTo({top:0});return}
  if(act==='pqnext'){const p=PERG.find(x=>x.id===b.dataset.id);
    if(p&&p.tipo==='semana'&&!pfTem('semana'))S.perfil.semana=SEM();
    if(p&&!p.ess){const nx=proxMais(p);_pq=nx;_pqFim=!nx;if(!nx)_pqRev=false}
    else{const fa=essFalta();_pq=fa.length?fa[0].id:null}
    touch();render();window.scrollTo({top:0});return}
  if(act==='pfaplicar'){pfAplicar();render();window.scrollTo({top:0});return}
  if(act==='vercasa'){closeMod();_diaVisto.H=1;S.view='H';save();render();window.scrollTo({top:0});return}
  if(act==='semtog'){const w=[...SEM()],k=+b.dataset.k;w[k]={a:'c',c:'r',r:'a'}[w[k]];S.perfil.semana=w.join('');_pc={};touch();render();return}
  if(act==='vertreino'){_pq=null;S.view=nextGym();save();render();window.scrollTo({top:0});return}
  if(act==='pfzerar'){_pfDel=true;render();return}
  if(act==='pfnodel'){_pfDel=false;render();return}
  if(act==='pfzerar2'){S.perfil={};_pq=null;_pfDel=false;_pc={};touch();render();return}
  if(act==='addset'){const d=dayById(S.view);if(d)setSets(d,i,itemOf(d,i).sets+1);return}
  if(act==='undoadj'){const d=dayById(S.view);if(d)setSets(d,i,baseSets(d,i));return}
  if(act==='fixset'){const d=dayById(S.view);if(d){S.fix[fixKey(d,i)]=+b.dataset.v;delete S.xtra[fixKey(d,i)];_pc={};S.flash=`<b>Fixado:</b> ${b.dataset.v} séries em ${EX[exKey(d,i)].n}. O volume da semana e o tempo do treino já estão recalculados.`;touch();render()}return}
  if(act==='nofixset'){const d=dayById(S.view);if(d){delete S.xtra[fixKey(d,i)];touch();render()}return}
  if(act==='volok'){const v=volPlan();if(v){Object.assign(S.fix,v.prop);_pc={};
      S.flash='<b>Plano ajustado.</b> '+v.moves.map(x=>`${EX[exKey(x.d,x.i)].n}: ${x.de} → ${x.para} séries (Treino ${x.d.id})`).join('; ')+'. Vale a partir do próximo treino que você começar.';
      touch();render()}return}
  if(act==='novok'){S.vvista=APPV;touch();render();return}
  if(act==='tutok'){tutMarca(b.dataset.k);renderCard(dayById(S.view),i);return}
  if(act==='mop'){_mod={t:b.dataset.t,i:+b.dataset.i};
    // tocar numa etiqueta já ensina a 1ª dica: passa para a próxima
    if(!tutVistas().etq){tutMarca('etq');const t=document.querySelector('.tut.tetq'),c=t&&t.closest('.card');
      if(c){renderCard(dayById(S.view),+c.id.slice(3));return}}
    drawMod();return}
  if(act==='mclose'){closeMod();return}
  if(act==='dianext'){if(_mod){_mod.pg=(_mod.pg||0)+1;drawMod()}return}
  if(act==='diaprev'){if(_mod){_mod.pg=Math.max(0,(_mod.pg||0)-1);drawMod()}return}
  if(act==='keepsub'){const d2=dayById(S.view);if(d2){const q=P_(d2.id);(q.keep=q.keep||{})[i]=1;delete (q.nosub||{})[i];delete (q.sub||{})[i];delete (q.fim||{})[i];_pc={};xkClear();touch();render()}return}
  if(act==='nosub'){const d2=dayById(S.view);if(d2){const q=P_(d2.id);(q.nosub=q.nosub||{})[i]=1;delete (q.sub||{})[i];delete (q.fim||{})[i];delete (q.keep||{})[i];_pc={};xkClear();touch();render()}return}
  if(act==='subfim'){const d2=dayById(S.view);if(d2){const q=P_(d2.id);q.fim=q.fim||{};q.fim[i]?delete q.fim[i]:q.fim[i]=1;_pc={};touch();render();scrollToEl('ex-'+i,true)}return}
  if(act==='volno'){S.volSnooze=addD(today(),30);touch();render();return}
  if(act==='figst'){S.figStyle=b.dataset.v;_panel=null;touch();render();return}
  if(act==='remics'){shareICS(b.dataset.k);return}
  if(act==='remclear'){delete S.rem[b.dataset.k];touch();render();return}
  if(act==='stall+'||act==='stall-'){S.stallN=STALL()+(act==='stall+'?1:-1);S.stallN=STALL();touch();render();return}
  if(act==='swap'){P_(d.id).vars[i]=b.dataset.k;delete P_(d.id).w[i];save();renderCard(d,i);return}
  if(act==='usew'){const p=P_(d.id);p.w[i]=p.w[i]||{};p.w[i][s]=+b.dataset.w;save();renderCard(d,i);return}
  if(act==='set')tapSet(d,i,s);
  else if(act==='panel'){const p=b.dataset.p;_panel=(_panel&&_panel.i===i&&_panel.t===p)?null:{t:p,i};render()}
  else if(act==='filt'){const f=F_(),k=b.dataset.k;f[k]=!f[k];if(f.maq&&f.livre){if(k==='maq')f.livre=false;else f.maq=false}touch();render()}
  else if(act==='filtbase'){const f=F_();f.maq=false;f.livre=false;touch();render()}
  else if(act==='flip')flipCard(d,i);
  else if(act==='cur'||act==='pick'){const p=P_(d.id);p.cur=i;p.awaitPick=false;save();render();scrollToEl('ex-'+i)}
  else if(act==='warm'){const p=P_(d.id);startSession(d);p.warm=true;startTimer(300,'Aquecimento','Bike ou esteira leve; depois 1 série leve do 1º exercício');render();window.scrollTo({top:0})}
  else if(act==='warmok'){const p=P_(d.id);startSession(d);p.warm=true;save();render();window.scrollTo({top:0})}
  else if(act==='warmskip'){const p=P_(d.id);startSession(d);p.warm='pulou';save();render();window.scrollTo({top:0})}
  else if(act==='export')exportFile();
  else if(act==='finish')finish(d);
  else if(act==='reset'){if(armed!=='reset'){armed='reset';b.textContent='Toque de novo para zerar';setTimeout(()=>{armed=null;const r=$('resetBtn');r&&(r.textContent='Zerar este treino')},3000);return}
    armed=null;delete S.prog[d.id];delete _diaVisto[d.id];stopTimer();render()}
  else if(act==='wipe'){if(armed!=='wipe'){armed='wipe';b.textContent='Toque de novo para apagar';setTimeout(()=>{armed=null;const r=$('wipeBtn');r&&(r.textContent='Apagar histórico deste celular')},3000);return}
    armed=null;S.hist=[];S.prog={};S.exlog={};S.varCount={};S.order={};S.debt=null;S.bw=[];S.prot={};S.deload=null;touch();stopTimer();render()}
};
content.addEventListener('click',onCard);
$('modal').addEventListener('click',e=>{if(e.target.id==='modal'){closeMod();return}onCard(e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&_mod)closeMod()});
content.addEventListener('change',e=>{
  const t=e.target,d=dayById(S.view);if(!d)return;
  if(t.matches('select[data-act=var]')){if(P_(d.id).sets[+t.dataset.i])return;P_(d.id).vars[+t.dataset.i]=t.value;const p=P_(d.id);delete p.w[+t.dataset.i];save();renderCard(d,+t.dataset.i);return}
  if(t.matches('input[data-act]')){const f=t.dataset.act,i=+t.dataset.i,s=+t.dataset.s,v=num(t.value);
    setVal(d,f,i,s,v);
    if(f==='w')setTimeout(()=>renderCard(d,i),0);else t.value=kg(v)}
});
content.addEventListener('focusin',e=>{if(e.target.matches('input[data-act]'))setTimeout(()=>{try{e.target.select()}catch(_){}},0)});
// ---- backup em arquivo (tudo fica salvo só neste celular) ----
const SYNC=['figStyle','anim','filters','exlog','hist','varCount','order','debt','off','bw','deload','deloadSnooze','stallReset','win','wakeAt','rem','lastBackup','firstUse','prot','stallN','fix','xtra','volSnooze','perfil'];
const pickSync=()=>{const o={};SYNC.forEach(k=>o[k]=S[k]);return o};
function applySync(o){SYNC.forEach(k=>{if(o[k]!==undefined)S[k]=o[k]});S.exlog=S.exlog||{};S.hist=S.hist||[];S.varCount=S.varCount||{};S.order=S.order||{};S.off=S.off||[];S.bw=S.bw||[];S.rem=S.rem||{};S.prot=S.prot||{};S.fix=S.fix||{};S.xtra=S.xtra||{};S.perfil=S.perfil||{};migraSemana()}
function touch(){S.updatedAt=Date.now();save()}
async function exportFile(){
  const data=JSON.stringify({app:'treino-abcd',v:4,exportado:new Date().toISOString(),...pickSync(),updatedAt:S.updatedAt},null,1);
  const name='backup-treino-'+today()+'.json',msg=$('bkMsg');const okBackup=()=>{S.lastBackup=today();touch();if(S.view!=='G')render()};
  // Abre o menu de compartilhar do celular; se não houver, baixa o arquivo.
  try{const f=new File([data],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Backup do treino'});okBackup();msg&&(msg.textContent='Backup compartilhado.');return}}
  catch(e){if(e&&e.name==='AbortError'){msg&&(msg.textContent='Compartilhamento cancelado.');return}}
  try{const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);okBackup();msg&&(msg.textContent='Arquivo salvo em Downloads.')}
  catch(e){msg&&(msg.textContent='Não consegui gerar o arquivo.')}
}
document.addEventListener('change',e=>{if(e.target.id!=='importFile')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  const rd=new FileReader();rd.onload=()=>{const msg=$('bkMsg');try{const o=JSON.parse(rd.result);if(o.app!=='treino-abcd'||typeof o.exlog!=='object')throw 0;
    applySync(o);S.hist=Array.isArray(S.hist)?S.hist:[];if(o.stallN)S.stallN=+o.stallN;touch();render();$('bkMsg').textContent='Backup restaurado.'}catch(_){msg&&(msg.textContent='Esse arquivo não é um backup deste app.')}};rd.readAsText(f)});

// ---- escolha do desenho ----
// Quadro do volume semanal: quantas séries cada músculo recebe por semana.
// Ajuste de quando o app sugere trocar um exercício parado.
function stallHTML(){
  return `<div class="note"><h3>Sugerir troca por estagnação</h3>
  <p class="flag">Depois de quantos treinos seguidos sem evoluir (nem carga, nem repetições) o app sugere trocar o exercício.</p>
  <div class="basew"><span>Treinos sem evoluir para sugerir troca</span>${(()=>{const n=STALL();return `<div class="stp" style="width:150px"><button type="button" data-act="stall-" aria-label="Diminuir">−</button><input type="text" id="stallN" value="${n}" readonly aria-label="Treinos sem evoluir"><span class="u">treinos</span><button type="button" data-act="stall+" aria-label="Aumentar">+</button></div>`})()}</div>
   ${(()=>{const [lv,t]=stallAdvice(STALL());return `<div class="ev ${lv==='ok'?'up':'down'}" style="margin-top:6px">${t}</div>`})()}</div>`;
}
function bkHTML(){return `<div class="note"><h3>Backup</h3>
  <p class="flag">Tudo fica salvo só neste celular. Faça um backup de vez em quando e guarde no WhatsApp, e-mail ou Google Drive.${S.lastBackup?` Último backup: ${br(S.lastBackup)}.`:''}</p>
  <div class="actions"><button type="button" class="prim" data-act="export">Compartilhar backup</button><label class="ghostbtn" for="importFile" style="cursor:pointer">Restaurar de arquivo</label><input type="file" id="importFile" accept=".json,application/json" hidden></div>
  <p class="flag" id="bkMsg" style="margin-top:6px">Abre o menu de compartilhar do celular para você escolher onde guardar.</p></div>`}
function volHTML(){
  const v=weekVol(),ks=Object.keys(v).sort((a,b)=>v[b]-v[a]),fora=ks.filter(g=>v[g]>alvoDe(g).max+.01||v[g]<alvoDe(g).min-.01),m=metaVol();
  return `<div class="note"><h3>Volume da semana</h3>
  <p class="flag">Séries por músculo em uma semana. ${m?'A meta de cada um vem do seu perfil.':`Para crescer, cada um pede de ${VMIN} a ${VMAX}.`} Com ${nAcad()} dias de academia, os treinos A e B rodam cerca de ${n1(WKF())} vezes cada.</p>
  <ul class="vol">${ks.map(g=>{const al=alvoDe(g),ok=x=>x>=al.min-.01&&x<=al.max+.01,x=v[g];
    return `<li><span>${cap(GN[g])}</span><b class="${ok(x)?'ok':'no'}">${n1(x)}${al.meta?` <small>meta ${al.meta}</small>`:''}</b></li>`}).join('')}</ul>
  <p class="flag">${m?'':'<b>Responda o seu perfil</b> (engrenagem no topo) para o app calcular a meta certa para você. '}${fora.length?`Fora da faixa: ${fora.map(g=>GN[g]).join(', ')}. O app sugere o ajuste na tela do treino.`:'Tudo dentro da faixa.'} Os botões + e − da última série mudam só o treino de hoje; depois de 3 treinos seguidos, o app pergunta se quer fixar.</p></div>`;
}
function figPickHTML(){const st=stNow();
  const opt=(v,n,d)=>`<button type="button" class="vbtn" data-act="figst" data-v="${v}" aria-pressed="${st===v}">${n}<small>${d}</small></button>`;
  return `<div class="note" id="figBox"><h3>Desenho dos exercícios</h3><div class="figopts"><div><span class="flag">Estilo</span><div class="varrow">${opt('line','Palito','início e fim')}${opt('trail','Rastro','caminho do movimento')}${opt('sil','Silhueta','corpo cheio')}</div></div></div>
  <div class="figprev">${figSVG('rosca',true)}</div>
  <label class="tog" style="margin-top:10px"><input type="checkbox" data-anim-tog ${S.anim!==false?'checked':''}><span></span>Desenho animado</label>
  <p class="flag">A animação roda só nos exercícios que estão na tela, e o músculo trabalhado acende em vermelho na contração.</p></div>`}

// ---- checklist de proteína ----
const PROT=['Ovos no café','Frango ou carne no almoço','Proteína no jantar (ovo, sardinha, atum, frango)','Lanche com proteína (leite, iogurte, ovo, amendoim)'];
function protWeek(){const mon=monday(today());let ok=0,days=0;for(let k=0;k<7;k++){const s=addD(mon,k);if(s>today())break;days++;const a=S.prot[s];if(a&&a.reduce((x,y)=>x+y,0)>=3)ok++}return [ok,days]}
function protHTML(){const a=S.prot[today()]||[0,0,0,0],n=a.reduce((x,y)=>x+y,0),[ok,days]=protWeek();
  return `<div class="note" id="protBox"><h3>Proteína de hoje</h3><div class="chk4">${PROT.map((t,k)=>`<button type="button" class="pchk${a[k]?' on':''}" data-act="prot" data-k="${k}" aria-pressed="${!!a[k]}"><span>${a[k]?'✓':''}</span>${t}</button>`).join('')}</div>
  <p class="flag" style="margin-top:8px">${n>=3?'<b>Meta de hoje batida.</b> ':`Faltam ${3-n} para a meta de hoje (3 de 4). `}Nesta semana: meta batida em ${ok} de ${days} dia${days>1?'s':''}. É uma referência simples, não um cálculo exato de proteína.</p></div>`}
function renderProt(){const el=$('protBox');if(el)el.outerHTML=protHTML()}

// ---- peso corporal ----
// Ritmo pela reta dos registros das últimas 4 semanas (kg por semana).
function bwRate(){const L=S.bw.filter(x=>x.date>=addD(today(),-35));if(L.length<2)return null;const span=diffD(L[0].date,L[L.length-1].date);if(span<7)return null;
  const xs=L.map(x=>diffD(L[0].date,x.date)),ys=L.map(x=>+x.kg),mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
  let nu=0,de=0;xs.forEach((x,k)=>{nu+=(x-mx)*(ys[k]-my);de+=(x-mx)*(x-mx)});return {rate:de?nu/de*7:0,span}}
function bwAdvice(){const r=bwRate();if(!r)return ['','Registre pelo menos 2 pesagens com 1 semana de diferença para o app calcular o ritmo.'];
  const v=r.rate.toLocaleString('pt-BR',{maximumFractionDigits:2,signDisplay:'always'});
  if(r.rate>0.5)return ['down',`Ganhando ${v} kg por semana: rápido demais, a tendência é acumular mais gordura. Reduza os beliscos (bolachas) e mantenha a proteína.`];
  if(r.rate<0.25){if(r.span<21)return ['',`Ritmo atual: ${v} kg por semana. Ainda cedo para concluir; o app avalia com 3 semanas de registros.`];
    return ['down',`Ganhando ${v} kg por semana há ${Math.round(r.span/7)} semanas: devagar demais para crescer. Acrescente um lanche por dia (ex.: banana com leite ou 2 ovos).`]}
  return ['up',`Ganhando ${v} kg por semana: no ritmo certo (0,25 a 0,5 kg por semana).`]}
function bwHTML(){const L=S.bw.slice(-6).reverse(),[lv,t]=bwAdvice();
  return `<div class="note"><h3>Peso corporal</h3><p class="flag">Toda segunda de manhã, em jejum, depois de ir ao banheiro. Referência de ganho para massa com pouca gordura: 0,25 a 0,5 kg por semana (faixa usual, não um valor exato para você).</p>
  <div class="bwrow"><input type="text" inputmode="decimal" id="bwInput" placeholder="kg" aria-label="Peso em kg"><input type="date" id="bwDate" value="${today()}" max="${today()}" aria-label="Data da pesagem"><button type="button" class="prim" data-act="bwsave" data-src="bwInput">Salvar</button></div>
  <div class="ev ${lv}" style="margin-top:8px">${t}</div>
  ${L.length?`<div class="tw"><table><thead><tr><th>Data</th><th>Peso</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td>${br(x.date)}/${x.date.slice(2,4)}</td><td>${kg(x.kg)} kg</td><td><button type="button" class="linkbtn" data-act="bwdel" data-date="${x.date}">apagar</button></td></tr>`).join('')}</tbody></table></div>`:''}</div>`}

// ---- horário de treino e lembretes na agenda ----
const REM={
 treino:{name:'Treino A/B – academia',get days(){return [...SEM()].map((c,i)=>c==='a'?['MO','TU','WE','TH','FR','SA','SU'][i]:'').filter(Boolean).join(',')||'MO'},at:()=>S.win&&S.win.a,end:()=>S.win&&S.win.b,desc:'Hora do treino. Abra o app Treino A/B.'},
 peso:{name:'Pesagem – Treino A/B',days:'MO',at:()=>S.wakeAt,end:()=>{const m=mins(S.wakeAt)+10;return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},desc:'Pese-se em jejum, depois de ir ao banheiro. À tarde, anote o peso no app.'}};
// Próximo dia válido (a partir de hoje) para começar a repetição.
function firstDate(days,at){const map={SU:0,MO:1,TU:2,WE:3,TH:4,FR:5,SA:6},ok=days.split(',').map(x=>map[x]),t=new Date();
  for(let k=0;k<8;k++){const c=new Date(t.getFullYear(),t.getMonth(),t.getDate()+k);const [h,m]=at.split(':').map(Number);c.setHours(h,m,0,0);if(ok.includes(c.getDay())&&c>t)return c}return t}
const stamp=(c,hm)=>{const [h,m]=hm.split(':');return c.getFullYear()+String(c.getMonth()+1).padStart(2,'0')+String(c.getDate()).padStart(2,'0')+'T'+h+m+'00'};
function gcalLink(k){const r=REM[k],at=r.at(),en=r.end();if(!HM.test(at||'')||!HM.test(en||''))return '';const c=firstDate(r.days,at);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(r.name)+'&dates='+stamp(c,at)+'/'+stamp(c,en)+'&ctz=America/Sao_Paulo&details='+encodeURIComponent(r.desc)+'&recur='+encodeURIComponent('RRULE:FREQ=WEEKLY;BYDAY='+r.days)}
function icsText(k){const r=REM[k],at=r.at(),en=r.end(),c=firstDate(r.days,at);
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Treino AB//PT','BEGIN:VEVENT','UID:treino-ab-'+k+'@app','DTSTAMP:'+stamp(new Date(),'00:00'),'DTSTART:'+stamp(c,at),'DTEND:'+stamp(c,en),'RRULE:FREQ=WEEKLY;BYDAY='+r.days,'SUMMARY:'+r.name,'DESCRIPTION:'+r.desc,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+r.name,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
async function shareICS(k){const name=(k==='treino'?'lembrete-treino':'lembrete-pesagem')+'.ics',data=icsText(k),msg=$('remMsg-'+k);
  try{const f=new File([data],name,{type:'text/calendar'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:REM[k].name});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{const u=URL.createObjectURL(new Blob([data],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);msg&&(msg.textContent='Arquivo salvo em Downloads. Abra com a sua agenda.')}catch(e){msg&&(msg.textContent='Não consegui gerar o arquivo.')}}
function remBlock(k){const r=REM[k],on=!!(S.rem[k]&&S.rem[k].on),saved=S.rem[k]&&S.rem[k].at,cur=r.at(),valid=HM.test(cur||'');
  let h=`<div class="remrow"><label class="tog"><input type="checkbox" data-rem="${k}" ${on?'checked':''}><span></span>${k==='treino'?'Lembrete do treino (segunda a sexta, no início do horário)':'Lembrete da pesagem (segunda de manhã)'}</label>`;
  if(on){
    if(!valid)h+=`<p class="flag">Preencha o horário acima para criar o lembrete.</p>`;
    else{if(saved&&saved!==cur)h+=`<div class="ev down">O lembrete na agenda ainda está às ${saved}. Apague o antigo ("${r.name}") e crie o novo às ${cur}.</div>`;
      h+=`<div class="actions" style="margin-top:6px"><a class="prim" href="${gcalLink(k)}" target="_blank" rel="noopener" data-remmade="${k}">Criar na Google Agenda ↗</a><button type="button" class="ghostbtn" data-act="remics" data-k="${k}">Arquivo para outra agenda</button></div>
      <p class="flag" id="remMsg-${k}">Precisa de internet só para criar. A Google Agenda costuma usar o aviso padrão dela (geralmente 30 min antes); ao salvar, mude a notificação para "No horário do evento".</p>`}
  }else if(saved)h+=`<div class="ev">Desligado no app. Para parar de receber, apague na agenda: abra o evento "<b>${r.name}</b>", toque em ⋮ (ou na lixeira), Excluir, "Todos os eventos". <button type="button" class="linkbtn" data-act="remclear" data-k="${k}">Já apaguei</button></div>`;
  return h+'</div>'}
function remHTML(){const w=S.win||{a:'',b:''};
  return `<div class="note" id="remBox"><h3>Horário e lembretes</h3>
  <div class="basew"><span>Horário do treino (24h)</span><span class="hm"><input type="text" inputmode="numeric" maxlength="5" placeholder="16:08" id="winA" data-hm="a" value="${w.a||''}" aria-label="Início do treino"> às <input type="text" inputmode="numeric" maxlength="5" placeholder="17:03" id="winB" data-hm="b" value="${w.b||''}" aria-label="Fim do treino"></span></div>
  <p class="flag">Os avisos do app (pesagem, dia de treino, semana leve, backup) aparecem dentro desse horário. ${S.win&&HM.test(S.win.a||'')&&HM.test(S.win.b||'')?'':'Enquanto não preencher, eles aparecem a qualquer hora.'}</p>
  <div class="basew" style="margin-top:8px"><span>Horário da pesagem (24h)</span><span class="hm"><input type="text" inputmode="numeric" maxlength="5" placeholder="06:30" id="wakeAt" data-hm="w" value="${S.wakeAt||''}" aria-label="Horário da pesagem"></span></div>
  <p class="flag">Um app instalado pelo navegador não consegue avisar com ele fechado. Para isso, ligue os lembretes abaixo: eles ficam na agenda do celular, que avisa mesmo sem internet.</p>
  ${remBlock('treino')}${remBlock('peso')}</div>`}
// Digita 1608 → 16:08
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.hm)return;let v=t.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+':'+v.slice(2);t.value=v});
document.addEventListener('change',e=>{const t=e.target;
  if(t.hasAttribute&&t.hasAttribute('data-anim-tog')){S.anim=t.checked;touch();render();return}
  if(t.dataset&&t.dataset.hm){const v=t.value;if(v&&!HM.test(v)){t.setCustomValidity('Use o formato 00:00');t.reportValidity&&t.reportValidity();return}t.setCustomValidity('');
    if(t.dataset.hm==='w')S.wakeAt=v;else{S.win=S.win||{a:'',b:''};S.win[t.dataset.hm]=v}touch();setTimeout(()=>{const y=window.scrollY;render();window.scrollTo(0,y)},0);return}
  if(t.dataset&&t.dataset.rem){const k=t.dataset.rem;S.rem[k]=S.rem[k]||{};S.rem[k].on=t.checked;touch();setTimeout(()=>{const y=window.scrollY;render();window.scrollTo(0,y)},0)}});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-remmade]');if(!a)return;const k=a.dataset.remmade;S.rem[k]=S.rem[k]||{};S.rem[k].on=true;S.rem[k].at=REM[k].at();touch();setTimeout(()=>{const y=window.scrollY;render();window.scrollTo(0,y)},300)});

autoClose();
render();
// Ao voltar para o app num novo dia, fecha treino esquecido e atualiza os avisos.
let _day=today();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&today()!==_day){_day=today();autoClose();render()}});
