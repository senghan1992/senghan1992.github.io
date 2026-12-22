# 포트폴리오 사용 가이드

이 프로젝트는 개인 포트폴리오 웹사이트로 변환되었습니다.

- 시각 시스템(토큰·타이포·컴포넌트 규칙)은 [`DESIGN.md`](./DESIGN.md), 제품 사실(대상·목적·근거 자료)은 [`PRODUCT.md`](./PRODUCT.md) 에 정리되어 있습니다.
- 폰트는 `public/fonts/` 에서 직접 서빙합니다(외부 폰트 CDN 미사용).

## 포트폴리오 정보 수정 방법

모든 포트폴리오 정보는 `src/data/portfolio.json` 파일에서 관리됩니다.

### 1. 기본 프로필 정보

```json
{
  "profile": {
    "name": "당신의 이름",
    "title": "직함 (예: Full Stack Developer)",
    "bio": "간단한 소개",
    "email": "your.email@example.com",
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "profileImage": "/images/profile.jpg"
  }
}
```

### 2. 자기소개 (About)

```json
{
  "about": {
    "description": "상세한 자기소개 내용",
    "highlights": [
      "강조하고 싶은 포인트 1",
      "강조하고 싶은 포인트 2"
    ]
  }
}
```

### 3. 경력 (Experience)

```json
{
  "experience": [
    {
      "company": "회사명",
      "position": "직책",
      "period": "2022.03 - 현재",
      "description": "간단한 설명",
      "achievements": [
        "주요 성과 1",
        "주요 성과 2"
      ]
    }
  ]
}
```

### 4. 기술 스택 (Skills)

```json
{
  "skills": {
    "Frontend": ["React", "Next.js", "TypeScript"],
    "Backend": ["Node.js", "Express"],
    "DevOps": ["Docker", "AWS"]
  }
}
```

카테고리를 자유롭게 추가/제거할 수 있습니다.

### 5. 프로젝트 (Projects)

```json
{
  "projects": [
    {
      "slug": "project-url-slug",
      "title": "프로젝트 제목",
      "description": "프로젝트 설명 (목록에 표시)",
      "image": "/images/project1.jpg",
      "tags": ["React", "Node.js"],
      "links": {
        "github": "https://github.com/username/project",
        "demo": "https://project-demo.com"
      },
      "featured": true,
      "fullDescription": "프로젝트에 대한 상세한 설명\n\n여러 단락으로 작성 가능",
      "duration": "2023.01 - 2023.06 (6개월)",
      "role": "Full Stack Developer",
      "teamSize": "4명",
      "challenges": [
        "해결해야 했던 기술적 문제 1",
        "해결해야 했던 기술적 문제 2"
      ],
      "solutions": [
        "문제 해결 방법 1",
        "문제 해결 방법 2"
      ],
      "features": [
        "주요 기능 1",
        "주요 기능 2"
      ],
      "techStack": {
        "Frontend": ["React", "TypeScript"],
        "Backend": ["Node.js", "PostgreSQL"]
      },
      "screenshots": [
        "/images/project1-screenshot1.jpg",
        "/images/project1-screenshot2.jpg"
      ]
    }
  ]
}
```

**프로젝트 필드 설명:**
- `slug` - URL에 사용될 고유 식별자 (예: "e-commerce-platform")
- `url` - `/projects/[slug]` 대신 쓸 독립 페이지 경로 (예: "/haru-check"). 있으면 `/projects/[slug]`가 생성되지 않고 모달에 "페이지로 이동" 링크가 표시됩니다
- `repoNote` - 공개 저장소가 없을 때 푸터에 표시되는 문구 (있을 때만 표시)
- `featured: true` - Featured 배지가 표시됩니다
- `links.demo` - 선택사항입니다
- `fullDescription` - 프로젝트 상세 페이지에 표시되는 긴 설명
- `duration` - 프로젝트 진행 기간
- `role` - 프로젝트에서의 역할
- `teamSize` - 팀 규모
- `challenges` - 직면했던 문제들
- `solutions` - 문제 해결 방법들
- `features` - 주요 기능 목록
- `techStack` - 카테고리별 상세 기술 스택
- `screenshots` - 프로젝트 스크린샷 목록

**프로젝트 상세 보기:**
- 각 프로젝트 카드의 "자세히 보기"를 누르면 모달에 상세 정보(챌린지·솔루션·기능 등)가 표시됩니다
- `url`이 있는 프로젝트는 모달에서 독립 페이지(`/clavis-pass` 등)로 이동할 수 있습니다
- `url`이 없는 프로젝트는 `/projects/[slug]` 페이지로도 직접 접근할 수 있습니다

## 이미지 추가

1. `public/images/` 디렉토리에 이미지 파일을 추가
2. `portfolio.json`에서 이미지 경로 참조

권장 이미지 크기:
- **프로필**: 512x512px (정사각형)
- **프로젝트**: 1200x630px (가로형)

## 개발 서버 실행

```bash
cd blog-starter-app
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 빌드 및 배포

```bash
cd blog-starter-app
npm run build
```

GitHub에 push하면 자동으로 배포됩니다.

## 페이지 구성

### 메인 페이지 (/)
메인 페이지는 "통제된 기술 문서" 하나의 비주얼 월드로 설계되어 있습니다(`DESIGN.md` 규칙 준수).

- **문서 컨트롤 바**: 문서번호·리비전·섹션 이동 (상단 고정)
- **제목 블록 (SHEET 01)**: 이름, 직무, 한 줄 주장, 약력, 만든 시스템 3건, 연락 CTA, 규격표, 프로필 사진
- **단선 다이어그램 (SHEET 02)**: 셀프서비스 데이터 플랫폼의 요청 → 추출 → 가공 → AI 추론 → 전달 흐름. 신호가 흐르며 각 단계의 구성이 아래 읽기 영역에 표시되고, 단계를 클릭하면 그 자리에서 멈춥니다.
- **경력 등록부 (SHEET 03)**: 회사별 행. 클릭하면 담당 범위가 펼쳐집니다.
- **프로젝트 도면 (SHEET 04)**: 프로젝트마다 1장 — 구성도, ISSUE / SOLUTION, FEATURES, TECHNICAL COMPOSITION, LINK
- **범위와 구성 (SHEET 05)**: 작업 범위와 기술 구성, 각 기술을 썼던 조직
- **클로징 시트**: 이메일·GitHub·LinkedIn, 승인 스탬프

### 프로젝트 상세 페이지 (/projects/[slug])
- **도면 헤더**: 제목, 기간, 역할
- **그림**: 실제 구성도 이미지와 캡션
- **ISSUE / SOLUTION / FEATURES**: 마주친 문제와 해결 방식, 주요 기능
- **TECHNICAL COMPOSITION**: 카테고리별 기술 구성
- **LINK**: 사내 시스템이라 공개 저장소가 없음을 명시

## 추가 커스터마이징

- 컴포넌트: `src/app/_components/portfolio/`
- 스타일: Tailwind CSS + `src/app/globals.css` 의 문서 팔레트 토큰
- 레이아웃: `src/app/layout.tsx`
- 메인 페이지: `src/app/page.tsx`
