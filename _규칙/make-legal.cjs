// 네 사이트의 개인정보 처리방침(privacy.html)과 물결 이용약관(terms.html)을 만든다.
// 쓰는 법: node _규칙/make-legal.cjs   (portfolio 폴더에서)
//
// 원본 틀: _규칙/korean-privacy-terms (kimlawtech, Apache-2.0)
//   - jurisdictions/kr-pipa/privacy-policy.ko.mdx.tmpl 의 조항 순서와 문장을 가져왔다.
//   - 원본은 Next.js(MDX)용이라, 정적 HTML 사이트에 맞게 이 스크립트로 바꿔 쓴다.
//   - 이 파일은 원본을 고친 파생물이다 (Apache-2.0 제4조 b항에 따른 변경 고지).
// 한국어 이용약관 틀(terms-of-service.ko.mdx.tmpl)은 원본이 0바이트라서,
//   references/ftc-standard-terms.md 의 공정위 전자상거래 표준약관(제10023호) 조항 구조를 따라 직접 썼다.
//
// 값은 모두 포트폴리오용 예시다. 실제 사업에 쓰려면 사업자 정보를 바꾸고 변호사 검토를 받아야 한다.

const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

const EFFECTIVE = '2026년 12월 4일';
const PRETENDARD = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const table = (head, rows) => `<div class="tw"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

// 공통: 법이 정한 구제기관 4곳. 번호는 원본 틀과 같고, 기관 누리집에서 확인 가능한 대표번호다.
const REMEDY = ul([
  '개인정보분쟁조정위원회 국번 없이 1833-6972 (www.kopico.go.kr)',
  '개인정보침해신고센터 국번 없이 118 (privacy.kisa.or.kr)',
  '대검찰청 국번 없이 1301 (www.spo.go.kr)',
  '경찰청 국번 없이 182 (ecrm.police.go.kr)',
]);

// 이 사이트들은 쿠키를 만들지 않는다. 사실과 다른 "맞춤 광고 쿠키" 문장을 원본 틀에서 그대로 옮기지 않으려고 따로 쓴다.
const browserSteps = ul([
  'Chrome: 설정 &gt; 개인정보 및 보안 &gt; 서드 파티 쿠키 / 인터넷 사용 기록 삭제',
  'Safari: 설정 &gt; 개인정보 보호 &gt; 웹사이트 데이터 관리',
  'Edge: 설정 &gt; 쿠키 및 사이트 권한 &gt; 쿠키 및 사이트 데이터 관리',
  '휴대폰 앱 광고 식별자: iOS 설정 &gt; 개인정보 보호 및 보안 &gt; 추적, Android 설정 &gt; 개인정보 보호 &gt; 광고',
]);
const storageText = (key, what) => `
<p>이 사이트는 쿠키를 만들지 않고, 방문 통계나 맞춤 광고 도구도 쓰지 않습니다.</p>
<p>${what}을 누르면 그날 날짜 하나를 브라우저 저장소(localStorage, 내 기기 안에만 남는 저장 공간)에 <code>${key}</code>라는 이름으로 남깁니다. 서버로 보내지 않고, 개인을 알아볼 수 있는 정보도 아닙니다.</p>
<p>글꼴을 불러올 때 Google Fonts와 jsDelivr 서버에 접속하므로, 두 회사에 접속 주소(IP)와 브라우저 정보가 전달됩니다. 이 정보는 회사가 받거나 보관하지 않습니다.</p>
<p>저장된 날짜를 지우거나 앞으로 남기지 않으려면 브라우저에서 사이트 데이터를 지우면 됩니다.</p>
${browserSteps}`;

const smallShopSecurity = extra => ul([
  '관리적 조치: 개인정보를 다루는 사람을 대표와 담당자 1명으로 정하고, 1년에 한 번 처리 현황을 점검합니다.',
  '기술적 조치: 관리 화면 접근 권한을 담당자 계정에만 주고, 접속 기록을 1년 이상 보관합니다. 업무용 컴퓨터에 보안 프로그램을 설치하고 업데이트합니다.' + (extra || ''),
  '물리적 조치: 종이 서류는 잠금장치가 있는 곳에 보관합니다.',
]);

const sites = [
  {
    dir: 'cosme', name: '물결', operator: '물결', home: '물결 공식몰',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap',
    theme: { bg: '#F4F3EF', alt: '#E9E8E2', ink: '#17201B', muted: '#5A625D', line: '#D3D5CF', accent: '#1E4634', onAccent: '#F4F3EF', head: '"Pretendard Variable", Pretendard, sans-serif', headWeight: 600, r: '0px', max: '880px' },
    scope: '물결 공식몰(이하 "몰")에서 회원가입, 주문, 리필 신청, 상담을 할 때',
    purposes: [
      ['회원 관리', '가입 의사 확인, 본인 식별, 만 14세 미만 가입 제한, 탈퇴 처리'],
      ['주문과 배송', '주문 확인, 결제 확인, 상품 배송, 교환·반품·환불'],
      ['리필 신청', '빈 병 회수 주소 안내, 리필 후 다시 보내기'],
      ['고객 상담', '문의 답변, 불만 처리 결과 알림'],
      ['혜택 안내 (선택)', '수신에 동의한 분께만 신제품·쿠폰 소식을 이메일과 문자로 보냄'],
    ],
    required: [
      ['이메일 주소(아이디), 비밀번호, 이름, 휴대전화번호', '회원가입'],
      ['받는 사람 이름, 연락처, 주소', '주문·배송, 택배 리필'],
      ['주문 번호, 결제 일시, 결제 금액', '주문 확인과 환불'],
    ],
    optional: [
      ['생년월일', '생일 쿠폰'],
      ['광고성 정보 수신 동의 여부(이메일, 문자)', '혜택 안내'],
    ],
    paymentNote: '카드 번호 같은 결제 수단 정보는 결제대행사가 직접 받으며, 몰은 저장하지 않습니다.',
    autoItems: '접속 기록(접속 일시, IP 주소), 로그인 기록',
    sensitive: null,
    retention: [
      ['회원 정보', '탈퇴하면 바로 파기', '회원 서비스 계약'],
      ['계약 또는 청약철회에 관한 기록', '5년', '전자상거래법 시행령 제6조'],
      ['대금 결제와 재화 공급에 관한 기록', '5년', '전자상거래법 시행령 제6조'],
      ['소비자 불만 또는 분쟁 처리에 관한 기록', '3년', '전자상거래법 시행령 제6조'],
      ['표시·광고에 관한 기록', '6개월', '전자상거래법 시행령 제6조'],
      ['웹사이트 접속 기록', '3개월', '통신비밀보호법 시행령 제41조'],
    ],
    processors: [
      ['결제대행사(PG)', '카드·계좌이체 결제 처리', '위탁 계약 종료 시까지', '대한민국'],
      ['택배사', '상품 배송, 빈 병 회수', '배송 완료 후 위탁 계약 종료 시까지', '대한민국'],
      ['문자·알림톡 발송 업체', '주문·배송 알림 발송', '위탁 계약 종료 시까지', '대한민국'],
      ['웹 호스팅 업체', '몰 서버 운영과 데이터 보관', '위탁 계약 종료 시까지', '대한민국'],
    ],
    storage: storageText('mg-sheet', '회원가입 안내 창의 "오늘 하루 보지 않기"'),
    security: smallShopSecurity(' 비밀번호는 되돌릴 수 없는 방식(일방향 암호화)으로 저장합니다.'),
    rightsExtra: '회원은 로그인 후 회원정보 화면에서 직접 열람·정정하거나 탈퇴할 수 있습니다.',
    children: '만 14세 미만은 회원가입을 할 수 없습니다. 가입할 때 생년월일 대신 "만 14세 이상입니다" 확인을 받습니다.',
    cpo: { title: '대표 (겸임)', phone: '1600-0000', email: 'privacy@mulgyeol.example' },
    desk: { dept: '고객센터', phone: '1600-0000', email: 'help@mulgyeol.example', hours: '평일 10:00–17:00 (점심 12:30–13:30)' },
    mail: '제주 제주시 구좌읍 해맞이해안로 (예시 주소), 물결 개인정보 담당자 앞',
  },
  {
    dir: 'bakery', name: '오후제빵소', operator: '오후제빵소', home: '오후제빵소',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap',
    theme: { bg: '#FBF8F2', alt: '#EEF0F4', ink: '#1D2433', muted: '#5B6170', line: '#D8DBE2', accent: '#1F3354', onAccent: '#FBF8F2', head: '"Gowun Batang", serif', headWeight: 700, r: '4px', max: '820px' },
    scope: '오후제빵소 누리집에서 시즌 빵(슈톨렌) 예약을 할 때',
    purposes: [
      ['예약 확인', '예약자 확인, 예약 확인 문자와 받는 날 안내 문자 발송'],
      ['예약 변경·취소', '예약 내용 변경, 재료 사정으로 예약을 취소해야 할 때 연락'],
    ],
    required: [
      ['이름, 휴대전화번호', '예약 확인과 안내 문자'],
      ['예약 개수, 받을 날짜', '예약 내용 확인'],
    ],
    optional: [],
    paymentNote: '결제는 빵을 받을 때 매장에서 하므로, 누리집에서는 결제 정보를 받지 않습니다.',
    autoItems: '없음 (누리집에는 로그인 기능이 없습니다)',
    sensitive: null,
    retention: [
      ['슈톨렌 예약 정보', '받는 날이 지나면 바로 파기 (늦어도 2026년 12월 31일)', '예약자 동의'],
    ],
    processors: [
      ['문자 발송 업체', '예약 확인 문자 발송', '위탁 계약 종료 시까지', '대한민국'],
      ['웹 호스팅 업체', '예약 신청 내용 보관', '위탁 계약 종료 시까지', '대한민국'],
    ],
    storage: storageText('ohu-modal', '예약 안내 창의 "오늘 하루 열지 않음"'),
    security: smallShopSecurity(),
    rightsExtra: '예약 내용을 바꾸거나 지우고 싶으면 매장에 들르거나 아래 이메일로 알려 주세요.',
    children: '만 14세 미만은 보호자가 대신 예약해 주세요. 만 14세 미만의 정보는 받지 않습니다.',
    cpo: { title: '대표 (겸임)', phone: '매장 방문 또는 이메일 (전화 예약은 받지 않습니다)', email: 'privacy@ohu-bakery.example' },
    desk: null,
    mail: '서울 성동구 성수동 (예시 주소), 오후제빵소 앞',
  },
  {
    dir: 'pilates', name: '결 스튜디오', operator: '결 스튜디오', home: '결 스튜디오',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&display=swap',
    theme: { bg: '#F7F7F5', alt: '#ECECE8', ink: '#121212', muted: '#565656', line: '#DADAD6', accent: '#1F5BFF', onAccent: '#FFFFFF', head: '"Pretendard Variable", Pretendard, sans-serif', headWeight: 700, r: '8px', max: '860px' },
    scope: '결 스튜디오에 체험 수업을 예약하거나 회원으로 등록할 때',
    purposes: [
      ['체험·수업 예약', '예약 확인, 수업 시간 안내, 대기 순서 연락'],
      ['회원권 관리', '회원권 등록, 남은 횟수와 기간 관리, 홀딩·환불 처리'],
      ['안전한 수업 (선택, 별도 동의)', '다친 곳이나 수술 이력을 알고 동작 강도를 조절'],
    ],
    required: [
      ['이름, 휴대전화번호', '예약과 수업 안내'],
      ['회원권 종류, 결제 일시와 금액, 출석 기록', '회원권 관리와 환불 계산'],
    ],
    optional: [
      ['몸 상태 메모 (통증 부위, 수술 이력)', '동작 강도 조절 — 아래 민감정보 항목 참고'],
    ],
    paymentNote: '결제는 스튜디오 카드 단말기로 하며, 카드 번호는 스튜디오가 저장하지 않습니다.',
    autoItems: '없음 (누리집에는 예약·로그인 기능이 없습니다)',
    sensitive: { items: '몸 상태 메모(통증 부위, 수술 이력)', basis: '「개인정보 보호법」 제23조에 따라 다른 정보와 따로 동의를 받습니다. 동의하지 않아도 수업은 들을 수 있습니다.' },
    retention: [
      ['예약만 하고 등록하지 않은 경우 이름·연락처', '체험 수업일로부터 1개월 뒤 파기', '예약자 동의'],
      ['회원 정보, 출석 기록', '회원권이 끝나고 1년 뒤 파기 (재등록 안내를 원하지 않으면 바로 파기)', '회원 동의'],
      ['몸 상태 메모', '회원권이 끝나면 바로 파기', '별도 동의'],
      ['결제 기록', '5년', '국세기본법 제85조의3'],
    ],
    processors: [
      ['수업 예약 관리 프로그램 업체', '예약·출석 기록 보관, 예약 알림 발송', '위탁 계약 종료 시까지', '대한민국'],
    ],
    processorsExtra: '카카오톡 채널로 상담하면 대화 내용은 카카오의 개인정보 처리방침에 따라 카카오 서버에 저장됩니다.',
    storage: `<p>이 누리집은 쿠키를 만들지 않고, 브라우저 저장소에도 아무것도 남기지 않습니다. 방문 통계나 맞춤 광고 도구도 쓰지 않습니다.</p>
