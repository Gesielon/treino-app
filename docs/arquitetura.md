# Arquitetura

## Arquivos
- `src/topo.html` — início do documento: metatags, manifesto, ícones.
- `src/corpo.html` — estilos (CSS com tokens de cor e tema escuro) e a estrutura da tela (abas, conteúdo, barra do cronômetro).
- `src/desenhos-base.js` — exercícios (`EX`): nome, busca de vídeo, aparelho, poses inicial/final e dicas; funções de desenho em SVG.
- `src/desenhos-extra.js` — alternativas e exercícios de casa (mesmo formato).
- `src/personagem.js` — desenho do boneco de palito em três acabamentos (Palito, Rastro, Silhueta) a partir das poses; músculo que acende; animação só dos desenhos que estão na tela (IntersectionObserver, no máximo 2 por vez).
- `src/perfil.js` — perguntas do perfil (anamnese), meta semanal por músculo, exercícios a evitar por dor, contagem do que já foi feito na semana e a página "Meu perfil".
- `src/app.js` — treinos, plano do dia, progressão, cronômetro, avisos, Guia, backup.
- `src/fim.html` — registro do service worker.
- `index.html` — **gerado** por `scripts/montar.sh`. Não editar direto.
- `sw.js` — cache para funcionar sem internet; a constante `VERSION` precisa subir a cada publicação.
  Também responde à mensagem `{tipo:'atualizar'}` da página: baixa o `index.html` do site, grava no lugar do antigo e avisa para recarregar.
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` — instalação.

## Dados (localStorage, chave `treino-abcd-v2`, só no celular)
- `prog[dia]` — treino em andamento: séries feitas, pesos, repetições, variação escolhida, ordem feita (`seq`), plano congelado.
- `exlog[exercício]` — histórico por exercício (data, dia, séries, avaliação, `deload`).
- `hist` — treinos finalizados (dia, data).
- `varCount` — contagem de uso de cada alternativa por dia (exercício preferido).
- `order`, `debt` — ordem da última vez e compensação pendente.
- `fix` — séries fixadas pelo usuário por exercício e dia (`"A|elev": 2`); entram como base em `computePlan`.
- `xtra` — quantas vezes seguidas o usuário aumentou as séries de um exercício (para o app perguntar se quer fixar).
- `perfil` — respostas do questionário (nível, objetivo, dias, minutos, lesões, prioridade, idade, sono, rotina, academia, preferência, chão, falha, anilha, barra, dicas).
- `filters` — modo de execução escolhido (`maq`, `livre`, `chao`); `volSnooze` adia o aviso de volume por 30 dias.
- `off`, `bw`, `deload`, `stallReset`, `win`, `wakeAt`, `rem`, `prot`, `lastBackup`, `figStyle`, `anim`, `stallN`, `sound`, `vib`.
- Backup: arquivo JSON com os campos de `SYNC` (em `app.js`).

## Regras principais (em `app.js`)
- `evaluate` — progressão dupla pela 1ª série; muito acima/abaixo da faixa usa Epley (estimativa, limitada a +50%/−30%).
- `computePlan` — ordem (última vez + grande antes do pequeno), compensação (folga até 55 min, depois tira séries de exercícios pequenos), semana leve.
- `rankNext` — 1°/2°/3° próximos.
- `advise` — sugestão de troca (equilíbrio de 7 dias ou estagnação).
- `baseSets`/`setSets`/`finishEx` — séries de base (plano + o que o usuário fixou) e os botões "+" e "−" da última série (1 a 6 séries, nunca abaixo do que já foi feito).
- `metaVol`/`alvoDe`/`tetoDe` (em `perfil.js`) — meta semanal de cada músculo a partir do perfil, com fator por tamanho do músculo e teto pelo que o treino comporta.
- `feitoSemana`/`diasRestam`/`cotaHoje`/`grupoAtrasado` — séries já feitas na semana (inclusive casa e o treino em andamento) e quantas cabem hoje.
- `LESAO`/`EVITA` — exercícios desaconselhados por dor; entram no mesmo filtro dos modos de execução.
- `pisoDe` — mínimo que um músculo alcança sem mexer no treino dos outros; o alvo nunca fica abaixo disso.
- `_xk`/`xkClear` — guarda a escolha de exercício de cada cartão até a próxima mudança de estado (a escolha depende das anteriores, para não repetir no dia).
- `SEC`/`somaVol` — músculos que trabalham junto em cada exercício; cada série vale meia para eles.
- `weekVol`/`volPlan` — séries por músculo na semana (cada treino roda 2,5 vezes em 5 dias úteis) e o ajuste proposto para a faixa de 10 a 20; `volHTML` mostra o quadro no Guia.
- `EQ`/`CHAO`/`allowEx`/`optsOf` — classificação dos exercícios (máquina, peso livre, chão) e os filtros de modo de execução; sem alternativa que passe no filtro, o exercício fica como está.
- `finishCore`/`autoClose` — regra de 1/3 e fechamento automático.
- Feriados nacionais calculados no app (Páscoa); Carnaval e Corpus Christi tratados como folga.

## Testes
`testes/regressao.sh` monta o app, sobe um servidor local e roda `testes/regressao.py` (Playwright): treino, descanso, painel dos próximos, histórico, regra de 1/3, Guia, desenhos nos 3 estilos (Palito, Rastro, Silhueta), botões "+" e "−", volume da semana, filtros de modo de execução, perfil e questionário, planejamento semanal (com data fixa numa terça-feira), atualização de versão (sozinha, bloqueada durante o treino, faixa e aviso do que mudou), animação depois de trocar a variação, quiz das perguntas de ajuste fino, exercício que entra no lugar de quem bateu a meta, confirmação ao aplicar o perfil, funcionamento sem internet e erros de JavaScript.

## Publicação
1. Só com "Autorizo a montagem do aplicativo".
2. `scripts/montar.sh --versao` e `testes/regressao.sh`. O montar grava a versão do `sw.js` dentro do `index.html` (marcador `__VERSAO__` em `src/fim.html`).
3. Commit, merge no `main`, push. O GitHub Pages publica o `main` (pasta raiz). O repositório precisa ficar público (plano grátis).
4. Antes de publicar, acrescente a linha da versão nova em `NOVO` (`src/app.js`): é o aviso "App atualizado" que o usuário vê depois.
5. O celular abre pela cópia guardada (rápido e sem internet). Achando versão mais nova no site, ele baixa e recarrega sozinho — menos durante treino ou descanso em andamento (`treinando()`), quando espera. Se a atualização sozinha não resolver (controle em `sessionStorage['upd-auto']`), aparece a faixa "Versão nova do app · Atualizar" para o usuário decidir.

## Play Store (futuro, não iniciado)
- Gerar o pacote Android (Trusted Web Activity) pelo PWABuilder (pwabuilder.com) ou Bubblewrap, a partir do endereço do GitHub Pages.
- Precisa de conta de desenvolvedor Google Play (taxa única; conferir valor atual) e política de privacidade (o app não envia dados).
