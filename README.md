# 연차·휴가 관리 프로그램

## 현재 진행 상태

STEP 1 ~ STEP 17 완료. `TESTING.md`에 테스트 현황과 배포 전 체크리스트가 정리되어 있습니다.

| STEP | 내용 | 상태 |
|---|---|---|
| 1 | 데이터베이스 설계 | 완료 |
| 2 | 프로젝트 기본 구조 | 완료 |
| 3 | 직원관리 | 완료 |
| 4 | 휴가종류관리 | 완료 |
| 5 | 연차 계산 엔진 | 완료 |
| 6 | 월차 발생 엔진 | 완료 |
| 7 | 신규입사자 여름휴가 자동 부여 | 완료 |
| 8 | 휴가 사용등록 | 완료 |
| 9 | 잔여일수 계산 | 완료 |
| 10 | 대시보드 | 완료 |
| 11 | 직원 상세페이지 | 완료 |
| 12 | 캘린더 | 완료 |
| 13 | 엑셀 업로드/다운로드 | 완료 |
| 14 | 관리자 수동조정 | 완료 |
| 15 | 변경이력 | 완료 |
| 16 | 권한 및 로그인 | 완료 |
| 17 | 전체 테스트 | 완료 |

## 폴더 구조

```
leave-management/
├── prisma/
│   ├── schema.prisma          # DB 스키마
│   └── seed.ts                 # 관리자 계정 + 테스트 직원 4명 시드
├── src/
│   ├── app/
│   │   ├── layout.tsx           # 루트 레이아웃 (로그인 상태 상단바)
│   │   ├── page.tsx              # 대시보드 (첫 화면)
│   │   ├── login/                # 로그인 화면
│   │   ├── (dashboard)/          # 직원관리/휴가관리/설정/캘린더/변경이력 등 화면
│   │   └── api/                  # 각 기능 API Route
│   ├── components/               # 화면별 UI 컴포넌트
│   ├── middleware.ts             # 로그인 여부에 따른 접근 제어
│   └── lib/
│       ├── prisma.ts             # Prisma client 싱글톤
│       ├── auth.ts               # 로그인 인증 설정
│       ├── require-actor.ts      # API에서 로그인한 관리자 이름 가져오기
│       ├── excel/                # 엑셀 업로드/다운로드 로직
│       ├── calendar/             # 캘린더 날짜 계산
│       └── leave-engine/         # 연차/월차/사용배분 계산 엔진 (핵심 로직 + 자동 테스트)
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── tailwind.config.ts
├── next.config.js
└── .env.example
```

## 실행 방법

```bash
npm install
cp .env.example .env   # DATABASE_URL, NEXTAUTH_SECRET을 실제 값으로 수정
npx prisma migrate dev --name init
npx prisma db seed      # 관리자 계정(admin/changeme123!) + 테스트 직원 4명 생성
npm run dev
npm test                 # 자동 테스트 54개 실행
```

## 다음 단계 (필요 시)

- 사이드바 메뉴 (문서1 섹션31)
- 검색 및 필터 화면 (문서1 섹션25)
- 이월 관리 전용 화면 (문서1 섹션21)
- 관리자 계정 관리 화면 (비밀번호 변경 등)
