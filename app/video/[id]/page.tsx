"use client"

// ============================================
// 컴포넌트 Import 섹션
// Next.js 훅, 컴포넌트, 아이콘 등 가져오기
// ============================================
import { useParams, useRouter } from "next/navigation"
import { VideoPlayer } from "@/components/video-player"
import { VideoRecommendations } from "@/components/video-recommendations"
import { VideoHeader } from "@/components/video-header"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useVideo, useVideos } from "@/lib/hooks/use-video-queries"
import { Skeleton } from "@/components/ui/skeleton"

// ============================================
// 메인 컴포넌트
// 특정 영상의 상세 페이지
// YouTube API를 통해 실제 비디오 데이터를 표시
// ============================================
export default function VideoDetailPage() {
  // URL 파라미터에서 영상 ID 추출
  const params = useParams()
  const router = useRouter()
  const videoId = params?.id as string || ''
  
  // React Query를 사용하여 영상 데이터 가져오기
  const { data: video, isLoading, error } = useVideo(videoId)
  
  // 전체 비디오 목록 가져오기 (추천 영상용)
  const { data: allVideos = [] } = useVideos()

  // ============================================
  // 로딩 상태 UI
  // 데이터 로딩 중일 때 스켈레톤 UI 표시
  // ============================================
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <VideoHeader />
        <div className="container mx-auto px-4 py-4">
          <Skeleton className="h-10 w-32 mb-4" />
        </div>
        <main className="container mx-auto px-4 pb-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* 메인 영상 영역 로딩 */}
            <div className="flex-1">
              <Skeleton className="aspect-video w-full rounded-xl mb-4" />
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-4 w-1/2 mb-4" />
              <Skeleton className="h-20 w-full" />
            </div>
            {/* 추천 영상 영역 로딩 */}
            <div className="lg:w-[400px]">
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // ============================================
  // 에러 상태 UI
  // 데이터 로딩 중 에러 발생 시 에러 메시지와 홈 버튼 표시
  // ============================================
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">영상을 불러올 수 없습니다</h1>
          <p className="text-muted-foreground mb-4">{error.message}</p>
          <Button onClick={() => router.push('/')}>
            홈으로 돌아가기
          </Button>
        </div>
      </div>
    )
  }

  // ============================================
  // 영상 없음 상태 UI
  // 영상 데이터가 존재하지 않을 때 표시
  // ============================================
  if (!video) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">영상을 찾을 수 없습니다</h1>
          <Button onClick={() => router.push('/')}>
            홈으로 돌아가기
          </Button>
        </div>
      </div>
    )
  }

  // ============================================
  // 정상 렌더링 UI
  // 영상 데이터가 로드되면 상세 페이지 표시
  // ============================================
  return (
    <div className="min-h-screen bg-background">
      <VideoHeader />
      
      {/* ============================================
          뒤로가기 버튼
          이전 페이지로 이동하는 네비게이션 버튼
          ============================================ */}
      <div className="container mx-auto px-4 py-4">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          뒤로가기
        </Button>
      </div>

      {/* ============================================
          메인 콘텐츠 영역
          영상 플레이어와 추천 영상 목록
          ============================================ */}
      <main className="container mx-auto px-4 pb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 메인 영상 플레이어 영역 - 반응형으로 전체 너비 사용 */}
          <div className="flex-1">
            <VideoPlayer video={video} />
          </div>
          
          {/* 추천 영상 영역 - 데스크톱에서 400px 고정 너비 */}
          <div className="lg:w-[400px]">
            <VideoRecommendations videos={allVideos} currentVideoId={video.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
