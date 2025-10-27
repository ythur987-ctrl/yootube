import { VideoData } from '@/lib/stores/video-store'
import { YouTubeApiService } from './youtube-api'

// 영상 API 서비스 클래스
// YouTube API를 사용하여 실제 채널의 비디오 데이터를 가져옵니다
export class VideoApiService {
  // 모든 영상 목록 가져오기
  static async getAllVideos(): Promise<VideoData[]> {
    try {
      // YouTube API를 통해 채널의 비디오 목록 가져오기
      const videos = await YouTubeApiService.getChannelVideos(20)
      return videos
    } catch (error) {
      console.error('영상 목록을 가져오는데 실패했습니다:', error)
      throw new Error('영상 목록을 불러올 수 없습니다.')
    }
  }

  // 특정 영상 정보 가져오기
  static async getVideoById(id: string): Promise<VideoData | null> {
    try {
      // YouTube API를 통해 특정 비디오 정보 가져오기
      const video = await YouTubeApiService.getVideoById(id)
      return video
    } catch (error) {
      console.error('영상 정보를 가져오는데 실패했습니다:', error)
      throw error
    }
  }

  // 영상 검색
  static async searchVideos(query: string): Promise<VideoData[]> {
    try {
      // 모든 비디오를 가져와서 클라이언트 측에서 필터링
      const videos = await this.getAllVideos()
      const filteredVideos = videos.filter(video => 
        video.title.toLowerCase().includes(query.toLowerCase()) ||
        video.channel.toLowerCase().includes(query.toLowerCase()) ||
        video.description.toLowerCase().includes(query.toLowerCase())
      )
      
      return filteredVideos
    } catch (error) {
      console.error('영상 검색에 실패했습니다:', error)
      throw new Error('영상 검색에 실패했습니다.')
    }
  }

  // 채널별 영상 목록
  static async getVideosByChannel(channel: string): Promise<VideoData[]> {
    try {
      // 모든 비디오는 같은 채널에서 오므로 그냥 전체 목록 반환
      const videos = await this.getAllVideos()
      return videos
    } catch (error) {
      console.error('채널 영상 목록을 가져오는데 실패했습니다:', error)
      throw new Error('채널 영상 목록을 불러올 수 없습니다.')
    }
  }

  // 인기 영상 목록 (조회수 기준)
  static async getPopularVideos(): Promise<VideoData[]> {
    try {
      const videos = await this.getAllVideos()
      const sortedVideos = videos.sort((a, b) => {
        // "123만" 같은 형식을 숫자로 변환
        const parseViews = (viewStr: string): number => {
          const num = parseInt(viewStr.replace(/[^\d]/g, ''))
          if (viewStr.includes('천만')) return num * 10000000
          if (viewStr.includes('만')) return num * 10000
          if (viewStr.includes('천')) return num * 1000
          return num
        }
        
        const aViews = parseViews(a.views)
        const bViews = parseViews(b.views)
        return bViews - aViews
      })
      
      return sortedVideos
    } catch (error) {
      console.error('인기 영상 목록을 가져오는데 실패했습니다:', error)
      throw new Error('인기 영상 목록을 불러올 수 없습니다.')
    }
  }
}
