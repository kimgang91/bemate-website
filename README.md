# BE:MATE 비메이트 브랜드 홈페이지

알러지자극 ZERO. 우리 아이에게 선물하는 가장 포근한 순간.
앰버 바닐라 향 비메이트 올인원 강아지 샴푸 브랜드 홈페이지입니다.

## 기술 스택

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS 3**

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 메인 랜딩 (Hero · 베네핏 · 향 스토리 · 성분 · 후기 · 인증 · CTA) |
| `/product` | 제품 상세 (사양 · 핵심 포인트 · 전 성분 · 사용법) |
| `/brand` | 브랜드 스토리 (철학 · 약속 · 인증) |
| `/reviews` | 사용 후기 |
| `/faq` | 자주 묻는 질문 |
| `/contact` | 문의 폼 · 연락 채널 |

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속하세요.

## 프로덕션 빌드

```bash
npm run build
npm run start
```

## 배포 (모두가 볼 수 있게)

가장 빠르고 무료로 배포하려면 **Vercel**을 추천드려요. Next.js 제작사가 운영하는 호스팅이라 한 줄로 끝납니다.

1. GitHub 저장소를 만들고 이 프로젝트를 푸시
2. [vercel.com](https://vercel.com) 가입 후 "New Project" → GitHub 저장소 선택
3. 기본 설정 그대로 두고 "Deploy" 클릭
4. 자동으로 `xxx.vercel.app` 도메인이 생성되고, 이후 푸시 시 자동 배포됩니다.

추후 자체 도메인(예: `bemate.co.kr`)도 Vercel 대시보드에서 손쉽게 연결할 수 있어요.

## 폴더 구조

```
bemate-website/
├── app/
│   ├── layout.tsx              # 루트 레이아웃 (헤더/푸터/폰트)
│   ├── globals.css             # 디자인 토큰 + 전역 스타일
│   ├── page.tsx                # 메인 랜딩
│   ├── product/page.tsx
│   ├── brand/page.tsx
│   ├── reviews/page.tsx
│   ├── faq/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── BuyButton.tsx
│   └── SectionTitle.tsx
├── public/
│   └── images/
│       ├── product-hero.png    # 메인 비주얼
│       └── product-package.png # 패키지 컷
├── tailwind.config.ts          # 디자인 시스템 (컬러/폰트/애니메이션)
└── package.json
```

## 디자인 토큰

| 토큰 | 용도 |
| --- | --- |
| `cream-50 ~ 400` | 베이지/크림 베이스 (배경) |
| `amber-50 ~ 700` | 앰버 톤 포인트 |
| `cocoa-50 ~ 600` | 브라운 텍스트 / 다크 섹션 |
| `blush-50 ~ 300` | 핑크 누드 액센트 |

## 수정 가이드

| 변경하고 싶은 항목 | 수정 파일 |
| --- | --- |
| 메인 카피·후기·베네핏 | `app/page.tsx` |
| 제품 사양·전 성분·사용법 | `app/product/page.tsx` |
| 브랜드 스토리 | `app/brand/page.tsx` |
| FAQ 항목 | `app/faq/page.tsx` |
| 헤더 메뉴·구매 링크 | `components/Header.tsx` |
| 푸터·SNS·인증 | `components/Footer.tsx` |
| 색상·폰트 | `tailwind.config.ts` |
| 제품 사진 교체 | `public/images/` 폴더 내 이미지 교체 |
| 구매 URL 변경 | `components/BuyButton.tsx`, `components/Header.tsx` |

## 정보 출처

- 스마트스토어: <https://smartstore.naver.com/bemate9192>
- 대표 상품: <https://smartstore.naver.com/bemate9192/products/13512779342>
- 인스타그램: <https://www.instagram.com/bemate.official/>
