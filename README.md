# 오늘의 옷장 (fashiondeal)

국내 편집숍부터 해외 부티크까지 **패션 브랜드 19곳**을 모아, 아이템 키워드로 브랜드 검색
화면까지 이어 주는 앱인토스(Apps in Toss) 미니앱이에요. `travel-smart-deal`(여행최저가)에서
심사를 통과한 구조 — SDK 3.12.0, 최상단 `광고·제휴` 띠, 16:9 실사 카드 + `AD` 배지,
`Device.openURL` 이동 확인 창 — 를 그대로 이어받고, `생활혜택모아`(lifedeal)의 블루 톤 대신
**로즈·플럼·차콜**의 패션 큐레이션 톤으로 다시 만들었어요.

- 스택: React 18 · Vite 5 · TypeScript 5 · Tailwind CSS 3 · shadcn/ui
- SDK: `@apps-in-toss/web-framework` 3.12.0 (`apps-in-toss.config.ts`)
- 콘솔 appName(임시): **`fashiondeal`** — 콘솔에 앱을 등록할 때 앱 이름과 함께 확정하면 돼요.
  화면에 보이는 이름은 `오늘의 옷장`이고, 이름을 바꾸려면 `src/pages/Index.tsx`의 푸터와
  `index.html`만 고치면 돼요.

## 하는 일

1. 히어로의 인기 아이템 칩(`원피스`·`니트`·`아우터`·`스니커즈`·`가방`·`주얼리`)을 누르거나
   검색창에 아이템 이름을 넣습니다.
2. 분야 탭(국내·컨템포러리 / 글로벌·럭셔리 / 슈즈·잡화)으로 브랜드를 좁힙니다.
3. 카드를 누르면 이동 확인 창에서 **어디로, 어떤 검색어로** 가는지 확인하고
   `Device.openURL`로 브랜드 사이트를 엽니다.

앱은 가격을 만들거나 비교하지 않아요. 검색어만 브랜드 사이트로 넘기고, 가격·재고·배송·환불은
모두 브랜드가 정해요. **가짜 가격·할인율·"최저가 비교" 문구는 넣지 않았습니다.**

## 브랜드 19곳 (2026-12-03 링크프라이스 `arcana_60` / 제휴코드 `A100704225`, 2026-12-12 머스트잇 추가)

| 분야 | 브랜드 | 링크프라이스 코드 | 앱에서 넘기는 것 |
|---|---|---|---|
| 국내·컨템포러리 | W컨셉 | wconcept | `Search?kwd=` 검색어 ✅ |
| 국내·컨템포러리 | 하프클럽 | halfclub1 | `/search/{검색어}` ✅ |
| 국내·컨템포러리 | 포스티 | posty | `/search?keyword=` ✅ |
| 국내·컨템포러리 | H패션몰 | hfashion | 브랜드관 첫 화면 |
| 국내·컨템포러리 | 베네통몰 | benetton1 | 브랜드관 첫 화면 |
| 글로벌·럭셔리 | 아르켓 | arket | 브랜드관 첫 화면 (한국 사이트) |
| 글로벌·럭셔리 | &Other Stories | stories | 브랜드관 첫 화면 |
| 글로벌·럭셔리 | 파페치 | farfetch | 브랜드관 첫 화면 |
| 글로벌·럭셔리 | 머스트잇 | mustit | `v2/m/search/product?keyword=` 검색어 ✅ |
| 글로벌·럭셔리 | HBX | hbx | 브랜드관 첫 화면 (검색은 영문만) |
| 글로벌·럭셔리 | 조셉 | joseph | 브랜드관 첫 화면 |
| 글로벌·럭셔리 | 안토니올리 | antonioli | 브랜드관 첫 화면 |
| 글로벌·럭셔리 | 쉬인 | shein | 브랜드관 첫 화면 |
| 슈즈·잡화 | 슈마커 | smk | `SearchProductList.asp?SearchWord=` ✅ |
| 슈즈·잡화 | 찰스앤키스 | charlesnk | 브랜드관 첫 화면 |
| 슈즈·잡화 | 스탁엑스 | stockx | 브랜드관 첫 화면 |
| 슈즈·잡화 | 애쉬포드 | ashford1 | 브랜드관 첫 화면 |
| 슈즈·잡화 | 피니쉬라인 | finishline | 브랜드관 첫 화면 |
| 슈즈·잡화 | 제이에스티나 | jestina | 브랜드관 첫 화면 |

자동승인 19곳을 모두 신청해 승인완료가 됐고, 그중 광고 효과 인정 기간이 0일인
**모다 오페란디만 앱에서 뺐어요.** 신청·검증 기록은 `docs/linkprice-verification.md`.

2026-12-12에 재오픈한 **머스트잇(mustit, 최대 1.05%, 딥링크·모바일 웹 모두 지원)**을 더해
19곳이 됐어요. 머스트잇은 링크프라이스에서 자동 승인 신청 직후 '승인완료'가 됐고,
클릭 도메인은 머천트 대표 링크인 `bestmore.net`을 써요(`linkmoa.kr`·`lase.kr`은
승인되지 않은 링크 오류가 간헐적으로 나왔어요).

## 구조

```
src/
  data/deals.ts         # 브랜드 목록·카테고리·제휴 클릭 주소·검색 주소 틀
  data/covers.ts        # 카드 커버 이미지 매핑
  components/           # AdDisclosure, DealCard, SearchBar, CategoryTabs, ExternalLinkSheet
  pages/                # Index, Terms, Privacy, Support
  lib/openExternal.ts   # Device.openURL → window.open → location.assign 순서
scripts/
  cover-prompts.txt     # 커버 이미지 프롬프트 (id|영문 프롬프트)
  make-covers.py        # images CLI로 생성 → 780×440 WebP(q78)로 압축
  verify-bundle.mjs     # 금지 문구·임시 흔적·openURL 사용 검사
  build-ait-clean.mjs   # dist·ait 지우고 처음부터 빌드
  preview/              # 390×844 미리보기 스크린샷
```

## 명령

```bash
npm install
npm test          # 링크·카테고리·금지 업종 검사 (vitest)
npm run lint      # eslint
npm run build:web # dist 생성
npm run verify    # 금지 문구 검사
npm run build     # vite build + ait build → fashiondeal.ait
npm run preview   # 로컬 미리보기
```

## 커버 이미지

`scripts/cover-prompts.txt`에 브랜드별 사진 설명이 있어요. 다시 만들려면
`python3 scripts/make-covers.py` (전체) 또는 `python3 scripts/make-covers.py arket shein` (일부).
원본 PNG는 `downloads/covers_fashion/`에, 카드용 WebP는 `src/assets/covers/`에 저장돼요.
18장 합계 약 524KB예요. 2026-12-12에 머스트잇 커버(28KB)를 더했어요.
