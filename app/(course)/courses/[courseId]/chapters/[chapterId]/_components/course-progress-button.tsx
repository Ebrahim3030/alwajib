'use client'

import axios from 'axios'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useConfettiStore } from '@/hooks/use-confetti'

interface CourseProgressButtonProps {
  chapterId: string
  courseId: string
  isCompleted?: boolean
  nextChapterId?: string
}

export const CourseProgressButton = ({
  chapterId,
  courseId,
  isCompleted,
  nextChapterId,
}: CourseProgressButtonProps) => {
  const router = useRouter()
  const confetti = useConfettiStore()
  const [isLoading, setIsLoading] = useState(false)

  const onClick = async () => {
    try {
      setIsLoading(true)

      await axios.put(`/api/courses/${courseId}/chapters/${chapterId}/progress`, {
        isCompleted: !isCompleted,
      })

      if (!isCompleted && !nextChapterId) {
        confetti.onOpen()
      }

      toast.success(isCompleted ? 'تم إلغاء تحديد الإكمال' : 'أحسنت! تم تسجيل إتمام الفصل')
      router.refresh()

      if (!isCompleted && nextChapterId) {
        router.push(`/courses/${courseId}/chapters/${nextChapterId}`)
      }
    } catch {
      toast.error('حدث خطأ أثناء تحديث التقدم')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      type="button"
      className={`mj-btn ${isCompleted ? 'mj-btn-outline' : 'mj-btn-primary'}`}
    >
      {isCompleted ? <RotateCcw size={16} /> : <CheckCircle2 size={16} />}
      <span>{isCompleted ? 'تمت المذاكرة (إلغاء)' : 'تحديد الفصل كمكتمل'}</span>
    </button>
  )
}
