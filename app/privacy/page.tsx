import ContentPage from "@/components/ContentPage";
import { pageMetadata } from "@/lib/site";
export const metadata = { ...pageMetadata("개인정보처리방침 검토 초안", "브라우저 저장, 공유 링크와 외부 서비스 처리에 대한 검토 초안", "/privacy"), robots: { index: false, follow: true } };
export default function Page() { return <ContentPage title="개인정보처리방침 — 검토 초안">
 <p>이 문서는 2026년 12월 2일 코드 기준의 초안입니다. 현재 구현된 계산·저장·공유 방식을 설명합니다. 운영자·연락처와 호스팅의 세부 처리 내역은 확인 중이며, 해당 정보가 보완된 최종 방침은 아직 제공되지 않습니다.</p>
 <h2 className="text-xl font-semibold">계산과 기기 내 저장</h2>
 <p>회원가입이나 서버 데이터베이스 저장 기능은 이 코드에 없습니다. 계산은 브라우저에서 처리하며, 입력할 때마다 주소를 갱신하지 않습니다. 저장을 누르면 계산 이름·입력값·결과·시각과 플랫폼을 LocalStorage에 최대 50개 저장합니다. 사용자 수수료 프리셋은 최대 20개, 알림 설정과 다크 모드 설정도 이 브라우저에 저장합니다. 자동 만료 기간은 없습니다. 공용 기기에서 민감한 이름이나 거래처 정보를 입력하지 마세요.</p>
 <h2 className="text-xl font-semibold">공유 URL과 내보낸 파일</h2>
 <p>공유 버튼으로 만든 링크에는 판매가·원가·배송비·수수료·광고비·반품률·과세 설정 등 계산 조건이 들어갑니다. 새 링크는 # 뒤의 fragment로 값을 전달해 일반 HTTP 요청에는 포함하지 않지만, 링크 수신자·브라우저 기록·확장 프로그램·같은 페이지에서 실행되는 스크립트는 읽을 수 있습니다. 암호화나 접근 제한이 아닙니다. 복사 전 안내를 확인하세요.</p>
 <p>기존 ? 쿼리 링크도 열 수 있습니다. 이 경우 최초 요청 때 값이 호스팅 서버에 전송될 수 있으며, 화면이 복원된 후 주소를 지워도 이미 생성된 서버 기록은 삭제되지 않습니다. 기존에 배포한 링크는 회수할 수 없습니다. JSON·CSV·이미지 내보내기 파일도 계산 정보가 들어가므로 공유 대상을 확인하세요.</p>
 <h2 className="text-xl font-semibold">삭제 방법</h2>
 <p>기록 화면에서 저장 항목을 삭제하거나 전체 삭제할 수 있고 프리셋은 프리셋 화면에서 삭제할 수 있습니다. 설정까지 제거하려면 브라우저의 이 사이트 저장 데이터 삭제 기능을 사용하세요. 별도로 내보낸 파일·주소 기록·받는 사람이 보유한 링크와 사본은 각각 삭제해야 합니다. 서버에 남는 접속 로그는 이 기능으로 삭제되지 않습니다.</p>
 <h2 className="text-xl font-semibold">호스팅과 외부 서비스</h2>
 <p>서비스 주소의 호스팅 제공자는 Vercel입니다. 페이지 제공 과정에서 IP 주소, 요청 URL과 브라우저 정보 등 접속 기록이 처리될 수 있습니다. 실제 로그 수집 설정·보관 기간·처리 지역과 위탁 및 국외 이전 내역은 운영자가 확인해야 합니다. <a className="underline" href="https://vercel.com/legal/privacy-policy" rel="noreferrer">Vercel 개인정보 안내</a>를 참고하세요.</p>
 <p>현재 코드에서는 Google 광고 전달 스크립트, 광고 요청 및 Vercel Analytics를 실행하지 않습니다. 게시자 확인 메타 태그와 ads.txt는 남겨 두었습니다. Vercel 대시보드 주입 기능이나 별도 태그 설정은 확인하지 못했습니다.</p>
 <h2 className="text-xl font-semibold">광고 재활성화 전 확인할 사항</h2>
 <p>Google 및 제3자 광고 공급업체를 활성화하면 이전 방문 기록에 따른 광고를 위해 쿠키와 식별자를 사용할 수 있습니다. Google과 파트너의 광고 쿠키는 이 사이트 및 다른 사이트의 방문 기록에 따라 개인 맞춤 광고를 제공할 수 있습니다. 사용자는 <a className="underline" href="https://myadcenter.google.com/" rel="noreferrer">Google 광고 설정</a> 또는 <a className="underline" href="https://www.aboutads.info/choices/" rel="noreferrer">제3자 광고 선택</a>에서 관련 설정을 확인할 수 있습니다. 활성화 전 실제 공급업체 목록, 처리 항목과 보관 기간을 반영하고 필요한 동의 및 지역별 요구사항을 확인해야 합니다.</p>
 <h2 className="text-xl font-semibold">운영자·요청 접수 및 시행일</h2>
 <p>운영자, 개인정보 담당자와 문의 수단은 확인 중입니다. 열람·정정·삭제 등 요청 창구와 처리 절차, 최종 방침의 시행일은 아직 확정되지 않았습니다. 확인되지 않은 이메일이나 처리 기간은 기재하지 않았습니다.</p>
 </ContentPage>; }
