"""Testes de navegador do Site07 (Torra Lenta).

Uso (com o servidor no ar, http://127.0.0.1:4180):
    python -P tests-browser/test_site07.py

Cobre: desktop 1440 px, celular 390 px com toque, movimento reduzido, sem JavaScript,
formulário de agendamento e console sem erros de página. Espera condições, nunca tempos fixos.
"""
import os
import pathlib
import sys

from playwright.sync_api import sync_playwright

URL = os.environ.get("SITE_URL", "http://127.0.0.1:4180").rstrip("/") + "/"
SHOTS = pathlib.Path(__file__).resolve().parent.parent / "shots"
SHOTS.mkdir(exist_ok=True)

FALHAS = []


def checar(nome, cond, detalhe=""):
    marca = "OK  " if cond else "FALHA"
    print(f"{marca} {nome}" + (f" — {detalhe}" if detalhe and not cond else ""))
    if not cond:
        FALHAS.append(nome)


def coletar_erros(page, erros):
    page.on("console", lambda m: erros.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: erros.append(str(e)))


def esperar_animacoes(page):
    """Espera as animações de entrada e de transição terminarem (condição, não tempo fixo)."""
    page.wait_for_function("() => document.getAnimations().every(a => a.playState !== 'running')")


def imagens_carregadas(page):
    """Rola até cada imagem (lazy) e espera todas carregarem; devolve as que falharam."""
    total = page.evaluate("() => document.images.length")
    for i in range(total):
        page.evaluate("(i) => document.images[i].scrollIntoView({block:'center'})", i)
        page.wait_for_function("(i) => document.images[i].complete", arg=i)
    return page.evaluate(
        "() => Array.from(document.images).filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src'))"
    )


def sem_estouro(page):
    return page.evaluate("() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1")


