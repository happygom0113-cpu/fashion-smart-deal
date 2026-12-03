"""이마트몰·롯데온 교체 후 카드 화면 검수용 스크린샷 (390×844, 2배)."""
import asyncio

from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"
OUT = "/workspace/downloads"


async def card_shot(page, name: str, path: str) -> None:
    card = page.locator("article", has_text=name).first
    await card.scroll_into_view_if_needed()
    await page.wait_for_timeout(600)
    await page.screenshot(path=path)
    print(name, "카드 캡처 완료:", path)


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(
            viewport={"width": 390, "height": 844}, device_scale_factor=2
        )
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        await page.goto(BASE + "/#/", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        print("전체 카드 수:", await page.locator("article").count())

        await page.get_by_role("tab", name="식품·건강").click()
        await page.wait_for_timeout(700)
        print("식품·건강 카드 수:", await page.locator("article").count())
        await card_shot(page, "이마트몰", f"{OUT}/lifedeal_card_emart_20261202.png")
        # 이동 확인 창
        card = page.locator("article", has_text="이마트몰").first
        await card.locator("button[aria-haspopup]").click()
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUT}/lifedeal_sheet_emart_20261202.png")
        print("이마트몰 다이얼로그:", await page.locator("[role=dialog]").count())
        await page.keyboard.press("Escape")
        await page.wait_for_timeout(300)

        await page.get_by_role("tab", name="종합쇼핑").click()
        await page.wait_for_timeout(700)
        print("종합쇼핑 카드 수:", await page.locator("article").count())
        await card_shot(page, "롯데온", f"{OUT}/lifedeal_card_lotteon_20261202.png")

        # 롯데온 카드 이동 확인 창 (검색어 넘김 문구 확인)
        card = page.locator("article", has_text="롯데온").first
        await card.locator("button[aria-haspopup]").click()
        await page.wait_for_timeout(600)
        await page.screenshot(path=f"{OUT}/lifedeal_sheet_lotteon_20261202.png")
        print("롯데온 다이얼로그:", await page.locator("[role=dialog]").count())

        print("pageerror:", errors)
        await browser.close()


asyncio.run(main())
