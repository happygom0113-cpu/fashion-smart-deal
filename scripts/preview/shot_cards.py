"""파트너 카드 리디자인 검수용 스크린샷 (390×844)."""
import asyncio
import sys

from playwright.async_api import async_playwright


async def main(url: str) -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(1500)

        await page.screenshot(path="/workspace/downloads/travelprice_photo_cards_top_20261202.png")

        cards = page.locator("article")
        print("카드 수:", await cards.count())
        first = cards.first
        await first.scroll_into_view_if_needed()
        await page.wait_for_timeout(600)
        await page.screenshot(path="/workspace/downloads/travelprice_photo_cards_list_20261202.png")
        await first.screenshot(path="/workspace/downloads/travelprice_photo_card_single_20261202.png")

        # 두 번째 카드도 한 장 (사진이 다른지 확인)
        second = cards.nth(1)
        await second.scroll_into_view_if_needed()
        await page.wait_for_timeout(400)
        await second.screenshot(path="/workspace/downloads/travelprice_photo_card_single2_20261202.png")

        # 카드 전체 클릭 → 이동 확인 창
        await first.locator("button[aria-haspopup]").click()
        await page.wait_for_timeout(900)
        await page.screenshot(path="/workspace/downloads/travelprice_photo_cards_sheet_20261202.png")
        print("다이얼로그:", await page.locator("[role=dialog]").count())

        # 닫고 전체 페이지
        await page.keyboard.press("Escape")
        await page.wait_for_timeout(500)
        await page.evaluate("window.scrollTo(0, 0)")
        await page.wait_for_timeout(400)
        await page.screenshot(
            path="/workspace/downloads/travelprice_photo_cards_20261202.png", full_page=True
        )
        height = await page.evaluate("document.body.scrollHeight")
        print("페이지 높이:", height)

        # 다크 모드 확인
        await page.evaluate("document.documentElement.classList.add('dark')")
        await page.wait_for_timeout(500)
        await first.scroll_into_view_if_needed()
        await page.wait_for_timeout(400)
        await page.screenshot(path="/workspace/downloads/travelprice_photo_cards_dark_20261202.png")

        await browser.close()


asyncio.run(main(sys.argv[1]))
