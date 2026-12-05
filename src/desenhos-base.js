const mir=p=>[200-p[0],p[1]];
const pts=a=>a.map(q=>q.join(',')).join(' ');
const D=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-7" y="-1.5" width="14" height="3" class="fl"/><rect x="-9" y="-5.5" width="4.5" height="11" rx="1.5" class="fl"/><rect x="4.5" y="-5.5" width="4.5" height="11" rx="1.5" class="fl"/></g>`;
const C=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" class="fl"/>`;
const R=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="fl"/>`;
const L=(x1,y1,x2,y2,w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="pr" stroke-width="${w}"/>`;
const ER=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="eq"/>`;
const EL=(x1,y1,x2,y2,w=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="eql" stroke-width="${w}"/>`;
const ground=EL(10,143,190,143,2);

// bases
const torsoF=(sy,hy)=>[[[84,sy],[116,sy]],[[100,sy-6],[100,hy]],[[92,hy],[108,hy]]];
const armsF=(sy,e,h)=>[[[84,sy],e,h],[[116,sy],mir(e),mir(h)]];
const legsFS=[[[92,86],[90,113],[89,140]],[[108,86],[110,113],[111,140]]];
const legsFSeat=[[[92,96],[87,108],[87,140]],[[108,96],[113,108],[113,140]]];
const seatF=ER(86,26,28,72)+ER(74,96,52,7)+EL(100,103,100,143,4);
const sideBody=[[[102,46],[97,86]],[[97,86],[100,113],[99,140],[111,140]]];
const sideSeat=ER(56,106,52,6)+ER(58,52,8,54)+EL(82,112,82,143,4);

function P(head,lines,x=''){return {h:head,L:lines,x}}
function A(x1,y1,x2,y2,cx,cy){return cx===undefined?`M${x1} ${y1}L${x2} ${y2}`:`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`}

