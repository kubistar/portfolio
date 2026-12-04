---
version: alpha
name: 선과면 LINE & PLANE
description: 4인 설계·시공 스튜디오. 상담 신청이 목표.
colors:
  chalk: "#F2F2EF"
  ink: "#111111"
  muted: "#5C5C58"
  grid: "#111111"
  signal: "#C2410C"
  on-signal: "#F2F2EF"
typography:
  display:
    fontFamily: Pretendard
    fontSize: 88px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.05em
  h2:
    fontFamily: Pretendard
    fontSize: 40px
    fontWeight: 600
    letterSpacing: -0.04em
  body:
    fontFamily: Pretendard
    fontSize: 16px
    lineHeight: 1.7
  data:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    fontFeature: tnum
rounded:
  none: 0px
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
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    height: 52px
  button-floating:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.none}"
    height: 52px
  grid-cell:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
---

## Overview

설계·시공 스튜디오다. 손님이 할 일은 "상담 신청" 하나다.
아파트멘터리 틀을 따른다: 서비스·가격 / 포트폴리오 / 진행 순서 / 자주 묻는 질문 / 상담 신청, 단지 이름으로 된 프로젝트, 가격 기준 공개, 떠 있는 상담 버튼.
화면은 unprompted의 brutalist 방향(1px 선으로 드러난 격자, 모서리 0, 그림자 0)으로 도면 느낌을 낸다.

## Colors

- **ink (#111111):** 글자와 1px 격자 선.
- **chalk (#F2F2EF):** 바탕.
- **signal (#C2410C, 신호 주황):** 떠 있는 "상담 신청" 버튼과 선택된 항목 표시에만.

## Typography

- 한글·제목은 Pretendard, 면적·기간·연도 같은 데이터는 IBM Plex Mono.
- 영문 대문자 + 슬래시로 된 눈썹 글(예: "01 / PROJECTS")은 쓰지 않는다. 구역 이름은 한글로.

## Layout

- 최대 폭 1440px, 12칸 격자를 1px 선으로 보이게.
- 프로젝트는 표(번호·이름·위치·면적·기간·연도). 마우스를 올리면 사진 미리보기. 휴대폰에서는 줄마다 작은 사진.

## Elevation & Depth

그림자 없음. 겹치는 것은 떠 있는 상담 버튼과 사진 미리보기뿐.

## Shapes

모든 모서리 0px.

## Motion & Micro-interaction

색 바뀜 150ms만. 사진은 흑백에서 마우스를 올리면 컬러.

## Voice & Content Strategy

- 면적(㎡·평), 공사 기간, 평당 범위처럼 확인 가능한 숫자.
- 실적 숫자, 고객 추천 지수, 후기는 실제 데이터가 없어서 넣지 않는다.

## Components

- 가격 기준 표: 공사 범위별 평당 범위 + 포함·불포함 항목.
- 자주 묻는 질문: 견적 산정, 기간, A/S, "상담하면 계약해야 하나요?", 시공 지역.
- 상담 폼: 공간 종류, 면적, 예산, 희망 시기, 이름, 연락처, 동의. 모든 칸에 보이는 이름표, 입력 글자 16px.

## Do's and Don'ts

- Do: 포함되지 않는 항목(가전, 가구, 이사)을 같이 적는다.
- Don't: 둥근 카드, 그림자, 그라데이션, 이모지.
