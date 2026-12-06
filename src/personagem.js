
// ---- desenho dos exercícios: três acabamentos do boneco de palito, com animação ----
// Cada pose tem: cabeça (h), linhas do corpo (L) e acessórios (x). O app descobre sozinho
// qual linha é tronco, perna e braço para acender o músculo que trabalha.
const MUS={};
[['legs','legpress legpressAlto hack goblet afundo stiff flexora extensora ponte agachLivre pant pantDegrau adutora abdutora'],
 ['chest','supMaq supino supHal supinc peck cruciHal flexao flexaoMesa'],
 ['back','pulley pulleySup serrote remada cavalinho remCurvHal barraFixa barraSup barraNeg remMochila'],
 ['shoulders','desenv desenvHal arnold elev elevCabo elevSent crucinv facepull crucInvHal encolh'],
 ['bi','rosca roscaAlt roscaHal martelo roscaPolia marteloPolia'],['tri','tricorda tripulley triFrances triTesta'],
 ['core','abd abCabo abCaboPe abdChao elevPerna prancha joelhoBarra']].forEach(([g,ks])=>ks.split(' ').forEach(k=>MUS[k]=g));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function classify(pose){
  const L=pose.L,h=pose.h,role=L.map(()=>'arm');let torso=-1,best=1e9;
  // tronco: linha que começa perto da cabeça e termina onde começam outras linhas (quadril)
  let flip=false;
  L.forEach((ln,k)=>{if(ln.length!==2)return;[[ln[0],ln[1],false],[ln[1],ln[0],true]].forEach(([s,e,fl])=>{const d=dist(s,h);
    const feeds=L.filter((o,j)=>j!==k&&dist(o[0],e)<9).length;
    if(feeds>=1&&dist(e,h)>dist(s,h)&&dist(s,e)>18&&d<best){best=d;torso=k;flip=fl}})});
  if(torso<0)return {role,torso:-1};
  role[torso]='torso';const ts=flip?L[torso][1]:L[torso][0],te=flip?L[torso][0]:L[torso][1];
  L.forEach((ln,k)=>{if(k===torso)return;
    const mid=[(ln[0][0]+ln[ln.length-1][0])/2,(ln[0][1]+ln[ln.length-1][1])/2];
    if(ln.length===2&&dist(mid,ts)<7&&dist(ln[0],ln[1])<40)role[k]='shoulders';
    else if(ln.length===2&&dist(mid,te)<7&&dist(ln[0],ln[1])<24)role[k]='hips';
    else if(dist(ln[0],te)<9)role[k]='leg';
    else role[k]='arm'});
  return {role,torso,flip};
}
const lerpP=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function poseAt(e,t){const A=e.a,B=e.b;if(!A)return {h:B.h,L:B.L};
  if(A.L.length!==B.L.length||A.L.some((l,k)=>l.length!==B.L[k].length))return t<.5?A:B;
  return {h:lerpP(A.h,B.h,t),L:A.L.map((l,k)=>l.map((p,j)=>lerpP(p,B.L[k][j],t)))}}
