// ---- novos desenhos (alternativas e treino em casa) ----
const flatBench=ER(36,104,104,6)+EL(46,110,46,143,3)+EL(130,110,130,143,3)+ground;
const lyingBody=[[[58,98],[112,100]],[[112,100],[140,96],[146,140]]];
const seatSide=ER(56,106,52,6)+ER(58,52,8,54)+EL(82,112,82,143,4)+ground;

Object.assign(EX,{
 goblet:{n:'Agachamento Goblet (com halter)',q:'agachamento goblet halter execução',eq:ground,
  a:P([100,28],[[[100,42],[98,84]],[[98,84],[100,112],[99,140],[111,140]],[[100,46],[108,64],[110,54]]],D(113,56,90)),
  b:P([102,57],[[[98,70],[82,108]],[[82,108],[110,110],[100,140],[112,140]],[[98,72],[110,88],[112,76]]],D(115,78,90)),
  arr:[A(150,40,150,84)],
  t:['Segure um halter em pé, colado ao peito.','Desça sentando para trás, com o peito aberto, até a coxa ficar paralela ao chão.','Joelhos na direção dos pés; suba empurrando o chão.']},
 supHal:{n:'Supino Reto com Halteres',q:'supino reto halteres execução',eq:flatBench,
  a:P([46,96],[...lyingBody,[[62,98],[72,110],[72,88]]],D(72,86)),
  b:P([46,96],[...lyingBody,[[62,98],[63,78],[64,58]]],D(64,56)),
  arr:[A(92,86,92,58)],
  t:['Deitado no banco reto, pés firmes no chão.','Desça os halteres até a linha do peito, cotovelos a uns 45° do corpo.','Suba aproximando os halteres em cima.']},
 flexao:{n:'Flexão de Braço',q:'flexão de braço execução correta',eq:ground,
  a:P([150,90],[[[138,98],[90,118],[40,138]],[[138,98],[139,119],[140,140]]]),
  b:P([152,116],[[[140,124],[90,131],[40,138]],[[140,124],[124,114],[140,140]]]),
  arr:[A(172,96,172,126)],
  t:['Mãos um pouco mais abertas que os ombros; corpo reto da cabeça aos pés.','Desça o peito até perto do chão e empurre de volta.','Não completou 8? Apoie os joelhos no chão.']},
 cruciHal:{n:'Crucifixo com Halteres (visto de cima)',q:'crucifixo reto halteres execução',eq:ER(86,22,28,112),
  a:P([100,32],[[[84,46],[116,46]],[[100,40],[100,94]],[[100,94],[92,132]],[[100,94],[108,132]],[[84,46],[62,52],[40,58]],[[116,46],[138,52],[160,58]]],D(38,60,90)+D(162,60,90)),
  b:P([100,32],[[[84,46],[116,46]],[[100,40],[100,94]],[[100,94],[92,132]],[[100,94],[108,132]],[[84,46],[90,52],[96,56]],[[116,46],[110,52],[104,56]]],D(96,60,90)+D(104,60,90)),
  arr:[A(36,80,84,72,58,92),A(164,80,116,72,142,92)],
  t:['Deitado no banco reto, braços abertos como num abraço, cotovelos levemente dobrados.','Feche os braços em arco até os halteres se encontrarem acima do peito.','Abra devagar até sentir o peito alongar. Carga mais leve que no supino.']},
 serrote:{n:'Remada Unilateral com Halter (Serrote)',q:'remada serrote halter execução',eq:ER(40,92,96,6)+EL(50,98,50,143,3)+EL(126,98,126,143,3)+ground,
  a:P([138,58],[[[84,70],[126,64]],[[84,70],[76,106],[70,140],[80,140]],[[84,70],[98,90],[70,90]],[[124,66],[128,90]],[[120,66],[118,88],[118,106]]],D(118,110,90)),
  b:P([138,58],[[[84,70],[126,64]],[[84,70],[76,106],[70,140],[80,140]],[[84,70],[98,90],[70,90]],[[124,66],[128,90]],[[120,66],[104,52],[110,72]]],D(110,74,90)),
  arr:[A(156,110,156,74)],
  t:['Um joelho e uma mão apoiados no banco, costas retas.','Puxe o halter em direção ao quadril, cotovelo rente ao corpo.','Faça todas as repetições de um lado e depois troque.']},
 remCurvHal:{n:'Remada Curvada com Halteres',q:'remada curvada halteres execução',eq:ground,
  a:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[120,86],[120,106]]],D(120,110,90)),
  b:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[102,78],[118,90]]],D(118,92,90)),
  arr:[A(142,108,142,82)],
  t:['Joelhos dobrados, tronco inclinado e coluna reta.','Puxe os halteres até a barriga, cotovelos rentes ao corpo.','Desça controlando.']},
 desenvHal:{n:'Desenvolvimento com Halteres (sentado)',q:'desenvolvimento halteres sentado execução',eq:seatF,
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[70,72],[72,52])],D(72,50)+D(128,50)),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[78,34],[82,14])],D(82,12)+D(118,12)),
  arr:[A(54,62,54,22),A(146,62,146,22)],
  t:['Sentado no banco com encosto, halteres na altura das orelhas.','Empurre para cima sem arquear a lombar.','Desça até as mãos ficarem na altura do queixo.']},
 elevCabo:{n:'Elevação Lateral no Cabo',q:'elevação lateral no cabo polia baixa execução',eq:ER(168,20,10,123)+`<circle cx="170" cy="132" r="4" class="eq"/>`+ground,
  a:P([100,28],[...torsoF(44,86),...legsFS,[[84,44],[92,70],[104,90]],[[116,44],[120,64],[122,84]]],L(104,90,170,132,1.5)+C(104,90,3)),
  b:P([100,28],[...torsoF(44,86),...legsFS,[[84,44],[64,48],[44,50]],[[116,44],[120,64],[122,84]]],L(44,50,170,132,1.5)+C(44,50,3)),
  arr:[A(90,104,36,62,48,100)],
  t:['Fique de lado para a polia baixa e pegue o cabo com a mão do lado oposto.','Suba o braço para o lado até a altura do ombro.','Faça um lado, depois o outro. Carga leve.']},
 afundo:{n:'Afundo (Avanço) com Halteres',q:'afundo avanço halteres execução',eq:ground,
  a:P([100,28],[[[100,42],[98,84]],[[98,84],[100,112],[99,140],[110,140]],[[98,84],[94,112],[90,140],[101,140]],[[100,46],[99,66],[98,86]]],D(98,90,90)),
  b:P([99,44],[[[98,58],[96,100]],[[96,100],[124,104],[124,140],[134,140]],[[96,100],[76,130],[56,134],[50,140]],[[98,62],[97,82],[96,102]]],D(96,106,90)),
  arr:[A(160,40,160,72)],
  t:['Dê um passo largo à frente.','Desça até o joelho de trás quase tocar o chão; o joelho da frente fica acima do pé.','Faça todas as reps de uma perna e depois troque. Em casa, faça sem peso.']},
 triFrances:{n:'Tríceps Francês com Halter (sentado)',q:'triceps frances halter sentado execução',eq:seatSide,
  a:P([76,46],[[[78,104],[74,60]],[[78,104],[106,104],[108,140],[118,140]],[[76,62],[80,36],[62,48]]],D(60,50,90)),
  b:P([76,46],[[[78,104],[74,60]],[[78,104],[106,104],[108,140],[118,140]],[[76,62],[80,36],[84,12]]],D(84,10)),
  arr:[A(52,40,96,12,60,4)],
  t:['Sentado com encosto, segure um halter com as duas mãos atrás da cabeça.','Estique os braços para cima mantendo os cotovelos apontados para frente.','Desça devagar atrás da cabeça.']},
 triTesta:{n:'Tríceps Testa com Halteres',q:'triceps testa halteres execução',eq:flatBench,
  a:P([46,96],[...lyingBody,[[62,98],[64,72],[48,82]]],D(46,84,90)),
  b:P([46,96],[...lyingBody,[[62,98],[64,72],[66,48]]],D(66,46,90)),
  arr:[A(34,74,80,44,40,40)],
  t:['Deitado no banco, braços esticados para cima.','Dobre só os cotovelos, levando os halteres para perto da testa.','Estique de volta sem mexer os ombros.']},
 roscaHal:{n:'Rosca com Halteres',q:'rosca direta halteres execução',eq:ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[102,92]]],D(103,96)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[118,56]]],D(119,54)),
  arr:[A(116,98,128,58,138,86)],
  t:['Um halter em cada mão, cotovelos colados ao corpo.','Suba girando a palma para cima, sem balançar o tronco.','Pode alternar os braços ou subir os dois juntos.']},
 martelo:{n:'Rosca Martelo',q:'rosca martelo halteres execução',eq:ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[102,92]]],D(103,96,90)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[118,56]]],D(119,54,90)),
  arr:[A(116,98,128,58,138,86)],
  t:['Halteres com as palmas viradas uma para a outra, como quem segura um martelo.','Cotovelos colados ao corpo; suba sem balançar.','Desça até o braço quase esticar.']},
 pantDegrau:{n:'Panturrilha no Degrau com Halter',q:'panturrilha em pé degrau halter execução',eq:ER(96,128,44,15)+ER(160,0,10,143),
  a:P([104,28],[[[102,42],[100,82]],[[100,82],[100,108],[99,133]],[[94,136],[99,133],[114,128]],[[102,42],[130,52],[160,56]],[[100,46],[98,66],[96,86]]],D(96,90,90)),
  b:P([104,16],[[[102,30],[100,70]],[[100,70],[100,96],[100,119]],[[94,122],[100,119],[114,128]],[[102,30],[130,42],[160,46]],[[100,34],[98,54],[96,74]]],D(96,78,90)),
  arr:[A(80,128,80,102)],
  t:['Ponta do pé num degrau ou anilha, calcanhar livre; apoie uma mão na parede.','Segure um halter na outra mão.','Desça bem o calcanhar e suba o máximo, sem quicar.']},
 abdChao:{n:'Abdominal no Chão',q:'abdominal crunch chão execução',eq:ground,
  a:P([40,126],[[[52,134],[100,136]],[[100,136],[122,108],[140,138],[150,140]],[[52,134],[60,124],[48,122]]]),
  b:P([56,102],[[[66,112],[100,136]],[[100,136],[122,108],[140,138],[150,140]],[[66,112],[74,104],[62,98]]]),
  arr:[A(30,112,50,86,30,94)],
  t:['Deitado, joelhos dobrados, mãos atrás da cabeça sem puxar o pescoço.','Suba só os ombros, enrolando o tronco e contraindo o abdômen.','Desça devagar.']},
 ponte:{n:'Ponte de Glúteo',q:'ponte de glúteo elevação pélvica chão execução',eq:ground,
  a:P([40,126],[[[52,134],[96,136]],[[96,136],[124,106],[136,138],[146,140]],[[52,134],[90,140]]]),
  b:P([40,126],[[[52,134],[96,110]],[[96,110],[126,100],[136,138],[146,140]],[[52,134],[90,140]]]),
  arr:[A(76,140,76,112)],
  t:['Deitado, joelhos dobrados, pés no chão perto do bumbum.','Suba o quadril apertando o glúteo até o corpo formar uma linha reta.','Segure 1 segundo em cima e desça devagar.']},
 agachLivre:{n:'Agachamento Livre (sem peso)',q:'agachamento livre peso do corpo execução',eq:ground,
  a:P([100,28],[[[100,42],[98,84]],[[98,84],[100,112],[99,140],[111,140]],[[100,46],[114,48],[128,48]]]),
  b:P([102,57],[[[98,70],[82,108]],[[82,108],[110,110],[100,140],[112,140]],[[98,72],[114,72],[130,72]]]),
  arr:[A(150,40,150,84)],
  t:['Pés na largura dos ombros, braços à frente para equilibrar.','Desça sentando para trás até a coxa ficar paralela ao chão.','Suba empurrando o chão. Ficou fácil? Faça devagar (3 segundos para descer).']},
 remMochila:{n:'Remada com Mochila',q:'remada curvada com mochila em casa',eq:ground,
  a:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[120,86],[120,106]]],R(112,104,16,20)),
  b:P([128,56],[[[90,92],[118,64]],[[90,92],[106,116],[100,140],[112,140]],[[118,64],[102,78],[118,90]]],R(110,88,16,20)),
  arr:[A(146,112,146,84)],
  t:['Coloque livros ou garrafas de água numa mochila.','Tronco inclinado, costas retas; puxe a mochila até a barriga.','Aperte as costas em cima e desça devagar.']}
});
EX.roscaAlt={...EX.roscaHal,n:'Rosca Alternada (halteres)',q:'rosca alternada halteres execução',
  t:['Um halter em cada mão, cotovelos colados ao corpo.','Suba um braço de cada vez, girando a palma para cima.','Sem balançar o tronco.']};
