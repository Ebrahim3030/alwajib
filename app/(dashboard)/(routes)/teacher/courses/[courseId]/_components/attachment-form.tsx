'use client'

import * as z from 'zod'
import axios from 'axios'
import { PlusCircle, File, Loader2, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Attachment, Course } from '@prisma/client'
import { FileUpload } from '@/components/file-upload'

interface AttachmentFormProps {
  initialData: Course & { attachments: Attachment[] }
  courseId: string
}

const formSchema = z.object({
  url: z.string().min(1),
})

export const AttachmentForm = ({ initialData, courseId }: AttachmentFormProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const toggleEdit = () => setIsEditing((current) => !current)
  const router = useRouter()

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      formSchema.parse(values)
      await axios.post(`/api/courses/${courseId}/attachments`, values)
      toast.success('تمت إضافة المرفق')
      toggleEdit()
      router.refresh()
    } catch {
      toast.error('تعذر إضافة المرفق')
    }
  }

  const onDelete = async (id: string) => {
    try {
      setDeletingId(id)
      await axios.delete(`/api/courses/${courseId}/attachments/${id}`)
      toast.success('تم حذف المرفق')
      router.refresh()
    } catch {
      toast.error('تعذر حذف المرفق')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      <div className="flex items-center justify-between font-bold mb-3" style={{ color: 'var(--fg-1)' }}>
        <span>مرفقات المادة</span>
        <button type="button" onClick={toggleEdit} className="mj-btn mj-btn-outline mj-btn-sm">
          {isEditing ? (
            'إلغاء'
          ) : (
            <>
              <PlusCircle className="h-3.5 w-3.5" /> إضافة ملف
            </>
          )}
        </button>
      </div>

      {!isEditing && (
        <>
          {initialData.attachments.length === 0 && (
            <p className="text-sm" style={{ color: 'var(--fg-3)' }}>
              لا توجد مرفقات عامة مضافة
            </p>
          )}
          {initialData.attachments.length > 0 && (
            <div className="space-y-2">
              {initialData.attachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="flex w-full items-center justify-between gap-2 rounded-xl p-3"
                  style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)', color: 'var(--fg-1)' }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <File className="h-4 w-4 shrink-0" color="var(--brand-mint)" />
                    <span className="truncate text-xs font-bold">{attachment.name}</span>
                  </div>
                  {deletingId === attachment.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDelete(attachment.id)}
                      className="p-1 rounded hover:bg-white/10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {isEditing && (
        <div>
          <FileUpload
            endpoint="courseAttachment"
            onChange={(url) => {
              if (url) onSubmit({ url })
            }}
          />
          <div className="mt-3 text-xs" style={{ color: 'var(--fg-3)' }}>
            ارفع كتاب المادة أو الخطة الدراسية أو المراجعة الشاملة.
          </div>
        </div>
      )}
    </div>
  )
}
