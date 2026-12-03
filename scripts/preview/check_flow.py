"""리디자인 동작 검수 — 예시 카드 → 분야 필터, 여행지 전환, 이동 확인 창."""
import asyncio
import sys

from playwright.async_api import async_playwright


async def main(url: str) -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(700)

        # 1) 예시 카드(시부야 스카이) 누르기 → 투어·액티비티만 남는지
        await page.get_by_role("button", name="시부야 스카이 전망대 & 디즈니랜드 패스").click()
        await page.wait_for_timeout(900)
        heading = await page.get_by_role("heading", name="투어·액티비티 파트너").count()
        count = await page.locator("article").count()
        print("theme_click_heading:", heading, "cards_after_filter:", count)
        await page.screenshot(path="/workspace/downloads/tp_flow_1_theme_filter.png")

        # 2) 전체 탭으로 되돌리기
        await page.get_by_role("tab", name="전체").click()
        await page.wait_for_timeout(600)
        print("cards_after_all:", await page.locator("article").count())
        await page.screenshot(path="/workspace/downloads/tp_flow_2_all.png")

        # 3) 오사카 칩으로 여행지 바꾸기
        await page.evaluate("window.scrollTo(0, 0)")
        await page.get_by_role("button", name="오사카", exact=True).click()
        await page.wait_for_timeout(600)
        osaka_cards = await page.get_by_text("오사카에서 많이 찾아요").count()
        print("osaka_section:", osaka_cards)
        await page.screenshot(path="/workspace/downloads/tp_flow_3_osaka.png")

        # 4) 파트너 카드 버튼 → 이동 확인 창
        await page.get_by_role("button", name="호텔스컴바인에서 조건 검색하기").first.click()
        await page.wait_for_timeout(700)
        dialog = await page.get_by_text("이동할까요?").count()
        print("dialog_open:", dialog)
        await page.screenshot(path="/workspace/downloads/tp_flow_4_dialog.png")

        await browser.close()


asyncio.run(main(sys.argv[1]))