EX.rosca.n='Rosca Direta (barra)';
EX.adutora.n='Cadeira Adutora';

// ---- variações extras ----
EX.pulleySup={...EX.pulley,n:'Puxada com Pegada Supinada',q:'puxada frente pegada supinada execução',
  t:['Segure a barra com as palmas viradas para você, mãos na largura dos ombros.','Puxe até o alto do peito, levando os cotovelos para baixo e para trás.','Trabalha as costas e um pouco mais o bíceps. Suba controlando.']};
EX.arnold={...EX.desenvHal,n:'Desenvolvimento Arnold',q:'desenvolvimento arnold halteres execução',
  t:['Sentado, halteres na frente do rosto com as palmas viradas para você.','Ao subir, gire as mãos até as palmas ficarem para a frente.','Desça fazendo o caminho inverso. Use menos carga que no desenvolvimento comum.']};
EX.elevSent={...EX.elev,n:'Elevação Lateral Sentado',q:'elevação lateral sentado halteres execução',eq:seatF,
  a:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[82,74],[82,92])],D(82,96)+D(118,96)),
  b:P([100,40],[...torsoF(55,96),...legsFSeat,...armsF(55,[64,58],[44,60])],D(42,60)+D(158,60)),
  arr:[A(70,104,34,70,40,102),A(130,104,166,70,160,102)],
  t:['Sentado, costas retas, halteres ao lado do corpo.','Suba os braços para os lados até a altura dos ombros.','Sentado fica mais difícil roubar no balanço. Carga leve.']};
