# Estado do app

Atualizado em 09/12/2026.

## Publicado (main / GitHub Pages)
- Versão do cache (`sw.js`): `treino-v15` — publicada em 09/12/2026 (commit "Publicar treino-v15"; o SHA está no histórico do `main`).
- Endereço: `https://gesielon.github.io/treino-app/` (endereço padrão do GitHub Pages; repositório público e Pages ligado — não abri o endereço para conferir).
- Nesta versão: código em partes (`src/` + `scripts/montar.sh`), app só instalado (saiu o código da versão do Claude; backup por arquivo), `CLAUDE.md`, `docs/`, skills em `.claude/skills/` e testes em `testes/`.
- A versão do app que ficava dentro do Claude foi apagada (05/12/2026), com autorização do usuário.

## Publicado nesta versão (treino-v10)
- Barra de baixo: botões Som, Vibrar e "Ir ao atual" (o botão de som saiu do topo).
- Uma série por vez no cartão, com resumo das feitas e "Desfazer série".
- Falta só um exercício: abre direto, sem painel de escolha.
- Painel dos 3 próximos: botão "↻ Outra opção" vira o cartão para a próxima alternativa (preferido primeiro, depois as mais usadas).
- Rolagem encaixa um quadro por vez (topo, cada exercício, escolha, fim).
- Na escolha, o exercício sugerido mostra "Recomendado" (não "Fazendo agora").
- Fim do descanso: volta sozinho ao exercício já começado (com 1+ série feita).
- Tela baixa: o desenho encolhe para o cartão caber (testado em 360×740 e 375×667).
- No cartão, a troca de aparelho é um botão só: "↻ Trocar" (próxima opção) + "☰" (lista); some depois da 1ª série.
- O cartão ocupa a tela que sobra e o desenho cresce até preencher o espaço livre.
- Saiu o botão "Fazer este agora": marcar a série já define o exercício atual.
- Exercício em andamento: tempo grande numa plaquinha sobre o desenho (desenho na largura toda).
- Corrigido: marcar a série de outro exercício depois de escolher um cartão fazia a tela pular.
- Desenhos: três acabamentos de palito (Palito, Rastro, Silhueta), Palito como padrão, troca no Guia e vale para todos os cartões. Animação só nos desenhos que estão na tela (no máximo 2 por vez), com liga/desliga no Guia e respeito a "reduzir animações" do celular.
- Dois botões pequenos no canto do desenho: modo de execução (filtros) e estilo do desenho.
- Filtros combináveis, valem na academia e em casa: Recomendado, Só máquina, Sem máquina, Sem chão. "Só máquina" e "Sem máquina" não podem ficar juntos (o app desliga um deles). Quando um exercício não tem alternativa no filtro, ele fica como está.
- Nenhum exercício no chão no plano padrão: o abdominal do Treino B virou Abdominal na Polia em Pé (dá para pôr carga).
- Exercícios novos: Abdominal na Polia em Pé, Rosca na Polia Baixa (opção de máquina para bíceps), Flexão na Mesa (em pé) e Elevação de Joelhos na Barra (opções de casa sem chão).
- Troca de exercício na academia: 60 s (era 90 s).
- Botões "+" e "−" ao lado do "Feita", só na última série: "+" faz uma série extra hoje; "−" encerra o exercício com menos séries. O cartão mostra o peso sugerido, o tempo novo do treino e um link para voltar ao plano.
- Depois de 3 treinos com série extra no mesmo exercício, o app pergunta se quer fixar no plano.
- **Meu perfil** (ícone de pessoa no fim da linha das abas, que fica congelada no topo): questionário de personal trainer, 6 perguntas principais em formato de quiz (uma por tela, botões grandes) e 10 para afinar. As respostas definem a meta de séries por semana de cada músculo, tiram exercícios que pioram uma dor e acertam o degrau de carga pela anilha da academia. Nada muda sozinho: a página mostra o que mudaria e só aplica no botão.
- Título numa linha só ("Treino A/B · corpo inteiro · 55 min"), que some ao rolar; as abas e a engrenagem continuam congeladas.
- Todas as 16 perguntas do perfil têm efeito: "até onde leva a série" entra no aviso de falha e na meta; o peso da barra vira a carga inicial da rosca direta; "academia simples" liga o modo sem máquina; "Como fazer" abre sozinho se você pedir.
- Volume indireto: cada série conta meia para o músculo que trabalha junto (supino dá meia para tríceps e ombro; puxada dá meia para bíceps). Com isso, ombros apareciam em 30 séries por semana, tríceps 26 e bíceps 22,5 — o app corta para a faixa.
- Apagar o perfil pede confirmação.
- Telas reorganizadas: o Guia ficou só com evolução e explicações; tudo que você responde, marca ou configura foi para o perfil (peso corporal, proteína do dia, volume da semana, perguntas, desenho dos exercícios, troca por estagnação, horário e lembretes, backup).
- Enquanto o perfil estiver vazio, o app mostra o convite para responder em vez do ajuste de volume, para você não aplicar um ajuste que ele vai refazer depois.
- O alvo de cada músculo nunca fica abaixo do que dá para alcançar: o trabalho indireto do supino e da puxada não sai sem cortar peito e costas, então o app para de insistir quando chega nesse mínimo.
- Desempenho: a escolha do exercício de cada cartão passou a ser guardada até a próxima mudança; desenhar a tela ficou cerca de 8 vezes mais rápido (49 ms → 6 ms no computador de teste).
- Séries de hoje calculadas pelo que falta na semana: o app conta as séries já feitas (segunda a domingo, incluindo o treino de casa) e distribui o que falta pelos dias de treino que restam, sem passar do tempo informado. Músculo que já bateu a meta sai do treino do dia, com explicação, e o app sugere trocar pelo músculo mais atrasado.
- Exercício novo: Rosca Martelo na Polia (mantém o antebraço com o filtro "Só máquina").
- Nenhum exercício repetido no mesmo dia, mesmo depois de filtros e trocas.
- Volume da semana: o app avisa quando um músculo sai da faixa de 10 a 20 séries por semana e oferece o ajuste com o botão "Aplicar no plano" (hoje: ombros 22,5 → 20 e abdômen 7,5 → 10). Quadro com o volume de cada músculo no Guia.

