# 관리자 페이지 로컬 테스트

## 실행 주소

- 관리자 페이지: http://localhost:3001/login
- 백엔드 API: http://localhost:8082
- PostgreSQL: localhost:5432

관리자 페이지는 `NEXT_PUBLIC_API_BASE_URL`이 없으면 `http://localhost:8082`를 사용합니다. 백엔드는 기본 `local` 프로필에서 PostgreSQL을 사용합니다.

## 서버 다시 켜기

서로 다른 PowerShell 창에서 실행합니다. PostgreSQL을 먼저 켜야 합니다.

```powershell
cd C:\Users\user\checkinclub_back
.\gradlew.bat bootRun
```

```powershell
cd C:\Users\user\checkinclub_admin_service
npm run dev -- --port 3001
```

브라우저에서 `http://localhost:3001/login`을 엽니다. 기존 `ROLE_ADMIN` 계정으로 로그인하세요. 새 DB에서 관리자 계정을 만들려면 백엔드 실행 전에 `ADMIN_BOOTSTRAP_PASSWORD`를 설정합니다. 기본 아이디는 `admin`이며 `ADMIN_BOOTSTRAP_USERNAME`으로 바꿀 수 있습니다. 비밀번호는 저장소에 포함하지 않으며, 이미 생성된 계정에는 환경변수를 나중에 설정해도 비밀번호가 바뀌지 않습니다.

## 화면 점검 순서

1. 로그인 후 대시보드의 회원·체크인·크루 수가 나타나는지 확인합니다.
2. **회원 관리 → 전체 회원 조회**에서 이메일·권한·상태가 각 열 아래에 맞게 표시되는지 확인합니다. 검색과 `보기`·`닫기`도 눌러봅니다.
3. **크루 관리**, **목표 달성 현황**, **체크인 피드**, **신고 관리 목록**을 열어 로딩 오류가 없는지 확인합니다.
4. **통계 & 리포트**, **AI 모니터링**, **시스템 상태**를 열고 시스템 상태의 `새로고침`을 확인합니다.
5. 휴대폰 화면 크기에서는 왼쪽 위 메뉴 버튼으로 이동하고, 넓은 표는 좌우로 스크롤합니다.

관리자 생성, 회원·크루·체크인 삭제, 경험치 보정, 푸시 발송은 실제 DB 또는 사용자에게 영향을 줍니다. 이 항목을 시험할 때는 테스트용 데이터와 수신 대상을 먼저 정하세요.

## 코드 검사

```powershell
cd C:\Users\user\checkinclub_admin_service
npm run lint
npm run build
```

백엔드의 관리자 기록 단위 테스트는 다음 명령으로 실행합니다. 전체 `test`에는 Spring 컨텍스트를 띄우는 테스트도 포함됩니다.

```powershell
cd C:\Users\user\checkinclub_back
.\gradlew.bat test --tests com.checkinclub.checkinclub_back.api.AdminConsoleRecordControllerTest --offline
```
