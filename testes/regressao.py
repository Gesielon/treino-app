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
    for st in ("sil", "trail", "line"):
        n = m.evaluate(f"(()=>{{S.figStyle='{st}';let n=0;Object.keys(EX).forEach(k=>{{if(figSVG(k,false,1).startsWith('<svg'))n++}});return n}})()")
        ok(n == m.evaluate("Object.keys(EX).length"), f"desenhos no estilo {st}")
    m.screenshot(path=f"{OUT}/guia.png", full_page=True)

    # quadro do volume semanal no Guia
    ok(m.evaluate("!!document.querySelector('ul.vol')"), "Guia mostra o volume da semana")

    # --- séries por semana, botões + e − da última série ---
    m.evaluate("S.fix={};S.xtra={};S.volSnooze='';_pc={};S.prog={};S.view='A';render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("Math.abs(weekVol().shoulders-22.5)<.01 && Math.abs(weekVol().core-7.5)<.01"), "volume da semana calculado (2,5x cada treino)")
    ok(m.evaluate("!!volPlan()") and m.locator("[data-act=volok]").count() == 1, "app avisa que o volume está fora da faixa")
    m.click("[data-act=volok]")
    m.wait_for_timeout(300)
    ok(m.evaluate("weekVol().shoulders<=20.01 && weekVol().core>=9.99"), "Aplicar no plano traz o volume para 10–20")
    ok(m.locator("[data-act=volok]").count() == 0, "aviso some depois de aplicar")
    m.evaluate("S.fix={};_pc={};S.prog={};render()")
    m.wait_for_timeout(200)

    m.click("[data-act=warmok]")
    m.wait_for_timeout(200)
    i0 = m.evaluate("planOf(dayById('A')).order[0]")
    ok(m.locator(f"#ex-{i0} .setadj").count() == 0, "+ e − não aparecem antes da última série")
    for _ in range(2):
        m.click(f"#ex-{i0} .chk")
        m.wait_for_timeout(150)
        m.evaluate("stopTimer()")
    ok(m.locator(f"#ex-{i0} .setadj").count() == 1, "+ e − aparecem na última série")
    m.click(f"#ex-{i0} [data-act=addset]")
    m.wait_for_timeout(250)
    ok(m.evaluate(f"planOf(dayById('A')).sets[{i0}]") == 4 and m.locator(f"#ex-{i0} .pill.plus").count() == 1, "+ põe uma série extra só hoje")
    ok(m.evaluate(f"baseSets(dayById('A'),{i0})") == 3, "a série extra não muda o plano")
    m.click(f"#ex-{i0} [data-act=undoadj]")
    m.wait_for_timeout(250)
    ok(m.evaluate(f"planOf(dayById('A')).sets[{i0}]") == 3, "dá para voltar ao número de séries do plano")
    m.click(f"#ex-{i0} [data-act=cutset]")
    m.wait_for_timeout(300)
    ok(m.evaluate(f"planOf(dayById('A')).sets[{i0}]") == 2 and "done" in (m.locator(f"#ex-{i0}").get_attribute("class") or ""), "− encerra o exercício com menos séries")
    m.evaluate("S.prog={};S.fix={};S.xtra={};_pc={};render()")
    m.wait_for_timeout(200)

    # --- filtros de modo de execução ---
    m.evaluate("S.filters={};S.view='A';render()")
    m.wait_for_timeout(200)
    ok(m.locator("#ex-0 [data-act=panel][data-p=filt]").count() == 1 and m.locator("#ex-0 [data-act=panel][data-p=fig]").count() == 1, "cartão tem os dois botões pequenos")
    m.click("#ex-0 [data-act=panel][data-p=filt]")
    m.wait_for_timeout(200)
    ok(m.locator(".fpop [data-act=filt]").count() == 3, "caixas de seleção abrem")
    m.click(".fpop [data-act=filt][data-k=maq]")
    m.wait_for_timeout(250)
    ok(m.evaluate("planOf(dayById('B')).order.every(i=>EQ[exKey(dayById('B'),i)]==='maq')"), "só máquina troca os exercícios livres")
    ok(m.locator(".fpop [data-act=filt][data-k=livre]").is_disabled(), "sem máquina fica bloqueado junto com só máquina")
    m.click(".fpop [data-act=filtbase]")
    m.wait_for_timeout(250)
    m.click(".fpop [data-act=filt][data-k=chao]")
    m.wait_for_timeout(250)
    ok(m.evaluate("DAYS.every(d=>planOf(d).order.every(i=>!CHAO.has(exKey(d,i))))"), "sem chão tira os exercícios no chão (academia e casa)")
    m.evaluate("S.filters={};_panel=null;render()")
    m.wait_for_timeout(200)

    # --- perfil de treino (engrenagem) ---
    m.evaluate("S.perfil={};S.fix={};_pc={};S.prog={};S.filters={};render()")
    m.wait_for_timeout(300)
    ok(m.locator("#bCfg").count() == 1 and "dot" in (m.locator("#bCfg").get_attribute("class") or ""), "engrenagem avisa que o perfil está vazio")
    m.click("#bCfg")
    m.wait_for_timeout(300)
    ok(m.locator(".respb").count() == m.evaluate("PERG.length"), "página do perfil lista todas as perguntas")
    m.click(".prim[data-act=pqopen]")
    m.wait_for_timeout(250)
    for v in ("2a", "musculo", "5", "55"):
        m.click(f"[data-act=pqset][data-v='{v}']")
        m.wait_for_timeout(200)
    ok(m.locator(".quiz h3").inner_text().lower().startswith("você sente dor"), "o quiz anda sozinho para a próxima pergunta")
    m.click("[data-act=pqset][data-v=ombro]")
    m.wait_for_timeout(200)
    m.click("[data-act=pqnext]")
    m.wait_for_timeout(200)
    m.click("[data-act=pqset][data-v=nada]")
    m.wait_for_timeout(200)
    m.click("[data-act=pqnext]")
    m.wait_for_timeout(300)
    ok(m.evaluate("pfPronto()"), "as 6 perguntas principais fecham o perfil")
    ok(m.locator("[data-act=pfaplicar]").count() == 1, "o perfil mostra o que mudaria antes de aplicar")
    ok(m.evaluate("metaVol().core < metaVol().legs"), "meta menor para o abdômen que para as pernas")
    ok(m.evaluate("metaVol().core") >= 6 and m.evaluate("metaVol().legs") <= 22, "metas dentro de limites sensatos")
    ok(m.evaluate("DAYS.every(d=>d.items.every((it,i)=>!EVITA().has(exKey(d,i))))"), "dor no ombro tira os exercícios que pioram o ombro")
    ok(m.evaluate("(()=>{const d=dayById('A'),ks=planOf(d).order.map(i=>exKey(d,i));return new Set(ks).size===ks.length})()"), "nenhum exercício repetido no mesmo dia")
    m.click("[data-act=pfaplicar]")
    m.wait_for_timeout(300)
    ok(m.evaluate("Object.keys(S.fix).length") > 0, "Aplicar no plano guarda as séries novas")
    ok(m.evaluate("estMin(dayById('A'))") <= 55, "o treino continua cabendo no tempo informado")
    ok(m.evaluate("STEP('legpress')") == 2, "degrau de carga padrão sem resposta de anilha")
    m.evaluate("S.perfil.anilha='1.25';render()")
    m.wait_for_timeout(200)
    ok(m.evaluate("STEP('legpress')") == 2.5, "anilha informada muda o degrau de carga")

    # --- séries de hoje a partir do que falta na semana (numa terça-feira) ---
    ctx2 = b.new_context(viewport={"width": 400, "height": 860})
    ctx2.clock.install(time="2026-12-08T09:00:00")
    m2 = ctx2.new_page()
    m2.on("pageerror", lambda e: erros.append(str(e)))
    m2.goto(URL)
    m2.wait_for_timeout(500)
    base = m2.evaluate("JSON.stringify(planOf(dayById('A')).sets)")
    m2.evaluate("S.perfil={nivel:'2a',obj:'musculo',dias:'5',min:'55',lesoes:['nada'],prior:['nada']};_pc={};render()")
    m2.wait_for_timeout(300)
    ok(m2.evaluate("diasRestam()") == 4, "conta os dias de treino que faltam na semana")
    ok(m2.evaluate("planOf(dayById('A')).sets.some((v,i)=>v!==dayById('A').items[i].sets)"), "as séries de hoje saem do que falta na semana")
    ok(m2.evaluate("estMin(dayById('A'))") <= 55, "o plano da semana respeita o tempo do treino")
    m2.evaluate("(()=>{const g='shoulders',k=dayById('A').items.find(it=>GRP[it.ex]===g).ex;S.exlog[k]=[{date:today(),day:'A',sets:new Array(metaVol()[g]).fill({w:10,r:10}),ev:{dir:'keep',w:10,msg:'t'}}];_pc={};render()})()")
    m2.wait_for_timeout(300)
    ok(m2.evaluate("feitoSemana().shoulders") >= m2.evaluate("metaVol().shoulders"), "o app conta as séries já feitas na semana")
    ok(m2.evaluate("planOf(dayById('A')).order.every(i=>GRP[dayById('A').items[i].ex]!=='shoulders')"), "músculo que bateu a meta sai do treino de hoje")
    ok(any("meta da semana" in x.lower() for x in m2.evaluate("planOf(dayById('A')).notes")), "o app explica por que tirou o exercício")
    ok("mais atrás" in (m2.evaluate("(()=>{const d=dayById('B'),i=d.items.findIndex(it=>GRP[it.ex]==='shoulders'),a=advise(d,i);return a?a.why:''})()") or ""), "sugere trocar para o músculo mais atrasado")
    m2.evaluate("S.exlog={};S.perfil={};S.fix={};_pc={};S.prog={};render()")
    m2.wait_for_timeout(300)
    ok(m2.evaluate("JSON.stringify(planOf(dayById('A')).sets)") == base, "sem perfil, o plano volta ao normal")
    m2.screenshot(path=f"{OUT}/semana.png", full_page=True)
    ctx2.close()
    m.evaluate("S.exlog={};S.perfil={};S.fix={};_pc={};S.prog={};S.view='A';render()")
    m.wait_for_timeout(200)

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