<p>글꼴을 불러올 때 Google Fonts와 jsDelivr 서버에 접속하므로, 두 회사에 접속 주소(IP)와 브라우저 정보가 전달됩니다. 이 정보는 스튜디오가 받거나 보관하지 않습니다.</p>`,
    security: smallShopSecurity(' 몸 상태 메모는 예약 관리 프로그램 안에서 담당 강사만 볼 수 있게 권한을 나눕니다.'),
    rightsExtra: '몸 상태 메모 동의는 언제든 철회할 수 있고, 철회하면 그날 바로 지웁니다.',
    children: '만 14세 미만은 보호자 동의를 받아 등록합니다. 보호자 동의는 스튜디오에서 보호자가 직접 서명하는 방식으로 확인합니다.',
    cpo: { title: '대표 (겸임)', phone: '02-000-0000', email: 'privacy@gyeol-studio.example' },
    desk: null,
    mail: '서울 마포구 연남동 (예시 주소) 3층, 결 스튜디오 앞',
  },
  {
    dir: 'interior', name: '선과면', operator: '선과면 LINE &amp; PLANE', home: '선과면',
    fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap',
    theme: { bg: '#F2F2EF', alt: '#E6E6E2', ink: '#111111', muted: '#5C5C58', line: '#111111', accent: '#C2410C', onAccent: '#F2F2EF', head: '"Pretendard Variable", Pretendard, sans-serif', headWeight: 600, r: '0px', max: '960px', mono: '"IBM Plex Mono", monospace' },
    scope: '선과면 누리집에서 상담을 신청하거나 공사 계약을 할 때',
    purposes: [
      ['상담', '상담 신청 확인, 전화 상담, 현장 실측 일정 잡기'],
      ['계약과 시공', '계약서 작성, 공사 일정 안내, 이웃 동의서 받기'],
      ['A/S', '입주 후 하자 접수와 방문 일정 연락'],
    ],
    required: [
      ['이름, 연락처', '상담 연락'],
      ['공간 종류, 면적, 예산 범위, 희망 시기', '상담 준비와 대략적인 견적'],
      ['공사 주소 (계약할 때)', '실측, 시공, A/S 방문'],
    ],
    optional: [
      ['하고 싶은 공사 메모', '상담 준비'],
    ],
    paymentNote: '공사 대금은 계좌이체로 받으며, 누리집에서는 결제 정보를 받지 않습니다.',
    autoItems: '없음 (누리집에는 로그인 기능이 없습니다)',
    sensitive: null,
    retention: [
      ['계약하지 않은 상담 신청 정보', '상담이 끝나고 6개월 뒤 파기', '신청자 동의'],
      ['계약자 정보, 공사 주소', 'A/S 기간(입주 후 1년, 설비 누수는 2년)이 끝나면 파기', '공사 계약'],
      ['계약서와 대금 기록', '5년', '국세기본법 제85조의3'],
    ],
    processors: [
      ['웹 호스팅 업체', '상담 신청 내용 보관', '위탁 계약 종료 시까지', '대한민국'],
      ['협력 시공팀 (공정별)', '공사 주소와 현장 담당자 연락처로 시공·A/S 방문', '해당 공정이 끝날 때까지', '대한민국'],
    ],
    storage: `<p>이 누리집은 쿠키를 만들지 않고, 브라우저 저장소에도 아무것도 남기지 않습니다. 방문 통계나 맞춤 광고 도구도 쓰지 않습니다.</p>
