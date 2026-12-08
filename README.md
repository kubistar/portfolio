# 업종별 홈페이지 샘플 5종

작은 가게·병원용 반응형 홈페이지 샘플입니다. 모든 가게와 병원은 가상이며, 실제 영업하는 곳이 아닙니다.

| 폴더 | 업종 | 손님이 마지막에 할 일 |
|---|---|---|
| `derm/` | 피부과의원 | 상담 예약 |
| `cosme/` | 화장품 쇼핑몰 | 장바구니 담기 |
| `bakery/` | 빵집 | 굽는 시간 확인, 예약 |
| `pilates/` | 필라테스 | 첫 체험 신청 |
| `interior/` | 인테리어 | 상담 신청 |

- 빌드 도구 없이 HTML·CSS·JavaScript만 씁니다. 파일을 열면 바로 보입니다.
- 사이트마다 색·글꼴·모서리 규칙은 각 폴더의 `DESIGN.md`, 전체 비교는 `디자인-시스템.md`에 있습니다.
- 사진은 Unsplash 무료 사진이고 출처는 각 폴더의 `사진-출처.md`에 있습니다.
- 개인정보 처리방침은 `_규칙/make-legal.cjs`로 만들었습니다. 법률 자문이 아니며, 실제 사업장에 쓸 때는 그 사업장에 맞게 고쳐야 합니다.
- 화면 캡처는 `_화면/v2/`에 있습니다.
- `interior/`에만 스크롤 효과가 있습니다 (GSAP + ScrollTrigger, CDN 버전 고정). 움직임 줄이기 설정을 켜거나 스크립트가 안 불러와지면 효과 없이 그대로 보입니다.

## 출처

- 처리방침 항목 구성: [kimlawtech/korean-privacy-terms](https://github.com/kimlawtech/korean-privacy-terms) (Apache-2.0)
- AI 티를 줄이는 디자인 규칙: `_규칙/unprompted.md` (MIT, `_규칙/unprompted-LICENSE.txt`)
- 스크롤 효과: [GSAP](https://gsap.com) 3.15.1 + ScrollTrigger (Standard "no charge" license, https://gsap.com/standard-license)
