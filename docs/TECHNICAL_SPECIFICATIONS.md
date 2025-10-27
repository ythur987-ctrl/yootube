# Yootube 기술 명세서

## 🏗️ 아키텍처 개요

Yootube는 Next.js 15 기반의 현대적인 동영상 공유 플랫폼으로, App Router를 활용한 풀스택 애플리케이션입니다.

## 📦 패키지 의존성

### 핵심 프레임워크
```json
{
  "next": "15.2.4",
  "react": "^19",
  "react-dom": "^19",
  "typescript": "^5"
}
```

### 상태 관리 & 데이터 페칭
```json
{
  "@tanstack/react-query": "^5.x.x",
  "zustand": "^4.x.x"
}
```

### UI & 스타일링
```json
{
  "tailwindcss": "^4.1.9",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.5.5",
  "next-themes": "^0.4.6"
}
```

### 애니메이션
```json
{
  "framer-motion": "^11.x.x"
}
```

### 폼 관리 & 유효성 검사
```json
{
  "react-hook-form": "^7.60.0",
  "zod": "3.25.76",
  "@hookform/resolvers": "^3.10.0"
}
```

### 유틸리티
```json
{
  "date-fns": "4.1.0",
  "es-toolkit": "^1.x.x",
  "ts-pattern": "^5.x.x",
  "react-use": "^17.x.x"
}
```

## 🗂️ 디렉토리 구조

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 루트 레이아웃 (Provider 설정)
│   ├── page.tsx                 # 메인페이지
│   ├── globals.css              # 전역 스타일
│   └── video/
│       └── [id]/
│           └── page.tsx         # 동적 라우팅 페이지
├── components/                   # 재사용 컴포넌트
│   ├── ui/                      # shadcn-ui 컴포넌트
│   ├── animated-video-card.tsx  # 애니메이션 영상 카드
│   ├── video-search.tsx         # 검색 컴포넌트
│   ├── video-header.tsx         # 헤더 컴포넌트
│   ├── video-player.tsx          # 영상 플레이어
│   └── video-recommendations.tsx # 추천 영상 목록
├── lib/                         # 유틸리티 및 설정
│   ├── hooks/
│   │   └── use-video-queries.ts # React Query 훅
│   ├── providers/
│   │   └── query-provider.tsx   # React Query Provider
│   ├── services/
│   │   └── video-api.ts         # API 서비스
│   ├── stores/
│   │   └── video-store.ts      # Zustand 스토어
│   └── utils.ts                 # 유틸리티 함수
├── hooks/                       # 커스텀 훅
│   ├── use-mobile.ts
│   └── use-toast.ts
└── docs/                        # 문서
    ├── PROJECT_EXTENSION.md
    └── TECHNICAL_SPECIFICATIONS.md
```

## 🔧 핵심 기능 구현

### 1. 동적 라우팅
```typescript
// app/video/[id]/page.tsx
export default function VideoDetailPage() {
  const params = useParams()
  const videoId = params.id as string
  const { data: video, isLoading, error } = useVideo(videoId)
  
  if (isLoading) return <LoadingSkeleton />
  if (error) return <ErrorState />
  if (!video) return <NotFoundState />
  
  return <VideoContent video={video} />
}
```

### 2. 상태 관리 (Zustand)
```typescript
// lib/stores/video-store.ts
interface VideoState {
  currentVideo: VideoData | null
  videos: VideoData[]
  isLoading: boolean
  error: string | null
  
  setCurrentVideo: (video: VideoData | null) => void
  searchVideos: (query: string) => VideoData[]
  filterVideosByChannel: (channel: string) => VideoData[]
  sortVideosByViews: () => VideoData[]
}

export const useVideoStore = create<VideoState>()(
  devtools((set, get) => ({
    // 상태 및 액션 구현
  }))
)
```

### 3. 데이터 페칭 (React Query)
```typescript
// lib/hooks/use-video-queries.ts
export const videoQueryKeys = {
  all: ['videos'] as const,
  lists: () => [...videoQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...videoQueryKeys.all, 'detail', id] as const,
  search: (query: string) => [...videoQueryKeys.all, 'search', query] as const,
}

