/**
 * 패션 브랜드관 파트너 목록이에요.
 *
 * - 결제·배송·환불은 전부 파트너사에서 이루어져요. 앱은 상품을 팔지 않아요.
 * - 가격·할인율·순위 같은 숫자는 절대 넣지 않아요. (앱인토스 심사 반려 사유)
 * - affiliateBase는 링크프라이스 어필리에이트 센터의 '딥링크 변환'으로 만든
 *   클릭 주소 틀(linkmoa.kr)이에요. 뒤에 인코딩한 목적지 주소를 붙여 사용해요.
 * - search: 파트너사 사이트의 검색 주소 틀. {kw} 자리에 검색어가 들어가요.
 *   모바일에서 검색 결과가 확인된 파트너만 주소를 넣었고, 나머지는 null이에요.
 *   그때는 사이트 첫 화면(브랜드관)으로 이동해요.
 */

export type CategoryId = "domestic" | "global" | "shoes";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  description: string;
}

export interface Deal {
  id: string;
  name: string;
  category: CategoryId;
  /** 파트너사 공식 사이트 주소 (검색 주소가 없을 때 이동해요) */
  siteUrl: string;
  /** 링크프라이스 제휴 클릭 주소. 뒤에 인코딩한 목적지 URL을 붙여요. */
  affiliateBase: string;
  /** 카드 사진 아래 한 줄 설명 */
  shortDesc: string;
  /** 카드 하단 왼쪽 알약 뱃지 (가격·할인율 문구 금지) */
  badge: string;
  /** 검색어를 입력하지 않았을 때 이 파트너에 기본으로 넘길 검색어 */
  defaultKeyword: string | null;
  /** 파트너사 검색 주소 틀. null이면 사이트 첫 화면으로 이동해요. */
  search: string | null;
  /**
   * 검색 주소를 써도 되는 검색어 목록이에요. 비어 있으면 어떤 검색어든 검색 주소로 넘겨요.
   * 특정 품목만 검색이 되는 파트너(예: 슈마커는 신발만)에 써요.
   */
  searchKeywords?: string[];
  /** 검색 없이 브랜드관 첫 화면으로 이동할 때 보여 줄 버튼 문구 */
  browseCta?: string;
}

export const categories: Category[] = [
  { id: "domestic", label: "국내·컨템포러리", emoji: "🏙️", description: "국내 편집숍·브랜드몰" },
  { id: "global", label: "글로벌·럭셔리", emoji: "🌍", description: "해외 부티크·셀렉트숍" },
  { id: "shoes", label: "슈즈·잡화", emoji: "👠", description: "스니커·가방·주얼리" },
];

const A = "A100704225";

/** 딥링크 변환기(링크프라이스 어필리에이트 센터)로 만든 클릭 주소 틀이에요. */
const base = (code: string, host = "linkmoa.kr") =>
  `https://${host}/click.php?m=${code}&a=${A}&l=9999&l_cd1=3&l_cd2=0&tu=`;

/**
 * 2026-12-03 링크프라이스(arcana_60 / A100704225)에서 자동승인 신청해 승인된
 * 패션 머천트 중, 모바일 웹 추적이 되고 앱에 넣을 만한 18곳에
 * 2026-12-12 재오픈한 머스트잇(mustit, 명품 편집숍)을 더해 19곳이에요.
 * 모다 오페란디는 광고 효과 인정 기간이 0일이라 넣지 않았어요.
 */