EX.crucInvHal={n:'Crucifixo Inverso com Halteres',q:'crucifixo inverso halteres inclinado execução',eq:ground,
  // visto de frente, com o tronco inclinado (por isso a cabeça baixa e o tronco curto)
  a:P([100,66],[[[84,62],[116,62]],[[100,62],[100,92]],[[92,92],[108,92]],[[92,92],[84,116],[88,140]],[[108,92],[116,116],[112,140]],[[84,62],[86,82],[88,102]],[[116,62],[114,82],[112,102]]],D(88,106,90)+D(112,106,90)),
  b:P([100,66],[[[84,62],[116,62]],[[100,62],[100,92]],[[92,92],[108,92]],[[92,92],[84,116],[88,140]],[[108,92],[116,116],[112,140]],[[84,62],[64,62],[44,64]],[[116,62],[136,62],[156,64]]],D(42,66,90)+D(158,66,90)),
  arr:[A(78,112,38,76,46,108),A(122,112,162,76,154,108)],
  t:['Tronco inclinado para a frente, costas retas, um halter em cada mão (desenho visto de frente).','Abra os braços para os lados, cotovelos levemente dobrados, até a altura dos ombros.','Carga bem leve; foco no ombro de trás.']};
EX.elevPerna={n:'Elevação de Pernas (deitado)',q:'elevação de pernas deitado abdominal execução',eq:ground,
  a:P([40,126],[[[52,134],[100,136]],[[100,136],[140,134],[178,134]],[[52,134],[90,140]]]),
  b:P([40,126],[[[52,134],[100,136]],[[100,136],[110,100],[112,62]],[[52,134],[90,140]]]),
  arr:[A(170,120,124,58,164,70)],
  t:['Deitado, mãos ao lado do corpo ou embaixo do quadril.','Suba as pernas esticadas até apontarem para o teto, sem dar impulso.','Desça devagar sem encostar no chão. Lombar sempre apoiada.']};

