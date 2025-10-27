import { NextApiRequest, NextApiResponse } from 'next'

// 노션 API 설정
const NOTION_API_KEY = process.env.NOTION_API_KEY
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID

interface SubscriptionData {
  name: string
  email: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // POST 요청만 허용
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { name, email }: SubscriptionData = req.body

    // 입력값 검증
    if (!name || !email) {
      return res.status(400).json({ 
        message: '이름과 이메일을 모두 입력해주세요.' 
      })
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        message: '올바른 이메일 형식을 입력해주세요.' 
      })
    }

    // 노션 API 키와 데이터베이스 ID 확인
    if (!NOTION_API_KEY || !NOTION_DATABASE_ID) {
      console.error('노션 API 설정이 누락되었습니다.')
      return res.status(500).json({ 
        message: '서버 설정 오류가 발생했습니다.' 
      })
    }

    // 노션 데이터베이스에 데이터 추가
    const notionResponse = await fetch(
      `https://api.notion.com/v1/pages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NOTION_API_KEY}`,
          'Content-Type': 'application/json',
          'Notion-Version': '2022-06-28',
        },
        body: JSON.stringify({
          parent: {
            database_id: NOTION_DATABASE_ID,
          },
          properties: {
            // 데이터베이스의 속성명에 맞게 조정하세요
            '이름': {
              title: [
                {
                  text: {
                    content: name,
                  },
                },
              ],
            },
            '이메일': {
              email: email,
            },
            '구독일': {
              date: {
                start: new Date().toISOString().split('T')[0],
              },
            },
            '상태': {
              select: {
                name: '활성',
              },
            },
          },
        }),
      }
    )

    if (!notionResponse.ok) {
      const errorData = await notionResponse.json()
      console.error('노션 API 오류:', errorData)
      return res.status(500).json({ 
        message: '구독 처리 중 오류가 발생했습니다.' 
      })
    }

    const notionData = await notionResponse.json()
    console.log('노션에 성공적으로 저장됨:', notionData.id)

    // 성공 응답
    return res.status(200).json({ 
      message: '구독이 성공적으로 완료되었습니다.',
      id: notionData.id
    })

  } catch (error) {
    console.error('구독 처리 오류:', error)
    return res.status(500).json({ 
      message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' 
    })
  }
}
