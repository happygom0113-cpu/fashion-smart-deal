import { describe, expect, it } from "vitest";
import {
  buildDealUrl,
  canSearch,
  categories,
  dealCta,
  dealSummary,
  deals,
  keywordFor,
  withDirectionParticle,
} from "@/data/deals";

const find = (id: string) => deals.find((deal) => deal.id === id)!;

describe("브랜드 링크", () => {
  it("모든 브랜드 링크에 내 제휴 코드(A100704225)가 들어 있다", () => {
    for (const deal of deals) {
      expect(deal.affiliateBase).toContain("A100704225");
      expect(deal.affiliateBase).toContain(`m=${deal.id}`);
    }
  });

  it("검색이 되는 브랜드는 검색어가 인코딩된 검색 주소로 이어진다", () => {
    const wconcept = find("wconcept");
    const url = buildDealUrl(wconcept, "원피스");
    expect(url.startsWith("https://linkmoa.kr/click.php?m=wconcept&a=A100704225")).toBe(true);
    expect(url).toContain("tu=");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://m.wconcept.co.kr/Search?kwd=원피스",
    );
  });

  it("검색어가 비면 브랜드별 기본 검색어를 쓴다", () => {
    expect(keywordFor(find("halfclub1"), "   ")).toBe("원피스");
    expect(keywordFor(find("smk"), "")).toBe("스니커즈");
    const url = buildDealUrl(find("posty"), "");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://posty.kr/search?keyword=원피스",
    );
  });

  it("머스트잇은 머천트 대표 도메인(bestmore.net) 검색 주소로 이어지고 기본 검색어는 '가방'이다", () => {
    const mustit = find("mustit");
    expect(mustit.affiliateBase).toBe(
      "https://bestmore.net/click.php?m=mustit&a=A100704225&l=9999&l_cd1=3&l_cd2=0&tu=",
    );
    expect(keywordFor(mustit, "")).toBe("가방");
    let url = buildDealUrl(mustit, "");
    expect(url.startsWith("https://bestmore.net/click.php?m=mustit&a=A100704225")).toBe(true);
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://m.web.mustit.co.kr/v2/m/search/product?keyword=가방",
    );
    url = buildDealUrl(mustit, "루이비통");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://m.web.mustit.co.kr/v2/m/search/product?keyword=루이비통",
    );
    expect(dealCta(mustit, "가방")).toBe("‘가방’ 찾기");
    expect(dealSummary(mustit, "가방")).toBe("머스트잇에서 ‘가방’ 검색 결과로 이동해요");
  });

  it("슈마커는 신발 검색어일 때만 통합검색 주소로 이어진다", () => {
    const smk = find("smk");
    for (const keyword of ["스니커즈", "운동화", "구두", "부츠", "샌들", "로퍼", "슬리퍼"]) {
      expect(dealCta(smk, keyword)).toBe(`‘${keyword}’ 찾기`);
      const url = buildDealUrl(smk, keyword);
      expect(url.startsWith("https://linkmoa.kr/click.php?m=smk&a=A100704225")).toBe(true);
      expect(decodeURIComponent(decodeURIComponent(url))).toContain(
        `https://m.shoemarker.co.kr/ASP/Product/SearchProductList.asp?SearchWord=${keyword}`,
      );
    }
  });

  it("슈마커는 신발이 아닌 검색어면 0건 대신 브랜드관 메인으로 보낸다", () => {
    const smk = find("smk");
    for (const keyword of ["주얼리", "원피스", "니트", "아우터", "가방"]) {
      expect(canSearch(smk, keyword)).toBe(false);
      expect(dealCta(smk, keyword)).toBe("혜택 보기");
      const url = buildDealUrl(smk, keyword);
      expect(decodeURIComponent(decodeURIComponent(url))).toContain(smk.siteUrl);
    }
  });

  it("조셉은 en-kr 경로로 이어진다", () => {
    const joseph = find("joseph");
    expect(joseph.siteUrl).toBe("https://www.joseph-fashion.com/en-kr");
    const url = buildDealUrl(joseph, "니트");
    expect(decodeURIComponent(decodeURIComponent(url))).toContain(
      "https://www.joseph-fashion.com/en-kr",
    );
  });

  it("검색 주소가 없는 브랜드는 브랜드관 첫 화면으로 이동한다", () => {
    for (const id of ["arket", "farfetch", "hfashion", "shein", "jestina"]) {
      const deal = find(id);
      expect(deal.search).toBeNull();
      expect(canSearch(deal, "원피스")).toBe(false);
      expect(dealCta(deal, "원피스")).toBe("브랜드관 보기");
      const url = buildDealUrl(deal, "원피스");
      expect(decodeURIComponent(decodeURIComponent(url))).toContain(deal.siteUrl);
    }
  });

  it("이동 확인 창 요약에 브랜드 이름과 검색어가 담긴다", () => {
    expect(dealSummary(find("wconcept"), "니트")).toBe("W컨셉에서 ‘니트’ 검색 결과로 이동해요");
    expect(dealSummary(find("farfetch"), "")).toBe("파페치 브랜드관으로 이동해요");
  });

  it("버튼 문구는 검색과 브랜드관 이동을 구분한다", () => {
    expect(dealCta(find("halfclub1"), "니트")).toBe("‘니트’ 찾기");
    expect(dealCta(find("stockx"), "스니커즈")).toBe("브랜드관 보기");
  });
});

describe("브랜드 구성", () => {
  it("19개 브랜드가 3개 분야에 모두 들어 있다", () => {
    expect(deals).toHaveLength(19);
    for (const category of categories) {
      expect(deals.some((deal) => deal.category === category.id)).toBe(true);
    }
  });

  it("모다 오페란디는 빠지고, 모바일 추적이 되는 브랜드만 들어 있다", () => {
    const ids = deals.map((deal) => deal.id);
    expect(ids).not.toContain("operandi");
    for (const id of ["wconcept", "halfclub1", "posty", "arket", "farfetch", "mustit", "smk", "shein"]) {
      expect(ids).toContain(id);
    }
  });

  it("토스 정책상 넣을 수 없는 업종(렌터카·금융·병원·재능중개)은 없다", () => {
    const banned = /렌터카|쏘카|제주패스|도요타|대출|보험|신용|인증서|세금계산서|숨고|병원|의원/;
    for (const deal of deals) {
      expect(banned.test(deal.name)).toBe(false);
      expect(banned.test(deal.shortDesc)).toBe(false);
      expect(banned.test(deal.badge)).toBe(false);
      expect(banned.test(deal.siteUrl)).toBe(false);
    }
  });

  it("가격·할인율 같은 숫자 문구를 쓰지 않는다", () => {
    const banned = /최저가|최대\s*\d|%|원~|\d{2,3},\d{3}원/;
    for (const deal of deals) {
      const text = [deal.name, deal.shortDesc, deal.badge].join(" ");
      expect(banned.test(text)).toBe(false);
    }
  });
});

describe("조사 고르기", () => {
  it("받침에 따라 로/으로를 고른다", () => {
    expect(withDirectionParticle("아르켓")).toBe("아르켓으로");
    expect(withDirectionParticle("파페치")).toBe("파페치로");
    expect(withDirectionParticle("HBX")).toBe("HBX으로");
  });
});