// ---- supino na máquina, abdominal na polia, barra fixa ----
EX.supMaq={n:'Supino Reto na Máquina (deitado)',q:'supino reto maquina deitado execução',
  eq:flatBench+EL(66,30,66,104,3)+EL(54,30,78,30,3),
  a:P([46,96],[...lyingBody,[[62,98],[72,110],[72,86]]],L(64,86,80,86,4)),
  b:P([46,96],[...lyingBody,[[62,98],[63,78],[64,58]]],L(56,58,72,58,4)),
  arr:[A(92,86,92,58)],
  t:['Deitado no banco da máquina, pegadas na altura do meio do peito.','Empurre até quase esticar os braços, sem travar os cotovelos.','Desça controlando em 2 a 3 segundos. Por ser guiada, dá para usar carga alta com segurança.']};
EX.abCabo={n:'Abdominal na Polia (ajoelhado)',q:'abdominal na polia alta ajoelhado corda execução',
  eq:ER(164,0,10,143)+`<circle cx="168" cy="14" r="5" class="eq"/>`+ground,
  a:P([72,62],[[[100,104],[80,72]],[[100,104],[100,140],[130,140]],[[80,72],[70,80],[74,64]]],L(74,64,168,14,1.5)+C(74,64,3)),
  b:P([62,110],[[[100,104],[74,98]],[[100,104],[100,140],[130,140]],[[74,98],[78,110],[70,100]]],L(70,100,168,14,1.5)+C(70,100,3)),
  arr:[A(56,56,46,112,36,82)],
  t:['Ajoelhado de frente para a polia alta, segure a corda ao lado da cabeça.','Enrole o tronco levando os cotovelos em direção às coxas; o quadril fica parado.','Volte devagar. Aqui dá para colocar carga, então o abdômen progride como os outros músculos.']};
