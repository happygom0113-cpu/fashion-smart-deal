"""390x844 뷰포트를 구간별로 캡처하는 검수용 스크립트."""
import asyncio
import sys

from playwright.async_api import async_playwright


async def main(url: str) -> None:
    positions = [0, 620, 1180, 1800, 2600]
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(800)
        for i, y in enumerate(positions):
            await page.evaluate(f"window.scrollTo(0, {y})")
            await page.wait_for_timeout(350)
            await page.screenshot(path=f"/workspace/downloads/tp_section_{i}.png")
        await browser.close()


asyncio.run(main(sys.argv[1]))
