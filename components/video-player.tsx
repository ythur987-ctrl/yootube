"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, Bell } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { SimpleModal } from "@/components/simple-modal"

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

interface VideoPlayerProps {
  video?: VideoData
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false)

  // 구독 버튼 클릭 핸들러
  const handleSubscribeClick = () => {
    console.log('구독 버튼 클릭됨!')
    setIsSubscriptionModalOpen(true)
    console.log('모달 상태:', isSubscriptionModalOpen)
  }

  // 모달 닫기 핸들러
  const handleCloseModal = () => {
    setIsSubscriptionModalOpen(false)
  }

  // 기본값 설정
  const defaultVideo = {
    id: "default",
    title: "웹 디자인을 위한 포토샵 & 일러스트레이터 완벽 가이드",
    description: "오늘은 디자인을 위한 포토샵 & 일러스트레이터 기초부터 실전까지 완벽하게 배워보는 시간을 가져보겠습니다. 초보자도 쉽게 따라할 수 있도록 구성했으니 끝까지 시청해주세요!",
    channel: "테스트",
    channelAvatar: "/placeholder.svg",
    subscribers: "15만명",
    views: "67만",
    uploadDate: "3주 전",
    duration: "10:39",
    thumbnail: "/video-player-screen.jpg",
    verified: false,
    likes: "1.2K",
    dislikes: "23"
  }

  const currentVideo = video || defaultVideo

  return (
    <div className="space-y-4">
      {/* Video Player - YouTube iframe으로 실제 영상 재생 */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
        <iframe
          src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=0&rel=0`}
          title={currentVideo.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>

      {/* Video Title */}
      <div>
        <h1 className="text-xl font-semibold leading-tight text-balance">
          {currentVideo.title}
        </h1>
      </div>

      {/* Video Info */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={currentVideo.channelAvatar} />
            <AvatarFallback>{currentVideo.channel.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold flex items-center gap-1">
              {currentVideo.channel}
              {currentVideo.verified && (
                <svg className="h-4 w-4 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z" />
                </svg>
              )}
            </div>
            <div className="text-sm text-muted-foreground">구독자 {currentVideo.subscribers}</div>
          </div>
          <Button 
            className="rounded-full"
            onClick={handleSubscribeClick}
          >
            <Bell className="mr-2 h-4 w-4" />
            구독
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-full bg-secondary">
            <Button variant="ghost" size="sm" className="rounded-l-full">
              <ThumbsUp className="mr-2 h-4 w-4" />
              {currentVideo.likes}
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Button variant="ghost" size="sm" className="rounded-r-full">
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="secondary" size="sm" className="rounded-full">
            <Share2 className="mr-2 h-4 w-4" />
            공유
          </Button>
          <Button variant="secondary" size="sm" className="rounded-full">
            <Download className="mr-2 h-4 w-4" />
            저장
          </Button>
          <Button variant="secondary" size="icon" className="rounded-full">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Video Description */}
      <div className="rounded-xl bg-secondary p-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span>조회수 {currentVideo.views}회</span>
            <span>•</span>
            <span>{currentVideo.uploadDate}</span>
          </div>
          <p className="text-sm leading-relaxed">
            {currentVideo.description}
          </p>
          <Button variant="ghost" size="sm" className="h-auto p-0 font-semibold">
            더보기
          </Button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">댓글 234개</h2>
        </div>
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <input
              type="text"
              placeholder="댓글 추가..."
              className="w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
            />
          </div>
        </div>
      </div>

      {/* 구독 모달 */}
      <SimpleModal 
        isOpen={isSubscriptionModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}
