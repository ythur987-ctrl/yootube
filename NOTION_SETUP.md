# 노션 데이터베이스 구독 시스템 설정 가이드

## 1. 노션 통합(Integration) 생성

1. [Notion Integrations](https://www.notion.so/my-integrations) 페이지에 접속
2. "New integration" 버튼 클릭
3. 통합 이름 입력 (예: "구독 시스템")
4. 워크스페이스 선택
5. "Submit" 클릭하여 통합 생성
6. 생성된 "Internal Integration Token" 복사

## 2. 노션 데이터베이스 생성

1. 노션에서 새 페이지 생성
2. "Database" 선택하여 데이터베이스 생성
3. 다음 속성들을 추가:
   - **이름** (Title 타입)
   - **이메일** (Email 타입)
   - **구독일** (Date 타입)
   - **상태** (Select 타입, 옵션: "활성", "비활성")

## 3. 데이터베이스 권한 설정

1. 생성한 데이터베이스 페이지에서 우상단 "Share" 클릭
2. "Add people, emails, groups, or integrations" 클릭
3. 1단계에서 생성한 통합 이름 검색하여 추가
4. "Can edit" 권한 부여

## 4. 데이터베이스 ID 복사

1. 데이터베이스 URL에서 32자리 ID 복사
   - URL 예시: `https://notion.so/your-workspace/데이터베이스이름?v=32자리ID`
   - 32자리 ID 부분만 복사

## 5. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일 생성:

```env
# 노션 API 설정
NOTION_API_KEY=your_notion_integration_token_here
NOTION_DATABASE_ID=your_notion_database_id_here
```

## 6. 데이터베이스 속성명 확인

`pages/api/subscribe.ts` 파일의 `properties` 섹션에서 데이터베이스 속성명을 확인하고 필요시 수정하세요:

```typescript
properties: {
  '이름': { ... },      // 데이터베이스의 이름 속성명과 일치해야 함
  '이메일': { ... },    // 데이터베이스의 이메일 속성명과 일치해야 함
  '구독일': { ... },    // 데이터베이스의 구독일 속성명과 일치해야 함
  '상태': { ... },      // 데이터베이스의 상태 속성명과 일치해야 함
}
```

## 테스트

1. 개발 서버 실행: `npm run dev`
2. 구독 버튼 클릭
3. 이름과 이메일 입력 후 제출
4. 노션 데이터베이스에서 데이터 확인

## 문제 해결

- **401 Unauthorized**: NOTION_API_KEY가 올바른지 확인
- **404 Not Found**: NOTION_DATABASE_ID가 올바른지 확인
- **400 Bad Request**: 데이터베이스 속성명이 일치하는지 확인
- **권한 오류**: 통합이 데이터베이스에 접근 권한이 있는지 확인
