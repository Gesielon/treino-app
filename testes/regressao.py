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
    try:
        b = p.chromium.launch()
    except Exception:  # nuvem do Claude Code: navegador já instalado
        b = p.chromium.launch(executable_path="/opt/pw-browsers/chromium-1243/chrome-linux64/chrome")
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
    ok(m.evaluate("document.querySelectorAll('#ex-0 .row').length") == 1, "uma série por vez")
    for s in (1, 2):
        m.click(f'#ex-0 button.chk[data-s="{s}"]')
    m.wait_for_timeout(500)
    ok(m.evaluate("!!document.getElementById('pickBox')"), "painel dos próximos 3 aparece")
    ok(m.evaluate("!!document.querySelector('.card .badge.ok')&&!document.querySelector('.badge.now')"), "recomendado não aparece como 'fazendo agora'")
    ok(m.evaluate("(S.exlog.legpress||[]).length") == 1, "exercício gravado no histórico")
    i = m.evaluate("+document.querySelector('.pcard.best .flip').dataset.i")
    antes = m.evaluate(f"exKey(dayById('A'),{i})")
    m.click(".pcard.best .flip")
    m.wait_for_timeout(300)
    ok(m.evaluate(f"exKey(dayById('A'),{i})") != antes, "virar o cartão mostra outra opção")
    m.click(".pcard.best .pmain")
    m.wait_for_timeout(300)
    # escolheu um, mas fez a série de outro: a tela não pode pular
    outro = m.evaluate(f"planOf(dayById('A')).order.filter(x=>x!==0&&x!=={i}).pop()")
    m.evaluate(f"document.getElementById('ex-{outro}').scrollIntoView()")
    m.wait_for_timeout(400)
    m.click(f"#ex-{outro} button.chk")
    m.wait_for_timeout(500)
    ok(abs(m.evaluate(f"document.getElementById('ex-{outro}').getBoundingClientRect().top-document.getElementById('tabs').getBoundingClientRect().bottom")) < 8, "não pula para outro cartão ao marcar série")
    m.evaluate(f"(()=>{{const d=dayById('A'),p=P_('A');p.sets[{outro}]=0;p.cur={i};render()}})()")
    m.click("#bSound"); m.click("#bVib")
    ok(m.evaluate("S.sound===false&&S.vib===false"), "liga/desliga som e vibração na barra")
    m.click("#bSound"); m.click("#bVib")
    m.evaluate("scrollTo(0,0)")
    m.wait_for_timeout(300)
    m.click("#bGo")
    m.wait_for_timeout(900)
    ok(abs(m.evaluate(f"document.getElementById('ex-{i}').getBoundingClientRect().top-document.getElementById('tabs').getBoundingClientRect().bottom")) < 8, "botão leva ao exercício atual")
    ok(m.evaluate("!!document.querySelector('svg[data-anim]')"), "exercício atual animado")
    m.screenshot(path=f"{OUT}/treino.png")

    # troca no cartão: botão e lista
    j = m.evaluate("planOf(dayById('A')).order.slice(-1)[0]")
    antes = m.evaluate(f"exKey(dayById('A'),{j})")
    m.evaluate(f"document.querySelector('#ex-{j} .flipc').click()")
    ok(m.evaluate(f"exKey(dayById('A'),{j})") != antes, "botão de troca no cartão")
    m.evaluate(f"(()=>{{const s=document.querySelector('#ex-{j} select');s.value='{antes}';s.dispatchEvent(new Event('change',{{bubbles:true}}))}})()")
    m.wait_for_timeout(100)
    ok(m.evaluate(f"exKey(dayById('A'),{j})") == antes, "lista 'Ver todas' troca o exercício")

    ok(m.evaluate("!document.querySelector('[data-act=cur]')"), "sem botão 'Fazer este agora'")

    # cartões cabem na tela
    livre = m.evaluate("innerHeight-document.getElementById('tabs').offsetHeight-document.getElementById('timer').offsetHeight")
    ok(m.evaluate(f"[...document.querySelectorAll('.card')].every(c=>c.scrollHeight<={livre})"), "cada cartão cabe inteiro na tela")

    # fim do descanso: volta sozinho ao exercício já começado
    m.evaluate(f"(()=>{{const d=dayById('A');tapSet(d,{i},P_('A').sets[{i}]||0)}})()")
    m.wait_for_timeout(300)
    m.evaluate("scrollTo(0,0)")
    m.wait_for_timeout(400)
    m.evaluate("S.timer.end=Date.now()-1000;tick()")
    m.wait_for_timeout(900)
    ok(abs(m.evaluate(f"document.getElementById('ex-{i}').getBoundingClientRect().top-document.getElementById('tabs').getBoundingClientRect().bottom")) < 8, "fim do descanso volta ao exercício")

    # celular menor: cartões continuam cabendo
    for w, h in ((360, 740), (375, 667)):
        m.set_viewport_size({"width": w, "height": h})
        m.wait_for_timeout(400)
        livre = m.evaluate("innerHeight-document.getElementById('tabs').offsetHeight-document.getElementById('timer').offsetHeight")
        ok(m.evaluate(f"[...document.querySelectorAll('.card')].every(c=>c.scrollHeight<={livre})"), f"cartões cabem em {w}x{h}")
    m.set_viewport_size({"width": 400, "height": 860})

    # regra de 1/3: só 3 de 21 séries -> não conta
    m.click("[data-act=finish]")
    m.wait_for_timeout(200)
    ok(m.evaluate("nextGym()") == "A", "menos de 1/3 não conta (repete o treino)")

    # falta só um exercício: vai direto, sem painel de escolha
    m.evaluate("S.view='B';render()")
    m.evaluate("(()=>{const d=dayById('B'),pl=planOf(d),o=pl.order;o.slice(0,-1).forEach(i=>{while((P_('B').sets[i]||0)<pl.sets[i])tapSet(d,i,P_('B').sets[i]||0)})})()")
    m.wait_for_timeout(500)
    ok(m.evaluate("!document.getElementById('pickBox')&&P_('B').cur===planOf(dayById('B')).order.slice(-1)[0]"), "último exercício abre direto")
    m.evaluate("delete S.prog.B;S.view='A';render()")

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
