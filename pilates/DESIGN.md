---
version: alpha
name: 결 스튜디오 GYEOL STUDIO
description: 정원 4명 기구 필라테스. 첫 체험 수업 신청이 목표.
colors:
  paper: "#F7F7F5"
  ink: "#121212"
  muted: "#565656"
  line: "#DADAD6"
  primary: "#1F5BFF"
  on-primary: "#FFFFFF"
  night: "#121212"
  on-night: "#F7F7F5"
typography:
  display:
    fontFamily: Barlow Condensed
    fontSize: 104px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.01em
  h2-ko:
    fontFamily: Pretendard
    fontSize: 36px
    fontWeight: 700
    letterSpacing: -0.035em
  body:
    fontFamily: Pretendard
    fontSize: 16px
    lineHeight: 1.65
  number:
    fontFamily: Barlow Condensed
    fontSize: 40px
    fontWeight: 600
    fontFeature: tnum
rounded:
  sm: 8px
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
    duration: 150ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    height: 52px
  offer-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  mobile-cta-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    height: 64px
  level-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

## Overview

운동 스튜디오다. 손님이 할 일은 "첫 체험 수업 예약" 하나다.
솔리드코어·하트코어 틀을 따른다: 맨 위 첫 방문 혜택 띠, 굵고 좁은 영문 큰 제목 + 운동 사진, "처음 오시나요" 구역을 첫 화면 바로 아래, 난이도로 나눈 수업, 회원권 가격, 지점 안내.
한국 동네 스튜디오 관행도 넣는다: 수업 50분, 1:1·2:1·소그룹, 1회당 가격, 휴대폰 아래 고정 상담 띠(카톡·전화·예약).

## Colors

- **primary (#1F5BFF, 신호 파랑):** 예약 버튼, 혜택 띠, 남은 자리 강조. 이것 하나만 쓴다.
- **night (#121212):** 첫 화면 사진 위 글자 영역, 휴대폰 아래 고정 띠, 위치 구역.
- **paper (#F7F7F5):** 기본 바탕.
- 흙색·크림은 쓰지 않는다.

## Typography

- 영문 큰 제목과 숫자는 Barlow Condensed 굵게(좁고 단단한 느낌). 한글은 Pretendard.
- 시간표, 가격, 남은 자리는 모두 고정폭 숫자.

## Layout

- 최대 폭 1240px. 첫 화면: 왼쪽 큰 글자, 오른쪽 사진. 휴대폰에서는 사진 위, 글자 아래.
- 시간표는 휴대폰에서 요일 탭으로 바뀐다(옆으로 밀지 않아도 되게).

## Elevation & Depth

그림자 없음. 겹치는 것은 휴대폰 아래 고정 띠 하나.

## Shapes

버튼 8px, 난이도 표시만 알약 모양.

## Motion & Micro-interaction

색만 150ms. 움직임 줄이기 설정 존중.

## Voice & Content Strategy

- "필라테스는 치료가 아닙니다" 같은 선을 지킨다. 통증 완화 보장 문구 없음.
- 첫 체험 혜택은 가격, 대상(처음 방문), 마감일을 같이 적는다.
- 지어낸 회원 수, 후기 없음.

## Components

- 혜택 띠: "첫 체험 1회 30,000원 · 12월 31일까지".
- 수업 카드: 이름, 난이도(입문·기본·심화), 정원, 시간.
- 시간표: 남은 자리를 점으로. 마감은 글자로도 "마감".
- 휴대폰 고정 띠: 카톡 상담 / 전화 / 체험 예약, 각 44px 이상.

## Do's and Don'ts

- Do: 1회당 가격까지 계산해서 보여 준다.
- Don't: 보라 그라데이션, 빛나는 원, "인생이 바뀌는" 같은 말.