## Publicado nesta versão (treino-v11)
- **Atualização sozinha.** O app compara a versão que está rodando com a do site (2,5 s depois de abrir e ao voltar para o app, no máximo uma vez por minuto) e, se houver versão nova, baixa e recarrega sozinho, em silêncio. Continua abrindo rápido e sem internet.
- **Durante o treino não mexe em nada**: com treino começado (academia ou casa) ou descanso rodando, a atualização espera. Testado: o descanso de 90 s voltou em 86 s depois de atualizar, com as séries e o progresso do dia intactos.
- Faixa "Versão nova do app · Atualizar" acima do cronômetro: só aparece como plano B, se a atualização sozinha não resolver (protege contra ficar recarregando à toa). O "×" dispensa até a próxima abertura.
- Depois de atualizar, um aviso no topo conta o que mudou, com "Entendi" para fechar de vez (texto em `NOVO` no `src/app.js`, uma linha por versão).
- `scripts/montar.sh` passou a gravar a versão do `sw.js` dentro do `index.html`, para o app saber qual versão está rodando.

## Publicado nesta versão (treino-v12)
- **Animação depois de trocar a variação:** o botão "↻ Trocar" refazia o cartão sem religar o observador, e o desenho novo ficava parado até você tocar no botão de estilo. Corrigido.
- **Perguntas "para afinar o ajuste" em sequência:** abrem no mesmo quiz das principais, com "Pergunta X de 10"; ao responder, emendam na próxima sem resposta; "Fechar" para quando quiser e o que já foi respondido fica salvo. Respondidas todas, o app pergunta se quer rever (e aí passa por todas na ordem).
- **Exercício no lugar do que bateu a meta:** quando um músculo fecha a meta da semana, a vaga recebe um exercício do músculo que está mais atrás, com o número de séries que falta para fechar a semana (no máximo 3, respeitando o tempo do treino). Tem desenho animado, histórico próprio de séries e peso, conta no volume da semana e aceita troca de aparelho (as opções passam a ser as do exercício que entrou). Três botões no cartão: **Manter** (volta o exercício antigo com 2 séries), **Remover** (fica um exercício a menos hoje) e **Mover para o fim**. Salvaguardas: nenhum músculo passa de 6 séries no dia (5 em pernas), duas vagas não viram dois exercícios do mesmo músculo, o app não sugere exercício de músculo que já bateu a meta, e a troca escolhida fica de pé o dia todo.
- **Confirmação ao aplicar o plano do perfil:** o botão "Aplicar" some e entra um aviso "✓ Plano aplicado ao seu perfil" com o resumo (3 primeiros exercícios e "e mais N") e um botão "Ver o treino". Mudando qualquer resposta, o botão de aplicar volta.
- **Botões maiores no app todo:** tudo que se toca tem pelo menos 44 px de altura (regra do iPhone e das diretrizes de acessibilidade). Medido em 360, 375 e 400 px: nada estoura a linha e a linha da série continua inteira (peso "142,5" cabe).
- **Aviso da troca em uma linha que abre:** no cartão do substituto o aviso virou uma faixa de uma linha ("↻ Entrou no lugar de …"); tocando nela abre a explicação e os três botões, que ficam na mesma linha. O cartão inteiro cabe na tela de 360 px. O que você deixou aberto continua aberto quando a tela é redesenhada.
- **Etiquetas do cartão numa linha só:** o descanso virou um ícone de relógio com o tempo ("⏱ 90s"), a etiqueta da falha ficou curta ("Falha na última", "Pare 2–3 antes" — a explicação completa continua no toque e em "Como fazer") e a série extra virou "+1". Assim série, descanso e falha ficam na mesma linha até em 360 px.
- **Botão da série virou só um ✓**, sem a palavra "Feita".
- **Cronômetro sem explicação embaixo:** saiu a frase "Terminou uma série? Toque no ✓ dela…"; durante o descanso a linha continua mostrando a próxima série.
- **Botão de trocar o aparelho só com ícone:** ficou "↻" ao lado do "☰" (saíram a palavra "Trocar" e o contador 1/4, que continuam no toque e para o leitor de tela).
## Publicado nesta versão (treino-v13)
- **Cartão do exercício reorganizado para caber na tela.** Os botões saíram das linhas e foram para as laterais do desenho, centralizados e sem ocupar linha: à esquerda ↻ (trocar aparelho), ☰ (lista de opções) e ? (como fazer); à direita o modo de execução e o estilo do desenho.
- **"Como fazer" virou janela flutuante**, aberta pelo "?" ao lado do desenho (antes era um bloco no fim do cartão). Traz as dicas, a regra da falha daquele exercício e o link do vídeo. Saiu a pergunta do perfil "Quer o Como fazer já aberto?" (o perfil foi de 16 para 15 perguntas).
- **Etiquetas do topo abrem janela:** tocar em "3 × 8–12" mostra **Último**, **Manter** e **Meta**, cada um na sua linha; tocar no "−1"/"+1" explica a mudança de hoje e traz o botão de voltar ao plano. Tocar na etiqueta da falha ("Pare 2–3 antes") abre só o motivo da regra de falha daquele exercício. As duas explicações saíram do corpo do cartão.
- **Sugestão de troca mais curta:** no cartão ficam só o aviso e a melhor opção; o "por quê?" abre a janela com o motivo e as outras opções.
- **Linha da série:** saíram o título "Série 1 de 3" e a etiqueta "S1"; o "+" (uma série a mais) passou para a mesma linha do peso, ao lado do ✓; o "−" foi removido (para fazer menos séries, use Desfazer); o "↶ Desfazer" fica na linha das séries feitas, que já existia. Medido em 360, 375, 390, 400 e 430 px: tudo numa linha e o peso "142,5" cabe.
- **A janela fecha** no ×, tocando fora, com Esc, e sozinha depois de você escolher uma ação dentro dela.
- A etiqueta "Fazendo agora" virou **"Fazendo"**.
- Em tela baixa (360×640), com o tempo grande do descanso no canto, a coluna da direita desce para o rodapé do desenho e o tempo fica um pouco menor, para nada encostar.
- **Dicas rápidas ao abrir o app** (uma vez cada, no cartão da vez, num balão sobre o desenho que não cobre botões): 1) "Toque nas etiquetas acima para ver os detalhes"; 2) o que faz cada botão ao lado do desenho. Somem no "Entendi" (tocar numa etiqueta também conta) e não voltam. Ficam guardadas em `S.tut`.


