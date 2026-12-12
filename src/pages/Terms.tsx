import { LegalLayout, LegalSection } from "@/components/LegalLayout";

const Terms = () => (
  <LegalLayout title="이용약관">
    <LegalSection heading="1. 서비스 소개">
      <p>
        오늘의 옷장(이하 “서비스”)는 국내·해외 패션 브랜드와 편집숍을 모아, 이용자가 입력한
        아이템 키워드에 맞는 브랜드 검색 화면으로 연결해 주는 무료 정보 서비스예요.
      </p>
      <p>
        서비스는 상품을 판매하지 않고 결제를 받지 않아요. 가격, 재고, 배송, 교환·환불은 모두
        파트너사가 정하고 표시해요.
      </p>
    </LegalSection>

    <LegalSection heading="2. 회원과 계정">
      <p>
        서비스는 회원가입과 로그인을 받지 않아요. 누구나 별도 가입 없이 이용할 수 있어요.
      </p>
    </LegalSection>

    <LegalSection heading="3. 파트너사 연결과 수수료">
      <p>
        서비스의 카드를 누르면 W컨셉, 하프클럽, 포스티, H패션몰, 베네통몰, 아르켓,
        &Other Stories, 파페치, 머스트잇, HBX, 조셉, 안토니올리, 쉬인, 슈마커, 찰스앤키스, 스탁엑스,
        애쉬포드, 피니쉬라인, 제이에스티나 같은 브랜드 사이트로 이동해요. 서비스는
        링크프라이스 제휴 마케팅을 통해 브랜드로부터 일정 수수료를 받아요.
      </p>
      <p>
        수수료가 붙어도 이용자가 내는 가격은 브랜드 사이트에 표시된 가격과 같아요. 서비스가
        가격을 따로 더하지 않아요.
      </p>
    </LegalSection>

    <LegalSection heading="4. 결제·배송·환불">
      <p>
        결제, 주문 확정, 배송, 취소, 교환, 환불은 모두 브랜드 사이트에서 진행돼요. 각
        브랜드의 이용약관과 환불 정책이 적용되며, 서비스는 그 거래의 당사자가 아니에요.
      </p>
    </LegalSection>

    <LegalSection heading="5. 이용자의 책임">
      <p>
        이동한 브랜드 사이트의 상품 정보와 조건을 확인한 뒤 구매해 주세요. 서비스는
        브랜드가 표시하는 정보의 정확성을 보장하지 않아요.
      </p>
      <p>
        서비스를 자동화된 수단으로 과도하게 호출하거나, 다른 사람의 이용을 방해하는 행위는
        할 수 없어요.
      </p>
    </LegalSection>

    <LegalSection heading="6. 서비스 변경과 중단">
      <p>
        브랜드 구성과 지원하는 검색 방식은 사정에 따라 바뀔 수 있어요. 서비스는 미리 안내한
        뒤 내용을 바꾸거나 운영을 멈출 수 있어요.
      </p>
    </LegalSection>

    <LegalSection heading="7. 책임의 한계">
      <p>
        서비스는 파트너사 사이트에서 일어난 거래, 상품의 품질, 배송 지연으로 생긴 손해에 대해
        책임지지 않아요. 다만 서비스의 고의나 중대한 과실로 생긴 손해는 관련 법에 따라
        처리해요.
      </p>
    </LegalSection>

    <LegalSection heading="8. 준거법과 문의">
      <p>
        이 약관은 대한민국 법률에 따라 해석돼요. 문의는 nexdamcs@gmail.com으로 보내 주세요.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default Terms;
