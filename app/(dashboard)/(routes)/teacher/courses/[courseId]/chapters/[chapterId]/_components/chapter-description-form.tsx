'use client'

import * as z from 'zod'
import axios from 'axios'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Pencil } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Chapter } from '@prisma/client'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { Editor } from '@/components/editor'
import { Preview } from '@/components/preview'

interface ChapterDescriptionFormProps {
  initialData: Chapter
  courseId: string
  chapterId: string
}

const formSchema = z.object({
  description: z.string().min(1, 'يرجى إدخال وصف أو ملخص للفصل'),
})

export const ChapterDescriptionForm = ({ initialData, courseId, chapterId }: ChapterDescriptionFormProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const toggleEdit = () => setIsEditing((current) => !current)
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: initialData?.description || '',
    },
  })

  const { isSubmitting, isValid } = form.formState

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}`, values)
      toast.success('تم تحديث وصف الفصل')
      toggleEdit()
      router.refresh()
    } catch {
      toast.error('تعذر تحديث الوصف')
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      <div className="flex items-center justify-between font-bold" style={{ color: 'var(--fg-1)' }}>
        <span>شرح وملاحظات الفصل</span>
        <button type="button" onClick={toggleEdit} className="mj-btn mj-btn-outline mj-btn-sm">
          {isEditing ? (
            'إلغاء'
          ) : (
            <>
              <Pencil className="h-3.5 w-3.5" /> تعديل
            </>
          )}
        </button>
      </div>

      {!isEditing && (
        <div className="mt-3 text-sm" style={{ color: 'var(--fg-2)' }}>
          {!initialData.description && <span style={{ color: 'var(--fg-3)' }}>لا يوجد شرح مضاف بعد</span>}
          {initialData.description && <Preview value={initialData.description} />}
        </div>
      )}

      {isEditing && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Editor {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={!isValid || isSubmitting} type="submit">
              حفظ الشرح
            </Button>
          </form>
        </Form>
      )}
    </div>
  )
}
