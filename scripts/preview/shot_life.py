"""생활혜택모아 390×844 검수용 스크린샷."""
import asyncio
import sys

from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(
            viewport={"width": 390, "height": 844}, device_scale_factor=2
        )
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        await page.goto(BASE + "/#/", wait_until="networkidle")
        await page.wait_for_timeout(1200)
        await page.screenshot(path="/workspace/downloads/lifedeal_preview_top_20261202.png")

        # 종합쇼핑 카드 목록 (카드 두 장이 온전히 보이는 위치)
        await page.get_by_role("tab", name="종합쇼핑").click()
        await page.wait_for_timeout(700)
        await page.evaluate("window.scrollTo(0, 640)")
        await page.wait_for_timeout(800)
        print("scrollY", await page.evaluate("window.scrollY"))
        await page.screenshot(path="/workspace/downloads/lifedeal_preview_cards_20261202.png")

        print("카드 수:", await page.locator("article").count())

        # 인기 검색어 칩 → 리스트 이동 확인
        await page.evaluate("window.scrollTo(0, 0)")
        await page.wait_for_timeout(300)
        await page.get_by_role("button", name="무선이어폰").click()
        await page.wait_for_timeout(900)
        await page.screenshot(path="/workspace/downloads/lifedeal_preview_keyword_20261202.png")

        # 카드 클릭 → 이동 확인 창
        card = page.locator("article").first
        await card.scroll_into_view_if_needed()
        await card.locator("button[aria-haspopup]").click()
        await page.wait_for_timeout(700)
        await page.screenshot(path="/workspace/downloads/lifedeal_preview_sheet_20261202.png")
        print("다이얼로그:", await page.locator("[role=dialog]").count())

        await page.keyboard.press("Escape")
        await page.wait_for_timeout(300)

        # 전체 페이지 (검수 참고, 전체 분야)
        page2 = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page2.goto(BASE + "/#/", wait_until="networkidle")
        await page2.wait_for_timeout(1200)
        print("페이지 높이:", await page2.evaluate("document.body.scrollHeight"))
        await page2.screenshot(
            path="/workspace/downloads/lifedeal_preview_full_20261202.png", full_page=True
        )

        # 약관 화면
        await page.goto(BASE + "/#/terms", wait_until="networkidle")
        await page.wait_for_timeout(500)
        await page.screenshot(path="/workspace/downloads/lifedeal_preview_terms_20261202.png")

        print("페이지 에러:", errors)
        await browser.close()


asyncio.run(main())
