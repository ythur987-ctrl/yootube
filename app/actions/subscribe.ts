'use server'

import { Client } from '@notionhq/client'

// 노션 클라이언트 초기화
// NOTION_API_KEY를 사용하여 노션 API에 인증합니다
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

// 구독 데이터 타입 정의
interface SubscribeData {
  name: string
  email: string
}

// 노션 데이터베이스에 구독 정보를 저장하는 서버 액션
// 'use server' 지시문으로 서버에서만 실행되는 함수임을 명시합니다
export async function subscribeToNewsletter(data: SubscribeData) {
  try {
    // 입력값 검증
    if (!data.name || !data.name.trim()) {
      return {
        success: false,
        error: '이름을 입력해주세요.',
      }
    }

    if (!data.email || !data.email.trim()) {
      return {
        success: false,
        error: '이메일을 입력해주세요.',
      }
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: '올바른 이메일 형식을 입력해주세요.',
      }
    }

    // 환경변수 확인
    if (!process.env.NOTION_DATABASE_ID) {
      throw new Error('NOTION_DATABASE_ID가 설정되지 않았습니다.')
    }

    // 노션 데이터베이스에 새로운 페이지(레코드) 생성
    // 각 페이지는 데이터베이스의 한 행에 해당합니다
    const response = await notion.pages.create({
      parent: {
        database_id: process.env.NOTION_DATABASE_ID,
      },
      properties: {
        // '이름' 속성 - title 타입으로 설정
        '이름': {
          title: [
            {
              text: {
                content: data.name,
              },
            },
          ],
        },
        // '이메일' 속성 - email 타입으로 설정
        '이메일': {
          email: data.email,
        },
      },
    })

    // 성공 응답 반환
    return {
      success: true,
      data: response,
    }
  } catch (error) {
    // 에러 처리
    console.error('노션 API 오류:', error)
    
    // 에러 메시지 추출
    const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.'
    
    return {
      success: false,
      error: `구독 처리 중 오류가 발생했습니다: ${errorMessage}`,
    }
  }
}

