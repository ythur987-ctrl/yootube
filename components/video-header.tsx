"use client"

import { Menu, Search, Video, Bell, User, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { SimpleModal } from "@/components/simple-modal"
import { VideoSearch } from "@/components/video-search"

export function VideoHeader() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  // 구독 버튼 클릭 핸들러
  const handleSubscribeClick = () => {
    console.log('헤더 구독 버튼 클릭됨!')
    setIsSubscriptionModalOpen(true)
  }

  // 모달 닫기 핸들러
  const handleCloseModal = () => {
    setIsSubscriptionModalOpen(false)
  }

  // 검색 핸들러
  const handleSearchClick = () => {
    setIsSearchOpen(true)
  }

  const handleCloseSearch = () => {
    setIsSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Video className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Yootube</span>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-4 max-w-2xl">
          <div className="relative w-full">
            <Input
              type="search"
              placeholder="검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 h-10 rounded-full border-border"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-0 top-0 h-10 w-12 rounded-r-full hover:bg-muted"
              onClick={handleSearchClick}
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <Button size="icon" variant="ghost" className="ml-2 h-10 w-10 rounded-full bg-muted">
            <Mic className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Video className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="hidden sm:flex"
            onClick={handleSubscribeClick}
          >
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-primary">
            <User className="h-4 w-4 text-primary-foreground" />
          </Button>
        </div>
      </div>

      {/* 구독 모달 */}
      <SimpleModal 
        isOpen={isSubscriptionModalOpen}
        onClose={handleCloseModal}
      />

      {/* 검색 모달 */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-background/80 backdrop-blur-sm"
          onClick={handleCloseSearch}
        >
          <div
            onClick={(e) => e.stopPropagation()}
          >
            <VideoSearch onClose={handleCloseSearch} />
          </div>
        </div>
      )}
    </header>
  )
}