export const deals: Deal[] = [
  // 국내·컨템포러리
  {
    id: "wconcept",
    name: "W컨셉",
    category: "domestic",
    siteUrl: "https://m.wconcept.co.kr",
    affiliateBase: base("wconcept"),
    shortDesc: "국내 디자이너 브랜드 편집숍",
    badge: "디자이너 브랜드",
    defaultKeyword: "원피스",
    // 모바일 검색 화면에서 '원피스' 검색 결과가 나오는 것을 확인했어요. (2026-12-03)
    search: "https://m.wconcept.co.kr/Search?kwd={kw}",
  },
  {
    id: "halfclub1",
    name: "하프클럽",
    category: "domestic",
    siteUrl: "https://m.halfclub.com",
    affiliateBase: base("halfclub1"),
    shortDesc: "패션·골프·아웃도어 아울렛",
    badge: "패션 아울렛",
    defaultKeyword: "원피스",
    // 하프클럽 모바일은 /search/{검색어} 형태로 결과를 보여줘요. (사이트 링크 확인, 2026-12-03)
    search: "https://m.halfclub.com/search/{kw}",
  },
  {
    id: "posty",
    name: "포스티",
    category: "domestic",
    siteUrl: "https://posty.kr",
    affiliateBase: base("posty"),
    shortDesc: "백화점 브랜드 시즌오프 편집숍",
    badge: "백화점 브랜드",
    defaultKeyword: "원피스",
    // 모바일 검색 결과 화면 확인 (2026-12-03)
    search: "https://posty.kr/search?keyword={kw}",
  },
  {
    id: "hfashion",
    name: "H패션몰",
    category: "domestic",
    siteUrl: "https://m.hfashionmall.com",
    affiliateBase: base("hfashion"),
    shortDesc: "한섬·수입 브랜드 아울렛",
    badge: "브랜드 아울렛",
    // 검색 주소가 없는 구조(팝업 검색)라 브랜드관 첫 화면으로 이동해요.
    defaultKeyword: null,
    search: null,
  },
  {
    id: "benetton1",
    name: "베네통몰",
    category: "domestic",
    siteUrl: "https://www.benettonmall.com",
    affiliateBase: base("benetton1"),
    shortDesc: "컬러 니트·캐주얼 공식몰",
    badge: "이탈리안 캐주얼",
    // /search 페이지가 검색어를 받지 않아 첫 화면으로만 연결해요. (2026-12-03 확인)
    defaultKeyword: null,
    search: null,
  },

  // 글로벌·럭셔리
  {
    id: "arket",
    name: "아르켓",
    category: "global",
    siteUrl: "https://www.arket.com/ko-kr",
    affiliateBase: base("arket"),
    shortDesc: "노르딕 미니멀 데일리웨어",
    badge: "노르딕 라이프스타일",
    // 한국 사이트(ko-kr)로 연결되는 것을 확인했어요. 검색 주소는 확인하지 못해 첫 화면으로 가요.
    defaultKeyword: null,
    search: null,
  },
  {
    id: "stories",
    name: "&Other Stories",
    category: "global",
    siteUrl: "https://www.stories.com/kr_krw/",
    affiliateBase: base("stories"),
    shortDesc: "스톡홀름발 컨템포러리",
    badge: "컨템포러리",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "farfetch",
    name: "파페치",
    category: "global",
    siteUrl: "https://www.farfetch.com/kr/",
    affiliateBase: base("farfetch"),
    shortDesc: "전 세계 럭셔리 부티크 편집",
    badge: "럭셔리 편집숍",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "mustit",
    name: "머스트잇",
    category: "global",
    siteUrl: "https://m.web.mustit.co.kr",
    // 머스트잇은 머천트 대표 도메인(bestmore.net)으로 만들어야 링크가 살아 있어요.
    // linkmoa.kr·lase.kr은 '승인되지 않은 링크' 오류가 간헐적으로 나왔어요. (2026-12-12 확인)
    affiliateBase: base("mustit", "bestmore.net"),
    shortDesc: "명품 의류·가방·잡화 온라인 편집숍",
    badge: "명품·편집숍",
    defaultKeyword: "가방",
    // 모바일 검색 화면(/v2/m/search/product?keyword=)에서 '가방' 검색 결과 16만여 건을 확인했어요. (2026-12-12)
    search: "https://m.web.mustit.co.kr/v2/m/search/product?keyword={kw}",
  },
  {
    id: "hbx",
    name: "HBX",
    category: "global",
    siteUrl: "https://hbx.com",
    affiliateBase: base("hbx"),
    shortDesc: "하입비스트 스트리트 컬렉션",
    badge: "스트리트·스니커",
    // 검색은 영문 상품명만 찾아서 한국어 검색어를 넘기지 않아요.
    defaultKeyword: null,
    search: null,
  },
  {
    id: "joseph",
    name: "조셉",
    category: "global",
    siteUrl: "https://www.joseph-fashion.com/en-kr",
    affiliateBase: base("joseph"),
    shortDesc: "런던 테일러링·니트웨어",
    badge: "런던 컨템포러리",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "antonioli",
    name: "안토니올리",
    category: "global",
    siteUrl: "https://www.antonioli.eu",
    affiliateBase: base("antonioli"),
    shortDesc: "밀라노 럭셔리 셀렉트숍",
    badge: "밀라노 셀렉트숍",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "shein",
    name: "쉬인",
    category: "global",
    siteUrl: "https://kr.shein.com",
    affiliateBase: base("shein"),
    shortDesc: "데일리 트렌드 SPA",
    badge: "트렌드 SPA",
    // 검색 딥링크를 열면 사람 확인(캡차) 화면이 먼저 떠서 첫 화면으로만 연결해요. (2026-12-03 확인)
    defaultKeyword: null,
    search: null,
  },

  // 슈즈·잡화
  {
    id: "smk",
    name: "슈마커",
    category: "shoes",
    siteUrl: "https://m.shoemarker.co.kr",
    affiliateBase: base("smk"),
    shortDesc: "나이키·아디다스 슈즈 아울렛",
    badge: "슈즈 아울렛",
    defaultKeyword: "스니커즈",
    // 모바일 통합검색 결과(상품 목록) 확인 (2026-12-03)
    search: "https://m.shoemarker.co.kr/ASP/Product/SearchProductList.asp?SearchWord={kw}",
    // 슈마커는 신발 카테고리만 검색이 돼요. 주얼리·원피스 같은 검색어는 0건이 나와서
    // 신발 관련 검색어일 때만 검색 주소로 넘기고, 그 밖에는 브랜드관 메인으로 보내요.
    searchKeywords: [
      "신발",
      "슈즈",
      "스니커즈",
      "스니커",
      "운동화",
      "구두",
      "부츠",
      "샌들",
      "로퍼",
      "슬리퍼",
      "힐",
      "플랫",
      "워커",
      "부티",
      "뮬",
    ],
    browseCta: "혜택 보기",
  },
  {
    id: "charlesnk",
    name: "찰스앤키스",
    category: "shoes",
    siteUrl: "https://www.charleskeith.com/kr",
    affiliateBase: base("charlesnk"),
    shortDesc: "가방·슈즈 글로벌 브랜드",
    badge: "가방·슈즈",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "stockx",
    name: "스탁엑스",
    category: "shoes",
    siteUrl: "https://stockx.com",
    affiliateBase: base("stockx"),
    shortDesc: "한정판 스니커 리셀 마켓",
    badge: "리셀 마켓",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "ashford1",
    name: "애쉬포드",
    category: "shoes",
    siteUrl: "https://www.ashford.com",
    affiliateBase: base("ashford1"),
    shortDesc: "해외 명품 시계·주얼리",
    badge: "시계·주얼리",
    // 영문 상품명만 검색돼서 검색어는 넘기지 않아요.
    defaultKeyword: null,
    search: null,
  },
  {
    id: "finishline",
    name: "피니쉬라인",
    category: "shoes",
    siteUrl: "https://www.finishline.com",
    affiliateBase: base("finishline"),
    shortDesc: "미국 스니커·스포츠 슈즈",
    badge: "US 스니커",
    defaultKeyword: null,
    search: null,
  },
  {
    id: "jestina",
    name: "제이에스티나",
    category: "shoes",
    siteUrl: "https://m.jestina.co.kr/sp",
    affiliateBase: base("jestina"),
    shortDesc: "주얼리·핸드백 공식몰",
    badge: "주얼리·가방",
    // 검색 페이지가 검색어를 받지 않아 첫 화면으로만 연결해요. (2026-12-03 확인)
    defaultKeyword: null,
    search: null,
  },
];

