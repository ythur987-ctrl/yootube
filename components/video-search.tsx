"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useSearchVideos } from "@/lib/hooks/use-video-queries"
import { Card } from "@/components/ui/card"
import { MoreVertical } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface VideoSearchProps {
  onClose?: () => void
}

export function VideoSearch({ onClose }: VideoSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  
  // React Query를 사용한 검색
  const { data: searchResults, isLoading, error } = useSearchVideos(searchQuery)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // 검색 결과가 있으면 첫 번째 결과로 이동
      if (searchResults && searchResults.length > 0) {
        router.push(`/video/${searchResults[0].id}`)
        onClose?.()
      }
    }
  }

  const handleVideoClick = (videoId: string) => {
    router.push(`/video/${videoId}`)
    onClose?.()
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-background border rounded-lg shadow-lg">
        {/* 검색 헤더 */}
        <div className="flex items-center gap-2 p-4 border-b">
          <Search className="h-5 w-5 text-muted-foreground" />
          <form onSubmit={handleSearch} className="flex-1">
            <Input
              type="text"
              placeholder="영상 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 focus-visible:ring-0 text-lg"
              autoFocus
            />
          </form>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* 검색 결과 */}
        <div className="max-h-96 overflow-y-auto">
          {searchQuery.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>영상 제목, 채널명, 설명으로 검색하세요</p>
            </div>
          ) : isLoading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="w-32 h-20 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="p-8 text-center text-destructive">
              <p>검색 중 오류가 발생했습니다</p>
            </div>
          ) : searchResults && searchResults.length > 0 ? (
            <div className="p-4 space-y-3">
              {searchResults.map((video) => (
                <Card
                  key={video.id}
                  className="group flex gap-2 border-0 bg-transparent p-0 shadow-none transition-colors hover:bg-accent/50 cursor-pointer"
                  onClick={() => handleVideoClick(video.id)}
                >
                  <div className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg">
                    <img src={video.thumbnail || "/placeholder.svg"} alt={video.title} className="h-full w-full object-cover" />
                    <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-xs font-semibold text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-1 py-1">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-balance">{video.title}</h3>
                    <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <span>{video.channel}</span>
                        {video.verified && (
                          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        {video.views} • {video.uploadDate}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0 opacity-0 group-hover:opacity-100">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>'{searchQuery}'에 대한 검색 결과가 없습니다</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
