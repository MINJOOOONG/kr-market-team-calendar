# KR Market · Team Schedule Calendar

KR Market 팀의 월별 근무/휴무 일정을 한 화면에서 확인하고, 팀원별 월간 근무일수를 Excel 파일로 내려받을 수 있는 반응형 웹 캘린더입니다.

## 주요 기능

- 월별 달력 조회 및 이전 달/다음 달 이동
- 팀원별 근무(Work) / 휴무(OFF) 일정 표시
- 날짜별 팀원 근무 현황 확인
- OFF 인원은 날짜별 목록의 아래쪽에 표시
- 모바일 화면에 최적화된 달력 UI
- 팀원별 월간 근무일수 및 Excel 다운로드
- 법정공휴일은 개인별 Excel에서 날짜 숫자를 빨간색으로 표시하고 해당 날짜 칸에 "법정공휴일" 표기
- 마크다운 일정표 붙여넣기로 월별 스케줄을 미리 확인하고 공유 일정에 반영
- 공유 일정 데이터는 GitHub에 저장되어 모든 팀원이 같은 최신 일정을 확인
- 별도 빌드 도구나 패키지 설치 없이 정적 HTML과 Vercel API로 실행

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

## 사이트에서 일정 업데이트

1. 달력 상단의 **일정 업데이트** 버튼을 누릅니다.
2. 담당자가 보낸 마크다운 표 전체를 붙여넣고 **표 확인**을 누릅니다.
3. 자동 분석된 연도·월, 팀원별 근무일/OFF 일수를 확인합니다.
4. 관리자 업데이트 비밀번호를 입력하고 **사이트에 반영**을 누릅니다.
5. 해당 월의 공유 일정이 GitHub에 저장되고, 모든 방문자의 달력에 자동 반영됩니다. 별도 Vercel 재배포는 필요하지 않습니다.

표에는 `Name`, `Email`, `Role`, 월의 모든 날짜 열, 팀원 5명의 행, `Total QAork` 근무일 합계가 있어야 합니다. 날짜별 상태는 `Work`, `OFF`, `Training`, `Nesting`을 지원하며 빈칸은 미배정으로 처리합니다. 날짜와 합계가 맞지 않으면 적용하지 않습니다.

## 최초 1회 보안 설정

일정 반영 API는 GitHub 저장소에 커밋하므로 GitHub 토큰을 브라우저 코드에 넣지 않고 Vercel 서버 환경변수에 보관합니다.

Vercel 프로젝트의 **Settings → Environment Variables**에 다음 두 변수를 Production 대상으로 등록한 뒤 재배포합니다.

- `GITHUB_TOKEN`: `MINJOOOONG/kr-market-team-calendar` 저장소만 선택한 Fine-grained Personal Access Token. Repository permissions에서 **Contents: Read and write** 권한이 필요합니다.
- `SCHEDULE_UPDATE_PASSWORD`: 일정 업데이트 창에서 입력할 관리자 비밀번호. 충분히 길고 추측하기 어려운 값을 사용합니다.

이 설정은 최초 1회만 하면 됩니다. 토큰은 사이트 방문자에게 노출되지 않습니다.

## 수동 일정 수정

긴급한 코드 수정이 필요한 경우에만 `roster.js`의 기본 일정 배열을 수정합니다. 사이트에서 가져온 공유 일정은 `schedule-data.json`에 월별로 저장되며, 공유 일정이 기본 배열보다 우선 적용됩니다.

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
- Excel 파일 생성 기능 (법정공휴일 빨간 날짜/라벨)

## 배포

현재 운영 사이트: https://kr-market-team-calendar.vercel.app

Vercel 프로젝트와 GitHub 자동 배포 연결은 별도 설정이 필요합니다. 연결 전까지 GitHub 커밋만으로 운영 사이트가 자동 변경되지는 않습니다.
