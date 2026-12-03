"""390x844 모바일 뷰포트 프리뷰 스크린샷 (fashion-smart-deal)."""
import asyncio
import sys

from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4174/"


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page.goto(URL, wait_until="networkidle")
        await page.wait_for_timeout(1200)
        await page.screenshot(path="/workspace/downloads/fashiondeal_preview_top_20261202.png")
        # 첫 카드들이 보이도록 스크롤
        await page.evaluate("window.scrollTo(0, 560)")
        await page.wait_for_timeout(700)
        await page.screenshot(path="/workspace/downloads/fashiondeal_preview_cards_20261202.png")
        # 이동 확인 창
        await page.get_by_role("button", name="W컨셉 ‘원피스’ 찾기").first.click()
        await page.wait_for_timeout(800)
        await page.screenshot(path="/workspace/downloads/fashiondeal_preview_dialog_20261202.png")
        print("dialog:", await page.get_by_text("이동할까요?").count())
        await browser.close()


asyncio.run(main())
