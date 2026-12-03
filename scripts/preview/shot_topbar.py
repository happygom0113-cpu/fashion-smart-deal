"""최상단 광고·제휴 띠 검수용 스크린샷 (390×844). dist를 로컬로 서빙해 찍어요."""
import asyncio
import functools
import http.server
import socket
import socketserver
import threading

from playwright.async_api import async_playwright

ROOT = "/workspace/travel-smart-deal/dist"


def serve() -> tuple[socketserver.TCPServer, int]:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)

    class Quiet(socketserver.TCPServer):
        allow_reuse_address = True

    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    httpd = Quiet(("127.0.0.1", port), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, port


async def main() -> None:
    httpd, port = serve()
    url = f"http://127.0.0.1:{port}/"
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(900)
        await page.screenshot(path="/workspace/downloads/travelprice_top_bar_disclosure_20261202.png")

        note = page.locator('[role="note"]').first
        box = await note.bounding_box()
        m = await note.locator("p").evaluate(
            """el => {
                const cs = getComputedStyle(el);
                const range = document.createRange();
                range.selectNodeContents(el);
                const rects = [...range.getClientRects()].filter(r => r.width > 0);
                return {
                  clientWidth: el.clientWidth,
                  scrollWidth: el.scrollWidth,
                  scrollHeight: el.scrollHeight,
                  lineHeight: cs.lineHeight,
                  fontSize: cs.fontSize,
                  lines: rects.length,
                  color: cs.color,
                  bg: getComputedStyle(el.parentElement).backgroundColor,
                  text: el.innerText,
                };
            }"""
        )
        print("note_box:", box)
        print("paragraph:", m)
        await browser.close()
    httpd.shutdown()


asyncio.run(main())
