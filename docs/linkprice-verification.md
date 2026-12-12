# 링크프라이스 패션 머천트 신청·딥링크 검증 기록

- 확인 시각: 2026-12-03 00:00~00:30 (KST)
- 계정: `arcana60` / 사이트 `arcana_60` (제휴코드 `A100704225`) · `https://ac.linkprice.net`
- 방식: 어필리에이트 센터에서 **패션 카테고리 자동승인 19곳을 승인 신청**하고, 머천트 상세의
  추적 범위·커미션을 확인한 뒤, 딥링크 변환기로 만든 클릭 주소를 모바일 뷰포트(390×844)
  브라우저로 호출해 실제 도착 화면을 확인했어요.

## 1. 승인 신청 결과 (19곳, 모두 승인완료)

| 브랜드 | 코드 | 최대 커미션 | PC / 모바일웹 / APP(AOS·IOS) | 광고 효과 인정 기간 | 앱에서 넘기는 것 |
|---|---|---|---|---|---|
| W컨셉 | wconcept | 2.1% | Y / Y / N·N | 1일 | `Search?kwd=` 검색어 ✅ |
| 하프클럽 | halfclub1 | 2.1% | Y / Y / Y·Y | 1일 | `/search/{검색어}` ✅ |
| 포스티 | posty | 2.8% | Y / Y / Y·Y | 7일 | `/search?keyword=` ✅ |
| H패션몰 | hfashion | 2.1% | Y / Y / N·N | 1일 | 브랜드관 첫 화면 |
| 베네통몰 | benetton1 | 3.5% | Y / Y / Y·Y | 7일 | 브랜드관 첫 화면 |
| 아르켓 | arket | 4.2% | Y / Y / N·N | 7일 | 브랜드관 첫 화면 |
| &Other Stories | stories | 4.2% | **N** / Y / N·N | 7일 | 브랜드관 첫 화면 |
| 파페치 | farfetch | 2.1% | Y / Y / Y·Y | 30일 | 브랜드관 첫 화면 |
| HBX | hbx | 4.2%(표기) / 2.1%(상세) | Y / Y / N·N | 30일 | 브랜드관 첫 화면 |
| 조셉 | joseph | 4.2% | Y / Y / N·N | 30일 | 브랜드관 첫 화면 |
| 안토니올리 | antonioli | 6.36% | Y / Y / N·N | 30일 | 브랜드관 첫 화면 |
| 쉬인 | shein | 9.54%(신규) / 1.9%(기존) | Y / Y / N·N | 1일 | 브랜드관 첫 화면 |
| 슈마커 | smk | 3.5% | Y / Y / N·N | 15일 | `SearchProductList.asp?SearchWord=` ✅ |
| 찰스앤키스 | charlesnk | 5.6% | Y / Y / N·N | 10일 | 브랜드관 첫 화면 |
| 스탁엑스 | stockx | 1.4% | Y / Y / Y·Y | 15일 | 브랜드관 첫 화면 |
| 애쉬포드 | ashford1 | 4.2% | Y / Y / N·N | 45일 | 브랜드관 첫 화면 |
| 피니쉬라인 | finishline | 3.18% | Y / Y / N·N | 6일 | 브랜드관 첫 화면 |
| 제이에스티나 | jestina | 3.5% | Y / Y / N·N | 20일 | 브랜드관 첫 화면 |
| 모다 오페란디 | operandi | 2.8% | Y / Y / N·N | **0일** | 앱에서 제외 |

- 추적 범위는 링크프라이스 '상세 엑셀 다운로드'의 `PC웹 지원 여부 / 모바일 웹 지원 여부 /
  APP(AOS) / APP(IOS)` 열로 확인했어요(파일: `downloads/Linkprice_DetailMerchantList_20261203.xlsx`).
- 모바일 웹 추적은 19곳 모두 지원(Y)이에요. 앱인토스는 웹뷰에서 외부 브라우저를 여는 방식이라
  모바일 웹 추적이 되면 실적이 잡혀요.

## 2. 앱 제외·보류

| 구분 | 대상 | 사유 |
|---|---|---|
| 앱에서 뺌 | 모다 오페란디(operandi) | 광고 효과 인정 기간 0일 → 모바일 웹 추적은 되지만 실적이 잡힐 창이 없어요 |
| 승인 신청 안 함 | 아디다스·룰루레몬·크록스·스와로브스키·FWRD·미스터포터·LFmall·슬램잼·마이테레사 (9곳) | 자동승인이 아니라 심사(수동) 대상이라 이번 범위에서 제외 |
| 검색어를 넘기지 않음 | H패션몰·베네통·아르켓·스토리즈·파페치·HBX·조셉·안토니올리·쉬인·찰스앤키스·스탁엑스·애쉬포드·피니쉬라인·제이에스티나 | 모바일에서 검색어를 받는 검색 주소를 확인하지 못했거나(사이트 구조·캡차), 영문 상품명만 검색돼요 |

## 3. 딥링크 형식 (링크프라이스 '딥링크 변환' 결과 그대로)

```
https://linkmoa.kr/click.php?m={머천트코드}&a=A100704225&l=9999&l_cd1=3&l_cd2=0&tu={인코딩한 목적지}
```

- 변환기에서 `https://m.wconcept.co.kr/Search?kwd=원피스`를 넣었을 때 나온 주소:
  `https://linkmoa.kr/click.php?m=wconcept&a=A100704225&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fm.wconcept.co.kr%2FSearch%3Fkwd%3D%EC%9B%90%ED%94%BC%EC%8A%A4`
