"use client"

import { Card } from "@/components/ui/card"
import { MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

// VideoData 타입 정의 (YouTube API에서 받은 데이터 형식)
interface VideoData {
  id: string
  title: string
  description: string
  channel: string
  channelAvatar: string
  subscribers: string
  views: string
  uploadDate: string
  duration: string
  thumbnail: string
  verified: boolean
  likes: string
  dislikes: string
}

interface VideoRecommendationsProps {
  videos?: VideoData[]
  currentVideoId?: string
}

export function VideoRecommendations({ videos = [], currentVideoId }: VideoRecommendationsProps) {
  const router = useRouter()
  
  // 현재 영상은 추천 목록에서 제외하고, 첫 번째 영상도 제외 (메인 비디오로 사용되므로)
  const filteredRecommendations = videos
    .filter(video => video.id !== currentVideoId)
    .slice(1) // 첫 번째 비디오는 메인 비디오로 사용

  const handleVideoClick = (videoId: string) => {
    router.push(`/video/${videoId}`)
  }

  // 비디오 데이터가 없는 경우
  if (filteredRecommendations.length === 0) {
    return (
      <div className="space-y-3">
        <div className="text-center p-8 text-muted-foreground">
          <p>추천 영상이 없습니다.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {filteredRecommendations.map((video) => (
        <Card
          key={video.id}
          className="group flex gap-2 border-0 bg-transparent p-0 shadow-none transition-colors hover:bg-accent/50 cursor-pointer"
          onClick={() => handleVideoClick(video.id)}
        >
          <div className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg">
            <img 
              src={video.thumbnail || "/placeholder.svg"} 
              alt={video.title} 
              className="h-full w-full object-cover" 
            />
            <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-xs font-semibold text-white">
              {video.duration}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-1 py-1">
            <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-balance">
              {video.title}
            </h3>
            <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <span>{video.channel}</span>
                {video.verified && (
                  <svg className="h-3 w-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z" />
                  </svg>
                )}
              </div>
              <div>
                조회수 {video.views}회 • {video.uploadDate}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0 opacity-0 group-hover:opacity-100">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </Card>
      ))}
    </div>
  )
}
