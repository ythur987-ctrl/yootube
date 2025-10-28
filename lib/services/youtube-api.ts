// YouTube Data API v3를 사용하여 채널의 비디오 데이터를 가져오는 서비스
import { VideoData } from '@/lib/stores/video-store'

// YouTube API 응답 타입 정의
interface YouTubeVideoSnippet {
  title: string
  description: string
  channelId: string
  channelTitle: string
  thumbnails: {
    high: { url: string }
    medium: { url: string }
    default: { url: string }
  }
  publishedAt: string
  resourceId?: {
    videoId: string
  }
}

interface YouTubeVideoStatistics {
  viewCount: string
  likeCount: string
  commentCount: string
}

interface YouTubeVideoContentDetails {
  duration: string
}

interface YouTubeChannelSnippet {
  thumbnails: {
    default: { url: string }
  }
}

interface YouTubeChannelStatistics {
  subscriberCount: string
}

// 환경 변수를 함수로 래핑하여 런타임에 읽도록 함
function getApiKey(): string {
  return process.env.YOUTUBE_API_KEY || ''
}

function getChannelId(): string {
  return process.env.YOUTUBE_CHANNEL_ID || ''
}

// 더미 데이터 생성 함수
function createDummyVideos(): VideoData[] {
  return [
    {
      id: 'dummy1',
      title: '샘플 비디오 1 - YouTube API 설정이 필요합니다',
      description: 'YouTube Data API v3 키와 채널 ID를 설정하면 실제 비디오가 표시됩니다.',
      channel: 'Sample Channel',
      channelAvatar: '/placeholder-user.jpg',
      subscribers: '1만명',
      views: '1천',
      uploadDate: '1주 전',
      duration: '5:30',
      thumbnail: '/placeholder.jpg',
      verified: true,
      likes: '100',
      dislikes: '0'
    },
    {
      id: 'dummy2',
      title: '샘플 비디오 2 - 환경 변수 설정 가이드',
      description: '.env.local 파일에 YOUTUBE_API_KEY와 YOUTUBE_CHANNEL_ID를 추가하세요.',
      channel: 'Sample Channel',
      channelAvatar: '/placeholder-user.jpg',
      subscribers: '1만명',
      views: '500',
      uploadDate: '2주 전',
      duration: '3:45',
      thumbnail: '/placeholder.jpg',
      verified: true,
      likes: '50',
      dislikes: '0'
    },
    {
      id: 'dummy3',
      title: '샘플 비디오 3 - Vercel 배포 완료',
      description: 'Vercel에서 환경 변수를 설정하여 실제 YouTube 데이터를 가져올 수 있습니다.',
      channel: 'Sample Channel',
      channelAvatar: '/placeholder-user.jpg',
      subscribers: '1만명',
      views: '200',
      uploadDate: '3주 전',
      duration: '7:20',
      thumbnail: '/placeholder.jpg',
      verified: true,
      likes: '25',
      dislikes: '0'
    }
  ]
}

// ISO 8601 duration을 MM:SS 형식으로 변환
function formatDuration(duration: string): string {
  const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/)
  if (!match) return '0:00'

  const hours = (match[1] || '').replace('H', '')
  const minutes = (match[2] || '').replace('M', '')
  const seconds = (match[3] || '').replace('S', '')

  const parts = []
  if (hours) parts.push(hours)
  parts.push(minutes ? minutes.padStart(2, '0') : '00')
  parts.push(seconds ? seconds.padStart(2, '0') : '00')

  return parts.join(':')
}

// 조회수를 한글 형식으로 변환 (예: 1234567 -> 123만)
function formatViewCount(count: string): string {
  const num = parseInt(count)
  if (num >= 10000000) {
    return Math.floor(num / 10000000) + '천만'
  } else if (num >= 10000) {
    return Math.floor(num / 10000) + '만'
  } else if (num >= 1000) {
    return Math.floor(num / 1000) + '천'
  }
  return num.toString()
}

// 날짜를 상대적인 시간으로 변환 (예: 3주 전)
function formatRelativeTime(date: string): string {
  const now = new Date()
  const published = new Date(date)
  const diffMs = now.getTime() - published.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 1) return '오늘'
  if (diffDays < 7) return `${diffDays}일 전`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 전`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}개월 전`
  return `${Math.floor(diffDays / 365)}년 전`
}

