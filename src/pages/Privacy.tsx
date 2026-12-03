import { LegalLayout, LegalSection } from "@/components/LegalLayout";

const Privacy = () => (
  <LegalLayout title="개인정보처리방침">
    <LegalSection heading="1. 수집하는 개인정보">
      <p>
        오늘의 옷장(이하 “서비스”)는 회원가입, 로그인, 결제 기능이 없어요. 이름, 전화번호,
        이메일, 위치, 연락처 같은 개인정보를 수집하거나 저장하지 않아요.
      </p>
    </LegalSection>

    <LegalSection heading="2. 검색어의 처리">
      <p>
        이용자가 입력한 검색어는 앱을 켜 둔 동안 기기 안에서만 쓰여요. 서버로 보내거나 따로
        저장하지 않아요.
      </p>
      <p>
        이용자가 이동을 확인하면 그 검색어가 브랜드 사이트의 주소에 담겨 전달돼요. 앱을
        닫으면 입력한 검색어도 함께 사라져요.
      </p>
    </LegalSection>

    <LegalSection heading="3. 제3자 제공">
      <p>
        서비스는 이용자의 개인정보를 제3자에게 제공하지 않아요. 다만 이용자가 버튼을 눌러
        브랜드 사이트로 이동하면, 그때부터는 해당 브랜드의 개인정보처리방침이 적용돼요.
      </p>
      <p>
        이동하는 주소에는 서비스의 제휴 식별값이 함께 담겨요. 이 값은 어떤 구매가 서비스를
        통해 이뤄졌는지 확인하는 용도이며, 개인을 식별하지 않아요.
      </p>
    </LegalSection>

    <LegalSection heading="4. 쿠키와 자동 수집 정보">
      <p>
        서비스는 자체 쿠키를 쓰지 않고, 광고 식별자나 이용 기록을 모으지 않아요. 브랜드
        사이트는 자체 정책에 따라 쿠키를 사용할 수 있어요.
      </p>
    </LegalSection>

    <LegalSection heading="5. 보관과 파기">
      <p>수집하는 개인정보가 없으므로 보관하거나 파기할 개인정보도 없어요.</p>
    </LegalSection>

    <LegalSection heading="6. 이용자의 권리">
      <p>
        서비스가 개인정보를 보관하지 않아 열람·정정·삭제를 요청할 대상이 없어요. 파트너사
        사이트에서 남긴 정보는 해당 파트너사에 요청해 주세요.
      </p>
    </LegalSection>

    <LegalSection heading="7. 문의처">
      <p>
        개인정보와 관련한 문의는 nexdamcs@gmail.com으로 보내 주세요. 확인하는 대로 답변드려요.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default Privacy;
