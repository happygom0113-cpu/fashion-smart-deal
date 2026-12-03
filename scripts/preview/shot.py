"""390x844 모바일 뷰 스크린샷을 찍는 로컬 검수용 스크립트.

사용: python3 scripts/shot.py <url> <출력경로> [full] [높이]
"""
import asyncio
import sys

from playwright.async_api import async_playwright


async def main(url: str, out: str, full: bool = False, height: int = 844) -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        page = await browser.new_page(
            viewport={"width": 390, "height": height}, device_scale_factor=2
        )
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(900)
        await page.screenshot(path=out, full_page=full)
        await browser.close()


if __name__ == "__main__":
    asyncio.run(
        main(
            sys.argv[1],
            sys.argv[2],
            full=len(sys.argv) > 3 and sys.argv[3] == "full",
            height=int(sys.argv[4]) if len(sys.argv) > 4 else 844,
        )
    )
