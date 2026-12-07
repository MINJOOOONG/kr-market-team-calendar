# KR Market · Team Schedule Calendar

KR Market 팀의 월별 근무/휴무 일정을 한 화면에서 확인하고, 팀원별 월간 근무일수를 Excel 파일로 내려받을 수 있는 반응형 웹 캘린더입니다.

## 주요 기능

- 월별 달력 조회 및 이전 달/다음 달 이동
- 팀원별 근무(Work) / 휴무(OFF) 일정 표시
- 날짜별 팀원 근무 현황 확인
- OFF 인원은 날짜별 목록의 아래쪽에 표시
- 모바일 화면에 최적화된 달력 UI
- 팀원별 월간 근무일수 및 Excel 다운로드
- 별도 빌드 도구나 패키지 설치 없이 정적 HTML로 실행

## 실행 방법

별도 설치 과정은 없습니다.

1. 저장소를 Clone 또는 Download 합니다.
2. `index.html` 파일을 브라우저에서 엽니다.

## 현재 등록된 일정

기준 월: **2026년 12월**

| Team member | Role | Workdays |
|---|---|---:|
| Minjoo SUH | BPOQA | 22 |
| Jisun YOO | BPOQA | 23 |
| Yun-seon PAK | Labeler | 22 |
| Min-jeong KIM | Labeler | 23 |
| Yoon-joo KWAK | Labeler | 22 |

## 일정 수정 방법

`index.html` 안의 `decemberOff` 배열에서 사람별 OFF 날짜를 수정합니다.

배열의 순서는 다음과 같습니다.

1. Minjoo SUH
2. Jisun YOO
3. Yun-seon PAK
4. Min-jeong KIM
5. Yoon-joo KWAK

예를 들어 첫 번째 배열의 `[3, 4, 10]`은 12월 3일, 4일, 10일이 OFF라는 뜻입니다. 해당 월의 근무일수는 달력 일수에서 OFF 날짜 수를 뺀 값으로 계산됩니다.

일정을 변경한 뒤에는 달력 표시와 개인별 Excel 다운로드의 날짜/근무일수가 일치하는지 확인해 주세요.

## Git 브랜치 협업 규칙

- `main`: 최종 확인된 기준 코드
- `jisun`: Jisun 작업 브랜치
- 작업은 각자 지정된 브랜치에서 진행합니다.
- 작업이 끝나면 Pull Request로 `main`에 반영할 내용을 제안하고 검토 후 병합합니다.
- 운영 사이트 배포는 최종 확인 후 진행합니다.

## 기술 구성

- HTML
- CSS (반응형 모바일 레이아웃 포함)
- Vanilla JavaScript
- Excel 파일 생성 기능

## 배포

현재 운영 사이트: https://kr-market-team-calendar.vercel.app

Vercel 프로젝트와 GitHub 자동 배포 연결은 별도 설정이 필요합니다. 연결 전까지 GitHub 커밋만으로 운영 사이트가 자동 변경되지는 않습니다.
