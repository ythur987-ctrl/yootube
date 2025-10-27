"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { subscribeToNewsletter } from "@/app/actions/subscribe"
import { Loader2, CheckCircle } from "lucide-react"

export function SimpleEmailSubscription() {
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleButtonClick = () => {
    console.log('버튼 클릭됨!')
    setShowModal(true)
  }

  const handleClose = () => {
    setShowModal(false)
    setName("")
    setEmail("")
    setIsSubmitting(false)
    setIsSuccess(false)
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 로딩 상태 시작
    setIsSubmitting(true)
    setError("")

    try {
      // 서버 액션 호출하여 노션 데이터베이스에 저장
      const result = await subscribeToNewsletter({ name, email })

      if (result.success) {
        // 성공 상태로 변경
        setIsSuccess(true)
        
        // 2초 후 모달 닫기
        setTimeout(() => {
          handleClose()
        }, 2000)
      } else {
        // 오류 메시지 표시
        setError(result.error || '구독 처리 중 오류가 발생했습니다.')
      }
    } catch (err) {
      setError('구독 처리 중 오류가 발생했습니다.')
      console.error('구독 오류:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      {/* 버튼 */}
      <Button 
        onClick={handleButtonClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full"
      >
        메일 받기
      </Button>

      {/* 모달 */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={!isSubmitting ? handleClose : undefined}
        >
          <div 
            className="bg-white p-6 rounded-lg w-96 max-w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {isSuccess ? "구독 완료!" : "메일 구독하기"}
              </h2>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleClose}
                disabled={isSubmitting}
              >
                ✕
              </Button>
            </div>
            
            {isSuccess ? (
              // 성공 화면
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <CheckCircle className="h-16 w-16 text-green-500" />
                <p className="text-center text-gray-600">
                  구독이 성공적으로 완료되었습니다!
                </p>
                <p className="text-center text-sm text-gray-500">
                  새로운 콘텐츠를 놓치지 마세요.
                </p>
              </div>
            ) : (
              // 입력 폼
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">이름</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@email.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                {/* 오류 메시지 표시 */}
                {error && (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                    {error}
                  </div>
                )}
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleClose} 
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    취소
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        처리중...
                      </>
                    ) : (
                      "구독하기"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}