## Publicado nesta versão (treino-v14)
- **Encaixe do cartão corrigido:** no celular, um cartão passava por baixo da barra de baixo (print do usuário, 09/12). A causa provável (não confirmado no aparelho) é uma medida velha da barra, tirada durante a atualização. Agora o app mede de novo as abas, a barra e a altura real da tela a cada desenho da tela, ao voltar para o app, quando a tela muda de tamanho e depois de carregar as fontes; o cartão usa essa altura medida em vez do `100dvh`. Teste novo: com uma medida errada de propósito, nenhum cartão passa por baixo da barra.
- **Dicas no 1º exercício:** antes apareciam no exercício marcado como "Fazendo" (no print, o 7º). Agora aparecem no primeiro da lista que ainda falta.
- **Dicas voltam a cada versão nova do app:** o "visto" fica guardado junto com a versão (`S.tut.v`); mudou a versão, as duas dicas aparecem de novo.
- Nenhuma mudança esperando publicação.


## Publicado nesta versão (treino-v15)
- Tela do treino começa direto no 1º exercício: saíram o cabeçalho "Treino A/B · corpo inteiro · 55 min", o título do treino, o tempo de sessão e o quadro de avisos.
- Janela "Antes de começar · Treino X": todos os avisos (atualização, dia de treino/folga, pesagem, perfil, volume, semana leve, backup, sequência de dias, recados) + "Treino ajustado hoje". Pé fixo com o aquecimento: Iniciar 5 min / Já fiz / Pular.
- Abre sozinha ao entrar no treino enquanto o aquecimento não foi marcado (e quando há recado novo, como depois de finalizar). Depois de marcar ou pular, não volta sozinha.
- Botão "Hoje" na barra de baixo (ícone do pensador enviado pelo usuário, espelhado, contorno com a mesma grossura dos outros ícones da barra + linhas principais) reabre a janela.
- Janela em partes, como um quiz: o que não cabe na tela vai para a parte seguinte (setas › para avançar e ‹ para voltar, "1 de 3" no topo; na 1ª parte não há ‹; na última, no lugar da › ficam os botões do aquecimento). Nenhuma parte rola; o aquecimento vem na última. Ajustes do dia longos se dividem entre partes e, na mesma parte, aparecem num quadro só.
- Ajustes iguais em vários exercícios viram uma linha só ("2 séries hoje (o plano tem 3) em Leg Press, Supino…").
- Ícone do perfil novo (cabeça e ombros em traço, modelo do usuário).
- Legenda do desenho (início/fim/movimento) foi para a janela "?" (Como fazer).
- Barra de baixo: "Faltam 7 · ~26 min" (texto mais curto para caber com 4 botões).
- 3ª dica rápida: ensina o botão Hoje.
- Corrigido o texto "estas 1 série ajudam" → "esta série ajuda".
- Botões da barra de baixo (Ir ao atual, Hoje, Som, Vibrar) só com ícone, sem palavras; ícones um pouco maiores. Som e vibração desligados aparecem com o risco no ícone.
- Cronômetro parado sem a palavra "Cronômetro" (o nome só aparece com o tempo correndo: Descanso, Aquecimento).
- Aba Guia não repete mais os avisos (ficam só na janela do dia).
- 186 testes OK.


