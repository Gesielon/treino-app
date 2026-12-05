---
name: regras-app-treino
description: Regras do app Treino A/B (PWA de hipertrofia do usuário, repositório Gesielon/treino-app) para mexer no app, no treino, nos desenhos e na publicação.
---

# Regras do app Treino A/B

Use sempre que o pedido for sobre o app de treino (Gesielon/treino-app): treino, exercícios, telas, desenhos, cálculos de carga, alimentação no app ou publicação.

## Processo
- **Publicar só com a frase "Autorizo a montagem do aplicativo".** Antes dela: explique o plano, trabalhe num ramo, não faça merge/push no `main`.
- **Quiz** para dúvidas, adendos e sugestões: perguntas com opções (o usuário prefere botões a digitar), com a opção recomendada primeiro. Não decida no escuro.
- Respostas em pt-BR, curtas. Marque como "não confirmado" o que não foi conferido.
- Registro do andamento **só no repositório**: atualize `docs/estado.md` a cada versão; decisões novas que valem sempre vão para `docs/decisoes.md`.
- Ambiente limpo: nada de arquivo sem necessidade; junte no que já existe.

## Código
- Edite `src/`; o `index.html` é gerado por `scripts/montar.sh`.
- Para publicar: `scripts/montar.sh --versao` (sobe a versão do `sw.js`), `testes/regressao.sh`, commit, merge no `main`, push.
- Telas: siga a skill `ux-principles-skill`. Celular a 400 px de largura, toques grandes, tema claro e escuro.
- Desempenho: rolagem leve; animação só no exercício atual; nada que repinte a tela toda o tempo todo.
- Funciona sem internet: nada de biblioteca ou imagem de fora no app (só as fontes do Google, com alternativa do sistema).

## Treino (resumo; detalhes em `docs/decisoes.md`)
- Hipertrofia, 55 min, segunda a sexta, A/B alternado, corpo inteiro; pernas sem exaustão (caminhada depois).
- Sem trocar de aparelho entre séries; sempre alternativas (com e sem máquina).
- Falha só na última série dos exercícios seguros; pernas/lombar param 2–3 antes.
- Toda mudança de regra de treino: explique o motivo com base em evidência e diga quando é regra prática, não número exato de estudo.

## Desenhos e imagens
- Todo exercício precisa de desenho + "Como fazer" (o usuário não conhece os nomes).
- Estilos atuais: Chibi, Flat moderno e Traço simples, à escolha no Guia; personagem com cabelo cacheado e óculos gatinho; calça padrão, saia opcional.
- Nenhuma foto de pessoa real no app; não copiar personagens de obras existentes; imagens de referência servem só para o estilo.
- Mudança grande de visual: mostrar uma página de amostra antes.

## Nunca no repositório
- Tokens, senhas, dados pessoais (o repositório é público por causa do GitHub Pages).
