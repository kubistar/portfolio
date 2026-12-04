---
version: alpha
name: 고요피부과의원 GOYO DERMATOLOGY
description: 피부과 전문의 2명이 진료하는 동네 피부과. 손님이 할 일은 "상담 예약".
colors:
  paper: "#FFFFFF"
  paper-alt: "#F6F2F3"
  ink: "#231A1F"
  muted: "#665A60"
  line: "#E4DCDF"
  primary: "#4B2A3A"
  on-primary: "#FFFFFF"
  event: "#A33A4C"
typography:
  display:
    fontFamily: SUIT Variable
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.03em
  h2:
    fontFamily: SUIT Variable
    fontSize: 32px
    fontWeight: 700
  body:
    fontFamily: SUIT Variable
    fontSize: 16px
    lineHeight: 1.75
  latin:
    fontFamily: Cormorant Garamond
    fontWeight: 600
    use: 로고 GOYO, 가격 숫자
rounded:
  button: 999px
  card: 20px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  xxl: 104px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.button}"
    height: 52px
  quick-menu:
    position: 오른쪽 세로 고정 (PC), 아래 고정 띠 (폰)
  event-popup:
    must-show: 기간, 대상, 정가, 할인가, VAT, 부작용
---

## Overview

피부과는 손님이 "상담 예약"을 하게 만드는 사이트다. 그래서 병원 사이트의 공통 틀을 따른다.

- 진료시간 띠(오늘 몇 시까지 하는지)
- 위 메뉴 오른쪽 "빠른 상담" 둥근 버튼
- PC 오른쪽에 붙은 세로 바로가기(상담·카카오톡·가격·오시는 길·맨 위로), 폰은 아래 고정 띠
- 기간·정가·VAT가 적힌 이벤트 팝업과 "오늘 하루 보지 않기"
- 진료 과목(건강보험 진료 / 피부 미용) → 대표 시술 → 비급여 가격표 → 의료진 → 진료 순서 → 오시는 길

다른 네 샘플과 겹치지 않게 한다.

| 샘플 | 색 | 글꼴 | 모서리 |
|---|---|---|---|
| 물결 | 해조류 초록 | Jost + Pretendard | 0 |
| 오후제빵소 | 남색 + 버터 | 고운바탕 + Pretendard | 4px |
| 결 스튜디오 | 신호 파랑 + 검정 | Barlow Condensed + Pretendard | 8px |
| 선과면 | 분필 흰색 + 신호 주황 | Pretendard + IBM Plex Mono | 0 |
| **고요피부과** | **흰색 + 자두색(가지색)** | **SUIT + Cormorant Garamond** | **둥근 알약 모양 버튼, 카드 20px** |

## Colors

- **paper (#FFFFFF):** 병원 사이트는 흰 바탕이 기본. 깨끗함을 보여 준다.
- **primary (#4B2A3A, 자두색):** 로고, 버튼, 선택된 탭. 피부과에서 흔한 베이지·갈색 대신 고른 색.
- **event (#A33A4C):** 이벤트 가격과 "야간진료" 표시에만.
- **paper-alt (#F6F2F3):** 가격표, 진료 시간 표 바탕.

## Typography

- 한글은 모두 SUIT(다른 샘플들이 쓰는 Pretendard와 다른 고딕).
- Cormorant Garamond는 로고 "GOYO"와 가격 숫자에만 쓴다.
- 제목 안에서 단어 하나만 색을 바꾸거나 기울이지 않는다.

## Layout

- 최대 폭 1200px.
- 첫 화면: 사진(왼쪽 7) + 글(오른쪽 5). 사진 위에 글을 얹지 않아 글자 대비가 흔들리지 않는다.
- 가격표는 표. 폰에서는 줄마다 세로로 쌓는다.

## Elevation & Depth

그림자 없음. 바로가기 메뉴와 팝업만 다른 것 위에 뜬다. 팝업 뒤는 반투명 어둡게.

## Shapes

버튼은 알약 모양(병원 사이트에서 가장 흔함), 카드와 사진은 20px.

## Motion & Micro-interaction

색 바뀜 150ms. 탭 전환은 바로 바뀐다. 움직임 줄이기 설정을 따른다.

## Voice & Content Strategy

의료법 제56조(의료광고 금지 사항)를 지킨다.

- 치료 후기, 전후 사진, "최고", "유일", "100%" 같은 말을 쓰지 않는다.
- 시술마다 시간, 통증, 회복 기간, 흔한 부작용을 같이 적는다.
- 할인은 기간·대상·정가를 같이 적는다.
- "개인마다 결과가 다를 수 있습니다"를 시술 옆에 적는다.
- 의료법 제45조에 따라 비급여 진료비용을 누리집에 공개한다.

## Components

- 진료시간 띠: 오늘 요일에 맞춰 "오늘 10:00–21:00 야간진료" 같은 문장으로 바뀐다.
- 빠른 상담 창: 이름, 연락처, 고민(선택), 연락받을 시간, 개인정보 동의(필수), 피부 고민 정보 동의(고민을 고를 때만 필수).
- 의료진: 사진 없이 이름·전문의 자격·진료 요일. 가상 인물이라 얼굴 사진을 쓰지 않는다.

## Do's and Don'ts

- Do: 건강보험이 되는 진료(여드름, 아토피, 사마귀 등)와 비급여 미용 시술을 나눠서 보여 준다.
- Don't: 전후 사진, 별점 후기, 그라데이션, 이모지.
