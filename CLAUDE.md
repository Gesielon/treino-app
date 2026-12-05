# Treino A/B

App de treino de hipertrofia, pessoal, instalável no celular (PWA) e que funciona sem internet. HTML, CSS e JavaScript puros, sem bibliotecas. Publicado pelo GitHub Pages a partir do `main`.

## Regras de trabalho (obrigatórias)
- **Só publicar** (merge/push no `main`) quando o usuário escrever **"Autorizo a montagem do aplicativo"**. Antes disso, trabalhe num ramo e explique o que vai mudar.
- **Dúvidas, adendos e sugestões:** pergunte em forma de quiz, com opções para escolher (o usuário prefere botões a digitar). Não decida no escuro.
- Respostas em pt-BR, curtas. Marque como "não confirmado" o que você não conferiu.
- Toda mudança de tela segue a skill `ux-principles-skill`; regras do treino e do app estão na skill `regras-app-treino` (em `.claude/skills/`).
- Edite as partes em `src/`, nunca o `index.html` direto (ele é gerado).
- Depois de cada versão, atualize `docs/estado.md`. O andamento do app fica **só no repositório**.
- **O usuário trabalha pelo celular** (Claude Code na nuvem). Ele não vê arquivos nem terminal: mostre o resultado visual enviando as capturas de tela (`testes/saida/`) na conversa, e explique em poucas linhas, sem comandos. Rode os testes você mesmo antes de dizer que algo funciona.

## Comandos
- Montar: `scripts/montar.sh` (gera `index.html` a partir de `src/`)
- Montar uma versão para publicar: `scripts/montar.sh --versao` (também sobe a versão do `sw.js`, senão o celular não baixa a atualização)
- Testar: `testes/regressao.sh` (precisa de Python 3 + Playwright; capturas em `testes/saida/`)
- Publicar (só com a frase de autorização): montar com `--versao`, testar, commit, merge no `main`, push.

## Documentos
- `docs/estado.md` — o que está publicado, o que está em ramo, próximas etapas, pendências.
- `docs/decisoes.md` — decisões do usuário que valem sempre (treino, app, processo).
- `docs/arquitetura.md` — arquivos, dados salvos, regras de cálculo, testes, publicação e Play Store.
- `docs/plano_proximos.md` — próximas etapas já combinadas.
