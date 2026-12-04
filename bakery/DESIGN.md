---
version: alpha
name: 오후제빵소 OHU BAKERY
description: 성수동 천연발효종 빵집. 매장 방문과 시즌 빵 예약이 목표.
colors:
  paper: "#FBF8F2"
  paper-alt: "#EEF0F4"
  ink: "#1D2433"
  muted: "#5B6170"
  line: "#D8DBE2"
  primary: "#1F3354"
  on-primary: "#FBF8F2"
  butter: "#F0C24B"
typography:
  headline:
    fontFamily: Gowun Batang
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.02em
  h2:
    fontFamily: Gowun Batang
    fontSize: 32px
    fontWeight: 700
  body:
    fontFamily: Pretendard
    fontSize: 16px
    lineHeight: 1.7
  time:
    fontFamily: Pretendard
    fontSize: 88px
    fontWeight: 300
    fontFeature: tnum
rounded:
  sm: 4px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  xxl: 104px
motion:
  hover:
    duration: 160ms
    timingFunction: ease-out
components:
  notice-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    height: 48px
  tag-season:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

## Overview

동네 빵집 사이트다. 손님이 할 일은 "몇 시에 가면 빵이 있나 확인"과 "시즌 빵 예약" 두 가지다.
프릳츠·타르틴 틀을 따른다: 맨 위 시즌 공지 띠, 시즌 상품 예약 창(판매 기간·픽업일·오늘 하루 열지 않음), 매장 안내, 예약 버튼.
개성은 남색 도장 같은 로고와 손글씨 느낌 명조 제목에서 나온다.

## Colors

- **primary (#1F3354, 남색):** 공지 띠, 로고, 버튼, 시간표 강조.
- **butter (#F0C24B, 버터 노랑):** "시즌 한정" 표시에만. 글자는 반드시 ink.
- **paper (#FBF8F2):** 밀가루 흰색. **paper-alt (#EEF0F4):** 차가운 회청색으로 메뉴판 구역을 나눈다.
- 크림·테라코타 조합은 피한다.

## Typography

- 제목은 Gowun Batang 굵게, 본문과 숫자는 Pretendard.
- 빵 나오는 시각(11:00, 15:00)은 아주 크고 가늘게 쓴다. 이 사이트의 얼굴이다.

## Layout

- 최대 폭 1240px. 첫 화면은 큰 빵 사진 한 장 + 그 아래 제목.
- 메뉴판은 점선으로 이름과 가격을 잇는다.

## Elevation & Depth

그림자 없음. 예약 창만 화면 위에 뜨고 뒤를 반투명 남색으로 덮는다.

## Shapes

모서리 4px. 사진은 각지게.

## Motion & Micro-interaction

버튼 색만 160ms로 바뀐다. 사진 확대 효과 없음.

## Voice & Content Strategy

- 굽는 시각, 한 번에 굽는 개수, 예약 마감 시각처럼 구체적으로.
- 지어낸 판매 숫자, 후기, "인생 빵" 같은 말 없음.

## Components

- 공지 띠: 지금 시각에 따라 "다음 빵 11:00" 문구가 바뀐다.
- 시즌 예약 창: 상품 사진, 판매 기간, 픽업 요일, 가격, "예약하러 가기", "오늘 하루 열지 않음".
- 예약 폼: 상품, 개수, 픽업 날짜, 이름, 연락처, 개인정보 동의. 모든 칸에 보이는 이름표.

## Do's and Don'ts

- Do: 픽업 가능 요일과 마감 시각을 적는다.
- Don't: 빵 사진 위에 글자를 겹쳐 읽기 어렵게 만들기.
- Don't: 이모지, 그라데이션, 둥근 카드+그림자 반복.