const EX={
 supino:{n:'Supino Articulado',q:'supino articulado maquina execução',
  eq:ER(56,108,48,6)+EL(66,112,62,40,6)+EL(80,114,80,143,4)+ER(150,10,10,133),
  a:P([70,48],[[[78,104],[72,62]],[[78,104],[108,106],[110,140],[120,140]],[[72,62],[54,72],[80,62]]],L(80,52,80,72,4)),
  b:P([70,48],[[[78,104],[72,62]],[[78,104],[108,106],[110,140],[120,140]],[[72,62],[96,63],[120,62]]],L(120,52,120,72,4)),
  arr:[A(86,84,120,84)],
  t:['Ajuste o banco para a pegada ficar na altura do meio do peito.','Costas e ombros encostados; empurre sem travar os cotovelos.','Volte devagar, em 2 a 3 segundos.']},
 remada:{n:'Remada Sentada',q:'remada sentada polia baixa triangulo execução',
  eq:ER(40,118,60,6)+EL(134,100,134,134,5)+ER(168,60,12,83)+`<circle cx="172" cy="94" r="5" class="eq"/>`,
  a:P([92,63],[[[70,114],[86,76]],[[70,114],[102,98],[128,116],[131,106]],[[86,76],[110,82],[132,86]]],L(132,86,172,94,1.5)+C(132,86,3)),
  b:P([78,60],[[[70,114],[76,74]],[[70,114],[102,98],[128,116],[131,106]],[[76,74],[56,90],[82,94]]],L(82,94,172,94,1.5)+C(82,94,3)),
  arr:[A(126,66,94,66)],
  t:['Peito aberto e coluna reta, sem balançar o tronco.','Puxe levando os cotovelos para trás, rentes ao corpo.','Aperte as costas por 1 segundo no final.']},
 peck:{n:'Peck Deck',q:'peck deck voador execução correta',
  eq:seatF,
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[62,57],[60,38])],R(53,34,8,26)+R(139,34,8,26)),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[90,60],[94,40])],R(87,36,8,26)+R(105,36,8,26)),
  arr:[A(48,28,82,26,64,18),A(152,28,118,26,136,18)],
  t:['Cotovelos na altura dos ombros.','Feche os braços à frente do peito sem bater as alavancas.','Abra devagar até sentir o peito alongar.']},
 desenv:{n:'Desenvolvimento Articulado',q:'desenvolvimento articulado maquina ombro execução',
  eq:seatF,
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[70,72],[72,52])],L(64,52,80,52,4)+L(120,52,136,52,4)),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[78,34],[82,14])],L(74,14,90,14,4)+L(110,14,126,14,4)),
  arr:[A(54,62,54,22),A(146,62,146,22)],
  t:['Costas apoiadas e abdômen firme.','Empurre para cima sem arquear a lombar.','Desça até as mãos ficarem na altura do queixo.']},
 pulley:{n:'Pulley Frente',q:'puxada frente pulley execução correta',
  eq:ER(74,96,52,7)+EL(100,103,100,143,4)+ER(72,100,56,7),
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[70,36],[62,16])],L(46,16,154,16,4)+L(100,16,100,0,1.5)),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[66,74],[70,54])],L(50,54,150,54,4)+L(100,54,100,0,1.5)),
  arr:[A(36,22,36,54),A(164,22,164,54)],
  t:['Pegada um pouco mais larga que os ombros.','Puxe a barra até o alto do peito, com o peito estufado.','Não jogue o corpo para trás; suba controlando.']},
 elev:{n:'Elevação Lateral',q:'elevação lateral halteres execução correta',
  eq:ground,
  a:P([100,28],[...torsoF(44,86),...legsFS,...armsF(44,[82,64],[82,84])],D(82,88)+D(118,88)),
  b:P([100,28],[...torsoF(44,86),...legsFS,...armsF(44,[64,48],[44,50])],D(42,50)+D(158,50)),
  arr:[A(70,96,34,62,40,94),A(130,96,166,62,160,94)],
  t:['Cotovelos levemente dobrados.','Suba os braços até a altura dos ombros, não acima.','Sem balanço: se precisar roubar, a carga está alta.']},
 tricorda:{n:'Tríceps Corda',q:'triceps corda polia execução',
  eq:ER(160,0,12,143)+`<circle cx="160" cy="10" r="5" class="eq"/>`+ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[116,54]]],L(116,54,160,10,1.5)+C(116,54,3)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[104,94]]],L(104,94,160,10,1.5)+C(104,94,3)),
  arr:[A(124,60,114,98,134,82)],
  t:['Cotovelos colados no corpo e parados.','Estique os braços e abra a corda no final.','Volte só até o cotovelo formar 90°.']},
 tripulley:{n:'Tríceps Pulley (barra)',q:'triceps pulley barra execução',
  eq:ER(160,0,12,143)+`<circle cx="160" cy="10" r="5" class="eq"/>`+ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[116,54]]],L(116,54,160,10,1.5)+L(110,54,124,54,4)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[104,94]]],L(104,94,160,10,1.5)+L(98,94,112,94,4)),
  arr:[A(128,60,118,98,138,82)],
  t:['Cotovelos colados no corpo e parados.','Estique os braços completamente.','Volte até o cotovelo formar 90°.']},
 rosca:{n:'Rosca Direta',q:'rosca direta barra execução correta',
  eq:ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[102,92]]],C(103,95,6)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[118,56]]],C(119,55,6)),
  arr:[A(116,98,128,58,138,86)],
  t:['Cotovelos colados ao lado do corpo.','Suba a barra sem balançar o tronco.','Desça até o braço quase esticar.']},
 hack:{n:'Hack (agachamento na máquina)',q:'agachamento hack maquina execução',
  eq:EL(70,14,116,126,8)+EL(96,142,146,134,6),
  a:P([80,32],[[[96,84],[84,46]],[[96,84],[104,111],[112,138],[124,136]],[[84,46],[96,56],[92,44]]]),
  b:P([90,60],[[[106,112],[94,74]],[[106,112],[130,118],[112,138],[124,136]],[[94,74],[106,84],[102,72]]]),
  arr:[A(52,40,72,98)],
  t:['Pés na largura dos ombros, no meio da plataforma.','Desça até a coxa ficar paralela, sem desencostar o quadril.','Joelhos na direção dos pés. Pare 2 a 3 reps antes da falha.']},
 legpress:{n:'Leg Press Inclinado',q:'leg press 45 execução correta',
  eq:EL(36,84,64,126,8)+EL(88,140,158,70,3)+ground,
  a:P([40,77],[[[68,124],[46,90]],[[68,124],[63,98],[89,103]],[[46,90],[56,108],[66,118]]],L(79,93,99,113,6)),
  b:P([40,77],[[[68,124],[46,90]],[[68,124],[80,99],[105,87]],[[46,90],[56,108],[66,118]]],L(95,77,115,97,6)),
  arr:[A(112,120,136,96)],
  t:['Lombar e quadril sempre colados no banco.','Desça até cerca de 90° no joelho, sem a lombar descolar.','Não trave os joelhos ao estender. Pare 2 a 3 reps antes da falha.']},
 extensora:{n:'Cadeira Extensora',q:'cadeira extensora execução correta',
  eq:sideSeat,
  a:P([72,46],[[[78,104],[72,60]],[[72,60],[74,82],[86,102]],[[78,104],[106,104],[108,132],[118,132]]],C(112,137,5)),
  b:P([72,46],[[[78,104],[72,60]],[[72,60],[74,82],[86,102]],[[78,104],[106,104],[134,100],[137,90]]],C(133,106,5)),
  arr:[A(124,142,146,110,150,138)],
  t:['Joelho alinhado com o eixo da máquina; rolo no tornozelo.','Estique a perna e segure 1 segundo em cima.','Desça devagar.']},
 flexora:{n:'Cadeira Flexora',q:'cadeira flexora sentada execução',
  eq:sideSeat+ER(84,92,26,7),
  a:P([72,46],[[[78,104],[72,60]],[[72,60],[74,82],[86,102]],[[78,104],[106,104],[134,102],[138,93]]],C(132,108,5)),
  b:P([72,46],[[[78,104],[72,60]],[[72,60],[74,82],[86,102]],[[78,104],[106,104],[98,130],[108,132]]],C(93,126,5)),
  arr:[A(146,112,108,142,142,140)],
  t:['Rolo logo acima do calcanhar, joelho alinhado com o eixo.','Puxe o mais longe possível, sem levantar o quadril.','Volte devagar.']},
 adutora:{n:'Cadeira Adutora',q:'cadeira adutora execução',
  eq:ER(86,26,28,72)+ER(70,96,60,7)+EL(100,103,100,143,4),
  a:P([100,40],[...torsoF(55,96),...armsF(55,[82,76],[80,94]),[[92,96],[64,106],[58,138]],[[108,96],[136,106],[142,138]]],C(70,108,5)+C(130,108,5)),
  b:P([100,40],[...torsoF(55,96),...armsF(55,[82,76],[80,94]),[[92,96],[91,108],[91,140]],[[108,96],[109,108],[109,140]]],C(97,112,4)+C(103,112,4)),
  arr:[A(46,124,80,124),A(154,124,120,124)],
  t:['Costas apoiadas no encosto.','Feche as pernas sem bater as almofadas.','Abra só até onde for confortável.']},
 abdutora:{n:'Cadeira Abdutora',q:'cadeira abdutora execução',
  eq:ER(86,26,28,72)+ER(70,96,60,7)+EL(100,103,100,143,4),
  a:P([100,40],[...torsoF(55,96),...armsF(55,[82,76],[80,94]),[[92,96],[91,108],[91,140]],[[108,96],[109,108],[109,140]]],C(84,110,5)+C(116,110,5)),
  b:P([100,40],[...torsoF(55,96),...armsF(55,[82,76],[80,94]),[[92,96],[64,106],[58,138]],[[108,96],[136,106],[142,138]]],C(56,104,5)+C(144,104,5)),
  arr:[A(80,128,46,128),A(120,128,154,128)],
  t:['Costas apoiadas, tronco parado.','Abra as pernas com força e segure 1 segundo.','Feche devagar.']},
 pant:{n:'Panturrilha em Pé (máquina)',q:'panturrilha em pé maquina execução',
  eq:ER(104,128,40,15)+ER(152,0,10,128),
  a:P([104,28],[[[102,42],[100,82]],[[100,82],[100,108],[99,133]],[[94,136],[99,133],[114,128]],[[102,42],[110,52],[112,36]]],R(92,33,22,6)),
  b:P([104,16],[[[102,30],[100,70]],[[100,70],[100,96],[100,119]],[[94,122],[100,119],[114,128]],[[102,30],[110,40],[112,24]]],R(92,21,22,6)),
  arr:[A(80,128,80,102)],
  t:['Ponta do pé na borda do degrau, calcanhar livre.','Desça bem o calcanhar e suba o máximo que puder.','Segure 1 segundo em cima, sem quicar.']},
 cavalinho:{n:'Remada Cavalinho',q:'remada cavalinho barra T execução',
  eq:ground+`<circle cx="24" cy="138" r="4" class="eq"/>`,
  a:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[120,86],[120,106]]],L(24,138,126,106,3)+C(106,112,9)+L(120,100,120,112,4)),
  b:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[102,78],[118,90]]],L(24,138,124,88,3)+C(104,96,9)+L(118,84,118,96,4)),
  arr:[A(142,108,142,82)],
  t:['Joelhos dobrados, tronco inclinado uns 45° e coluna reta (não arredonde).','Puxe a barra até a barriga, cotovelos rentes ao corpo.','Se a lombar doer, reduza a carga.']},
 supinc:{n:'Supino Inclinado com Halteres',q:'supino inclinado halteres execução',
  eq:EL(46,78,86,113,8)+EL(84,113,106,113,7)+EL(64,96,60,143,3)+EL(96,113,96,143,3),
  a:P([49,64],[[[82,106],[58,76]],[[82,106],[108,108],[110,140],[120,140]],[[58,76],[54,96],[74,84]]],D(76,82)),
  b:P([49,64],[[[82,106],[58,76]],[[82,106],[108,108],[110,140],[120,140]],[[58,76],[75,63],[91,50]]],D(92,48)),
  arr:[A(96,82,104,54)],
  t:['Banco inclinado em cerca de 30°.','Desça os halteres ao lado do peito, cotovelos a uns 45° do corpo.','Suba aproximando os halteres em cima.']},
 crucinv:{n:'Crucifixo Inverso (Peck Deck invertido)',q:'crucifixo inverso peck deck execução',
  eq:ER(74,96,52,7)+EL(100,103,100,143,4),
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[90,60],[97,62])]),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[64,56],[44,56])]),
  arr:[A(88,46,46,46,68,36),A(112,46,154,46,132,36)],
  t:['Sente de frente para o encosto, com o peito apoiado.','Abra os braços para trás com os cotovelos levemente dobrados.','Carga leve; movimento controlado.']},
 encolh:{n:'Encolhimento com Halteres',q:'encolhimento de ombros halteres execução',
  eq:ground,
  a:P([100,28],[...torsoF(46,86),...legsFS,...armsF(46,[83,67],[83,88])],D(83,92)+D(117,92)),
  b:P([100,27],[...torsoF(38,86),...legsFS,...armsF(38,[83,59],[83,80])],D(83,84)+D(117,84)),
  arr:[A(66,54,66,30),A(134,54,134,30)],
  t:['Braços esticados, halteres ao lado do corpo.','Suba os ombros em direção às orelhas, sem girar.','Segure 1 segundo e desça devagar.']},
 stiff:{n:'Stiff com Halteres',q:'stiff halteres execução correta',
  eq:ground,
  a:P([101,31],[[[100,46],[99,86]],[[99,86],[100,113],[100,140],[112,140]],[[100,46],[101,70],[102,92]]],D(102,96)),
  b:P([128,54],[[[86,86],[118,62]],[[86,86],[96,114],[100,140],[112,140]],[[118,62],[118,84],[118,106]]],D(118,110)),
  arr:[A(112,30,142,58,138,34)],
  t:['Joelhos levemente dobrados e fixos.','Leve o quadril para trás com os halteres rentes às pernas e a coluna reta.','Desça até sentir alongar atrás da coxa e suba contraindo o glúteo.']},
 abd:{n:'Abdominal na Máquina (Remador)',q:'abdominal maquina sentado execução',
  eq:sideSeat,
  a:P([80,48],[[[80,104],[78,62]],[[80,104],[108,106],[110,140],[120,140]],[[78,62],[90,72],[88,56]]],R(82,52,14,7)),
  b:P([108,62],[[[80,104],[100,72]],[[80,104],[108,106],[110,140],[120,140]],[[100,72],[112,84],[110,70]]],R(104,66,14,7)),
  arr:[A(94,40,122,82,122,48)],
  t:['Ajuste o banco e segure as alças.','Enrole o tronco contraindo o abdômen; não puxe com os braços.','Volte devagar.']},
 prancha:{n:'Prancha',q:'prancha abdominal execução correta',
  eq:ground,
  a:null,
  b:P([46,107],[[[58,112],[110,116]],[[110,116],[136,125],[162,138],[166,131]],[[58,112],[58,138],[84,138]]]),
  arr:[],
  t:['Antebraços no chão, cotovelos embaixo dos ombros.','Corpo reto da cabeça aos pés; contraia abdômen e glúteos.','Não deixe o quadril cair nem subir.']},
 facepull:{n:'Face Pull',q:'face pull corda polia execução',
  eq:ER(168,0,12,143)+`<circle cx="168" cy="36" r="4" class="eq"/>`+ground,
  a:P([106,32],[...sideBody,[[102,46],[122,48],[142,46]]],L(142,46,168,36,1.5)+C(142,46,3)),
  b:P([106,32],[...sideBody,[[102,46],[84,40],[108,24]]],L(108,24,168,36,1.5)+C(108,24,3)),
  arr:[A(150,60,114,60)],
  t:['Polia na altura do rosto, com a corda.','Puxe a corda em direção ao rosto, abrindo os cotovelos para fora e para cima.','Carga leve, foco no ombro de trás.']}
};
EX.legpressAlto={...EX.legpress,n:'Leg Press (pés no alto)',
  a:P([40,77],[[[68,124],[46,90]],[[68,124],[58,96],[83,92]],[[46,90],[56,108],[66,118]]],L(73,82,93,102,6)),
  b:P([40,77],[[[68,124],[46,90]],[[68,124],[74,96],[98,80]],[[46,90],[56,108],[66,118]]],L(88,70,108,90,6)),
  t:['Pés na parte de cima da plataforma: trabalha mais glúteo e posterior de coxa.','Lombar e quadril sempre colados no banco.','Não trave os joelhos. Pare 2 a 3 reps antes da falha.']};

function pose(p,cls){
  if(!p) return '';
  let s=`<g class="${cls}">`;
  p.L.forEach(l=>s+=`<polyline points="${pts(l)}" class="limb"/>`);
  s+=`<circle cx="${p.h[0]}" cy="${p.h[1]}" r="9" class="head"/>`+(p.x||'')+'</g>';
  return s;
}
function svg(k){
  const e=EX[k];
  return `<svg class="fig" viewBox="0 0 200 150" role="img" aria-label="Desenho: ${e.n}">${e.eq||''}${pose(e.a,'pa')}${pose(e.b,'pb')}${e.arr.map(d=>`<path d="${d}" class="arr"/>`).join('')}</svg>`;
}

