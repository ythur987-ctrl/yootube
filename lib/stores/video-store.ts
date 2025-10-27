import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

// 영상 데이터 타입 정의
export interface VideoData {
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

// 영상 상태 인터페이스
interface VideoState {
  // 현재 재생 중인 영상
  currentVideo: VideoData | null
  
  // 영상 목록
  videos: VideoData[]
  
  // 로딩 상태
  isLoading: boolean
  
  // 에러 상태
  error: string | null
  
  // 액션들
  setCurrentVideo: (video: VideoData | null) => void
  setVideos: (videos: VideoData[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // 영상 검색
  searchVideos: (query: string) => VideoData[]
  
  // 영상 필터링
  filterVideosByChannel: (channel: string) => VideoData[]
  
  // 영상 정렬
  sortVideosByViews: () => VideoData[]
  sortVideosByDate: () => VideoData[]
}

// 기본 영상 데이터
const defaultVideos: VideoData[] = [
  {
    id: "1",
    title: "03-06 패턴 제작하여 캐릭터 채색하기 | 📚 요즘 디자인을 위한 포토샵",
    description: "오늘은 디자인을 위한 포토샵 & 일러스트레이터 기초부터 실전까지 완벽하게 배워보는 시간을 가져보겠습니다. 초보자도 쉽게 따라할 수 있도록 구성했으니 끝까지 시청해주세요! 이번 강의에서는 패턴 제작과 캐릭터 채색에 대해 자세히 알아보겠습니다.",
    channel: "일러스트디자인연구소",
    channelAvatar: "/placeholder.svg",
    subscribers: "15만명",
    views: "670만",
    uploadDate: "3주 전",
    duration: "10:39",
    thumbnail: "/design-tutorial-thumbnail.jpg",
    verified: true,
    likes: "1.2K",
    dislikes: "23"
  },
  {
    id: "2",
    title: "책 외에 다른 예기 금지",
    description: "북서모임에서 진행하는 책 토론 영상입니다. 이번 주제는 '책 외에 다른 예기 금지'에 대한 깊이 있는 이야기를 나눕니다.",
    channel: "북서모임",
    channelAvatar: "/placeholder.svg",
    subscribers: "8만명",
    views: "162만",
    uploadDate: "3주 전",
    duration: "13:25",
    thumbnail: "/book-discussion-thumbnail.jpg",
    verified: false,
    likes: "8.5K",
    dislikes: "156"
  },
  {
    id: "3",
    title: "02-13 반복 속도감이 느껴지는 타이포 | 📚 요즘 디자인을 위한 포토샵",
    description: "타이포그래피 디자인의 핵심인 반복과 속도감에 대해 알아보는 강의입니다. 실무에서 바로 활용할 수 있는 타이포그래피 기법들을 소개합니다.",
    channel: "일러스트디자인연구소",
    channelAvatar: "/placeholder.svg",
    subscribers: "15만명",
    views: "1천만",
    uploadDate: "2개월 전",
    duration: "10:06",
    thumbnail: "/typography-design-thumbnail.jpg",
    verified: true,
    likes: "15.2K",
    dislikes: "89"
  },
  {
    id: "4",
    title: "아무도 알려주지 않는 배색 기법의 원리",
    description: "색채 이론의 기본부터 실무에 적용할 수 있는 배색 기법까지, 디자이너라면 반드시 알아야 할 색채 지식을 공유합니다.",
    channel: "컬러스쿨",
    channelAvatar: "/placeholder.svg",
    subscribers: "12만명",
    views: "2천만",
    uploadDate: "2개월 전",
    duration: "14:03",
    thumbnail: "/color-theory-thumbnail.png",
    verified: false,
    likes: "25.8K",
    dislikes: "234"
  },
  {
    id: "5",
    title: "디자인 못하는 사람들의 결정적 차이 3가지",
    description: "디자인을 잘하고 못하는 사람들의 차이점을 분석하고, 실무에서 바로 적용할 수 있는 디자인 노하우를 공유합니다.",
    channel: "No More Design",
    channelAvatar: "/placeholder.svg",
    subscribers: "6만명",
    views: "432만",
    uploadDate: "7일 전",
    duration: "7:41",
    thumbnail: "/design-tips-thumbnail.jpg",
    verified: false,
    likes: "12.3K",
    dislikes: "67"
  }
]

// Zustand 스토어 생성
export const useVideoStore = create<VideoState>()(
  devtools(
    (set, get) => ({
      // 초기 상태
      currentVideo: null,
      videos: defaultVideos,
      isLoading: false,
      error: null,

      // 액션들
      setCurrentVideo: (video) => set({ currentVideo: video }),
      
      setVideos: (videos) => set({ videos }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setError: (error) => set({ error }),

      // 영상 검색
      searchVideos: (query) => {
        const { videos } = get()
        return videos.filter(video => 
          video.title.toLowerCase().includes(query.toLowerCase()) ||
          video.channel.toLowerCase().includes(query.toLowerCase()) ||
          video.description.toLowerCase().includes(query.toLowerCase())
        )
      },

      // 채널별 필터링
      filterVideosByChannel: (channel) => {
        const { videos } = get()
        return videos.filter(video => video.channel === channel)
      },

      // 조회수별 정렬
      sortVideosByViews: () => {
        const { videos } = get()
        return [...videos].sort((a, b) => {
          const aViews = parseInt(a.views.replace(/[^\d]/g, ''))
          const bViews = parseInt(b.views.replace(/[^\d]/g, ''))
          return bViews - aViews
        })
      },

      // 날짜별 정렬
      sortVideosByDate: () => {
        const { videos } = get()
        return [...videos].sort((a, b) => {
          // 간단한 날짜 비교 (실제로는 더 정교한 날짜 파싱이 필요)
          const dateOrder = ['7일 전', '3주 전', '2개월 전']
          return dateOrder.indexOf(a.uploadDate) - dateOrder.indexOf(b.uploadDate)
        })
      }
    }),
    {
      name: 'video-store', // 개발자 도구에서 보이는 이름
    }
  )
)
