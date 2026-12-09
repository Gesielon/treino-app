"""Testes de regressão do Treino A/B. Uso: python3 testes/regressao.py URL PASTA_SAIDA"""
import sys
from playwright.sync_api import sync_playwright

URL, OUT = sys.argv[1], sys.argv[2]
falhas = []

def ate(pg, sel):
    """Na janela do dia em partes, toca em Continuar até aparecer o que se procura."""
    for _ in range(8):
        if pg.locator(sel).first.is_visible() or not pg.locator("#modal .mfoot.mid:not([hidden])").count():
            return
        pg.click("#modal [data-act=dianext]")
        pg.wait_for_timeout(150)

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
    ate(m, "[data-act=warmok]")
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
        ok(m.evaluate("[...document.querySelectorAll('.dose')].every(d=>{const t=new Set([...d.querySelectorAll('.pill')].map(p=>Math.round(p.getBoundingClientRect().top)));return t.size===1})"),
           f"série, descanso e falha na mesma linha em {w}px")
        ok(m.evaluate("[...document.querySelectorAll('.card')].every(c=>c.scrollWidth<=c.clientWidth+1)"), f"nada passa da largura em {w}px")
    m.set_viewport_size({"width": 360, "height": 640})
    m.wait_for_timeout(400)
    ok(m.evaluate("""(()=>{const c=document.querySelector('.card.cur');if(!c)return true;const fw=c.querySelector('.figwrap').getBoundingClientRect();
        const bt=c.querySelector('.bigt'),B=bt&&bt.textContent?bt.getBoundingClientRect():null;
        const bs=[...c.querySelectorAll('.figbtns>*')].map(x=>x.getBoundingClientRect());
        const sob=(a,b)=>!(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top);
        return bs.every(r=>r.top>=fw.top-1&&r.bottom<=fw.bottom+1&&(!B||!sob(B,r)))})()"""),
       "em 360x640, os botões das laterais cabem no desenho e não encostam no tempo")
    m.set_viewport_size({"width": 400, "height": 860})
    m.wait_for_timeout(300)
    ok(m.evaluate("(()=>{const b=document.querySelector('.chk');return !!b&&!!b.querySelector('svg')&&!b.textContent.trim()})()"),
       "o botão da série é só um visto")
    ok(m.evaluate("(()=>{const t=S.timer;S.timer=null;tick();const x=document.getElementById('tSub').textContent.trim();S.timer=t;tick();return x})()")=="",
       "o cronômetro parado não traz explicação embaixo")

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

    # depois de finalizar, o recado abre na janela "Antes de começar"
    ok(m.evaluate("!!_mod&&_mod.t==='dia'&&!!document.querySelector('#modal .mbox.dia')"), "o recado do fim do treino aparece na janela do dia")
    m.click("#modal .mx")
    ok(m.evaluate("!S.flash&&document.getElementById('modal').hidden"), "fechar a janela apaga o recado")
    # Guia e estilos de desenho em todos os exercícios
    m.click("#tab-G")
    m.wait_for_timeout(200)
    ok(m.evaluate("!!document.querySelector('.note h3')") and m.locator("[data-act=export]").count() == 0, "Guia abre só com evolução e explicações")
    for st in ("sil", "trail", "line"):
        n = m.evaluate(f"(()=>{{S.figStyle='{st}';let n=0;Object.keys(EX).forEach(k=>{{if(figSVG(k,false,1).startsWith('<svg'))n++}});return n}})()")
        ok(n == m.evaluate("Object.keys(EX).length"), f"desenhos no estilo {st}")
    m.screenshot(path=f"{OUT}/guia.png", full_page=True)

    # quadro do volume semanal no Guia
    m.evaluate("S.view='P';_pq=null;render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("!!document.querySelector('ul.vol')") and m.evaluate("!!document.getElementById('remBox')") and m.locator("[data-act=export]").count() == 1,
       "o perfil reúne volume, pesagem, lembretes e backup")
    m.evaluate("S.view='A';render()")
    m.wait_for_timeout(200)

    # --- séries por semana, botões + e − da última série ---
    m.evaluate("S.fix={};S.xtra={};S.volSnooze='';_pc={};S.prog={};S.view='A';_mod={t:'dia'};render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("Math.abs(weekVol().shoulders-30)<.01 && Math.abs(weekVol().core-7.5)<.01"), "volume da semana calculado (2,5x cada treino)")
    ok(m.evaluate("weekVol().tri > dayById('A').items.filter(it=>GRP[it.ex]==='tri').length*3*2.5"), "séries indiretas contam meia para o músculo que trabalha junto")
    ok(m.locator("[data-act=pqopen]").count() >= 1 and m.locator("[data-act=volok]").count() == 0, "sem perfil, o app pede o perfil em vez do ajuste de volume")
    m.evaluate("S.perfil={nivel:'2a',obj:'musculo',semana:'aaaaacr',min:'55',lesoes:['nada'],prior:['nada']};_pc={};render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("!!volPlan()") and m.locator("[data-act=volok]").count() == 1, "com o perfil pronto, o app avisa o volume fora da faixa")
    ate(m, "[data-act=volok]")
    m.click("[data-act=volok]")
    m.wait_for_timeout(300)
    ok(m.evaluate("(()=>{const v=weekVol();return Object.keys(v).every(g=>{const a=alvoDe(g);return v[g]>=a.min-.01&&v[g]<=a.max+.01})})()"), "Aplicar no plano traz todos os músculos para o alvo")
    ok(m.evaluate("weekVol().core>=9.99"), "abdômen sobe para a meta")
    ok(m.evaluate("alvoDe('tri').max > alvoDe('tri').meta+1"), "o alvo do braço respeita o trabalho indireto que não dá para tirar")
    ok(m.evaluate("volPlan()") is None, "o app para de sugerir quando não há mais ajuste possível")
    ok(m.locator("[data-act=volok]").count() == 0, "aviso some depois de aplicar")
    m.evaluate("S.fix={};S.perfil={};_pc={};S.prog={};render()")
    m.wait_for_timeout(200)

    ate(m, "[data-act=warmok]")
    m.click("[data-act=warmok]")
    m.wait_for_timeout(200)
    i0 = m.evaluate("planOf(dayById('A')).order[0]")
    ok(m.locator(f"#ex-{i0} .adjb").count() == 0, "o + não aparece antes da última série")
    for _ in range(2):
        m.click(f"#ex-{i0} .chk")
        m.wait_for_timeout(150)
        m.evaluate("stopTimer()")
    ok(m.locator(f"#ex-{i0} .row.next .adjb").count() == 1, "o + aparece na última série, na linha do peso")
    ok(m.locator(f"#ex-{i0} [data-act=cutset]").count() == 0, "o − saiu do cartão")
    ok(m.locator(f"#ex-{i0} .setsum .undob").count() == 1, "o desfazer fica na linha das séries feitas")
    m.click(f"#ex-{i0} [data-act=addset]")
    m.wait_for_timeout(250)
    ok(m.evaluate(f"planOf(dayById('A')).sets[{i0}]") == 4 and m.locator(f"#ex-{i0} .pill.plus").count() == 1, "+ põe uma série extra só hoje")
    ok(m.evaluate(f"baseSets(dayById('A'),{i0})") == 3, "a série extra não muda o plano")
    m.set_viewport_size({"width": 360, "height": 740}); m.wait_for_timeout(300)
    ok(m.evaluate(f"(()=>{{const d=document.querySelector('#ex-{i0} .dose'),p=[...d.querySelectorAll('.pill')];return p.length===4&&new Set(p.map(x=>Math.round(x.getBoundingClientRect().top))).size===1}})()"),
       "com a série extra, as etiquetas ainda ficam numa linha em 360px")
    m.set_viewport_size({"width": 400, "height": 860}); m.wait_for_timeout(200)
    m.click(f"#ex-{i0} [data-t=hoje]")
    m.wait_for_timeout(300)
    ok(not m.evaluate("document.getElementById('modal').hidden"), "a etiqueta da série extra abre a janela com o motivo")
    m.click("#modal [data-act=undoadj]")
    m.wait_for_timeout(300)
    ok(m.evaluate("document.getElementById('modal').hidden"), "agindo na janela, ela fecha sozinha")
    ok(m.evaluate(f"planOf(dayById('A')).sets[{i0}]") == 3, "dá para voltar ao número de séries do plano")
    m.click(f"#ex-{i0} .setsum .undob")
    m.wait_for_timeout(300)
    ok(m.evaluate(f"(S.prog.A.sets[{i0}]||0)") == 1, "o desfazer tira a última série feita")
    m.click(f"#ex-{i0} .chk")
    m.wait_for_timeout(200)
    m.evaluate("stopTimer()")
    m.evaluate("S.prog={};S.fix={};S.xtra={};_pc={};render()")
    m.wait_for_timeout(300)

    # --- encaixe: o cartão cabe entre as abas e a barra de baixo, mesmo com medida velha ---
    m.evaluate("document.documentElement.style.setProperty('--barh','40px');document.documentElement.style.setProperty('--vh','900px');render()")
    m.wait_for_timeout(400)
    ok(m.evaluate("""(()=>{const bar=document.getElementById('timer').getBoundingClientRect().top,o=planOf(dayById('A')).order;
        return o.every(k=>{const el=document.getElementById('ex-'+k);el.scrollIntoView();const r=el.getBoundingClientRect();return r.bottom<=bar+1})})()"""),
       "medida velha da barra é refeita: nenhum cartão passa por baixo dela")
    m.evaluate("window.scrollTo(0,0)")
    m.wait_for_timeout(200)

    # --- dicas rápidas: uma vez cada, sem cobrir botões ---
    m.evaluate("(()=>{const d=dayById('A'),p=P_(d.id),o=planOf(d).order;p.cur=o[o.length-1];delete S.tut;save();render()})()")
    m.wait_for_timeout(300)
    ok(m.evaluate("(()=>{const t=document.querySelector('.tut');return !!t&&t.closest('.card').id==='ex-'+planOf(dayById('A')).order[0]})()"),
       "as dicas aparecem no 1º exercício, mesmo com outro marcado como Fazendo")
    m.evaluate("delete P_('A').cur;save()")
    m.evaluate("delete S.tut;render()")
    m.wait_for_timeout(300)
    iD = m.evaluate("tutAlvo(dayById('A'))")
    ok(m.evaluate(f"!!document.querySelector('#ex-{iD} .tut.tetq')"), "ao abrir, aparece a dica das etiquetas no cartão da vez")
    ok(m.evaluate(f"""(()=>{{const c=document.getElementById('ex-{iD}'),t=c.querySelector('.tut').getBoundingClientRect();
        return [...c.querySelectorAll('.figbtns>*')].every(x=>{{const r=x.getBoundingClientRect();return r.right<=t.left||t.right<=r.left||r.bottom<=t.top||t.bottom<=r.top}})}})()"""),
       "a dica não cobre os botões ao lado do desenho")
    m.click(f"#ex-{iD} [data-t=dose]")
    m.wait_for_timeout(300)
    m.click("#modal .mx")
    m.wait_for_timeout(300)
    ok(m.evaluate(f"!!document.querySelector('#ex-{iD} .tut.tlat')"), "tocando numa etiqueta, a 1ª dica conta como vista e vem a 2ª")
    m.click(f"#ex-{iD} .tutok")
    m.wait_for_timeout(300)
    ok(m.evaluate(f"!!document.querySelector('#ex-{iD} .tut.tdia')"), "a 3ª dica ensina o botão Hoje")
    m.click(f"#ex-{iD} .tutok")
    m.wait_for_timeout(300)
    ok(m.evaluate("document.querySelectorAll('.tut').length") == 0, "depois do 'Entendi', as dicas somem")
    m.reload()
    m.wait_for_timeout(700)
    m.evaluate("closeMod()")
    ok(m.evaluate("document.querySelectorAll('.tut').length") == 0, "as dicas não voltam ao abrir de novo")
    m.evaluate("S.tut.v='treino-v1';save();render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("!!document.querySelector('.tut.tetq')"), "numa versão nova do app, as dicas voltam")
    m.evaluate("S.tut={v:APPV,etq:1,lat:1,dia:1};save();render()")
    m.wait_for_timeout(200)

    # --- cartão enxuto: botões nas laterais do desenho e janelas flutuantes ---
    iC = m.evaluate("planOf(dayById('A')).order[0]")
    ok(m.locator(f"#ex-{iC} .sethead").count() == 0, "o cartão não repete 'Série 1 de 3'")
    ok(m.locator(f"#ex-{iC} details.tips").count() == 0, "'Como fazer' saiu do fim do cartão")
    ok(m.evaluate(f"document.querySelectorAll('#ex-{iC} .figbtns.l>*').length") == 3
       and m.evaluate(f"document.querySelectorAll('#ex-{iC} .figbtns.r>*').length") == 2,
       "3 botões de um lado do desenho e 2 do outro")
    ok(m.evaluate(f"""[...document.querySelectorAll('#ex-{iC} .figbtns>*')].every(x=>{{const r=x.getBoundingClientRect();return r.width>=44&&r.height>=44}})"""),
       "os botões das laterais têm toque grande")
    ok(m.evaluate(f"""(()=>{{const c=document.getElementById('ex-{iC}');
        return [...c.querySelectorAll('.figbtns')].every(x=>getComputedStyle(x).position==='absolute')}})()"""),
       "os botões das laterais não ocupam linha")
    ok(m.evaluate(f"""(()=>{{const c=document.getElementById('ex-{iC}'),f=c.querySelector('.fig,.figrow').getBoundingClientRect();
        return [...c.querySelectorAll('.figbtns>*')].every(x=>{{const r=x.getBoundingClientRect();
          return r.top>=f.top-1&&r.bottom<=f.bottom+1}})}})()"""),
       "os botões ficam dentro do espaço do desenho")
    # etiqueta de cima abre "Como está indo", com Manter e Meta
    m.evaluate("""(()=>{const d=dayById('A'),i=planOf(d).order[0],k=exKey(d,i),it=itemOf(d,i);
      const sets=[{w:22,r:8},{w:22,r:8},{w:22,r:9}];
      S.exlog[k]=[{date:'2026-12-07',day:'A',sets,ev:evaluate(k,it,sets,null)}];_pc={};render()})()""")
    m.wait_for_timeout(300)
    m.click(f"#ex-{iC} [data-t=dose]")
    m.wait_for_timeout(300)
    txt = m.evaluate("document.querySelector('#modal .mbody').innerText")
    ok("Manter:" in txt and "Meta:" in txt and "Último" in txt, "a etiqueta das séries abre a janela com Último, Manter e Meta")
    ok(m.evaluate("(()=>{const l=[...document.querySelectorAll('#modal .mline b')].map(x=>x.textContent);return l.filter(x=>x.indexOf('Manter')===0||x.indexOf('Meta')===0).length===2})()"),
       "Manter e Meta ficam em linhas separadas")
    m.keyboard.press("Escape")
    m.wait_for_timeout(250)
    ok(m.evaluate("document.getElementById('modal').hidden"), "a tecla Esc fecha a janela")
    m.click(f"#ex-{iC} .pill.fail")
    m.wait_for_timeout(300)
    ok(m.evaluate("(()=>{const b=document.querySelector('#modal .mbody');return !!b&&!b.querySelector('ul')&&b.textContent.trim().length>20})()"),
       "a etiqueta da falha abre só a explicação da falha")
    m.click("#modal .mx")
    m.wait_for_timeout(200)
    m.evaluate("S.exlog={};_pc={};render()")
    m.wait_for_timeout(250)
    # sugestão de troca: só a melhor no cartão, o resto na janela
    m.evaluate("""(()=>{const d=dayById('A'),i=planOf(d).order.find(j=>advise(d,j));if(i==null)return;
      const k=exKey(d,i),it=itemOf(d,i),sets=[{w:60,r:8},{w:60,r:8},{w:60,r:8}];
      S.exlog[k]=['2026-12-01','2026-12-03','2026-12-05'].map(dt=>({date:dt,day:'A',sets,ev:evaluate(k,it,sets,null)}));
      _pc={};render();window._iT=i})()""")
    m.wait_for_timeout(350)
    iT = m.evaluate("window._iT")
    if iT is not None and m.evaluate(f"!!document.querySelector('#ex-{iT} [data-t=troca]')"):
        ok(m.evaluate(f"document.querySelectorAll('#ex-{iT} .swaps .vbtn').length") == 1, "no cartão, a troca mostra só a melhor opção")
        m.click(f"#ex-{iT} [data-t=troca]")
        m.wait_for_timeout(300)
        ok(m.evaluate("document.querySelectorAll('#modal .vbtn').length") >= 2
           and "sem evoluir" in m.evaluate("document.querySelector('#modal .mbody').innerText"),
           "o 'por quê?' abre o motivo e as outras opções")
        m.click("#modal .mx")
        m.wait_for_timeout(200)
    m.evaluate("S.exlog={};S.prog={};_pc={};render()")
    m.wait_for_timeout(250)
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

    # --- as respostas do perfil que faltavam fazer efeito ---
    m.evaluate("S.perfil={falha:'3',barra:'20',onde:'simples',pref:'misto'};delete S.exlog.rosca;_pc={};S.view='A';render()")
    m.wait_for_timeout(300)
    ok(m.evaluate("failOf('legpress',dayById('A'))") == "2-3" and m.evaluate("failOf('tricorda',dayById('A'))") == "2-3", "parar longe da falha vale para todos os exercícios")
    ok(m.evaluate("sugW('rosca','B')") == 20, "o peso da barra vira a carga inicial da rosca direta")
    ok(m.evaluate("(()=>{S.perfil.barra='10';return sugW('rosca','B')})()") == 10, "barra mais leve muda a carga inicial")
    m.click(f"#ex-{m.evaluate('planOf(dayById(chr(39)+chr(39)))')}" if False else ".card [data-t=tips]")
    m.wait_for_timeout(300)
    ok(m.evaluate("(()=>{const b=document.querySelector('#modal .mbody');return !!b&&b.querySelectorAll('li').length>0&&!!b.querySelector('.vid')})()"),
       'o "?" ao lado do desenho abre o "Como fazer" com as dicas e o vídeo')
    m.click("#modal .mx")
    m.wait_for_timeout(200)
    m.evaluate("S.perfil.falha='0';render()")
    m.wait_for_timeout(200)
    ok(m.evaluate("failOf('legpress',dayById('A'))") == "2-3", "ir até a falha não passa por cima do limite do exercício")
    m.evaluate("S.perfil={};_pc={};render()")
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
    for v in ("2a", "musculo"):
        m.click(f"[data-act=pqset][data-v='{v}']")
        m.wait_for_timeout(200)
    # linha da semana: um toque troca academia -> casa -> descanso
    ok(m.locator(".semsel .sd").count() == 7 and m.evaluate("!!document.querySelector('.semrec')"), "a pergunta da semana mostra os 7 dias e a sugestão do personal")
    m.set_viewport_size({"width": 360, "height": 860})
    ok(m.evaluate("[...document.querySelectorAll('.semsel .sd')].every(x=>x.scrollWidth<=x.clientWidth+1&&x.getBoundingClientRect().height>=44)"), "os dias da semana cabem em 360px e têm toque grande")
    m.set_viewport_size({"width": 400, "height": 860})
    m.click(".semsel .sd[data-k='2']"); m.wait_for_timeout(150)
    m.click(".semsel .sd[data-k='2']"); m.wait_for_timeout(150)
    ok(m.evaluate("S.perfil.semana") == "aaraacr", "tocar duas vezes na quarta vira descanso")
    ok(m.locator(".semsem").count() == 0, "com descanso marcado, não aparece o aviso de semana sem descanso")
    m.evaluate("S.perfil.semana='aaaaaaa';render()")
    ok(m.locator(".semsem").count() == 1, "sem nenhum dia de descanso, a pergunta avisa")
    m.evaluate("S.perfil.semana='aaraacr';render()")
    m.screenshot(path=f"{OUT}/perfil-semana.png")
    m.click("[data-act=pqnext]")
    m.wait_for_timeout(200)
    m.click("[data-act=pqset][data-v='55']")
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
    m.click("[data-act=pfzerar]")
    m.wait_for_timeout(200)
    ok(m.locator("[data-act=pfzerar2]").count() == 1 and m.evaluate("pfPronto()"), "apagar o perfil pede confirmação")
    m.click("[data-act=pfnodel]")
    m.wait_for_timeout(200)
    ok(m.evaluate("pfPronto()"), "dá para desistir de apagar")

    # --- séries de hoje a partir do que falta na semana (numa terça-feira) ---
    ctx2 = b.new_context(viewport={"width": 400, "height": 860})
    ctx2.clock.install(time="2026-12-08T09:00:00")
    m2 = ctx2.new_page()
    m2.on("pageerror", lambda e: erros.append(str(e)))
    m2.goto(URL)
    m2.wait_for_timeout(500)
    ok(m2.evaluate("!!document.querySelector('#modal .mbox.dia [data-act=warmskip]')"), "ao abrir o treino, a janela do dia aparece com o botão Pular")
    m2.evaluate("closeMod()")
    base = m2.evaluate("JSON.stringify(planOf(dayById('A')).sets)")
    m2.evaluate("S.perfil={nivel:'2a',obj:'musculo',semana:'aaaaacr',min:'55',lesoes:['nada'],prior:['nada']};_pc={};render()")
    m2.wait_for_timeout(300)
    ok(m2.evaluate("diasRestam()") == 4, "conta os dias de treino que faltam na semana")
    ok(m2.evaluate("planOf(dayById('A')).sets.some((v,i)=>v!==dayById('A').items[i].sets)"), "as séries de hoje saem do que falta na semana")
    ok(m2.evaluate("estMin(dayById('A'))") <= 55, "o plano da semana respeita o tempo do treino")
    m2.evaluate("(()=>{const g='shoulders',k=dayById('A').items.find(it=>GRP[it.ex]===g).ex;S.exlog[k]=[{date:today(),day:'A',sets:new Array(metaVol()[g]).fill({w:10,r:10}),ev:{dir:'keep',w:10,msg:'t'}}];_pc={};render()})()")
    m2.wait_for_timeout(300)
    ok(m2.evaluate("feitoSemana().shoulders") >= m2.evaluate("metaVol().shoulders"), "o app conta as séries já feitas na semana")
    ok(m2.evaluate("(()=>{const d=dayById('A');return planOf(d).order.every(i=>GRP[exKey(d,i)]!=='shoulders')})()"), "músculo que bateu a meta sai do treino de hoje")
    # no lugar do que saiu entra um exercício do músculo mais atrasado
    sb = m2.evaluate("JSON.stringify(Object.values((S.prog.A||{}).sub||{}))")
    ok(sb != "[]", "a vaga de quem bateu a meta recebe outro exercício")
    if sb != "[]":
        iSub = int(m2.evaluate("Object.keys(S.prog.A.sub)[0]"))
        ok(m2.evaluate(f"grpOf(S.prog.A.sub[{iSub}].ex)===S.prog.A.sub[{iSub}].g"), "o substituto é do músculo que está mais atrás")
        ok(m2.evaluate(f"(()=>{{const g=S.prog.A.sub[{iSub}].g,m=metaVol(),f=feitoSemana();return (f[g]||0)<m[g]}})()"),
           "o app não sugere exercício de músculo que já bateu a meta")
        ok(m2.evaluate(f"planOf(dayById('A')).sets[{iSub}]===S.prog.A.sub[{iSub}].sets"), "as séries do substituto são as que faltam na semana")
        ok(m2.evaluate(f"planOf(dayById('A')).sets[{iSub}]<=3"), "o substituto não passa de 3 séries")
        ok(m2.evaluate(f"exKey(dayById('A'),{iSub})===S.prog.A.sub[{iSub}].ex"), "o cartão mostra mesmo o exercício novo")
        ok(m2.evaluate(f"!!EX[S.prog.A.sub[{iSub}].ex].a&&!!EX[S.prog.A.sub[{iSub}].ex].b"), "o substituto tem desenho com animação")
        ok(m2.evaluate("(()=>{const v={};Object.values(S.prog.A.sub).forEach(x=>v[x.g]=(v[x.g]||0)+1);return Object.values(v).every(n=>n<2)})()"),
           "duas vagas não viram dois exercícios do mesmo músculo")
        ok(m2.evaluate("estMin(dayById('A'))") <= 55, "com o substituto, o treino continua dentro do tempo")
        m2.evaluate(f"S.view='A';render()"); m2.wait_for_timeout(300)
        ok(m2.evaluate(f"!document.querySelector('#ex-{iSub} .swapdet').open"), "o aviso da troca começa fechado, numa linha")
        m2.evaluate("closeMod()")
        m2.click("#bDia"); m2.wait_for_timeout(300)
        ok(m2.evaluate("(()=>{const m=document.querySelector('#modal .mbox.dia');return !!m&&m.textContent.includes('Treino ajustado hoje')})()"), "o botão Hoje reabre a janela com os ajustes do treino")
        ok(m2.evaluate("!/estas 1 série/.test(document.getElementById('modal').textContent)"), "texto certo quando o substituto tem 1 série")
        m2.click("#modal .mx"); m2.wait_for_timeout(200)
        m2.click(f"#ex-{iSub} .swapdet>summary"); m2.wait_for_timeout(300)
        ok(m2.evaluate(f"!!document.querySelector('#ex-{iSub} .swapdet').open"), "tocando na linha, o aviso abre")
        ok(m2.evaluate(f"(()=>{{const a=document.querySelector('#ex-{iSub} .swapdet .actions'),bs=[...a.querySelectorAll('button')];const t=new Set(bs.map(x=>Math.round(x.getBoundingClientRect().top)));return bs.length===3&&t.size===1&&bs.every(x=>x.scrollWidth<=x.clientWidth+1)}})()"),
           "Manter, Remover e Mover para o fim na mesma linha")
        m2.evaluate("render()"); m2.wait_for_timeout(300)
        ok(m2.evaluate(f"!!document.querySelector('#ex-{iSub} .swapdet').open"), "o aviso aberto não fecha quando a tela é redesenhada")
        ok(m2.evaluate(f"!!document.querySelector('#ex-{iSub} [data-act=nosub]')"), "o cartão traz 'Prefiro manter' o que saiu")
        ok(m2.evaluate(f"!!document.querySelector('#ex-{iSub} [data-act=subfim]')"), "o cartão traz 'Pôr no fim como extra'")
        m2.click(f"#ex-{iSub} [data-act=subfim]"); m2.wait_for_timeout(400)
        ok(m2.evaluate(f"planOf(dayById('A')).order.slice(-1)[0]==={iSub}"), "'Pôr no fim' manda o extra para o fim do treino")
        m2.click(f"#ex-{iSub} [data-act=subfim]"); m2.wait_for_timeout(400)
        ok(m2.evaluate(f"allOpts(dayById('A'))({iSub})[0]===S.prog.A.sub[{iSub}].ex"), "as opções de troca são as do exercício que entrou")
        ok(m2.evaluate(f"allOpts(dayById('A'))({iSub}).length<2 || !!document.querySelector('#ex-{iSub} [data-act=flip]')"),
           "tendo alternativa, o cartão do substituto deixa trocar de aparelho")
        velho = m2.evaluate(f"S.prog.A.sub[{iSub}].de")
        m2.click(f"#ex-{iSub} [data-act=keepsub]"); m2.wait_for_timeout(500)
        ok(m2.evaluate(f"planOf(dayById('A')).sets[{iSub}]")==2 and m2.evaluate(f"planOf(dayById('A')).order.indexOf({iSub})")>=0,
           "'Manter' traz de volta o exercício antigo com 2 séries")
        ok(m2.evaluate(f"exKey(dayById('A'),{iSub})")==velho, "'Manter' mostra mesmo o exercício que ia sair")
        ok(any("pediu para manter" in x for x in m2.evaluate("planOf(dayById('A')).notes")), "o app explica por que manteve")
        m2.evaluate("delete S.prog.A.keep;_pc={};xkClear();S.view='A';render()"); m2.wait_for_timeout(500)
        ok(m2.evaluate(f"!!(S.prog.A.sub||{{}})[{iSub}]"), "desfazendo o 'Manter', a troca volta")
        m2.click(f"#ex-{iSub} [data-act=nosub]"); m2.wait_for_timeout(500)
        ok(m2.evaluate(f"planOf(dayById('A')).order.indexOf({iSub})")==-1, "'Remover' tira o exercício do treino de hoje")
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

    # animação volta depois de trocar a variação do exercício
    m.evaluate("S.exlog={};S.perfil={};S.prog={};S.fix={};_pc={};xkClear();S.view='A';S.flash='';render();closeMod()")
    m.wait_for_timeout(400)
    m.evaluate("document.querySelector('#ex-0').scrollIntoView()")
    m.wait_for_timeout(900)
    def desenho_muda():
        a = m.evaluate("document.querySelector('#ex-0 svg[data-anim]').innerHTML")
        m.wait_for_timeout(700)
        return a != m.evaluate("document.querySelector('#ex-0 svg[data-anim]').innerHTML")
    ok(desenho_muda(), "o desenho do exercício anima")
    m.click("#ex-0 [data-act=flip]")
    m.wait_for_timeout(500)
    ok(desenho_muda(), "o desenho continua animando depois de trocar a variação")

    # perguntas de ajuste fino em sequência
    m.evaluate("""S.perfil={};ESS.forEach(p=>{if(p.tipo==='semana'){S.perfil.semana='aaaaacr';return}const v=p.ops[0][0];S.perfil[p.id]=p.multi?[v]:v});
                  _pq=null;_pqRev=false;_pqFim=false;S.view='P';render()""")
    m.wait_for_timeout(400)
    m.click("[data-act=pqopen][data-id=sono]")
    m.wait_for_timeout(400)
    ok(m.evaluate("!!document.querySelector('.quiz')"), "pergunta de ajuste fino abre em quiz")
    ok(m.evaluate("document.querySelector('.qn').textContent") == "Pergunta 2 de 9", "o quiz de ajuste fino mostra em que pergunta você está")
    m.click(".quiz .qop")
    m.wait_for_timeout(400)
    ok(m.evaluate("!!document.querySelector('.quiz .qop')") and m.evaluate("_pq") != "sono", "depois de responder, emenda na próxima pergunta")
    ok(m.evaluate("pfTem('sono')"), "a resposta fica salva")
    for _ in range(14):
        if m.evaluate("!!document.querySelector('.quiz .qop[data-act=pqset]')"):
            m.click(".quiz .qop[data-act=pqset]"); m.wait_for_timeout(200)
        else:
            break
    ok(m.evaluate("MAIS.every(p=>pfTem(p.id))"), "o quiz segue até a última pergunta sem resposta")
    ok(m.evaluate("_pqFim") and "Tudo respondido" in m.evaluate("document.querySelector('.quiz h3').textContent"),
       "respondidas todas, o app pergunta se quer rever")
    m.click("[data-act=pqrever]")
    m.wait_for_timeout(400)
    ok(m.evaluate("_pq===MAIS[0].id"), "'Rever as respostas' volta para a primeira")
    m.click(".quiz .qop[data-act=pqset]")
    m.wait_for_timeout(300)
    ok(m.evaluate("_pq===MAIS[1].id"), "revendo, segue na ordem da lista")
    m.click("[data-act=pqclose]")
    m.wait_for_timeout(300)
    ok(m.evaluate("!document.querySelector('.quiz')") and m.evaluate("!!document.querySelector('.respb')"), "'Fechar' para o quiz quando você quiser")

    # confirmação ao aplicar o plano do perfil
    m.evaluate("S.view='P';_pq=null;_pqFim=false;render();scrollTo(0,0)")
    m.wait_for_timeout(400)
    ok(m.evaluate("!!document.querySelector('[data-act=pfaplicar]')"), "o perfil pronto oferece aplicar no plano")
    m.click("[data-act=pfaplicar]")
    m.wait_for_timeout(600)
    ok(not m.evaluate("!!document.querySelector('[data-act=pfaplicar]')"), "depois de aplicar, o botão some")
    ok(m.evaluate("/Plano aplicado/.test(document.querySelector('section').innerText)"), "depois de aplicar, o app confirma na tela")
    m.evaluate("S.perfil.sono=PERG.find(p=>p.id==='sono').ops[1][0];_pc={};render()")
    m.wait_for_timeout(400)
    ok(m.evaluate("!!document.querySelector('[data-act=pfaplicar]')"), "mudando uma resposta, o botão de aplicar volta")
    m.evaluate("S.exlog={};S.perfil={};S.prog={};S.fix={};S.pfOk=null;_pc={};xkClear();S.view='A';render()")
    m.wait_for_timeout(300)

    # atualização de versão (contexto sem service worker, com o sw.js do site "mais novo")
    ok("__VERSAO__" not in open("index.html", encoding="utf-8").read(), "a versão publicada entra no index.html")
    ctx3 = b.new_context(viewport={"width": 400, "height": 860}, service_workers="block")
    m3 = ctx3.new_page()
    err3 = []
    m3.on("pageerror", lambda e: err3.append(str(e)))
    m3.route("**/sw.js", lambda r: r.fulfill(status=200, content_type="application/javascript",
                                             body="const VERSION = 'treino-v999';"))
    m3.goto(URL)
    m3.wait_for_timeout(600)
    ok(m3.evaluate("document.getElementById('upd').hidden"), "sem atualização, a faixa fica escondida")

    # com treino em andamento, o app não mexe em nada
    m3.evaluate("S.view='A';render()")
    ate(m3, "[data-act=warmok]")
    m3.click("[data-act=warmok]")
    m3.click('#ex-0 button.chk[data-s="0"]')
    m3.wait_for_timeout(300)
    ok(m3.evaluate("treinando()"), "o app sabe que o treino está em andamento")
    m3.evaluate("window.__t=1;vChecar()")
    m3.wait_for_timeout(1200)
    ok(m3.evaluate("typeof window.__t!=='undefined'") and m3.evaluate("document.getElementById('upd').hidden"),
       "durante o treino o app não atualiza nem avisa")

    # fora do treino, atualiza sozinho
    m3.evaluate("S.prog={};S.timer=null;save();render();window.__a=1;vChecar()")
    m3.wait_for_timeout(2500)
    ok(m3.evaluate("typeof window.__a==='undefined'"), "fora do treino, o app se atualiza sozinho")
    m3.evaluate("vChecar()")
    m3.wait_for_timeout(900)
    ok(m3.evaluate("!document.getElementById('upd').hidden"), "se a atualização sozinha não resolve, aparece a faixa")
    ok(m3.evaluate("getComputedStyle(document.getElementById('bUpd')).minHeight") == "44px", "o botão Atualizar tem toque grande")
    m3.evaluate("S.view='A';render();closeMod()")
    m3.wait_for_timeout(300)
    cx = m3.evaluate("(()=>{const r=document.querySelector('.updin').getBoundingClientRect(),t=document.getElementById('timer').getBoundingClientRect();return [r.bottom<=t.top+1,r.top>0,r.right<=innerWidth]})()")
    ok(all(cx), "a faixa fica inteira na tela, acima do cronômetro")
    m3.screenshot(path=f"{OUT}/atualizar.png")
    m3.click("#bUpdX")
    m3.wait_for_timeout(200)
    ok(m3.evaluate("document.getElementById('upd').hidden"), "o X dispensa o aviso")
    m3.evaluate("vChecar()")
    m3.wait_for_timeout(900)
    ok(m3.evaluate("document.getElementById('upd').hidden"), "dispensado, o aviso não volta na mesma sessão")
    m3.reload()
    m3.wait_for_timeout(600)
    m3.evaluate("vChecar()")
    m3.wait_for_timeout(900)
    ok(m3.evaluate("!document.getElementById('upd').hidden"), "o aviso volta ao abrir o app de novo")
    m3.evaluate("closeMod()")
    m3.evaluate("window.__antes=1;addEventListener('beforeunload',()=>sessionStorage.setItem('t',document.getElementById('updTxt').textContent+'|'+document.getElementById('bUpd').disabled))")
    m3.click("#bUpd")
    m3.wait_for_timeout(2500)
    ok(m3.evaluate("typeof window.__antes==='undefined'"), "Atualizar recarrega o app")
    ok(m3.evaluate("sessionStorage.getItem('t')") == "Baixando a versão nova…|true", "tocar em Atualizar avisa na hora que está baixando")

    # aviso do que mudou na versão nova
    m3.evaluate("NOVO[APPV]='Teste de novidade.';S.vvista=null;S.view='A';render();closeMod()")
    m3.wait_for_timeout(300)
    m3.click("#bDia")
    m3.wait_for_timeout(300)
    ok("Teste de novidade." in m3.evaluate("document.body.textContent"), "depois de atualizar, o app conta o que mudou")
    ate(m3, "[data-act=novok]")
    m3.click("[data-act=novok]")
    m3.wait_for_timeout(300)
    ok("Teste de novidade." not in m3.evaluate("document.body.textContent") and m3.evaluate("S.vvista===APPV"),
       "'Entendi' fecha o aviso de novidades para sempre")
    ok(not err3, "atualização sem erros de JavaScript" + ("" if not err3 else ": " + "; ".join(err3[:3])))
    ctx3.close()

    # --- janela "Antes de começar" ---
    ctx4 = b.new_context(viewport={"width": 360, "height": 769})
    m4 = ctx4.new_page()
    m4.on("pageerror", lambda e: erros.append(str(e)))
    m4.goto(URL)
    m4.wait_for_timeout(600)
    m4.evaluate("S.view='A';save();render()")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("!!document.querySelector('#modal .mbox.dia')"), "ao entrar no treino, abre a janela Antes de começar")
    ok(m4.locator(".topframe,.top,.dayhead,#sessClock").count() == 0, "a tela do treino não tem mais título nem quadro de avisos")
    ok(m4.evaluate("document.querySelector('#content .snap').classList.contains('card')"), "a tela começa direto no 1º exercício")
    # muitos avisos: a janela vira partes, e cada parte cabe sem rolar
    m4.set_viewport_size({"width": 360, "height": 640})
    m4.evaluate("S.perfil={nivel:'2a',obj:'musculo',semana:'aaaaacr',min:'30',lesoes:['nada'],prior:['nada']};S.vvista=null;NOVO[APPV]=NOVO[APPV]||'Teste.';_pc={};_mod={t:'dia'};render()")
    m4.wait_for_timeout(300)
    partes = []
    for _ in range(8):
        partes.append(m4.evaluate("""(()=>{const b=document.querySelector('#modal .mbody'),x=document.querySelector('#modal .mbox').getBoundingClientRect();
          return [b.scrollHeight<=b.clientHeight+1&&x.top>=0&&x.bottom<=innerHeight+1,document.getElementById('mPg').textContent]})()"""))
        if not m4.locator("#modal .mfoot.mid:not([hidden])").count():
            break
        m4.click("#modal [data-act=dianext]")
        m4.wait_for_timeout(150)
    ok(len(partes) >= 2 and partes[0][1] == f"1 de {len(partes)}", "com muitos avisos, a janela se divide em partes (1 de N)")
    ok(m4.evaluate("!!document.querySelector('#modal .mfoot.fim:not([hidden]) .navb.ant:not([hidden])')"), "na última parte tem a seta para voltar")
    m4.click("#modal .mfoot.fim .navb.ant")
    m4.wait_for_timeout(150)
    ok(m4.evaluate(f"document.getElementById('mPg').textContent") == f"{len(partes)-1} de {len(partes)}", "a seta para a esquerda volta uma parte")
    m4.evaluate("_mod.pg=0;drawMod()")
    ok(m4.evaluate("!document.querySelector('#modal .navb.ant:not([hidden])')&&!!document.querySelector('#modal .mfoot.mid:not([hidden]) .navb.prox')"),
       "na 1ª parte só aparece a seta para a direita")
    m4.evaluate("_mod.pg=9;drawMod()")
    ok(all(x[0] for x in partes), "cada parte da janela cabe na tela sem rolar (360x640)")
    ok(m4.evaluate("!!document.querySelector('#modal .mfoot.fim:not([hidden]) [data-act=warmskip]')"), "o aquecimento vem na última parte")
    m4.set_viewport_size({"width": 360, "height": 769})
    m4.evaluate("S.perfil={};_pc={};_mod={t:'dia',pg:9};render()")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("""(()=>{const f=document.querySelector('#modal .mfoot.fim').getBoundingClientRect();return f.bottom<=innerHeight+1&&f.top>0})()"""),
       "o aquecimento fica sempre à vista no pé da janela")
    ok(m4.evaluate("""(()=>{const bs=[...document.querySelectorAll('#modal .mfoot.fim .actions button')];return bs.length===3&&new Set(bs.map(x=>Math.round(x.getBoundingClientRect().top))).size===1&&bs.every(x=>x.scrollWidth<=x.clientWidth+1)})()"""),
       "Iniciar, Já fiz e Pular na mesma linha em 360px")
    ate(m4, "[data-act=warmskip]")
    m4.click("[data-act=warmskip]")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("S.prog.A.warm==='pulou'&&!S.timer&&document.getElementById('modal').hidden"), "Pular fecha a janela sem cronômetro de aquecimento")
    m4.evaluate("render()")
    ok(m4.evaluate("document.getElementById('modal').hidden"), "depois de pular, a janela não volta sozinha")
    ok(m4.evaluate("""(()=>{const c=document.querySelector('.card').getBoundingClientRect(),t=document.getElementById('tabs').getBoundingClientRect(),bar=document.getElementById('timer').getBoundingClientRect();return c.top>=t.bottom-1&&c.bottom<=bar.top+1})()"""),
       "o 1º exercício cabe inteiro entre as abas e a barra")
    m4.click("#bDia")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("(()=>{const m=document.getElementById('modal');return !m.hidden&&m.textContent.includes('Aquecimento pulado')&&!m.querySelector('[data-act=warm]')})()"),
       "o botão Hoje reabre a janela e mostra que o aquecimento foi pulado")
    ate(m4, "#modal .mfoot.fim .prim")
    m4.click("#modal .mfoot.fim .prim")
    ok(m4.evaluate("document.getElementById('modal').hidden"), "'Ver o exercício' fecha a janela")
    m4.evaluate("delete S.prog.A;save();closeMod();for(const k in _diaVisto)delete _diaVisto[k];render()")
    m4.wait_for_timeout(300)
    ate(m4, "#modal [data-act=warm]")
    m4.click("#modal [data-act=warm]")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("S.prog.A.warm===true&&!!S.timer&&S.timer.label==='Aquecimento'&&document.getElementById('modal').hidden"), "Iniciar 5 min liga o cronômetro do aquecimento e fecha a janela")
    m4.click("#tab-G")
    m4.wait_for_timeout(200)
    ok(m4.evaluate("document.getElementById('bDia').hidden&&document.getElementById('modal').hidden"), "no Guia não tem botão Hoje nem janela")
    ok(m4.locator("#content .ev").count() == 0, "o Guia não repete os avisos do dia")
    m4.click("#tab-H")
    m4.wait_for_timeout(300)
    ok(m4.evaluate("(()=>{const m=document.getElementById('modal');return m.hidden||!m.querySelector('[data-act=warm]')})()"), "no treino em casa a janela não pede aquecimento")
    m4.evaluate("closeMod();S.view='A';render()")
    m4.wait_for_timeout(200)
    m4.click(f"#ex-{m4.evaluate('planOf(dayById(\'A\')).order[0]')} [data-act=mop][data-t=tips]")
    m4.wait_for_timeout(200)
    ok(m4.evaluate("!!document.querySelector('#modal .legend')"), "a legenda do desenho fica no 'Como fazer'")
    ctx4.close()

    # --- semana do perfil: dias de academia, casa e descanso ---
    ctx5 = b.new_context(viewport={"width": 360, "height": 769})
    ctx5.clock.install(time="2026-12-09T09:00:00")   # quarta-feira
    m5 = ctx5.new_page()
    m5.on("pageerror", lambda e: erros.append(str(e)))
    m5.goto(URL)
    m5.wait_for_timeout(500)
    ok(m5.evaluate("SEM()") == "aaaaacr" and m5.evaluate("WKF()") == 2.5, "sem resposta, a semana é seg a sex na academia (2,5 vezes cada treino)")
    m5.evaluate("S.perfil={dias:'4'};migraSemana()")
    ok(m5.evaluate("S.perfil.semana") == "aaraacr" and m5.evaluate("S.perfil.dias===undefined"), "perfil antigo de 4 dias vira a semana com descanso na quarta")
    m5.evaluate("S.perfil={semana:'aaraaar'};_pc={};S.view='A';closeMod();for(const k in _diaVisto)delete _diaVisto[k];render()")
    m5.wait_for_timeout(300)
    ok(m5.evaluate("!isTrainDay(today())&&isTrainDay(addD(today(),3))"), "quarta de descanso não conta como dia de treino; sábado de academia conta")
    ok("dia de descanso" in m5.evaluate("document.getElementById('modal').textContent") and "Bike leve" in m5.evaluate("document.getElementById('modal').textContent"), "no dia de descanso, a janela avisa e libera bike leve")
    ok(m5.evaluate("!!document.querySelector('#modal [data-act=warm]')"), "no dia de descanso dá para treinar mesmo assim")
    ok(m5.evaluate("WKF()") == 2.5 and m5.evaluate("REM.treino.days") == "MO,TU,TH,FR,SA", "lembrete da agenda segue os dias de academia")
    m5.evaluate("S.perfil={semana:'aacaacr'};_pc={};closeMod();for(const k in _diaVisto)delete _diaVisto[k];render()")
    m5.wait_for_timeout(300)
    ok("treino em casa" in m5.evaluate("document.getElementById('modal').textContent").lower(), "no dia de casa, a janela avisa e leva ao treino em casa")
    m5.evaluate("_mod.pg=0;drawMod()")
    ate(m5, "#modal [data-act=vercasa]")
    m5.click("#modal [data-act=vercasa]")
    m5.wait_for_timeout(300)
    ok(m5.evaluate("S.view") == "H", "'Abrir o treino em casa' abre a aba Casa")
    ok(m5.evaluate("WKF()") == 2, "com 4 dias de academia, cada treino roda 2 vezes por semana")
    # sugestão do personal pelo histórico: o dia útil em que menos treinou
    m5.evaluate("""(()=>{S.firstUse=addD(today(),-60);S.hist=[];for(let s=addD(today(),-56);s<today();s=addD(s,1)){const k=(pISO(s).getDay()+6)%7;if(k<5&&k!==3&&!holidayName(s))S.hist.push({d:'A',date:s})}
      S.perfil={semana:'aaaaacr'};})()""")
    sg = m5.evaluate("sugDescanso()")
    ok(sg["k"] == 3 and "quinta" in sg["txt"] and "faltas" in sg["txt"], "o personal sugere o dia útil em que você mais falta")
    m5.evaluate("S.hist=[];S.firstUse=today()")
    ok(m5.evaluate("sugDescanso().k") == 2, "sem histórico, sugere a quarta (divide a semana)")
    m5.evaluate("S.perfil={semana:'aaraacr'}")
    ok(m5.evaluate("sugDescanso().k") == 2 and "continuar" in m5.evaluate("sugDescanso().txt"), "já descansando na quarta, o personal confirma em vez de pedir outro descanso")
    ctx5.close()

    ok(not erros, "sem erros de JavaScript" + ("" if not erros else ": " + "; ".join(erros[:3])))
    b.close()

print("\n" + ("Tudo certo." if not falhas else f"{len(falhas)} falha(s)."))
sys.exit(1 if falhas else 0)