// YouTube API 서비스 클래스
export class YouTubeApiService {
  // 채널 정보 가져오기
  static async getChannelInfo() {
    const API_KEY = getApiKey()
    const CHANNEL_ID = getChannelId()
    
    if (!API_KEY || !CHANNEL_ID) {
      throw new Error('YouTube API 키 또는 채널 ID가 설정되지 않았습니다.')
    }

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`,
        { next: { revalidate: 3600 } } // 1시간 캐시
      )

      if (!response.ok) {
        throw new Error(`YouTube API 오류: ${response.status}`)
      }

      const data = await response.json()
      
      if (!data.items || data.items.length === 0) {
        throw new Error('채널을 찾을 수 없습니다.')
      }

      return data.items[0]
    } catch (error) {
      console.error('채널 정보를 가져오는데 실패했습니다:', error)
      throw error
    }
  }

  // 채널의 업로드 재생목록에서 비디오 목록 가져오기
  static async getChannelVideos(maxResults: number = 10): Promise<VideoData[]> {
    const API_KEY = getApiKey()
    const CHANNEL_ID = getChannelId()
    
    // 환경 변수가 설정되지 않은 경우 더미 데이터 반환
    if (!API_KEY || !CHANNEL_ID) {
      console.warn('YouTube API 키 또는 채널 ID가 설정되지 않았습니다. 더미 데이터를 사용합니다.')
      return createDummyVideos().slice(0, maxResults)
    }
    
    try {
      // 1. 채널 정보에서 업로드 재생목록 ID 가져오기
      const channelInfo = await this.getChannelInfo()
      const uploadsPlaylistId = channelInfo.contentDetails.relatedPlaylists.uploads
      const channelSnippet: YouTubeChannelSnippet = channelInfo.snippet
      const channelStats: YouTubeChannelStatistics = channelInfo.statistics

      // 2. 재생목록에서 비디오 목록 가져오기
      const playlistResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}&key=${API_KEY}`,
        { next: { revalidate: 1800 } } // 30분 캐시
      )

      if (!playlistResponse.ok) {
        throw new Error(`YouTube API 오류: ${playlistResponse.status}`)
      }

      const playlistData = await playlistResponse.json()

      if (!playlistData.items || playlistData.items.length === 0) {
        return []
      }

      // 3. 비디오 ID 목록 추출
      const videoIds = playlistData.items
        .map((item: any) => item.snippet.resourceId.videoId)
        .join(',')

      // 4. 비디오 상세 정보 (통계, 재생시간) 가져오기
      const videosResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${videoIds}&key=${API_KEY}`,
        { next: { revalidate: 1800 } }
      )

      if (!videosResponse.ok) {
        throw new Error(`YouTube API 오류: ${videosResponse.status}`)
      }

      const videosData = await videosResponse.json()

      // 5. 데이터 변환
      const videos: VideoData[] = playlistData.items.map((item: any, index: number) => {
        const snippet: YouTubeVideoSnippet = item.snippet
        const videoId = snippet.resourceId!.videoId
        const videoDetails = videosData.items[index]
        const stats: YouTubeVideoStatistics = videoDetails?.statistics || {
          viewCount: '0',
          likeCount: '0',
          commentCount: '0'
        }
        const contentDetails: YouTubeVideoContentDetails = videoDetails?.contentDetails || {
          duration: 'PT0S'
        }

        return {
          id: videoId,
          title: snippet.title,
          description: snippet.description,
          channel: snippet.channelTitle,
          channelAvatar: channelSnippet.thumbnails.default.url,
          subscribers: formatViewCount(channelStats.subscriberCount) + '명',
          views: formatViewCount(stats.viewCount),
          uploadDate: formatRelativeTime(snippet.publishedAt),
          duration: formatDuration(contentDetails.duration),
          thumbnail: snippet.thumbnails.high.url,
          verified: true, // YouTube 채널은 기본적으로 인증됨으로 표시
          likes: formatViewCount(stats.likeCount),
          dislikes: '0' // YouTube API v3는 싫어요 수를 제공하지 않음
        }
      })

      return videos
    } catch (error) {
      console.error('채널 비디오를 가져오는데 실패했습니다:', error)
      // API 오류 시에도 더미 데이터 반환
      console.warn('API 오류로 인해 더미 데이터를 사용합니다.')
      return createDummyVideos().slice(0, maxResults)
    }
  }

  // 특정 비디오 정보 가져오기
  static async getVideoById(videoId: string): Promise<VideoData | null> {
    const API_KEY = getApiKey()
    
    if (!API_KEY) {
      throw new Error('YouTube API 키가 설정되지 않았습니다.')
    }

    try {
      // 채널 정보 가져오기 (구독자 수를 위해)
      const channelInfo = await this.getChannelInfo()
      const channelSnippet: YouTubeChannelSnippet = channelInfo.snippet
      const channelStats: YouTubeChannelStatistics = channelInfo.statistics

      // 비디오 정보 가져오기
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${videoId}&key=${API_KEY}`,
        { next: { revalidate: 1800 } }
      )

      if (!response.ok) {
        throw new Error(`YouTube API 오류: ${response.status}`)
      }

      const data = await response.json()

      if (!data.items || data.items.length === 0) {
        return null
      }

      const videoData = data.items[0]
      const snippet: YouTubeVideoSnippet = videoData.snippet
      const stats: YouTubeVideoStatistics = videoData.statistics
      const contentDetails: YouTubeVideoContentDetails = videoData.contentDetails

      return {
        id: videoId,
        title: snippet.title,
        description: snippet.description,
        channel: snippet.channelTitle,
        channelAvatar: channelSnippet.thumbnails.default.url,
        subscribers: formatViewCount(channelStats.subscriberCount) + '명',
        views: formatViewCount(stats.viewCount),
        uploadDate: formatRelativeTime(snippet.publishedAt),
        duration: formatDuration(contentDetails.duration),
        thumbnail: snippet.thumbnails.high.url,
        verified: true,
        likes: formatViewCount(stats.likeCount),
        dislikes: '0'
      }
    } catch (error) {
      console.error('비디오 정보를 가져오는데 실패했습니다:', error)
      throw error
    }
  }
}

