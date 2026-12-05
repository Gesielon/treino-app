
// ---- personagem (estilos Chibi e Flat) a partir das poses dos desenhos ----
// Cada pose tem: cabeça (h), linhas do corpo (L) e acessórios (x). O app descobre sozinho
// qual linha é tronco, perna e braço e veste a personagem (camiseta, calça ou saia, tênis).
const MUS={};
[['legs','legpress legpressAlto hack goblet afundo stiff flexora extensora ponte agachLivre pant pantDegrau adutora abdutora'],
 ['chest','supMaq supino supHal supinc peck cruciHal flexao'],
 ['back','pulley pulleySup serrote remada cavalinho remCurvHal barraFixa barraSup barraNeg remMochila'],
 ['shoulders','desenv desenvHal arnold elev elevCabo elevSent crucinv facepull crucInvHal encolh'],
 ['bi','rosca roscaAlt roscaHal martelo'],['tri','tricorda tripulley triFrances triTesta'],
 ['core','abd abCabo abdChao elevPerna prancha']].forEach(([g,ks])=>ks.split(' ').forEach(k=>MUS[k]=g));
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
const CPAL={skin:'#b97a55',skinSh:'#9a6243',hair:'#24160f',tee:'#1d1d21',pants:'#2f3644',skirt:'#c3a2e0',shoe:'#eeeef3',out:'#2a1a1a'};
function figSVG(k,anim,t){
  const st=S.figStyle||'chibi';
  if(st==='line'||!EX[k]||!EX[k].b)return svg(k);
  if(t===undefined)t=1;
  const e=EX[k],pose=poseAt(e,t),cls=classify(e.b),chibi=st==='chibi',sk=S.outfit==='saia';
  const ol=chibi?CPAL.out:null;
  let s='';
  const pl=(pts,w,col)=>{const d=pts.map(p=>p.join(',')).join(' ');
    return (ol?`<polyline points="${d}" fill="none" stroke="${ol}" stroke-width="${w+1.8}" stroke-linecap="round" stroke-linejoin="round"/>`:'')+`<polyline points="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
  const W=chibi?1.15:1;
  // ordem: pernas e braços de trás, tronco, braços da frente
  const legs=[],arms=[],torso=[],extra=[];
  pose.L.forEach((ln,j)=>{const r=cls.role[j]||'arm';
    if(r==='leg'){const last=ln.length>=3&&dist(ln[ln.length-1],ln[ln.length-2])<15;const body=last?ln.slice(0,-1):ln;
      if(sk){legs.push(pl(body.slice(0,2),11*W,CPAL.skirt));if(body.length>2)legs.push(pl(body.slice(1),6*W,CPAL.skin))}else legs.push(pl(body,8.5*W,CPAL.pants));
      if(last)legs.push(pl(ln.slice(-2),6*W,CPAL.shoe))}
    else if(r==='hips')torso.push(pl(ln,9*W,sk?CPAL.skirt:CPAL.pants));
    else if(r==='torso')torso.push(pl(ln,15*W,CPAL.tee));
    else if(r==='shoulders')torso.push(pl(ln,10*W,CPAL.tee));
    else{const sl=ln.length>=2?[ln[0],lerpP(ln[0],ln[1],.45)]:ln;arms.push(pl(ln,6.5*W,CPAL.skin)+pl(sl,8.5*W,CPAL.tee))}});
  // músculo trabalhado acendendo
  const g=MUS[k],glow=.25+.7*t;let hot='';
  const spot=(p,r)=>{hot+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="#ff3b3b" opacity="${glow.toFixed(2)}" filter="url(#hotb)"/>`};
  const T=cls.torso>=0?(cls.flip?[...pose.L[cls.torso]].reverse():pose.L[cls.torso]):null;
  if(g==='legs'){pose.L.forEach((ln,j)=>{if(cls.role[j]==='leg')spot(lerpP(ln[0],ln[1]||ln[0],.5),4.5)})}
  else if((g==='chest'||g==='back'||g==='core')&&T)spot(lerpP(T[0],T[1],g==='core'?.7:.28),6);
  else if(g==='shoulders'&&T)spot(T[0],5);
  else if(g==='bi'||g==='tri'){pose.L.forEach((ln,j)=>{if(cls.role[j]==='arm'&&ln.length>=2)spot(lerpP(ln[0],ln[1],.55),3.6)})}
  // cabeça: rosto de frente, cabelo cacheado e óculos gatinho
  const [hx,hy]=pose.h,R=chibi?15:9.5,f=R/9.5;
  const curls=[];for(let a=0;a<12;a++){const an=Math.PI*(.95+a*.1);curls.push(`<circle cx="${(hx+Math.cos(an)*R*1.08).toFixed(1)}" cy="${(hy+Math.sin(an)*R*1.02+R*.15).toFixed(1)}" r="${(R*.36).toFixed(1)}" fill="${CPAL.hair}"/>`)}
  [[-1.05,.5],[-1.12,.95],[1.05,.5],[1.12,.95],[-1,1.35],[1,1.35]].forEach(([dx,dy])=>curls.push(`<circle cx="${(hx+dx*R).toFixed(1)}" cy="${(hy+dy*R).toFixed(1)}" r="${(R*.34).toFixed(1)}" fill="${CPAL.hair}"/>`));
  const eyeY=hy+R*.08,ex1=hx-R*.38,ex2=hx+R*.38,ew=R*.3;
  const lens=(x,dir)=>`<path d="M${x-dir*ew*1.25},${eyeY-ew*.55} L${x+dir*ew*1.15},${eyeY-ew*.75} Q${x+dir*ew*1.7},${eyeY-ew*1.2} ${x+dir*ew*1.55},${eyeY-ew*.3} Q${x+dir*ew*1.3},${eyeY+ew*1.2} ${x},${eyeY+ew*1.25} Q${x-dir*ew*1.3},${eyeY+ew*1.2} ${x-dir*ew*1.25},${eyeY-ew*.55}Z" fill="rgba(200,190,255,.2)" stroke="#2a1a10" stroke-width="${(.9*f).toFixed(2)}"/>`;
  const eye=x=>chibi?`<ellipse cx="${x}" cy="${eyeY}" rx="${ew*.62}" ry="${ew*(.85-.35*t)}" fill="#2b1a12"/><circle cx="${x+ew*.22}" cy="${eyeY-ew*.3}" r="${ew*.24}" fill="#fff"/>`:`<path d="M${x-ew*.6},${eyeY+ew*.1} Q${x},${eyeY-ew*.6} ${x+ew*.6},${eyeY+ew*.1}" fill="none" stroke="#2a1810" stroke-width="${(.9*f).toFixed(2)}" stroke-linecap="round"/>`;
  const mouth=t>.6?`<path d="M${hx-R*.2},${hy+R*.55} L${hx+R*.2},${hy+R*.55}" stroke="#7a3b2e" stroke-width="${(.9*f).toFixed(2)}" stroke-linecap="round"/>`:`<path d="M${hx-R*.22},${hy+R*.45} Q${hx},${hy+R*.68} ${hx+R*.22},${hy+R*.45}" fill="none" stroke="#7a3b2e" stroke-width="${(.9*f).toFixed(2)}" stroke-linecap="round"/>`;
  const head=`${curls.join('')}<ellipse cx="${hx}" cy="${hy+R*.12}" rx="${R*.86}" ry="${R*.98}" fill="${CPAL.skin}"${ol?` stroke="${ol}" stroke-width="1"`:''}/>
   <path d="M${hx-R*.9},${hy+R*.05} Q${hx-R*.95},${hy-R*1.25} ${hx},${hy-R*1.2} Q${hx+R*.95},${hy-R*1.25} ${hx+R*.9},${hy+R*.05} Q${hx+R*.7},${hy-R*.6} ${hx},${hy-R*.62} Q${hx-R*.7},${hy-R*.6} ${hx-R*.9},${hy+R*.05}Z" fill="${CPAL.hair}"/>
   ${eye(ex1)}${eye(ex2)}${lens(ex1,-1)}${lens(ex2,1)}<path d="M${ex1+ew*1.2},${eyeY-ew*.3} Q${hx},${eyeY-ew*.75} ${ex2-ew*1.2},${eyeY-ew*.3}" fill="none" stroke="#2a1a10" stroke-width="${(.8*f).toFixed(2)}"/>
   ${chibi?`<ellipse cx="${hx-R*.55}" cy="${hy+R*.45}" rx="${R*.17}" ry="${R*.1}" fill="rgba(235,110,120,.45)"/><ellipse cx="${hx+R*.55}" cy="${hy+R*.45}" rx="${R*.17}" ry="${R*.1}" fill="rgba(235,110,120,.45)"/>`:''}${mouth}`;
  // acessórios (halteres, barra, alças): mistura da posição inicial e final
  const ax=e.a&&e.a.x?`<g class="fl2" opacity="${(1-t).toFixed(2)}">${e.a.x}</g>`:'';const bx=e.b.x?`<g class="fl2" opacity="${(e.a?t:1).toFixed(2)}">${e.b.x}</g>`:'';
  const arr=(e.arr||[]).map(d=>`<path d="${d}" class="arr" opacity=".45"/>`).join('');
  return `<svg class="fig cfig" viewBox="-6 -16 212 170" role="img" aria-label="Desenho: ${e.n}" ${anim?`data-anim="${k}"`:''}><defs><filter id="hotb" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="1.6"/></filter></defs><rect x="-6" y="-16" width="212" height="170" rx="10" fill="#e9f2ed"/>${e.eq||''}${arr}<g>${legs.join('')}${torso.join('')}${arms.join('')}</g><g opacity=".95">${hot}</g>${ax}${bx}<g>${head}</g></svg>`;
}
// Anima só o exercício atual (cerca de 30 quadros por segundo; para quando a tela fica oculta)
let _an=0;const _rm=matchMedia('(prefers-reduced-motion: reduce)');
function animLoop(ms){requestAnimationFrame(animLoop);if(ms-_an<33||document.visibilityState!=='visible')return;_an=ms;
  const el=document.querySelector('svg[data-anim]');if(!el)return;const k=el.getAttribute('data-anim');
  const t=_rm.matches?.6:phase(ms);const tmp=document.createElement('div');tmp.innerHTML=figSVG(k,true,t);el.replaceWith(tmp.firstElementChild)}
function phase(ms){const e=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,T=3000,x=(ms%T)/T;if(x<.33)return e(x/.33);if(x<.43)return 1;if(x<.93)return 1-e((x-.43)/.5);return 0}
requestAnimationFrame(animLoop);
