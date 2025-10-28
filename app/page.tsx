// ============================================
// 컴포넌트 Import 섹션
// 비디오 플레이어, 추천 영상, 헤더, 이메일 구독 컴포넌트 가져오기
// ============================================
import { VideoPlayer } from "@/components/video-player"
import { VideoRecommendations } from "@/components/video-recommendations"
import { VideoHeader } from "@/components/video-header"
import { SimpleEmailSubscription } from "@/components/simple-email-subscription"
import { YouTubeApiService } from "@/lib/services/youtube-api"

// ============================================
// 메인 컴포넌트
// 홈 페이지 레이아웃 정의
// YouTube API를 통해 실제 채널 비디오 데이터를 가져옴
// ============================================
export default async function Home() {
  // YouTube API를 통해 채널의 비디오 목록 가져오기
  let videos: any[] = []
  let mainVideo = null
  let error = null

  try {
    videos = await YouTubeApiService.getChannelVideos(10)
    // 첫 번째 비디오를 메인 비디오로 설정
    mainVideo = videos.length > 0 ? videos[0] : null
  } catch (err) {
    console.error('YouTube API 오류:', err)
    error = err instanceof Error ? err.message : '비디오를 불러오는데 실패했습니다.'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 상단 헤더 영역 */}
      <VideoHeader />
      
      {/* 메인 콘텐츠 영역 */}
      <main className="container mx-auto px-4 py-6">
        {/* ============================================
            이메일 구독 섹션
            새로운 콘텐츠 알림을 위한 이메일 수집
            ============================================ */}
        <div className="mb-8 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              새로운 콘텐츠를 놓치지 마세요!
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              최신 동영상과 업데이트 소식을 이메일로 받아보세요
            </p>
            <SimpleEmailSubscription />
          </div>
        </div>

        {/* 환경 변수 설정 안내 메시지 */}
        {!process.env.YOUTUBE_API_KEY || !process.env.YOUTUBE_CHANNEL_ID ? (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-700">
            <p className="font-semibold">📺 YouTube API 설정 안내</p>
            <p className="text-sm mt-1">현재 샘플 데이터가 표시되고 있습니다.</p>
            <p className="text-xs mt-2">
              실제 YouTube 채널 데이터를 보려면 Vercel 대시보드에서 환경 변수를 설정하세요:
              <br />• YOUTUBE_API_KEY: YouTube Data API v3 키
              <br />• YOUTUBE_CHANNEL_ID: YouTube 채널 ID
            </p>
          </div>
        ) : null}

        {/* ============================================
            비디오 콘텐츠 섹션
            메인 비디오 플레이어와 추천 영상 구성
            실제 YouTube 채널의 비디오 데이터를 표시
            ============================================ */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 메인 비디오 플레이어 영역 - 반응형으로 전체 너비 사용 */}
          <div className="flex-1">
            <VideoPlayer video={mainVideo || undefined} />
          </div>
          
          {/* 추천 영상 영역 - 데스크톱에서 400px 고정 너비 */}
          <div className="lg:w-[400px]">
            <VideoRecommendations videos={videos} />
          </div>
        </div>
      </main>
    </div>
  )
}
