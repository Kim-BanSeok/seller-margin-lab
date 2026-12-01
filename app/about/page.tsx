import ContentPage from "@/components/ContentPage";
import { pageMetadata } from "@/lib/site";
export const metadata = { ...pageMetadata("서비스 소개 및 문의", "계산 도구의 목적, 계산 기준과 운영 정보 확인 상태", "/about"), robots: { index: false, follow: true } };
export default function Page() { return <ContentPage title="서비스 소개 및 문의">
 <p>셀러 실마진 계산기는 판매가와 매입 원가 외에 배송비·수수료·광고비를 함께 비교하도록 돕는 도구입니다. 회원가입 없이 브라우저에서 계산하고 계산 기록과 수수료 프리셋을 이 기기에 저장할 수 있습니다.</p>
 <h2 className="text-xl font-semibold">계산 기준과 한계</h2>
 <p>표시된 플랫폼 요율은 시작용 예시입니다. 실제 판매 계약과 정산서를 확인하여 수정하세요. 부가세는 단순 추정이고 반품 비용은 입력한 반품률과 배송비의 곱만 반영합니다. 세금 신고나 실제 정산금의 확정 자료로 사용하지 마세요.</p>
 <h2 className="text-xl font-semibold">운영자 및 문의 정보</h2>
 <p>운영자 정보, 문의 이메일과 개인정보 관련 요청 접수 창구는 현재 확인 중입니다. 아직 문의를 접수하는 양식이나 이메일을 제공하지 않습니다. 실제 담당자와 연락 가능한 문의 수단이 확인되면 이 페이지와 개인정보처리방침에 반영하겠습니다.</p>
 </ContentPage>; }
