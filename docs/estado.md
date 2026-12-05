# Estado do app

Atualizado em 05/12/2026.

## Publicado (main / GitHub Pages)
- Commit `d150fac` — "Personagem desenhada (Chibi e Flat) com animação no exercício atual".
- Versão do cache (`sw.js`): `treino-v8`.
- Endereço: `https://gesielon.github.io/treino-app/` (endereço padrão do GitHub Pages; repositório público e Pages ligado — não abri o endereço para conferir).

## Em ramo, esperando autorização
Ramo `preparar-claude-code`:
- Código separado em `src/` + `scripts/montar.sh`; `index.html` passa a ser gerado.
- Removido o código da versão que rodava dentro do Claude (salvar histórico na conta Claude e download pelo Claude). O app agora é só o instalado; o backup é por arquivo (menu de compartilhar).
- `CLAUDE.md`, `docs/`, skills em `.claude/skills/`, testes em `testes/`.
- Saiu o `LEIA-ME.txt` (conteúdo útil foi para `docs/arquitetura.md`).
- Ao publicar: rodar `scripts/montar.sh --versao` (vai para `treino-v9`).

## Versão antiga dentro do Claude
A página do app no Claude (com histórico salvo na conta) ficou parada na versão da personagem. O usuário disse que já fez backup e quer o ambiente limpo; a exclusão dessa página depende da confirmação dele.

## Próximas etapas
- Desenhos mais sofisticados para os exercícios (combinado para depois; ver `plano_proximos.md`).
- Play Store: talvez, no futuro.

## Não confirmado
- Fluidez da rolagem e do desenho animado em celular de verdade (só testado em navegador automático).
- Se a Google Agenda do celular aceita mudar a notificação para "no horário do evento" no lembrete criado pelo link.
- Em celulares bem estreitos (360 px), peso com vírgula e 3 dígitos (ex.: 142,5) pode ficar apertado no campo.

## Passos manuais do usuário
- Depois de cada publicação: abrir o app com internet, fechar e abrir de novo (o celular baixa a versão nova).
- Backup a cada 2 semanas (o app lembra): Guia > Backup > Compartilhar backup.
- Lembretes na agenda: criar pelo Guia; apagar na agenda quando desligar (o app não consegue apagar).