<p>글꼴을 불러올 때 Google Fonts와 jsDelivr 서버에 접속하므로, 두 회사에 접속 주소(IP)와 브라우저 정보가 전달됩니다. 이 정보는 선과면이 받거나 보관하지 않습니다.</p>`,
    security: smallShopSecurity(),
    rightsExtra: '상담 신청을 지워 달라고 하시면 그날 바로 지웁니다.',
    children: '만 14세 미만의 상담 신청은 받지 않습니다.',
    cpo: { title: '대표 (겸임)', phone: '02-000-0000', email: 'privacy@lineplane.example' },
    desk: { dept: '상담 담당', phone: '02-000-0000', email: 'hello@lineplane.example', hours: '평일 10:00–18:00' },
    mail: '선과면 사무실 (예시 주소), 개인정보 담당자 앞',
  },
  {
    // 병원은 다른 네 곳과 달리 주민등록번호(고유식별정보), 진료기록(민감정보), 건강보험 청구(제3자 제공)가 있다.
    dir: 'derm', name: '고요피부과의원', operator: '고요피부과의원', home: '고요피부과의원', self: '병원',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&display=swap',
    bodyHref: 'https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css',
    theme: { bg: '#FFFFFF', alt: '#F6F2F3', ink: '#231A1F', muted: '#665A60', line: '#E4DCDF', accent: '#4B2A3A', onAccent: '#FFFFFF', head: '"SUIT Variable", SUIT, sans-serif', body: '"SUIT Variable", SUIT, -apple-system, "Apple SD Gothic Neo", sans-serif', headWeight: 700, r: '20px', max: '880px' },
    scope: '고요피부과의원 누리집에서 상담을 신청하거나 병원에서 진료를 받을 때',
    purposes: [
      ['상담·예약', '상담 전화, 진료 예약, 예약 확인 문자'],
      ['진료', '본인 확인, 진료기록 작성, 처방, 건강보험 요양급여 비용 청구'],
      ['사후 안내', '시술 다음 날 상태를 묻는 문자, 다음 시술 일정 안내'],
    ],
    required: [
      ['이름, 연락처', '상담 신청, 예약'],
      ['이름, 주민등록번호, 주소, 연락처', '진료 접수와 건강보험 청구'],
      ['진료기록 (증상, 진단, 처방, 시술 내용)', '진료 (의료법상 작성 의무)'],
    ],
    optional: [
      ['피부 고민 (상담 신청 때 선택)', '상담 준비 — 아래 민감정보 항목 참고'],
    ],
    paymentNote: '진료비는 병원 접수처 카드 단말기로 결제하며, 카드 번호는 병원이 저장하지 않습니다. 누리집에서는 결제 정보를 받지 않습니다.',
    autoItems: '없음 (누리집에는 로그인 기능이 없습니다)',
    sensitive: { label: '진료기록, 피부 고민(별도 동의)', items: '진료기록과 상담 신청 때 고른 피부 고민', basis: '진료기록은 의료법 제22조에 따라 작성·보존해야 하는 정보이고, 의료법 시행령 제42조의2에 근거해 처리합니다. 상담 신청의 피부 고민은 「개인정보 보호법」 제23조에 따라 따로 동의를 받으며, 동의하지 않아도 상담을 신청할 수 있습니다.' },
    identifier: { items: '주민등록번호', basis: '의료법 시행령 제42조의2에 근거해 진료 접수와 건강보험 청구에만 씁니다. 누리집 상담 신청에서는 받지 않습니다.' },
    retention: [
      ['상담 신청 정보 (진료로 이어지지 않은 경우)', '상담 후 3개월 뒤 파기', '신청자 동의'],
      ['진료기록부', '10년', '의료법 시행규칙 제15조'],
      ['환자 명부', '5년', '의료법 시행규칙 제15조'],
      ['처방전', '2년', '의료법 시행규칙 제15조'],
      ['진단서 등의 부본', '3년', '의료법 시행규칙 제15조'],
      ['진료비 결제 기록', '5년', '국세기본법 제85조의3'],
    ],
    thirdParties: [
      ['국민건강보험공단, 건강보험심사평가원', '건강보험 요양급여 비용 청구와 심사', '이름, 주민등록번호, 진료 내용', '각 기관이 법령에 따라 정한 기간', '국민건강보험법 제47조'],
    ],
    processors: [
      ['전자차트(EMR) 업체', '진료기록 보관, 시스템 유지보수', '위탁 계약 종료 시까지', '대한민국'],
      ['문자 발송 업체', '예약 확인, 사후 안내 문자 발송', '위탁 계약 종료 시까지', '대한민국'],
      ['웹 호스팅 업체', '상담 신청 내용 보관', '위탁 계약 종료 시까지', '대한민국'],
    ],
    storage: storageText('goyo-event', '이벤트 안내 창의 "오늘 하루 보지 않기"'),
    security: ul([
      '관리적 조치: 개인정보를 다루는 직원을 정하고, 입사할 때와 1년에 한 번 개인정보 보호 교육을 합니다.',
      '기술적 조치: 진료기록은 전자차트 안에서 의사와 담당 간호사만 볼 수 있게 권한을 나누고, 주민등록번호는 암호화해 저장합니다. 접속 기록은 2년 이상 보관합니다 (민감정보를 다루기 때문).',
      '물리적 조치: 서류는 잠금장치가 있는 곳에 보관하고, 접수처 화면은 환자 쪽에서 보이지 않게 둡니다.',
    ]),
    rightsExtra: '진료기록 열람과 사본 발급은 의료법 제21조에 따라 신분증을 가지고 접수처에 요청하시면 됩니다. 법령상 보존 기간이 남은 진료기록은 삭제를 요구하셔도 지울 수 없으며, 그 이유를 알려 드립니다.',
    children: '만 14세 미만 환자는 법정대리인(보호자)과 함께 와서 진료를 받습니다. 누리집 상담 신청은 만 14세 이상만 할 수 있습니다.',
    cpo: { title: '대표원장 (겸임)', phone: '02-000-0000', email: 'privacy@goyo-derm.example' },
    desk: { dept: '원무과 (접수처)', phone: '02-000-0000', email: 'help@goyo-derm.example', hours: '진료시간과 같음 (점심 13:00–14:00 제외)' },
    mail: '서울 송파구 (예시 주소) 4층, 고요피부과의원 개인정보 담당자 앞',
  },
];

// 시행된 법 조항 순서(원본 틀 제1조~제13조)를 따르되, 해당 없는 조항은 빼고 번호를 다시 매긴다.
// 원본 틀은 번호가 고정이라 조건부 조항을 빼면 제11조 다음이 제13조가 되는 식으로 번호가 빈다.
function privacyArticles(s) {
  const a = [];
  a.push(['purpose', '개인정보의 처리 목적',
    `<p>${s.operator}(이하 "회사")는 다음 목적으로만 개인정보를 처리합니다. 목적이 바뀌면 「개인정보 보호법」 제18조에 따라 다시 동의를 받습니다.</p>` +
    table(['구분', '처리 목적'], s.purposes)]);
  a.push(['items', '처리하는 개인정보의 항목',
    `<h3>필수 항목</h3>` + table(['항목', '쓰는 곳'], s.required) +
    (s.optional.length ? `<h3>선택 항목</h3>` + table(['항목', '쓰는 곳'], s.optional) + '<p>선택 항목은 적지 않아도 서비스를 이용할 수 있습니다.</p>' : '') +
    `<h3>자동으로 생기는 정보</h3><p>${s.autoItems}</p>` +
    `<p>${s.paymentNote}</p>` +
    (s.sensitive ? `<h3>민감정보</h3><p>${s.sensitive.items}를 처리합니다. ${s.sensitive.basis}</p>` : '') +
    (s.identifier ? `<h3>고유식별정보</h3><p>${s.identifier.items}를 처리합니다. ${s.identifier.basis}</p>` : '')]);
  a.push(['period', '개인정보의 처리 및 보유 기간',
    '<p>법령에 따른 보유 기간이나 동의받은 기간 안에서만 보유합니다.</p>' +
    table(['처리 업무', '보유 기간', '근거'], s.retention)]);
  a.push(['third', '개인정보의 제3자 제공', s.thirdParties
    ? '<p>회사는 정보주체의 동의나 법률의 특별한 규정이 있는 경우(「개인정보 보호법」 제17조, 제18조)에만 개인정보를 제3자에게 제공합니다. 법률에 따라 제공하는 곳은 다음과 같습니다.</p>' +
      table(['제공받는 자', '제공 목적', '제공 항목', '보유·이용 기간', '근거'], s.thirdParties)
    : '<p>회사는 개인정보를 제3자에게 제공하지 않습니다. 정보주체가 따로 동의하거나 법률에 특별한 규정이 있는 경우(「개인정보 보호법」 제17조, 제18조)에만 예외로 제공합니다.</p>' +
    (s.thirdPartyNote ? `<p>${s.thirdPartyNote}</p>` : '')]);
  a.push(['consign', '개인정보 처리의 위탁',
    '<p>원활한 업무를 위해 다음 업무를 맡깁니다. 업체명은 실제 계약을 맺은 뒤 적습니다 (포트폴리오 예시라 업무 종류만 적었습니다).</p>' +
    table(['수탁자', '맡기는 업무', '위탁 기간', '국가'], s.processors) +
    (s.processorsExtra ? `<p>${s.processorsExtra}</p>` : '') +
    '<p>위탁 계약을 맺을 때 「개인정보 보호법」 제26조에 따라 목적 외 처리 금지, 안전성 확보 조치, 재위탁 제한, 관리·감독, 손해배상 책임을 계약서에 적고, 수탁자가 개인정보를 안전하게 처리하는지 감독합니다.</p>']);
  a.push(['destroy', '개인정보의 파기 절차 및 방법',
    '<p>보유 기간이 지나거나 목적을 이루면 지체 없이 파기합니다. 파기는 개인정보 보호책임자가 확인합니다.</p>' +
    ul(['전자 파일: 복구할 수 없는 방법으로 영구 삭제합니다.', '종이 문서: 분쇄기로 분쇄하거나 소각합니다.', '법령 때문에 남겨야 하는 정보는 다른 정보와 따로 보관하고, 그 목적 외에는 쓰지 않습니다.'])]);
  a.push(['rights', '정보주체와 법정대리인의 권리·의무 및 행사 방법',
    '<p>정보주체는 언제든 개인정보 열람, 정정, 삭제, 처리정지, 동의 철회를 요구할 수 있습니다. 「개인정보 보호법」 시행령 제41조 제1항에 따라 서면, 전자우편 등으로 요구할 수 있으며, 회사는 지체 없이 조치합니다. 만 14세 미만 아동은 법정대리인이 대신 요구할 수 있습니다.</p>' +
    `<p>${s.rightsExtra}</p>` +
    ul([`이메일 ${s.cpo.email}`, `전화 ${s.cpo.phone}`, `우편 ${s.mail}`])]);
  a.push(['auto', '개인정보 자동 수집 장치의 설치·운영 및 거부', s.storage]);
  a.push(['safety', '개인정보의 안전성 확보 조치', s.security]);
  a.push(['cpo', '개인정보 보호책임자 및 고충처리 부서',
    '<p>개인정보 처리에 관한 업무를 총괄하고 불만 처리와 피해 구제를 맡는 책임자를 아래와 같이 정합니다.</p>' +
    `<dl class="kv"><dt>직책</dt><dd>${s.cpo.title}</dd><dt>연락처</dt><dd>${s.cpo.phone}</dd><dt>이메일</dt><dd>${s.cpo.email}</dd></dl>` +
    (s.desk ? `<h3>고충처리 담당</h3><dl class="kv"><dt>부서</dt><dd>${s.desk.dept}</dd><dt>연락처</dt><dd>${s.desk.phone}</dd><dt>이메일</dt><dd>${s.desk.email}</dd><dt>운영 시간</dt><dd>${s.desk.hours}</dd></dl>` : '')]);
  a.push(['child', '만 14세 미만 아동의 개인정보 처리', `<p>${s.children}</p>`]);
  a.push(['remedy', '정보주체의 권익침해 구제 방법',
    '<p>개인정보 침해로 구제를 받으려면 아래 기관에 분쟁 조정이나 상담을 신청할 수 있습니다.</p>' + REMEDY]);
  a.push(['change', '개인정보 처리방침의 변경',
    `<p>이 처리방침은 ${EFFECTIVE}부터 적용합니다. 내용을 바꾸면 시행 7일 전부터 이 페이지와 누리집 첫 화면에 알립니다.</p>` +
    ul([`${EFFECTIVE} 처음 만듦`])]);
  return a;
}

function labels(s) {
  const items = s.required.map(r => r[0]).join(', ').split(', ').slice(0, 4).join(', ');
  return [
    ['받는 정보', items + (s.sensitive ? ', ' + (s.sensitive.label || '몸 상태 메모(선택, 별도 동의)') : '')],
    ['쓰는 곳', s.purposes.map(p => p[0]).join(' · ')],
    ['다른 곳에 제공', s.thirdParties ? s.thirdParties.map(t => t[0]).join(', ') + ' (법률에 따라)' : '하지 않음'],
    ['업무 위탁', `${s.processors.length}건 (${s.processors.map(p => p[0]).join(', ')})`],
    ['내 권리', '열람 · 정정 · 삭제 · 처리정지 · 동의 철회'],
    ['문의', `${s.cpo.email}`],
  ];
}

function css(t) {
  return `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:${t.bg};--alt:${t.alt};--ink:${t.ink};--muted:${t.muted};--line:${t.line};--accent:${t.accent};--on-accent:${t.onAccent};--r:${t.r};--head:${t.head};--sans:${t.body || '"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif'};--mono:${t.mono || 'var(--sans)'};--pad:40px;--max:${t.max}}