export const categoryStyles: Record<
  CategoryId,
  { text: string; chipBg: string }
> = {
  domestic: { text: "text-category-domestic", chipBg: "bg-category-domestic/10" },
  global: { text: "text-category-global", chipBg: "bg-category-global/10" },
  shoes: { text: "text-category-shoes", chipBg: "bg-category-shoes/10" },
};

/** 검색어가 비어 있으면 파트너별 기본 검색어를 써요. 둘 다 없으면 사이트 첫 화면으로 가요. */
export function keywordFor(deal: Deal, keyword: string): string {
  const trimmed = keyword.trim();
  return trimmed || deal.defaultKeyword || "";
}

/** 이 검색어로 파트너사 검색 주소를 쓸 수 있는지 (품목 제한이 있으면 확인해요) */
function isSearchKeyword(deal: Deal, keyword: string): boolean {
  if (!deal.searchKeywords || deal.searchKeywords.length === 0) return true;
  const normalized = keyword.replace(/\s+/g, "").toLowerCase();
  return deal.searchKeywords.some((allowed) =>
    normalized.includes(allowed.toLowerCase()),
  );
}

/** 파트너사로 넘길 검색이 실제로 되는지 */
export function canSearch(deal: Deal, keyword: string): boolean {
  const kw = keywordFor(deal, keyword);
  if (!deal.search || !kw) return false;
  return isSearchKeyword(deal, kw);
}

