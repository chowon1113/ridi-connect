# Ridi Connect - DocShare

Next.js와 Tailwind CSS를 사용하는 문서 공유 플랫폼입니다.

## 시작하기

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
ridi-connect/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지
│   ├── globals.css        # 전역 스타일
│   └── api/
│       └── send-email/    # 이메일 전송 API
│           └── route.ts
├── components/             # 재사용 가능한 컴포넌트
│   ├── TopBar.tsx         # 상단 네비게이션 바
│   ├── MainCard.tsx       # 메인 카드 컴포넌트
│   └── DropZone.tsx       # 파일 드롭존 컴포넌트
└── design-system.md       # 디자인 시스템 가이드
```

## 디자인 시스템

프로젝트의 디자인 가이드는 `design-system.md` 파일을 참고하세요.

### 주요 특징

- **Point Color:** #1F8CE6
- **스타일:** 미니멀, 깔끔함, 직관적
- **테두리:** 얇은 선 위주
- **둥글기:** rounded-lg (약간 둥근 모서리)

## 기능

### 파일 업로드
- 드래그 앤 드롭으로 파일 업로드
- 클릭하여 파일 선택 다이얼로그 열기
- 여러 파일 동시 업로드 가능

### 이메일 전송
- 업로드된 파일을 이메일로 전송
- 세 개의 이메일 주소로 전송 가능:
  - chowon@proby.io
  - chris@proby.io
  - yubin@proby.io

### 이메일 전송 설정

이메일 전송 기능을 사용하려면 Resend API 키가 필요합니다.

**Resend 설정 방법:**

1. [Resend](https://resend.com)에 가입하고 API 키를 생성하세요 (무료 티어 제공)

2. 프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가하세요:
```env
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=noreply@yourdomain.com
```

   - `RESEND_API_KEY`: Resend 대시보드에서 발급받은 API 키
   - `EMAIL_FROM`: 발신자 이메일 주소 (Resend에서 도메인을 인증한 경우 해당 도메인의 이메일 사용)
     - 도메인 인증 전에는 `onboarding@resend.dev` 사용 가능 (테스트용)

3. 패키지 설치:
```bash
npm install
```

4. 개발 서버 재시작:
```bash
npm run dev
```

**참고:**
- Resend는 무료 티어에서 월 3,000개 이메일까지 전송 가능합니다
- 프로덕션 환경에서는 도메인을 인증하여 사용하는 것을 권장합니다