@media (max-width:760px){:root{--pad:20px}}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.75;letter-spacing:-.01em;word-break:keep-all;overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}
a{color:inherit}
a:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--pad)}
.top{border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--bg);z-index:2}
.top .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:60px;flex-wrap:wrap}
.top a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:600}
.top a:hover{text-decoration:underline;text-underline-offset:4px}
.top nav{display:flex;gap:16px;font-size:14px}
.top nav a{font-weight:400;color:var(--muted)}
.top nav a[aria-current]{color:var(--ink);font-weight:600}
main{padding:56px 0 96px}
h1{font-family:var(--head);font-size:clamp(28px,4vw,40px);font-weight:${t.headWeight};line-height:1.3;letter-spacing:-.02em}
.meta{color:var(--muted);font-size:14px;margin-top:8px;font-family:var(--mono)}
.note{margin:32px 0;padding:16px 20px;border-left:3px solid var(--accent);background:var(--alt);font-size:14px;border-radius:0 var(--r) var(--r) 0}
.note p+p{margin-top:6px}
.lead{margin-bottom:40px}
.label{border:1px solid var(--line);border-radius:var(--r);margin-bottom:48px}
.label h2{font-size:16px;padding:14px 20px;border-bottom:1px solid var(--line)}
.label dl{display:grid;grid-template-columns:repeat(3,1fr)}
.label dl div{padding:16px 20px;border-bottom:1px solid var(--line);border-right:1px solid var(--line)}
.label dl div:nth-child(3n){border-right:0}
.label dl div:nth-last-child(-n+3){border-bottom:0}
.label dt{font-size:13px;color:var(--muted)}
.label dd{font-weight:600;font-size:15px;margin-top:4px}
@media (max-width:760px){.label dl{grid-template-columns:1fr}.label dl div{border-right:0}.label dl div:nth-last-child(-n+3){border-bottom:1px solid var(--line)}.label dl div:last-child{border-bottom:0}}
.toc{margin-bottom:56px}
.toc h2{font-size:16px;margin-bottom:8px}
.toc ol{list-style:none;columns:2;column-gap:32px}
.toc li{break-inside:avoid}
.toc a{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none}
.toc a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:4px}
@media (max-width:760px){.toc ol{columns:1}}
article section{padding-top:40px;scroll-margin-top:72px}
article section+section{border-top:1px solid var(--line);margin-top:40px}
article h2{font-family:var(--head);font-size:22px;font-weight:${t.headWeight};margin-bottom:16px;line-height:1.4}
article h2 span{display:block;font-family:var(--mono);font-size:14px;font-weight:400;color:var(--muted);letter-spacing:0}
article h3{font-size:16px;margin:24px 0 8px}
article p{margin-top:12px}
article p:first-child{margin-top:0}
article ul,article ol{padding-left:20px;margin-top:12px}
article li+li{margin-top:6px}
code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;background:var(--alt);padding:1px 6px;border-radius:var(--r)}
.tw{overflow-x:auto;margin-top:12px}
table{width:100%;border-collapse:collapse;font-size:15px;min-width:480px}
th,td{text-align:left;vertical-align:top;padding:10px 12px;border-bottom:1px solid var(--line)}
th{font-size:13px;color:var(--muted);font-weight:500;border-bottom:1px solid var(--ink)}
@media (max-width:760px){table{min-width:0;font-size:14px}th,td{padding:8px 6px}}
/* 폰에서 3~4칸 표는 한 칸이 너무 좁아 "국세기본법"이 글자 단위로 끊겨서, 줄마다 이름표를 붙인 세로 목록으로 바꾼다. */
@media (max-width:560px){thead{display:none}tr{display:block;padding:10px 0;border-bottom:1px solid var(--line)}td{display:grid;grid-template-columns:84px 1fr;gap:8px;border:0;padding:3px 0}td::before{content:attr(data-label);color:var(--muted);font-size:13px}}
.kv{display:grid;grid-template-columns:96px 1fr;gap:6px 16px;margin-top:12px}
.kv dt{color:var(--muted)}
footer{border-top:1px solid var(--line);padding:32px 0 48px;font-size:13px;color:var(--muted)}
footer p+p{margin-top:6px}
footer a{display:inline-flex;align-items:center;min-height:44px}
`;
}

function page(s, kind, title, bodyHtml) {
  const navs = [['index.html', '홈'], ...(s.dir === 'cosme' ? [['terms.html', '이용약관']] : []), ['privacy.html', '개인정보처리방침']];
  const nav = navs.map(([h, l]) => `<a href="${h}"${h === kind ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — ${s.home}</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${s.fontsHref}" rel="stylesheet">
<link rel="stylesheet" href="${s.bodyHref || PRETENDARD}">
<style>${css(s.theme)}</style>
</head>
<body>
<header class="top"><div class="wrap"><a href="index.html">${s.home}</a><nav aria-label="안내 문서">${nav}</nav></div></header>
<main class="wrap">
${bodyHtml}
</main>
<footer><div class="wrap">
<p>포트폴리오용 예시 문서입니다. 사업자 정보와 연락처는 실제가 아닙니다.</p>
<p>틀: <a href="https://github.com/kimlawtech/korean-privacy-terms">korean-privacy-terms</a> (Apache-2.0)를 이 사이트에 맞게 고쳐 씀</p>
</div></footer>
</body>
</html>
`;
}

const NOTE = (extra) => `<div class="note"><p>포트폴리오용 예시 문서입니다. 실제 사업자가 아니고, 연락처의 .example 주소는 실제로 쓸 수 없는 예시 주소입니다.</p><p>실제 사업에 쓰려면 사업자 정보와 위탁 업체명을 채우고 변호사 검토를 받아야 합니다.${extra || ''}</p></div>`;

function renderArticles(list) {
  const toc = `<nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">목차</h2><ol>${list.map(([id, t], i) => `<li><a href="#${id}">제${i + 1}조 ${t}</a></li>`).join('')}</ol></nav>`;
  const body = `<article>${list.map(([id, t, html], i) => `<section id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h"><span>제${i + 1}조</span>${t}</h2>${html}</section>`).join('\n')}</article>`;
  return toc + body;
}

