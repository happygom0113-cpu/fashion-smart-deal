import { describe, expect, it } from "vitest";
import { dealCovers } from "@/data/covers";
import { deals } from "@/data/deals";

describe("카드 커버", () => {
  it("모든 브랜드에 커버 이미지가 연결돼 있다", () => {
    for (const deal of deals) {
      expect(dealCovers[deal.id], `${deal.name}(${deal.id}) 커버 없음`).toBeTruthy();
    }
  });

  it("브랜드 목록에 없는 커버가 남아 있지 않다", () => {
    const ids = new Set(deals.map((deal) => deal.id));
    for (const id of Object.keys(dealCovers)) {
      expect(ids.has(id), `${id} 커버는 브랜드 목록에 없음`).toBe(true);
    }
  });
});