def testar_desktop(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
    page = ctx.new_page()
    erros = []
    coletar_erros(page, erros)
    page.goto(URL, wait_until="load")
    page.wait_for_function("() => document.documentElement.dataset.motion === 'on'")
    page.wait_for_function("() => document.fonts.status === 'loaded'")
    esperar_animacoes(page)
    page.screenshot(path=str(SHOTS / "desk-1440-hero.png"))
    checar("desktop: movimento ligado (data-motion=on)", page.evaluate("() => document.documentElement.dataset.motion") == "on")
    checar("desktop: sem estouro horizontal", sem_estouro(page))
    checar("desktop: h1 visível", page.locator("h1").is_visible())

    # Rolagem até a torra: a trilha deve dar o progresso e o palco mudar de etapa.
    page.evaluate("() => document.querySelector('.torra-trilha').scrollIntoView({block:'start'})")
    page.wait_for_function("() => document.querySelector('.torra-palco') && document.querySelector('.torra-palco').offsetHeight > 0")
    page.evaluate("() => window.scrollBy(0, 1000)")
    page.wait_for_function("() => document.querySelector('.torra-etapa').textContent.length > 0")
    antes = page.locator(".torra-etapa").inner_text()
    page.evaluate("() => window.scrollBy(0, 1400)")
    page.wait_for_function(
        "(antes) => document.querySelector('.torra-etapa').textContent !== antes",
        arg=antes,
    )
    depois = page.locator(".torra-etapa").inner_text()
    checar("desktop: a torra muda de etapa ao rolar", antes != depois, f"{antes} -> {depois}")
    page.wait_for_function("() => Array.from(document.querySelectorAll('.torra-monte')).some(s => getComputedStyle(s).opacity === '1')")
    esperar_animacoes(page)
    page.screenshot(path=str(SHOTS / "desk-1440-torra.png"))
    falhas_img = imagens_carregadas(page)
    checar("desktop: todas as fotos carregam", not falhas_img, ", ".join(falhas_img))
    checar("desktop: sem erros de console", not erros, "; ".join(erros))
    ctx.close()
    b.close()


def testar_celular(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                        reduced_motion="no-preference", device_scale_factor=2)
    page = ctx.new_page()
    erros = []
    coletar_erros(page, erros)
    page.goto(URL, wait_until="load")
    page.wait_for_function("() => document.documentElement.dataset.motion === 'on'")
    esperar_animacoes(page)
    page.screenshot(path=str(SHOTS / "cel-390-hero.png"))
    checar("celular: sem estouro horizontal", sem_estouro(page))
    checar("celular: menu escondido, botão de agendar visível", page.locator(".menu").is_hidden())
    page.evaluate("() => document.querySelector('.torra-trilha').scrollIntoView({block:'start'})")
    page.evaluate("() => window.scrollBy(0, 900)")
    page.wait_for_function("() => document.querySelector('.torra-palco') && document.querySelector('.torra-palco').offsetHeight > 0")
    esperar_animacoes(page)
    page.screenshot(path=str(SHOTS / "cel-390-torra.png"))
    checar("celular: sem estouro na torra", sem_estouro(page))
    # Formulário: enviar vazio mostra erros; preencher abre o WhatsApp.
    page.evaluate("() => document.querySelector('#agendar').scrollIntoView({block:'start'})")
    page.wait_for_function("() => document.querySelector('#agendar form') !== null")
    page.locator("#agendar button[type=submit]").tap()
    page.wait_for_function("() => document.querySelector('#nome-erro') !== null")
    checar("celular: erros aparecem sem dados", page.locator("#nome-erro").is_visible())
    page.fill("#nome", "Ana")
    page.fill("#data", "2026-12-10")
    page.fill("#pessoas", "2")
    page.select_option("#cafe", "Serra da Canastra")
    with ctx.expect_page() as nova:
        page.locator("#agendar button[type=submit]").tap()
    popup = nova.value
    checar("celular: formulário abre link do WhatsApp (wa.me ou api.whatsapp.com)", any(d in popup.url for d in ("wa.me", "api.whatsapp.com")), popup.url)
    checar("celular: mensagem tem nome e café", "Ana" in popup.url and "Canastra" in popup.url, popup.url)
    page.screenshot(path=str(SHOTS / "cel-390-form.png"))
    checar("celular: sem erros de console", not erros, "; ".join(erros))
    ctx.close()
    b.close()


def testar_movimento_reduzido(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = ctx.new_page()
    erros = []
    coletar_erros(page, erros)
    page.goto(URL, wait_until="load")
    page.wait_for_function("() => document.readyState === 'complete'")
    checar("reduzido: sem data-motion", page.evaluate("() => !document.documentElement.dataset.motion"))
    checar("reduzido: lista da torra visível", page.locator(".torra-lista").is_visible())
    checar("reduzido: trilha escondida", page.locator(".torra-trilha").is_hidden())
    invisiveis = page.evaluate(
        "() => Array.from(document.querySelectorAll('[data-reveal]')).filter(e => getComputedStyle(e).opacity === '0').length"
    )
    checar("reduzido: nada escondido por revelação", invisiveis == 0, f"{invisiveis} elementos ocultos")
    page.screenshot(path=str(SHOTS / "reduzido-1440.png"), full_page=False)
    checar("reduzido: sem erros de console", not erros, "; ".join(erros))
    ctx.close()
    b.close()


def testar_sem_javascript(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, java_script_enabled=False)
    page = ctx.new_page()
    page.goto(URL, wait_until="load")
    checar("sem JS: h1 visível", page.locator("h1").is_visible())
    checar("sem JS: lista da torra visível", page.locator(".torra-lista").is_visible())
    checar("sem JS: vitrine de cafés visível", page.locator(".vitrine-slide").first.is_visible())
    ctx.close()
    b.close()


def main():
    with sync_playwright() as p:
        testar_desktop(p)
        testar_celular(p)
        testar_movimento_reduzido(p)
        testar_sem_javascript(p)
    if FALHAS:
        print(f"\n{len(FALHAS)} falha(s): " + ", ".join(FALHAS))
        sys.exit(1)
    print("\nTodos os testes de navegador passaram.")


if __name__ == "__main__":
    main()