function withAffiliate(deal: Deal, target: string): string {
  return `${deal.affiliateBase}${encodeURIComponent(target)}`;
}

/**
 * 입력한 검색어가 담긴 파트너사 주소를 만들어요.
 * - 검색 주소가 확인된 파트너: 그 검색 결과 페이지로 이동해요.
 * - 확인되지 않은 파트너: 사이트 첫 화면(브랜드관)으로 이동해요.
 */
export function buildDealUrl(deal: Deal, keyword: string): string {
  const kw = keywordFor(deal, keyword);
  if (deal.search && kw && isSearchKeyword(deal, kw)) {
    return withAffiliate(deal, deal.search.replace("{kw}", encodeURIComponent(kw)));
  }
  return withAffiliate(deal, deal.siteUrl);
}

/** 버튼 문구: 검색이 되면 검색어를 보여 주고, 아니면 '브랜드관 보기'로 구분해요. */
export function dealCta(deal: Deal, keyword: string): string {
  if (!canSearch(deal, keyword)) return deal.browseCta ?? "브랜드관 보기";
  const kw = keywordFor(deal, keyword);
  return `‘${kw}’ 찾기`;
}

/** 이동 확인 창에 보여 줄 한 줄 요약 */
export function dealSummary(deal: Deal, keyword: string): string {
  if (!canSearch(deal, keyword)) return `${deal.name} 브랜드관으로 이동해요`;
  return `${deal.name}에서 ‘${keywordFor(deal, keyword)}’ 검색 결과로 이동해요`;
}

/** 받침에 따라 '로'와 '으로'를 골라요. (G마켓으로 / 아르켓으로 / 파페치로) */
export function withDirectionParticle(name: string): string {
  const last = name.trim().slice(-1);
  const code = last.charCodeAt(0);
  const isHangul = code >= 0xac00 && code <= 0xd7a3;
  if (!isHangul) return `${name}으로`;
  const hasFinalConsonant = (code - 0xac00) % 28 !== 0;
  return hasFinalConsonant ? `${name}으로` : `${name}로`;
}
