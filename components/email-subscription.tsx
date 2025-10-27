"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, X, CheckCircle, Loader2 } from "lucide-react"

export function EmailSubscription() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  // 모달 열기
  const openModal = () => {
    console.log('메일 받기 버튼 클릭됨!')
    alert('메일 받기 버튼이 클릭되었습니다!') // 테스트용
    setIsModalOpen(true)
    setError("")
    setIsSuccess(false)
  }

  // 모달 닫기
  const closeModal = () => {
    setIsModalOpen(false)
    setFormData({ name: "", email: "" })
    setError("")
    setIsSuccess(false)
  }

  // 입력값 변경
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (error) setError("")
  }

  // 폼 제출
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 입력값 검증
    if (!formData.name.trim()) {
      setError("이름을 입력해주세요.")
      return
    }
    
    if (!formData.email.trim()) {
      setError("이메일을 입력해주세요.")
      return
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError("올바른 이메일 형식을 입력해주세요.")
      return
    }

    setIsSubmitting(true)
    setError("")

    try {
      // 노션 데이터베이스에 데이터 전송
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || '구독 처리 중 오류가 발생했습니다.')
      }

      // 성공 상태로 변경
      setIsSuccess(true)
      
      // 3초 후 모달 닫기
      setTimeout(() => {
        closeModal()
      }, 3000)

    } catch (err) {
      console.error('구독 오류:', err)
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* 메일 받기 버튼 */}
      <Button 
        onClick={openModal}
        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <Mail className="mr-2 h-5 w-5" />
        메일 받기
      </Button>

      {/* 모달 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl transform transition-all duration-300">
            {/* 모달 헤더 */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {isSuccess ? "구독 완료!" : "메일 구독하기"}
                </h2>
                <p className="text-gray-600 mt-1">
                  {isSuccess 
                    ? "새로운 콘텐츠를 놓치지 마세요!" 
                    : "새로운 콘텐츠 알림을 받아보세요"
                  }
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={closeModal}
                className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {isSuccess ? (
              // 성공 화면
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  구독이 완료되었습니다!
                </h3>
                <p className="text-gray-600">
                  곧 새로운 콘텐츠를 이메일로 받아보실 수 있습니다.
                </p>
              </div>
            ) : (
              // 폼 화면
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    이름 *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="홍길동"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    이메일 *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closeModal}
                    disabled={isSubmitting}
                    className="flex-1 h-12 border-gray-300 hover:bg-gray-50"
                  >
                    취소
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold"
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
    </>
  )
}
