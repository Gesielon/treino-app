#!/usr/bin/env bash
# Monta o index.html a partir das partes em src/.
# Uso:
#   scripts/montar.sh            monta o index.html
#   scripts/montar.sh --versao   monta e sobe a versão do sw.js (necessário para o celular baixar a atualização)
set -euo pipefail
cd "$(dirname "$0")/.."

{
  cat src/topo.html
  cat src/corpo.html
  echo "<script>"
  cat src/desenhos-base.js src/desenhos-extra.js src/personagem.js src/perfil.js src/app.js
  echo "</script>"
  cat src/fim.html
} > index.html

# Confere se o JavaScript montado não tem erro de sintaxe (precisa do Node).
if command -v node >/dev/null 2>&1; then
  node -e "const h=require('fs').readFileSync('index.html','utf8');const a=h.indexOf('<script>\n')+9,b=h.indexOf('</script>',a);new Function(h.slice(a,b));"
fi

if [[ "${1:-}" == "--versao" ]]; then
  atual=$(grep -o "treino-v[0-9]*" sw.js | head -1 | sed 's/treino-v//')
  nova=$((atual + 1))
  sed -i.bak "s/treino-v${atual}/treino-v${nova}/" sw.js && rm -f sw.js.bak
  echo "Versão do sw.js: treino-v${atual} -> treino-v${nova}"
fi
echo "index.html montado ($(wc -c < index.html) bytes)"
