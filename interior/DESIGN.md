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
  library: "GSAP 3.15.1 + ScrollTrigger 3.15.1 (jsDelivr, 버전 고정)"
  enter:
    duration: 700ms-900ms
    timingFunction: power2.out / power3.out
    stagger: 120ms
    playOnce: true
  parallax:
    maxShift: 9%
    timingFunction: none
    scrub: true
  line-draw:
    timingFunction: none
    scrub: true
    holdAfterFill: true
  reducedMotion: all-off
  excluded: [form, button-primary, button-floating]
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
- 프로젝트는 표(번호·이름·위치·면적·기간·연도). 마우스를 올리면 사진 미리보기. 검정 줄은 누른 줄에만 남고, 처음 열 때는 아무 줄도 검정이 아니다. 휴대폰에서는 줄마다 작은 사진.

## Elevation & Depth

그림자 없음. 겹치는 것은 떠 있는 상담 버튼과 사진 미리보기뿐.

## Shapes

모든 모서리 0px.

## Motion & Micro-interaction

기본: 색 바뀜 150ms linear. 사진은 흑백에서 마우스를 올리면 컬러. 이 둘은 그대로 둔다.

스크롤 효과: GSAP 3.15.1 + ScrollTrigger 3.15.1 (jsDelivr, 버전 고정). 바운스·탄성 easing, 새 색, 그림자는 쓰지 않는다. 이동은 세로뿐이고, 올라오는 글자와 사진 열림은 overflow:hidden 래퍼나 clip-path 안에서만 움직여 가로 스크롤이 생기지 않는다.

- 첫 화면 제목: 줄마다 래퍼 안에서 아래에서 올라옴. 0.9s, power3.out, 줄 사이 0.12s.
- 첫 화면 사진: clip-path가 위에서 아래로 열림. 0.9s, power2.out, 제목보다 0.15s 늦게 시작.
- 첫 화면 사진 패럴랙스: 스크롤에 연동(scrub), easing 없음(none). 사진 래퍼 안에서 이미지만 이미지 높이의 9%(사진 틀 기준 약 10%)까지 움직이고, 이미지를 112% 높이로 두어 빈틈이 없다.
- 구역 제목(가격 기준, 작업, 진행 순서, 자주 묻는 질문): 화면에 들어올 때 한 번, 래퍼 안에서 아래에서 올라옴. 0.8s, power3.out.
- 가격 표 줄, 작업 목록 줄, 질문 항목: 화면에 들어올 때 한 번, 투명도와 24px 위로 올라옴. 0.7s, power2.out, 줄 사이 0.12s.
- 진행 순서 선: 도면의 치수선처럼 1px 검정 선이 스크롤에 맞춰 채워짐(scrub, easing 없음). 900px 초과(소수점 폭 포함, 900px 이하의 반대)는 가로(scaleX, 왼쪽 기준), 900px 이하는 세로(scaleY, 위 기준). 한 번 채워진 만큼은 위로 올려도 줄어들지 않고 유지한다. 단계 글자는 처음부터 숨기지 않는다. 주황은 쓰지 않는다.
- 한 번 나타난 것은 다시 숨지 않는다(once). 스크롤에 연동되는 사진 패럴랙스만 위로 올리면 되돌아온다.
- 상담 폼과 그 안의 모든 칸, 상담 버튼, 떠 있는 상담 버튼은 움직이지 않는다. 글자 크기와 색도 그대로.
- 움직임 줄이기(prefers-reduced-motion: reduce) 설정이면 스크롤 효과를 등록하지 않고, CSS에도 숨김 상태가 생기지 않는다. 호버 색 바뀜도 끈다.
- GSAP가 불러와지지 않거나 실행 중 오류가 나면: 숨김 상태는 html의 js-motion 클래스가 있을 때만 적용되므로 클래스를 빼면 모든 글과 사진이 그대로 보인다. 오류 때는 남은 인라인 값도 지운다.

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
