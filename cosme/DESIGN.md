---
version: alpha
name: 물결 MULGYEOL 공식몰
description: 제주 해조류 스킨케어 D2C 쇼핑몰. 리필을 사게 만드는 게 목표.
colors:
  paper: "#F4F3EF"
  paper-alt: "#E9E8E2"
  ink: "#17201B"
  muted: "#5A625D"
  line: "#D3D5CF"
  primary: "#1E4634"
  on-primary: "#F4F3EF"
typography:
  logo:
    fontFamily: Jost
    fontSize: 22px
    fontWeight: 500
    letterSpacing: 0.28em
  display:
    fontFamily: Jost
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.03em
  h2:
    fontFamily: Pretendard
    fontSize: 28px
    fontWeight: 600
    letterSpacing: -0.03em
  body:
    fontFamily: Pretendard
    fontSize: 15px
    lineHeight: 1.7
  price:
    fontFamily: Jost
    fontSize: 16px
    fontWeight: 500
    fontFeature: tnum
rounded:
  none: 0px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  xxl: 104px
motion:
  hover:
    duration: 180ms
    timingFunction: ease-out
components:
  promo-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: 36px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    height: 48px
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: 48px
  product-badge:
    backgroundColor: "{colors.paper-alt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

## Overview

쇼핑몰이다. 손님이 할 일은 "장바구니 담기"와 "리필 신청" 두 가지다.
아로마티카·카페24형 쇼핑몰 틀을 따른다: 맨 위 혜택 띠, 가운데 로고, 오른쪽 검색·로그인·장바구니, 캠페인 사진, 상품 목록, 가입 혜택 창, 사업자 정보가 긴 바닥글.
분위기는 바다 안개처럼 조용하게. 꾸밈은 사진과 여백으로만 한다.

## Colors

- **primary (#1E4634, 해조류 초록):** 혜택 띠, 주요 버튼, 장바구니 개수. 화면 면적의 10%를 넘기지 않는다.
- **paper (#F4F3EF):** 기본 바탕. 순백(#FFFFFF)은 쓰지 않는다.
- **paper-alt (#E9E8E2):** 상품 사진 뒤 배경, 구역 구분.
- **ink (#17201B) / muted (#5A625D):** 본문과 보조 글자. muted도 바탕 대비 5.6:1이다.

## Typography

- 글꼴은 Jost(영문 로고·제목·가격)와 Pretendard(한글) 두 개뿐이다.
- 가격, 용량, pH는 모두 고정폭 숫자(tnum)로 줄을 맞춘다.
- 제목 안 단어 하나만 색이나 기울임으로 바꾸지 않는다.

## Layout

- 최대 폭 1320px, 12칸. 상품 목록은 PC 4칸, 태블릿 2칸, 휴대폰 2칸(사진이 작아도 쇼핑몰은 2칸이 기본).
- 상품 카드는 테두리·그림자 없이 사진 + 글자로만.

## Elevation & Depth

그림자는 쓰지 않는다. 겹치는 것은 장바구니 서랍과 가입 혜택 창 두 개뿐이고, 둘 다 뒤를 반투명 잉크색으로 덮는다.

## Shapes

모서리는 0px. 작은 상품 표시(신제품, 리필 가능)만 둥근 알약 모양.

## Motion & Micro-interaction

색과 투명도만 180ms로 바꾼다. 확대·튀어 오르기 없음. 움직임 줄이기 설정이면 전부 끈다.

## Voice & Content Strategy

- 용량, pH, 리필 가격처럼 확인되는 숫자로 말한다.
- "최고의", "놀라운" 같은 말과 후기·별점은 넣지 않는다(실제 데이터가 없는 샘플이라서).
- 가상 브랜드라는 사실을 바닥글에 적는다.

## Components

- 혜택 띠: 문구 한 줄 + 닫기 버튼(44px 이상).
- 상품 카드: 사진, 이름(한글+영문), 용량, 정가, 리필가, "담기" 버튼.
- 장바구니 서랍: 오른쪽에서 열림. 담은 수와 합계를 보여 준다(샘플이라 결제는 없음).
- 가입 혜택 창: 화면 아래쪽 카드. "오늘 하루 보지 않기"와 닫기.

## Do's and Don'ts

- Do: 리필가를 정가 옆에 같이 적는다.
- Do: 버튼 글자는 "장바구니 담기"처럼 동사로 쓴다.
- Don't: 숫자 카운터, 가짜 후기, 별점.
- Don't: 보라·분홍 그라데이션, 흐린 빛 번짐, 이모지.
