"""Testes da vitrine dos cafés e das fichas /cafes/<slug>/ do Site07.

Uso (com o servidor no ar, http://127.0.0.1:4180):
    python -P tests-browser/test_vitrine.py

Cobre: setas da vitrine (sem troca automática), clique no card leva à ficha, ficha com
preço e link do WhatsApp, volta à home, fotos carregadas, sem estouro horizontal em 390 px,
console sem erros de página. Espera condições, nunca tempos fixos.
"""
import os
import pathlib
import sys

from playwright.sync_api import sync_playwright

BASE = os.environ.get("SITE_URL", "http://127.0.0.1:4180").rstrip("/")
SHOTS = pathlib.Path(__file__).resolve().parent.parent / "shots"
SHOTS.mkdir(exist_ok=True)
FALHAS = []


def checar(nome, cond, detalhe=""):
    print(("OK   " if cond else "FALHA ") + nome + ("" if cond else (" — " + detalhe if detalhe else "")))
    if not cond:
        FALHAS.append(nome)


def erros_de(page, lista):
    page.on("console", lambda m: lista.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: lista.append(str(e)))


def sem_estouro(page):
    return page.evaluate("() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1")


def fotos_ok(page):
    return page.evaluate("() => Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)")


def testar_desktop(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
    page = ctx.new_page()
    erros = []
    erros_de(page, erros)
    page.goto(BASE + "/", wait_until="load")
    page.wait_for_function("() => document.querySelectorAll('.vitrine-slide').length === 3")
    page.locator(".vitrine").scroll_into_view_if_needed()
    page.wait_for_function("() => document.querySelector('.vitrine-contador') !== null")
    checar("vitrine: três cafés", page.locator(".vitrine-slide").count() == 3)
    checar("vitrine: contador começa em 1 de 3", page.locator(".vitrine-contador").inner_text().strip() == "1 de 3")
    checar("vitrine: seta anterior desligada no início", page.get_by_label("Café anterior").is_disabled())

    page.get_by_label("Próximo café").click()
    page.wait_for_function("() => document.querySelector('.vitrine-contador').textContent.trim() === '2 de 3'")
    checar("vitrine: seta avança para 2 de 3", True)
    page.screenshot(path=str(SHOTS / "vitrine-1440.png"))

    page.locator(".vitrine-slide a").nth(1).click()
    page.wait_for_url("**/cafes/sul-de-minas/")
    checar("ficha: clique no café abre /cafes/sul-de-minas/", page.url.endswith("/cafes/sul-de-minas/"), page.url)
    checar("ficha: h1 com o nome do café", page.locator("h1").inner_text().strip() == "Sul de Minas")
    checar("ficha: preço visível", "R$ 58" in page.locator(".produto-ficha").inner_text())
    href = page.locator(".produto-acoes a.botao-principal").get_attribute("href") or ""
    checar("ficha: link do WhatsApp com o café", ("wa.me" in href or "api.whatsapp.com" in href) and "Sul" in href, href)
    checar("ficha: migalhas leva à vitrine", page.locator(".migalhas a").get_attribute("href") == "/#cafes")
    checar("ficha: logo volta à home", page.locator("a.marca").get_attribute("href") == "/")
    checar("ficha: fotos carregadas", fotos_ok(page))
    page.screenshot(path=str(SHOTS / "ficha-sul-1440.png"))
    page.get_by_role("link", name="Ver os outros cafés").click()
    page.wait_for_url("**/#cafes")
    checar("ficha: botão volta aos outros cafés", "#cafes" in page.url, page.url)
    checar("ficha: sem erros de console", not erros, "; ".join(erros))
    ctx.close()
    b.close()


def testar_celular(p):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                        reduced_motion="no-preference", device_scale_factor=2)
    page = ctx.new_page()
    erros = []
    erros_de(page, erros)
    page.goto(BASE + "/", wait_until="load")
    page.wait_for_function("() => document.querySelectorAll('.vitrine-slide').length === 3")
    page.locator(".vitrine").scroll_into_view_if_needed()
    page.wait_for_function("() => document.querySelector('.vitrine-trilho').scrollWidth > document.querySelector('.vitrine-trilho').clientWidth")
    checar("celular: vitrine rola na horizontal", True)
    checar("celular: sem estouro horizontal na home", sem_estouro(page))
    page.locator(".vitrine").screenshot(path=str(SHOTS / "vitrine-390.png"))
    page.goto(BASE + "/cafes/cerrado/", wait_until="load")
    page.wait_for_function("() => document.querySelector('.produto-ficha') !== null")
    checar("celular: ficha sem estouro horizontal", sem_estouro(page))
    checar("celular: ficha com fotos carregadas", fotos_ok(page))
    page.screenshot(path=str(SHOTS / "ficha-cerrado-390.png"), full_page=True)
    checar("celular: ficha sem erros de console", not erros, "; ".join(erros))
    ctx.close()
    b.close()


def main():
    with sync_playwright() as p:
        testar_desktop(p)
        testar_celular(p)
    if FALHAS:
        print(f"\n{len(FALHAS)} falha(s): " + ", ".join(FALHAS))
        sys.exit(1)
    print("\nTodos os testes da vitrine e das fichas passaram.")


if __name__ == "__main__":
    main()
