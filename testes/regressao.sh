#!/usr/bin/env bash
# Testes de regressão do app (navegador automático).
# Requisitos: Python 3 com Playwright (pip install playwright && python -m playwright install chromium).
# Saída (capturas de tela): testes/saida/ (fora do git).
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/montar.sh >/dev/null
mkdir -p testes/saida
PORTA=${PORTA:-8765}
python3 -m http.server "$PORTA" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true' EXIT
sleep 1
python3 testes/regressao.py "http://localhost:$PORTA/" testes/saida
