import { useQuery, useQueryClient } from '@tanstack/react-query'
import { VideoApiService } from '@/lib/services/video-api'
import { VideoData } from '@/lib/stores/video-store'

// 쿼리 키 상수
export const videoQueryKeys = {
  all: ['videos'] as const,
  lists: () => [...videoQueryKeys.all, 'list'] as const,
  list: (filters: string) => [...videoQueryKeys.lists(), { filters }] as const,
  details: () => [...videoQueryKeys.all, 'detail'] as const,
  detail: (id: string) => [...videoQueryKeys.details(), id] as const,
  search: (query: string) => [...videoQueryKeys.all, 'search', query] as const,
  channel: (channel: string) => [...videoQueryKeys.all, 'channel', channel] as const,
  popular: () => [...videoQueryKeys.all, 'popular'] as const,
}

// 모든 영상 목록 가져오기
export function useVideos() {
  return useQuery({
    queryKey: videoQueryKeys.lists(),
    queryFn: VideoApiService.getAllVideos,
    staleTime: 5 * 60 * 1000, // 5분
  })
}

// 특정 영상 정보 가져오기
export function useVideo(id: string) {
  return useQuery({
    queryKey: videoQueryKeys.detail(id),
    queryFn: () => VideoApiService.getVideoById(id),
    enabled: !!id, // id가 있을 때만 실행
    staleTime: 10 * 60 * 1000, // 10분
  })
}

// 영상 검색
export function useSearchVideos(query: string) {
  return useQuery({
    queryKey: videoQueryKeys.search(query),
    queryFn: () => VideoApiService.searchVideos(query),
    enabled: query.length > 0, // 검색어가 있을 때만 실행
    staleTime: 2 * 60 * 1000, // 2분
  })
}

// 채널별 영상 목록
export function useVideosByChannel(channel: string) {
  return useQuery({
    queryKey: videoQueryKeys.channel(channel),
    queryFn: () => VideoApiService.getVideosByChannel(channel),
    enabled: !!channel, // 채널명이 있을 때만 실행
    staleTime: 5 * 60 * 1000, // 5분
  })
}

// 인기 영상 목록
export function usePopularVideos() {
  return useQuery({
    queryKey: videoQueryKeys.popular(),
    queryFn: VideoApiService.getPopularVideos,
    staleTime: 10 * 60 * 1000, // 10분
  })
}

// 영상 데이터 미리 로드 (프리페칭)
export function usePrefetchVideo() {
  const queryClient = useQueryClient()

  const prefetchVideo = (id: string) => {
    queryClient.prefetchQuery({
      queryKey: videoQueryKeys.detail(id),
      queryFn: () => VideoApiService.getVideoById(id),
      staleTime: 10 * 60 * 1000,
    })
  }

  const prefetchVideos = () => {
    queryClient.prefetchQuery({
      queryKey: videoQueryKeys.lists(),
      queryFn: VideoApiService.getAllVideos,
      staleTime: 5 * 60 * 1000,
    })
  }

  return { prefetchVideo, prefetchVideos }
}

// 영상 데이터 무효화 (캐시 삭제)
export function useInvalidateVideos() {
  const queryClient = useQueryClient()

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: videoQueryKeys.all })
  }

  const invalidateVideo = (id: string) => {
    queryClient.invalidateQueries({ queryKey: videoQueryKeys.detail(id) })
  }

  const invalidateSearch = (query: string) => {
    queryClient.invalidateQueries({ queryKey: videoQueryKeys.search(query) })
  }

  return { invalidateAll, invalidateVideo, invalidateSearch }
}