## Em ramo (esperando "Autorizo a montagem do aplicativo")
Ramo `ccr-b32a4aa5-6h7v9x`:
- Perfil: a pergunta "Quantos dias por semana" saiu; entrou "Em quais dias você treina e descansa?", uma linha de seg a dom. Cada toque troca o dia: academia → casa → descanso. Padrão: seg a sex academia, sáb casa, dom descanso. Perfil antigo é convertido sozinho (3, 4, 5 ou 6 dias).
- Sugestão do personal embaixo da linha: o dia útil em que a pessoa menos treinou nas últimas 8 semanas (precisa de 3 semanas de uso e um dia que se destaque); sem isso, o dia útil que deixa os blocos de treino mais curtos (quarta, no padrão). Fica marcado em laranja.
- O app se adapta: dias de treino, faltas, "Hoje é dia de treino", meta de séries (número de dias de academia), vezes que A e B rodam na semana (dias de academia ÷ 2), Semana sugerida no Guia e lembrete na agenda seguem a linha da semana.
- No dia de descanso, a janela "Antes de começar" avisa ("Hoje é o seu dia de descanso") e dá para treinar mesmo assim pelo aquecimento. No dia de casa, a janela avisa e tem "Abrir o treino em casa".
- Sem nenhum dia de descanso marcado, a pergunta avisa (mas deixa salvar). No dia de descanso, a janela diz que bike leve ou caminhada estão liberadas.
- 203 testes OK.

## Próximas etapas
- Desenhos mais sofisticados para os exercícios (combinado para depois; ver `plano_proximos.md`).
- Play Store: talvez, no futuro.

## Não confirmado
- Fluidez da animação dos desenhos com vários cartões na tela, em celular de verdade.
- As listas de exercícios a evitar por dor (ombro, joelho, lombar, punho, cotovelo, pescoço) são as recomendações gerais mais comuns; não passaram por um fisioterapeuta.
- O cálculo semanal foi testado com data fixa numa terça-feira; o comportamento em semanas com feriado no meio não foi conferido na prática.
- Se o desenho da Flexão na Mesa fica claro o bastante em tela pequena (foi conferido só em captura).
- Encaixe da rolagem com o dedo em celular de verdade (testado só com roda do mouse no navegador automático).
- Cartão com vários avisos ao mesmo tempo (troca sugerida + último treino + ajuste de carga) em tela baixa pode passar da tela e rolar por dentro.
- Fluidez da rolagem e do desenho animado em celular de verdade (só testado em navegador automático).
- Se a Google Agenda do celular aceita mudar a notificação para "no horário do evento" no lembrete criado pelo link.
- Em celulares bem estreitos (360 px), peso com vírgula e 3 dígitos (ex.: 142,5) pode ficar apertado no campo.

## Passos manuais do usuário
- Depois de cada publicação: abrir o app com internet fora do treino (ele se atualiza sozinho). Vindo da `treino-v10` ou anterior, nesta primeira vez ainda é preciso fechar e abrir de novo.
- Backup a cada 2 semanas (o app lembra): Guia > Backup > Compartilhar backup.
- Lembretes na agenda: criar pelo Guia; apagar na agenda quando desligar (o app não consegue apagar).