export function useVideo(id: string) {
  return useQuery({
    queryKey: videoQueryKeys.detail(id),
    queryFn: () => VideoApiService.getVideoById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  })
}
```

### 4. 애니메이션 (Framer Motion)
```typescript
// components/animated-video-card.tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, delay: index * 0.1 }}
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  <VideoCard />
</motion.div>
```

## 🎨 UI/UX 설계

### 디자인 시스템
- **컬러 팔레트**: Tailwind CSS 기본 컬러 + 커스텀 컬러
- **타이포그래피**: Geist 폰트 패밀리
- **간격**: Tailwind CSS spacing 시스템
- **반응형**: Mobile-first 접근법

### 컴포넌트 구조
```typescript
// shadcn-ui 기반 컴포넌트
<Card>
  <CardHeader>
    <CardTitle>영상 제목</CardTitle>
  </CardHeader>
  <CardContent>
    <VideoPlayer />
  </CardContent>
</Card>
```

### 애니메이션 패턴
1. **페이지 전환**: fade in/out
2. **카드 호버**: scale + shadow
3. **순차 등장**: stagger animation
4. **로딩**: skeleton + shimmer

## 🔄 데이터 플로우

### 1. 영상 목록 로딩
```
User → useVideos() → VideoApiService.getAllVideos() → React Query Cache → UI
```

### 2. 영상 상세 조회
```
User Click → Router.push() → useVideo(id) → VideoApiService.getVideoById() → UI
```

### 3. 검색
```
User Input → useSearchVideos() → VideoApiService.searchVideos() → Filtered Results
```

## 🚀 성능 최적화

### 1. 코드 스플리팅
- Next.js App Router 자동 코드 스플리팅
- 동적 import를 통한 컴포넌트 지연 로딩

### 2. 캐싱 전략
```typescript
// React Query 캐싱 설정
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,    // 5분
      gcTime: 10 * 60 * 1000,       // 10분
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
})
```

### 3. 이미지 최적화
- Next.js Image 컴포넌트 사용
- WebP 포맷 지원
- 지연 로딩 (lazy loading)

### 4. 번들 최적화
- Tree shaking
- Dynamic imports
- Bundle analyzer

## 🧪 테스트 전략

### 1. 단위 테스트
```typescript
// components/__tests__/video-card.test.tsx
import { render, screen } from '@testing-library/react'
import { VideoCard } from '../video-card'

test('renders video title', () => {
  render(<VideoCard title="Test Video" />)
  expect(screen.getByText('Test Video')).toBeInTheDocument()
})
```

### 2. 통합 테스트
```typescript
// app/__tests__/video-detail.test.tsx
import { render, screen } from '@testing-library/react'
import VideoDetailPage from '../video/[id]/page'

test('loads video details', async () => {
  render(<VideoDetailPage />)
  expect(await screen.findByText('Video Title')).toBeInTheDocument()
})
```

### 3. E2E 테스트
```typescript
// e2e/video-navigation.spec.ts
import { test, expect } from '@playwright/test'

test('navigate to video detail', async ({ page }) => {
  await page.goto('/')
  await page.click('[data-testid="video-card"]')
  await expect(page).toHaveURL(/\/video\/\d+/)
})
```

## 🔒 보안 고려사항

### 1. 입력 검증
```typescript
// Zod 스키마 검증
const videoSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(1000),
  channel: z.string().min(1),
})

export function validateVideo(data: unknown) {
  return videoSchema.parse(data)
}
```

### 2. XSS 방지
- React의 기본 XSS 방지 기능 활용
- dangerouslySetInnerHTML 사용 금지
- 사용자 입력 sanitization

### 3. CSRF 보호
- SameSite 쿠키 설정
- CSRF 토큰 검증

## 📱 반응형 디자인

### 브레이크포인트
```css
/* Tailwind CSS 기본 브레이크포인트 */
sm: 640px   /* 모바일 */
md: 768px   /* 태블릿 */
lg: 1024px  /* 데스크톱 */
xl: 1280px  /* 대형 데스크톱 */
2xl: 1536px /* 초대형 화면 */
```

### 반응형 컴포넌트
```typescript
// 모바일 우선 설계
<div className="flex flex-col lg:flex-row gap-6">
  <div className="flex-1">
    <VideoPlayer />
  </div>
  <div className="lg:w-[400px]">
    <VideoRecommendations />
  </div>
</div>
```

## 🚀 배포 전략

### 1. 빌드 최적화
```bash
# 프로덕션 빌드
npm run build

# 번들 분석
npm run analyze
```

### 2. 환경 변수
```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

### 3. 배포 플랫폼
- **Vercel**: Next.js 최적화
- **Netlify**: 정적 사이트 호스팅
- **AWS**: 확장성 있는 클라우드 배포

---

**문서 버전**: 1.0.0  
**최종 업데이트**: 2024년 12월 19일  
**작성자**: AI Assistant