function privacyPage(s) {
  const lb = labels(s).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const body = `<h1>${s.name} 개인정보 처리방침</h1>
<p class="meta">시행일 ${EFFECTIVE} · 최종 개정일 ${EFFECTIVE}</p>
${NOTE()}
<p class="lead">${s.operator}(이하 "회사")는 「개인정보 보호법」 제30조에 따라 ${s.scope} 받는 개인정보를 어떻게 쓰고 지키는지 알리기 위해 이 처리방침을 공개합니다.</p>
<section class="label" aria-labelledby="lb-h"><h2 id="lb-h">한눈에 보기</h2><dl>${lb}</dl></section>
${renderArticles(privacyArticles(s))}`;
  // 병원은 스스로를 "회사"라고 부르지 않으므로 호칭과 조사를 함께 바꾼다. "두 회사에"(글꼴 업체)는 건드리지 않는다.
  const named = s.self ? body.replaceAll('"회사"', `"${s.self}"`).replaceAll('회사는 ', `${s.self}은 `).replaceAll('회사가 ', `${s.self}이 `) : body;
  return page(s, 'privacy.html', '개인정보 처리방침', named);
}

// 공정위 전자상거래 표준약관(제10023호)의 조항 순서를 따른다. 물결만의 리필 조항은 표준약관에 없어서 공급 조항 뒤에 넣었다.
function termsPage(s) {
  const T = [
    ['t-purpose', '목적', '<p>이 약관은 물결(이하 "몰")이 운영하는 물결 공식몰에서 상품을 사고 리필 서비스를 이용할 때 몰과 이용자의 권리, 의무, 책임을 정합니다.</p>'],
    ['t-def', '정의', ul(['"몰"은 물결이 상품을 팔기 위해 운영하는 온라인 매장을 말합니다.', '"이용자"는 몰에 접속해 이 약관에 따라 서비스를 받는 회원과 비회원을 말합니다.', '"회원"은 몰에 가입해 계속 서비스를 이용하는 사람을 말합니다.', '"리필"은 이용자가 다 쓴 병을 보내거나 가져오면 내용물만 다시 채워 주는 서비스를 말합니다.'])],
    ['t-post', '약관의 게시와 개정', '<p>몰은 이 약관과 상호, 대표자, 사업장 주소, 사업자등록번호, 연락처를 첫 화면 아래에 게시합니다.</p><p>약관을 바꿀 때는 적용일 7일 전부터 바꾼 이유와 함께 알립니다. 이용자에게 불리하게 바꿀 때는 30일 전부터 알립니다.</p>'],
    ['t-service', '서비스의 제공과 변경', '<p>몰은 상품 정보 제공, 구매 계약, 배송, 리필 서비스를 제공합니다. 품절이나 성분 변경으로 상품 내용이 바뀌면 바뀐 내용과 날짜를 상품 페이지에 알립니다.</p>'],
    ['t-stop', '서비스의 중단', '<p>설비 점검이나 고장, 통신 장애가 있으면 서비스를 잠시 멈출 수 있습니다. 이때는 미리 알리고, 미리 알릴 수 없었다면 바로 알립니다.</p>'],
    ['t-join', '회원가입', '<p>만 14세 이상이면 가입할 수 있습니다. 다른 사람의 정보로 가입한 경우 몰은 가입을 거절하거나 취소할 수 있습니다.</p>'],
    ['t-leave', '회원 탈퇴 및 자격 상실', '<p>회원은 언제든 회원정보 화면에서 탈퇴할 수 있고, 몰은 바로 처리합니다. 다른 사람의 결제 수단을 몰래 쓰는 등 법을 어기면 몰은 회원 자격을 제한할 수 있으며, 그 전에 이유를 알리고 소명할 기회를 드립니다.</p>'],
    ['t-notice', '회원에 대한 통지', '<p>회원에게 알릴 일은 가입할 때 적은 이메일이나 휴대전화로 보냅니다. 회원 전체에 알릴 일은 몰 공지사항에 7일 이상 게시하는 것으로 대신할 수 있습니다.</p>'],
    ['t-order', '구매 신청', '<p>이용자는 상품 선택, 받는 사람 정보 입력, 약관과 결제 내용 확인, 결제 순서로 구매를 신청합니다. 결제 전에 상품명, 가격, 배송비, 청약철회 조건을 한 화면에서 확인할 수 있게 합니다.</p>'],
    ['t-contract', '계약의 성립', '<p>몰이 주문 확인 알림을 보내면 계약이 성립합니다. 신청 내용에 거짓이 있거나 미성년자가 법정대리인 동의 없이 구매하는 경우 몰은 승낙하지 않을 수 있습니다.</p>'],
    ['t-pay', '지급 방법', '<p>신용카드, 계좌이체, 간편결제로 낼 수 있습니다. 몰은 결제 수단에 따라 따로 수수료를 받지 않습니다.</p>'],
    ['t-change', '주문 변경 및 취소', '<p>발송 전이면 주문을 바꾸거나 취소할 수 있습니다. 발송 후에는 다음의 청약철회 조항을 따릅니다.</p>'],
    ['t-ship', '상품의 공급', '<p>몰은 결제를 확인한 날부터 7일 안에 상품을 보낼 수 있게 준비합니다. 품절 등으로 보낼 수 없으면 바로 알리고, 이미 결제했다면 결제한 날부터 3영업일 안에 환급하거나 환급에 필요한 조치를 합니다.</p>'],
    ['t-refill', '리필 서비스', '<p>다 쓴 물결 병이나 깨끗한 유리병을 매장으로 가져오거나 택배로 보내면 정가의 75%로 채워 드립니다. 택배 리필은 병을 받은 날부터 3영업일 안에 다시 보냅니다.</p><p>금이 가거나 소독으로도 깨끗해지지 않는 병은 채우지 않고 돌려보내며, 이때 드는 배송비는 몰이 냅니다. 리필한 제품은 라벨에 찍힌 리필 날짜부터 6개월 안에 써 주세요.</p>'],
    ['t-refund', '환급', '<p>이용자가 낸 대금을 돌려줘야 할 때는 「전자상거래 등에서의 소비자보호에 관한 법률」 제18조에 따라 상품을 돌려받은 날부터 3영업일 안에 환급합니다.</p>'],
    ['t-withdraw', '청약철회', '<p>상품을 받은 날부터 7일 안에 청약을 철회할 수 있습니다. 다만 다음 경우에는 철회가 제한될 수 있습니다.</p>' + ul(['이용자 책임으로 상품이 없어지거나 훼손된 경우 (내용을 확인하려고 겉포장을 뜯은 경우는 제외)', '용기를 열어 사용해서 다시 팔기 어려운 경우', '이용자 주문에 맞춰 채운 리필 제품']) + '<p>철회가 제한되는 상품은 상품 페이지와 결제 화면에 미리 표시합니다. 상품이 표시·광고와 다르거나 계약과 다르게 이행됐다면, 받은 날부터 3개월 안 또는 그 사실을 안 날부터 30일 안에 철회할 수 있습니다.</p>'],
    ['t-effect', '청약철회의 효과', '<p>단순 변심으로 돌려보낼 때 드는 배송비는 이용자가 냅니다. 상품이 표시·광고와 다르거나 계약과 다르게 이행돼서 돌려보내면 배송비는 몰이 냅니다. 몰은 이용자에게 위약금이나 손해배상을 요구하지 않습니다.</p>'],
    ['t-privacy', '개인정보 보호', '<p>몰은 구매 계약에 필요한 최소한의 정보만 받습니다. 자세한 내용은 <a href="privacy.html">개인정보 처리방침</a>을 따릅니다.</p>'],
    ['t-duty', '몰의 의무', '<p>몰은 법과 이 약관이 금지하는 일을 하지 않고, 상품을 안정적으로 공급하기 위해 노력합니다. 원하지 않는 광고성 메일과 문자를 보내지 않습니다.</p>'],
    ['t-account', '회원의 아이디와 비밀번호 관리', '<p>아이디와 비밀번호는 회원이 관리합니다. 다른 사람이 쓰고 있다는 것을 알게 되면 바로 몰에 알려 주세요.</p>'],
    ['t-user', '이용자의 의무', '<p>이용자는 거짓 정보 등록, 다른 사람 정보 도용, 몰에 게시된 정보 무단 변경, 몰과 다른 사람의 저작권 침해를 해서는 안 됩니다.</p>'],
    ['t-copy', '저작권의 귀속 및 이용 제한', '<p>몰이 만든 글과 사진의 저작권은 몰에 있습니다. 이용자는 몰의 허락 없이 이를 영리 목적으로 복제하거나 배포할 수 없습니다. 이용자가 쓴 후기의 저작권은 이용자에게 있습니다.</p>'],
    ['t-dispute', '분쟁 해결', '<p>몰은 이용자의 불만을 고객센터(1600-0000)에서 받아 처리합니다. 바로 처리하기 어려우면 이유와 처리 일정을 알립니다. 이용자는 한국소비자원(국번 없이 1372)이나 시·도 소비자분쟁조정위원회에 조정을 신청할 수 있습니다.</p>'],
    ['t-court', '재판권 및 준거법', '<p>분쟁으로 소송이 생기면 소송을 낼 때 이용자 주소를 관할하는 지방법원에서 다룹니다. 주소가 분명하지 않으면 민사소송법에 따른 법원에서 다룹니다. 이 약관에는 대한민국 법을 적용합니다.</p>'],
  ];
  const body = `<h1>물결 공식몰 이용약관</h1>
<p class="meta">시행일 ${EFFECTIVE}</p>
${NOTE(' 공정거래위원회 전자상거래 표준약관(제10023호)의 조항 순서를 따라 짧게 줄여 썼습니다.')}
${renderArticles(T)}
<section class="lead" style="margin-top:48px"><p><b>부칙</b> 이 약관은 ${EFFECTIVE}부터 시행합니다.</p></section>`;
  return page(s, 'terms.html', '이용약관', body);
}

for (const s of sites) {
  const out = path.join(root, s.dir, 'privacy.html');
  const html = privacyPage(s);
  // CSS의 겹친 중괄호(@media{a{}})와 헷갈리지 않게, 틀 변수 모양({{이름}}, {{#if}})만 찾는다.
  if (/\{\{[#\/]?[\w.]+/.test(html)) throw new Error(`${s.dir}: 채워지지 않은 {{ }} 가 남았습니다`);
  fs.writeFileSync(out, html);
  console.log('만듦', path.relative(root, out), `조항 ${privacyArticles(s).length}개`);
}
const cosme = sites.find(s => s.dir === 'cosme');
fs.writeFileSync(path.join(root, 'cosme', 'terms.html'), termsPage(cosme));
console.log('만듦 cosme/terms.html');