// Estilos (todos de palito). O padrão é o traço simples.
const FIGST={line:'Palito',trail:'Rastro',sil:'Silhueta'};
const stNow=()=>FIGST[S.figStyle]?S.figStyle:'line';
const rnd=n=>Math.round(n*10)/10;
// Desenha uma pose com a espessura e o tamanho de cabeça do estilo (style vence o CSS da classe).
function poseG(p,cls,w,hr,x,op){
  let s=`<g class="${cls}"${op!==undefined?` opacity="${op}"`:''}>`;
  p.L.forEach(l=>s+=`<polyline points="${l.map(q=>rnd(q[0])+','+rnd(q[1])).join(' ')}" class="limb" style="stroke-width:${w}px"/>`);
  return s+`<circle cx="${rnd(p.h[0])}" cy="${rnd(p.h[1])}" r="${hr}" class="head"/>${x||''}</g>`;
}
// Ponto vermelho no músculo que trabalha; acende no fim do movimento.
function hotSpot(k,p,t){
  const g=MUS[k];if(!g)return '';
  const cls=classify(p),op=(.2+.7*t).toFixed(2),out=[];
  const dot=(q,r)=>out.push(`<circle cx="${rnd(q[0])}" cy="${rnd(q[1])}" r="${r}" fill="#ff3b3b" opacity="${op}" filter="url(#hotb)"/>`);
  const T=cls.torso>=0?(cls.flip?[...p.L[cls.torso]].reverse():p.L[cls.torso]):null;
  if(g==='legs')p.L.forEach((ln,j)=>{if(cls.role[j]==='leg')dot(lerpP(ln[0],ln[1]||ln[0],.5),4.5)});
  else if((g==='chest'||g==='back'||g==='core')&&T)dot(lerpP(T[0],T[1],g==='core'?.7:.28),6);
  else if(g==='shoulders'&&T)dot(T[0],5);
  else if(g==='bi'||g==='tri')p.L.forEach((ln,j)=>{if(cls.role[j]==='arm'&&ln.length>=2)dot(lerpP(ln[0],ln[1],.55),3.6)});
  return out.join('');
}
// Conteúdo do desenho num instante t do movimento (0 = início, 1 = fim).
function figInner(k,t,live){
  const e=EX[k],st=stNow(),hasB=!!(e.a&&e.b);
  const cur=hasB?poseAt(e,t):(e.b||e.a);
  const ax=e.a&&e.a.x?e.a.x:'',bx=e.b&&e.b.x?e.b.x:'';
  const arr=(e.arr||[]).map(d=>`<path d="${d}" class="arr"/>`).join('');
  let body='';
  if(st==='sil'){
    body=poseG(cur,'pb',15,12,live?`<g opacity="${rnd(1-t)}">${ax}</g><g opacity="${rnd(t)}">${bx}</g>`:bx||ax);
  }else if(st==='trail'&&hasB){
    const N=5;
    for(let i=0;i<N;i++){const tt=i/(N-1);body+=poseG(poseAt(e,tt),i===N-1?'pb':'pa',5,9,'',(0.14+0.86*tt).toFixed(2))}
    body+=`<g opacity="${rnd(1-t)}">${ax}</g><g opacity="${rnd(t)}">${bx}</g>`;
    if(live)body+=poseG(cur,'pb',6,9.5,'');
  }else{
    if(hasB&&!live)body=poseG(e.a,'pa',5,9,ax)+poseG(e.b,'pb',5,9,bx);
    else body=(hasB?poseG(e.a,'pa',5,9,`<g opacity=".5">${ax}</g>`,.4):'')+poseG(cur,'pb',5,9,live?`<g opacity="${rnd(t)}">${bx}</g>`:bx);
  }
  return `<defs><filter id="hotb" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`+
    (e.eq||'')+arr+body+`<g>${hotSpot(k,cur,hasB?t:1)}</g>`;
}
function figSVG(k,anim,t){
  const e=EX[k];if(!e)return '';
  const live=!!(anim&&S.anim!==false&&e.a&&e.b&&!_rm.matches);
  if(t===undefined)t=live?0:1;
  return `<svg class="fig" viewBox="0 0 200 150" role="img" aria-label="Desenho: ${e.n}"${anim&&e.a&&e.b?` data-anim="${k}"`:''}>${figInner(k,t,live)}</svg>`;
}
// ---- animação: só os desenhos que estão na tela, cerca de 25 quadros por segundo ----
const _rm=matchMedia('(prefers-reduced-motion: reduce)');
let _an=0;const _vis=new Set();
const _io=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(x=>{
  x.isIntersecting?_vis.add(x.target):_vis.delete(x.target)}),{threshold:.2}):null;
// Liga o observador nos desenhos novos (chamado depois de cada desenho de tela).
function armAnim(){if(!_io)return;document.querySelectorAll('svg[data-anim]').forEach(el=>{if(!el._ob){el._ob=1;_io.observe(el)}})}
function phase(ms){const e=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,T=3000,x=(ms%T)/T;
  if(x<.33)return e(x/.33);if(x<.43)return 1;if(x<.93)return 1-e((x-.43)/.5);return 0}
function animLoop(ms){requestAnimationFrame(animLoop);
  if(ms-_an<40||document.visibilityState!=='visible'||S.anim===false||_rm.matches)return;_an=ms;
  const t=phase(ms);let n=0;
  for(const el of _vis){if(n++>=2)break;if(!el.isConnected){_vis.delete(el);continue}
    el.innerHTML=figInner(el.getAttribute('data-anim'),t,true)}
}
requestAnimationFrame(animLoop);