- 대표 링크(딥링크 없이) 형식은 `…&l=0000`이고, 앱은 검색어가 없는 브랜드에 `tu=`로 첫 화면을 붙여요.
- 클릭 도메인은 변환기에서 고른 `linkmoa.kr`을 썼어요(다른 미러 도메인도 같은 방식).

## 4. 실제 도착 화면 확인 (모바일 390×844)

| 브랜드 | 확인한 주소 | 결과 |
|---|---|---|
| W컨셉 | `m.wconcept.co.kr/Search?kwd=원피스` | ✅ `display.wconcept.co.kr/search?kwd=원피스` 로 이동, 상품 목록 표시 |
| 하프클럽 | `m.halfclub.com` | ✅ `halfclub.com/home` 으로 이동, 홈 정상 (자동화 UA에서는 게이트 403, 실제 브라우저 OK) |
| 포스티 | `posty.kr/search?keyword=원피스` | ✅ 검색 결과 + 링크프라이스 UTM 파라미터 유지 |
| 슈마커 | `m.shoemarker.co.kr/ASP/Product/SearchProductList.asp?SearchWord=스니커즈` | ✅ `스니커즈 (1,804)` 상품 목록 표시 |
| 아르켓 | `www.arket.com` | ✅ `www.arket.com/ko-kr` (배송국가 대한민국) |
| H패션몰 | `m.hfashionmall.com` | ✅ 모바일 홈 표시 |
| 제이에스티나 | `m.jestina.co.kr/sp` | ✅ 모바일 홈 표시 (검색어는 전달되지 않음) |
| HBX | `hbx.com` | ✅ 홈 표시 (검색은 영문만) |
| 스탁엑스 | `stockx.com` | ✅ 홈 표시 |
| 애쉬포드 | `www.ashford.com` | ✅ 홈 표시 |
| 찰스앤키스 | `www.charleskeith.com/kr` | ✅ 한국 사이트 표시 |
| 쉬인 | `kr.shein.com` | ⚠️ 검색 딥링크는 `risk/challenge`(사람 확인) 화면 → 첫 화면 링크만 사용 |
| 파페치·스토리즈·조셉·피니쉬라인·안토니올리 | 대표 링크 | ⚠️ 자동화 환경에서는 `Access Denied`(Akamai). 같은 방식으로 확인한 아르켓이 실제 브라우저에서는 정상이어서 IP 차단으로 보이나, 끝까지 확인하지 못했어요 |

## 5. 2026-12-12 추가: 머스트잇 (mustit)

링크프라이스 쪽지함의 "머스트잇(mustit) 서비스 재오픈 안내"(12/8 재오픈)를 보고 오늘의 옷장에
추가했어요.

| 항목 | 확인한 값 |
|---|---|
| 머천트 | `mustit` · 최대 커미션 1.05% · 카테고리 패션 · 국내/해외 |
| 실적 인정 범위 | PC V / MOBILE V / APP(AOS) V / APP(IOS) V · 인정 국가 한국·언어 한국어 |
| 광고 효과 인정 기간 | 1일 · 정산은 구매 확정 월 기준 익익월 6일 |
| 승인 상태 | 앱에서 추가할 때 **미승인** → '자동 승인 신청' 후 **승인완료**(비용 없음) |
| 대표 링크 | `https://bestmore.net/click.php?m=mustit&a=A100704225&l=0000` |
| 앱에서 쓰는 딥링크 틀 | `https://bestmore.net/click.php?m=mustit&a=A100704225&l=9999&l_cd1=3&l_cd2=0&tu={인코딩}` |
| 검색 주소 | `https://m.web.mustit.co.kr/v2/m/search/product?keyword={검색어}` |

- **클릭 도메인**: 같은 딥링크를 8회씩 열어 본 결과 `bestmore.net` 8/8 정상,
  `linkmoa.kr` 4/8 · `lase.kr` 2/8은 `승인되지 않은 링크입니다` 오류 페이지로 떨어졌어요.
  링크프라이스 공식 '딥링크 변환' 결과도 bestmore.net 형식이라, 머스트잇만 대표 도메인을 써요.
  (승인 직후에는 bestmore도 오류가 섞였는데, 몇 분 뒤 정상으로 바뀌었어요.)
- **실제 도착 화면**: 딥링크를 열면 mustit Airbridge(`mustit.airbridge.io`)를 거쳐
  `m.web.mustit.co.kr/v2/m/search/product?keyword=가방` 으로 이동하고,
  `가방` 검색 결과 164,667개 · 링크프라이스 파라미터(`utm_source=linkprice`, click_id `A100704225…`)가
  붙은 화면이 열리는 것을 브라우저로 확인했어요. (2026-12-12)
- **사이트 주소**: `https://www.mustit.co.kr`은 `m.web.mustit.co.kr`로 넘어가고,
  www 도메인에 검색 경로를 붙이면 링크가 깨져서 앱에는 모바일 주소(`https://m.web.mustit.co.kr`)를 넣었어요.
- 모바일 검색창은 iframe 안에 있고 `/v2/m/search/product?keyword=`에서 바로 결과가 나와요.

## 6. 남은 일

- 수동심사 9곳(아디다스·룰루레몬·크록스·스와로브스키·FWRD·미스터포터·LFmall·슬램잼·마이테레사)은
  원하면 신청할 수 있어요. 승인까지 시간이 걸릴 수 있어요.
- HBX는 목록 표기 4.2%와 상세 커미션 2.1%가 달라서, 실제 정산은 상세 커미션 기준으로 봐야 해요.
