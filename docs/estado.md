# Estado do app

Atualizado em 06/12/2026.

## Publicado (main / GitHub Pages)
- Versão do cache (`sw.js`): `treino-v9` — publicada em 05/12/2026 (commit "Publicar treino-v9"; o SHA está no histórico do `main`).
- Endereço: `https://gesielon.github.io/treino-app/` (endereço padrão do GitHub Pages; repositório público e Pages ligado — não abri o endereço para conferir).
- Nesta versão: código em partes (`src/` + `scripts/montar.sh`), app só instalado (saiu o código da versão do Claude; backup por arquivo), `CLAUDE.md`, `docs/`, skills em `.claude/skills/` e testes em `testes/`.
- A versão do app que ficava dentro do Claude foi apagada (05/12/2026), com autorização do usuário.

## Em ramo (`ccr-b32a4aa5-6h7v9x`, não publicado)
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

## Próximas etapas
- Desenhos mais sofisticados para os exercícios (combinado para depois; ver `plano_proximos.md`).
- Play Store: talvez, no futuro.

## Não confirmado
- Encaixe da rolagem com o dedo em celular de verdade (testado só com roda do mouse no navegador automático).
- Cartão com vários avisos ao mesmo tempo (troca sugerida + último treino + ajuste de carga) em tela baixa pode passar da tela e rolar por dentro.
- Fluidez da rolagem e do desenho animado em celular de verdade (só testado em navegador automático).
- Se a Google Agenda do celular aceita mudar a notificação para "no horário do evento" no lembrete criado pelo link.
- Em celulares bem estreitos (360 px), peso com vírgula e 3 dígitos (ex.: 142,5) pode ficar apertado no campo.

## Passos manuais do usuário
- Depois de cada publicação: abrir o app com internet, fechar e abrir de novo (o celular baixa a versão nova).
- Backup a cada 2 semanas (o app lembra): Guia > Backup > Compartilhar backup.
- Lembretes na agenda: criar pelo Guia; apagar na agenda quando desligar (o app não consegue apagar).
