"""Testes de regressão do Treino A/B. Uso: python3 testes/regressao.py URL PASTA_SAIDA"""
import sys
from playwright.sync_api import sync_playwright

URL, OUT = sys.argv[1], sys.argv[2]
falhas = []

def ok(cond, nome):
    print(("OK   " if cond else "FALHA") + " " + nome)
    if not cond:
        falhas.append(nome)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 400, "height": 860})
    m = ctx.new_page()
    erros = []
    m.on("pageerror", lambda e: erros.append(str(e)))
    m.goto(URL)
    m.wait_for_timeout(1200)
    m.evaluate("localStorage.clear()")
    m.reload()
    m.wait_for_timeout(800)

    ok(m.evaluate("document.querySelectorAll('.card').length") >= 7, "treino abre com os exercícios")
    m.evaluate("S.view='A';render()")
    m.click("[data-act=warmok]")
    m.click('#ex-0 button.chk[data-s="0"]')
    m.wait_for_timeout(300)
    ok(m.evaluate("!!S.timer"), "marcar série inicia o descanso")
    for s in (1, 2):
        m.click(f'#ex-0 button.chk[data-s="{s}"]')
    m.wait_for_timeout(500)
    ok(m.evaluate("!!document.getElementById('pickBox')"), "painel dos próximos 3 aparece")
    ok(m.evaluate("(S.exlog.legpress||[]).length") == 1, "exercício gravado no histórico")
    m.click(".pcard.best")
    m.wait_for_timeout(300)
    ok(m.evaluate("!!document.querySelector('svg[data-anim]')"), "exercício atual animado")
    m.screenshot(path=f"{OUT}/treino.png")

    # regra de 1/3: só 3 de 21 séries -> não conta
    m.click("[data-act=finish]")
    m.wait_for_timeout(200)
    ok(m.evaluate("nextGym()") == "A", "menos de 1/3 não conta (repete o treino)")

    # Guia e estilos de desenho em todos os exercícios
    m.click("#tab-G")
    m.wait_for_timeout(200)
    ok(m.evaluate("!!document.getElementById('remBox')"), "Guia abre")
    for st in ("chibi", "flat", "line"):
        n = m.evaluate(f"(()=>{{S.figStyle='{st}';let n=0;Object.keys(EX).forEach(k=>{{if(figSVG(k,false,1).startsWith('<svg'))n++}});return n}})()")
        ok(n == m.evaluate("Object.keys(EX).length"), f"desenhos no estilo {st}")
    m.screenshot(path=f"{OUT}/guia.png", full_page=True)

    # sem internet
    m.evaluate("navigator.serviceWorker.ready.then(()=>1)")
    m.wait_for_timeout(500)
    ctx.set_offline(True)
    m.reload()
    m.wait_for_timeout(800)
    ok(m.evaluate("document.querySelectorAll('.tab').length") >= 4, "abre sem internet")
    ctx.set_offline(False)

    ok(not erros, "sem erros de JavaScript" + ("" if not erros else ": " + "; ".join(erros[:3])))
    b.close()

print("\n" + ("Tudo certo." if not falhas else f"{len(falhas)} falha(s)."))
sys.exit(1 if falhas else 0)
