---
title: "Hermes Agent + ChatGPT 구독으로 맥 미니 개인 AI 비서 구축하기 (텔레그램 원격 제어)"
categories:
  - AI
tags:
  - Hermes Agent
  - ChatGPT Plus
  - Codex
  - Mac mini
  - 텔레그램
  - AI비서
  - Computer Use
date: 2026-12-22 11:25:00
---

집에 있는 M1 맥 미니를 개인 AI 비서로 활용해 보기 위해 **Hermes Agent와 기존 ChatGPT Plus 구독을 연결**해 봤어요.

밖에서도 텔레그램으로 명령을 보내면 집에 있는 맥 미니에서 실제 작업을 할 수 있도록 만드는 것이 목표였습니다.

<!-- more -->

## 1. 구축한 환경

| 구성 | 역할 |
| --- | --- |
| Mac mini M1 (8GB) | 개인 AI 비서가 작업하는 컴퓨터 |
| Hermes Agent | 대화, 작업 계획, 도구 실행 |
| ChatGPT Plus (OpenAI Codex 연동) | AI 모델 |
| Telegram | 외부에서 명령을 보내고 결과 확인 |
| CuaDriver | macOS 앱 화면 조작 및 캡처 |

AI 모델은 클라우드에서 실행하고, Hermes는 맥 미니에서 파일이나 터미널, 데스크톱 앱을 활용하는 구조입니다. 로컬에 대형 AI 모델을 설치하는 방식은 아니에요.

## 2. 기본 설정

1. [Hermes Agent](https://github.com/NousResearch/hermes-agent) 데스크톱 앱을 설치합니다.
2. 모델 설정에서 ChatGPT/Codex Subscription을 선택하고 기존 ChatGPT 계정으로 로그인합니다.
3. Telegram 봇을 만들어 Hermes Gateway에 연결하고, 본인만 사용할 수 있도록 접근을 제한합니다.
4. 텔레그램에서 메시지를 보내 답변과 터미널 명령 실행을 확인합니다.

기존 ChatGPT Plus 계정으로 모델을 연결했지만, 구독이 무제한 사용을 의미하는 것은 아닙니다. Codex 사용 한도와 별도 유료 서비스를 사용하는 기능은 구분해야 합니다.

## 3. 실제 맥 미니 화면까지 제어하기

터미널뿐 아니라 일반 앱도 조작할 수 있도록 CuaDriver를 설치했습니다.

```bash
hermes computer-use install
hermes computer-use doctor
```

처음에는 드라이버 코드 서명과 권한 문제에 부딪혔어요. Hermes를 v1.0.8로 업데이트하고 드라이버를 다시 설치한 뒤, macOS의 손쉬운 사용과 화면 녹화 권한을 확인하니 `Computer use is ready.` 진단을 통과했습니다.

텔레그램으로 계산기 앱 조작과 화면 캡처 테스트까지 완료했습니다.

## 4. 맥 미니를 개인 비서로 운영하기

맥 미니 본체가 잠들거나 꺼지면 로컬 작업도 중단됩니다. 본체가 깨어 있어도 화면이 잠기면 데스크톱 앱 조작이 제한될 수 있다는 점도 실제 테스트에서 확인했어요.

Gateway는 다음 명령어로 관리할 수 있습니다.

```bash
hermes gateway start    # 켜기
hermes gateway stop     # 끄기
hermes gateway restart  # 재시작
hermes gateway status   # 상태 확인
```

매번 터미널을 열지 않도록 메뉴 막대와 바탕화면에 ON/OFF 버튼을 만드는 스크립트도 준비했습니다. 재부팅 후 자동 실행과 모니터 전원을 끈 상태의 화면 제어는 추가 확인이 필요합니다.

봇 토큰은 공개하지 않고, 결제·파일 삭제·외부 전송처럼 중요한 작업은 직접 승인하는 방식으로 사용하는 것이 좋습니다. 화면 잠금 암호도 유지하는 편이 안전합니다.

## 마무리

이번 구축의 핵심은 AI에게 질문하는 것을 넘어, **내 컴퓨터에서 직접 작업을 수행할 수 있는 환경**을 만든 것입니다.

앞으로 코드 수정, 개인 파일 정리, 반복 업무 자동화 등을 텔레그램으로 맡겨 보면서 실제로 얼마나 활용할 수 있는지 테스트해 보려고 합니다.

참고:
- [Hermes 공식 문서](https://hermesagent.com/docs)
- [Computer Use 설정](https://hermesagent.com/docs/user-guide/features/computer-use)
- [ChatGPT 구독과 Codex 사용 한도](https://chatgpt.com/ko-KR/codex/pricing/)
