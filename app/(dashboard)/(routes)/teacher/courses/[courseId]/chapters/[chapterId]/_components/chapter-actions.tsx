'use client'

import axios from 'axios'
import { Trash } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ConfirmModal } from '@/components/modals'

interface ChapterActionsProps {
  disabled: boolean
  courseId: string
  chapterId: string
  isPublished: boolean
}

export const ChapterActions = ({ disabled, courseId, chapterId, isPublished }: ChapterActionsProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const onClick = async () => {
    try {
      setIsLoading(true)

      if (isPublished) {
        await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}/unpublish`)
        toast.success('تم إلغاء نشر الفصل')
      } else {
        await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}/publish`)
        toast.success('تم نشر الفصل للطلاب')
      }

      router.refresh()
    } catch {
      toast.error('يرجى إضافة وصف أو ملف واحد على الأقل قبل النشر')
    } finally {
      setIsLoading(false)
    }
  }

  const onDelete = async () => {
    try {
      setIsLoading(true)
      await axios.delete(`/api/courses/${courseId}/chapters/${chapterId}`)
      toast.success('تم حذف الفصل')
      router.refresh()
      router.push(`/teacher/courses/${courseId}`)
    } catch {
      toast.error('تعذر حذف الفصل')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-x-2">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`mj-btn mj-btn-sm ${isPublished ? 'mj-btn-outline' : 'mj-btn-primary'}`}
      >
        {isPublished ? 'إلغاء النشر' : 'نشر الفصل للطلاب'}
      </button>
      <ConfirmModal onConfirm={onDelete}>
        <Button size="sm" variant="destructive" disabled={isLoading}>
          <Trash className="h-4 w-4" />
        </Button>
      </ConfirmModal>
    </div>
  )
}