// Abdominal na polia em pé: mesma carga do ajoelhado, sem precisar ir ao chão.
EX.abCaboPe={n:'Abdominal na Polia em Pé',q:'abdominal na polia alta em pé corda execução',
  eq:ER(164,0,10,143)+`<circle cx="168" cy="14" r="5" class="eq"/>`+ground,
  a:P([100,46],[[[100,100],[100,58]],[[100,100],[99,120],[98,140]],[[108,100],[107,120],[106,140]],[[100,58],[92,70],[98,58]]],L(98,58,168,14,1.5)+C(98,58,3)),
  b:P([84,66],[[[100,100],[82,78]],[[100,100],[99,120],[98,140]],[[108,100],[107,120],[106,140]],[[82,78],[76,90],[84,80]]],L(84,80,168,14,1.5)+C(84,80,3)),
  arr:[A(70,58,66,96,60,76)],
  t:['Em pé de costas para a polia alta, segure a corda ao lado da cabeça.','Enrole o tronco para a frente levando os cotovelos para as coxas; o quadril fica parado.','Volte devagar. Dá para pôr carga, então o abdômen progride como os outros músculos.']};
EX.abd={...EX.abd,n:'Abdominal Remador (máquina, sem carga)'};
const doorEq=ER(36,0,8,143)+ER(156,0,8,143)+EL(36,16,164,16,4)+ground;
const hang=(y)=>[[[84,y+44],[116,y+44]],[[100,y+38],[100,y+84]],[[92,y+84],[108,y+84]],[[92,y+84],[88,y+106],[96,y+120]],[[108,y+84],[112,y+106],[104,y+120]]];
EX.barraFixa={n:'Barra Fixa (na porta)',q:'barra fixa pull up iniciante execução',eq:doorEq,
  a:P([100,48],[...hang(16),[[84,60],[80,38],[84,16]],[[116,60],[120,38],[116,16]]]),
  b:P([100,6],[...hang(-18),[[84,26],[70,34],[84,16]],[[116,26],[130,34],[116,16]]]),
  arr:[A(146,96,146,40)],
  t:['Mãos um pouco mais abertas que os ombros, palmas para a frente.','Puxe até o queixo passar da barra, levando os cotovelos para baixo; desça até quase esticar os braços.','Antes de usar, confira o peso máximo que a sua barra aguenta e se ela está bem presa no batente.'],
  easy:'Negativa na Barra'};
// Bíceps na polia: a opção de máquina para quem escolhe "só máquina".
EX.roscaPolia={n:'Rosca na Polia Baixa',q:'rosca direta polia baixa execução',
  eq:ER(164,0,10,143)+`<circle cx="168" cy="126" r="5" class="eq"/>`+ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[102,92]]],L(103,95,168,126,1.5)+C(103,95,4)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[118,56]]],L(119,55,168,126,1.5)+C(119,55,4)),
  arr:[A(116,98,128,58,138,86)],
  t:['Em pé de frente para a polia baixa, barra ou corda nas mãos, cotovelos colados ao corpo.','Suba até perto dos ombros e desça devagar, sem balançar o tronco.','Na polia o músculo fica sob tensão o tempo todo, inclusive na descida.']};
