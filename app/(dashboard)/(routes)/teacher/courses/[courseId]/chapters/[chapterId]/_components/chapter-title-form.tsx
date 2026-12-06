'use client'

import * as z from 'zod'
import axios from 'axios'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Pencil } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface ChapterTitleFormProps {
  initialData: { title: string }
  courseId: string
  chapterId: string
}

const formSchema = z.object({
  title: z.string().min(1, 'يرجى إدخال عنوان الفصل'),
})

export const ChapterTitleForm = ({ initialData, courseId, chapterId }: ChapterTitleFormProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const toggleEdit = () => setIsEditing((current) => !current)
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData,
  })

  const { isSubmitting, isValid } = form.formState

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}`, values)
      toast.success('تم تحديث عنوان الفصل')
      toggleEdit()
      router.refresh()
    } catch {
      toast.error('تعذر تحديث العنوان')
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      <div className="flex items-center justify-between font-bold" style={{ color: 'var(--fg-1)' }}>
        <span>عنوان الفصل</span>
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
        <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--fg-2)' }}>
          {initialData.title}
        </p>
      )}

      {isEditing && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input disabled={isSubmitting} placeholder="مثال: الدرس الأول" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={!isValid || isSubmitting} type="submit">
              حفظ
            </Button>
          </form>
        </Form>
      )}
    </div>
  )
}
