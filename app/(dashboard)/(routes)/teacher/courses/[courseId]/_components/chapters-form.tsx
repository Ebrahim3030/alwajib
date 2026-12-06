'use client'

import * as z from 'zod'
import axios from 'axios'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Loader2, PlusCircle } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Chapter, Course } from '@prisma/client'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { ChaptersList } from './chapters-list'

interface ChaptersFormProps {
  initialData: Course & { chapters: Chapter[] }
  courseId: string
}

const formSchema = z.object({
  title: z.string().min(1, 'يرجى إدخال عنوان الفصل'),
})

export const ChaptersForm = ({ initialData, courseId }: ChaptersFormProps) => {
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const toggleCreating = () => setIsCreating((current) => !current)
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '' },
  })

  const { isSubmitting, isValid } = form.formState

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const res = await axios.post(`/api/courses/${courseId}/chapters`, values)
      toast.success('تم إنشاء الفصل بنجاح')
      form.reset()
      toggleCreating()
      router.refresh()
      if (res.data?.id) {
        router.push(`/teacher/courses/${courseId}/chapters/${res.data.id}`)
      }
    } catch {
      toast.error('تعذر إنشاء الفصل')
    }
  }

  const onReorder = async (updateData: { id: string; position: number }[]) => {
    try {
      setIsUpdating(true)
      await axios.put(`/api/courses/${courseId}/chapters/reorder`, { list: updateData })
      toast.success('تم إعادة ترتيب الفصول')
      router.refresh()
    } catch {
      toast.error('تعذر إعادة الترتيب')
    } finally {
      setIsUpdating(false)
    }
  }

  const onEdit = (id: string) => {
    router.push(`/teacher/courses/${courseId}/chapters/${id}`)
  }

  return (
    <div
      className="relative rounded-2xl p-5"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      {isUpdating && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-black/40">
          <Loader2 className="h-6 w-6 animate-spin" color="var(--brand-amber)" />
        </div>
      )}

      <div className="flex items-center justify-between font-bold mb-3" style={{ color: 'var(--fg-1)' }}>
        <span>قائمة الفصول ({initialData.chapters.length})</span>
        <button type="button" onClick={toggleCreating} className="mj-btn mj-btn-primary mj-btn-sm">
          {isCreating ? (
            'إلغاء'
          ) : (
            <>
              <PlusCircle className="h-4 w-4" />
              إضافة فصل جديد
            </>
          )}
        </button>
      </div>

      {isCreating && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      disabled={isSubmitting}
                      placeholder="مثال: الفصل الأول - القيمة المنزلية"
                      className="bg-transparent"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={!isValid || isSubmitting} type="submit">
              إنشاء الفصل والانتقال لإضافة الملفات
            </Button>
          </form>
        </Form>
      )}

      {!isCreating && (
        <div className={cn('mt-3 text-sm', !initialData.chapters.length && 'py-6 text-center')}>
          {!initialData.chapters.length && (
            <span style={{ color: 'var(--fg-3)' }}>لا توجد فصول مضافة بعد. اضغط على «إضافة فصل جديد».</span>
          )}
          <ChaptersList onEdit={onEdit} onReorder={onReorder} items={initialData.chapters || []} />
        </div>
      )}

      {!isCreating && initialData.chapters.length > 0 && (
        <p className="mt-3 text-xs" style={{ color: 'var(--fg-3)' }}>
          اسحب وأفلت لإعادة ترتيب الفصول، أو اضغط على أيقونة التعديل لإضافة فيديوهات وملفات PDF.
        </p>
      )}
    </div>
  )
}