// Martelo na polia: mantém o antebraço quando o filtro "Só máquina" está ligado.
EX.marteloPolia={n:'Rosca Martelo na Polia (corda)',q:'rosca martelo corda polia baixa execução',
  eq:ER(164,0,10,143)+`<circle cx="168" cy="126" r="5" class="eq"/>`+ground,
  a:P([106,32],[...sideBody,[[102,46],[100,70],[102,92]]],L(103,95,168,126,1.5)+R(100,90,6,10)),
  b:P([106,32],[...sideBody,[[102,46],[100,70],[118,56]]],L(119,55,168,126,1.5)+R(116,50,6,10)),
  arr:[A(116,98,128,58,138,86)],
  t:['Em pé de frente para a polia baixa, corda nas mãos, palmas viradas uma para a outra.','Suba sem girar os punhos e desça devagar, cotovelos colados ao corpo.','A pegada neutra pega o antebraço junto com o bíceps, igual à rosca martelo com halteres.']};
// ---- opções em pé, para quem não quer exercício no chão ----
const mesaEq=ER(16,64,76,5)+ER(20,69,5,74)+ER(82,69,5,74)+ground;
EX.flexaoMesa={n:'Flexão na Mesa (em pé)',q:'flexão inclinada na mesa execução',eq:mesaEq,
  a:P([54,66],[[[64,76],[108,114]],[[108,114],[126,127],[144,140]],[[64,76],[52,70],[42,64]]],''),
  b:P([42,70],[[[53,80],[102,118]],[[102,118],[123,129],[144,140]],[[53,80],[46,62],[42,64]]],''),
  arr:[A(30,70,30,96)],
  t:['Mãos na beirada de uma mesa firme, um pouco mais abertas que os ombros; corpo reto da cabeça aos pés, em pé e inclinado.','Desça o peito até perto da mesa e empurre de volta.','Quanto mais alto o apoio, mais fácil. Ficou fácil demais? Use algo mais baixo (um banco).'],
  easy:'apoio mais alto'};
EX.joelhoBarra={n:'Elevação de Joelhos na Barra',q:'elevação de joelhos barra fixa abdominal execução',eq:doorEq,
  a:P([100,48],[...hang(16),[[84,60],[80,38],[84,16]],[[116,60],[120,38],[116,16]]]),
  b:P([100,48],[[[84,60],[116,60]],[[100,54],[100,100]],[[92,100],[108,100]],[[92,100],[84,84],[94,74]],[[108,100],[116,84],[106,74]],[[84,60],[80,38],[84,16]],[[116,60],[120,38],[116,16]]]),
  arr:[A(140,120,140,80)],
  t:['Pendurado na barra da porta, braços esticados, corpo parado.','Suba os joelhos até a altura do quadril, enrolando a bacia; desça devagar, sem balançar.','Confira o peso máximo que a sua barra aguenta. Ficou fácil? Suba os joelhos mais alto e desça em 3 segundos.']};
EX.barraSup={...EX.barraFixa,n:'Barra Fixa Supinada',q:'barra fixa supinada chin up execução',
  t:['Palmas viradas para você, mãos na largura dos ombros.','Puxe até o queixo passar da barra. Costuma ser um pouco mais fácil e trabalha mais o bíceps.','Confira o peso máximo que a sua barra aguenta.'],easy:'Negativa na Barra'};
EX.barraNeg={...EX.barraFixa,n:'Negativa na Barra',q:'barra fixa negativa excêntrica iniciante',
  arr:[A(146,40,146,96)],
  t:['Suba com um pulo ou apoiado numa cadeira até o queixo passar da barra.','Desça devagar, contando 3 a 5 segundos, até esticar os braços.','É o caminho para conseguir fazer a barra completa. Conte cada descida como 1 repetição.']};
EX.flexao.easy='Flexão com Joelhos (apoie os joelhos no chão)';
