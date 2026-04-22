import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { CircleDollarSign, File, LayoutDashboard, ListChecks } from 'lucide-react'

import { db } from '@/lib/db'
import { IconBadge } from '@/components/icon-badge'
import { TitleForm } from './_components/title-form'
import { DescriptionForm } from './_components/description-form'
import { ImageForm } from './_components/image-form'
import CategoryForm from './_components/category-form'
import { PriceForm } from './_components/price-form'
import { AttachmentForm } from './_components/attachment-form'
import { ChaptersForm } from './_components/chapters-form'
import { Banner } from '@/components/banner'
import Actions from './_components/actions'

type CourseIdPageProps = {
  params: Promise<{
    courseId: string
  }>
}

export default async function CourseIdPage({ params }: CourseIdPageProps) {
  // 1. فك الـ params
  const resolvedParams = await params;
  
  // 2. جلب هوية المستخدم بشكل ديناميكي
  const { userId } = await auth();

  // 3. حماية صارمة 🛑: طرد الزوار وأي شخص غير مسجل
  if (!userId) {
    return redirect('/');
  }

  // 4. جلب المادة والتأكد من أن من يحاول تعديلها هو "نفسه" من قام بإنشائها
  const course = await db.course.findUnique({
    where: { 
      id: resolvedParams.courseId, 
      createdById: userId // أمان إضافي: لا يستطيع معلم آخر تعديل مادتك
    },
    include: { 
      attachments: { orderBy: { createdAt: 'desc' } }, 
      chapters: { orderBy: { position: 'asc' } } 
    },
  })

  // إذا لم يجد المادة (أو كان يحاول تعديل مادة ليست له)، اطرده للرئيسية
  if (!course) {
    return redirect('/')
  }

  const categories = await db.category.findMany({
    orderBy: {
      name: 'asc',
    },
  })

  const requiredFields = [
    course.title,
    course.description,
    course.imageUrl,
    course.price,
    course.categoryId,
    course.chapters.some((chapter: { isPublished: any }) => chapter.isPublished),
  ]

  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const completionText = `(${completedFields}/${totalFields})`

  const isComplete = requiredFields.every(Boolean)

  return (
    <>
      {!course.isPublished && (
        <Banner label="هذه المادة غير منشورة. لن تظهر للطلاب في صفحة البحث." />
      )}
      <div className="p-6" dir="rtl">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-y-2">
            <h1 className="text-2xl font-medium">إعداد المادة</h1>
            <span className="text-sm text-slate-700">أكمل جميع الحقول {completionText}</span>
          </div>
          <Actions disabled={!isComplete} courseId={resolvedParams.courseId} isPublished={course.isPublished} />
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-x-2 mb-4">
              <IconBadge icon={LayoutDashboard} />
              <h2 className="text-xl">تخصيص المادة</h2>
            </div>
            <TitleForm initialData={course} courseId={course.id} />
            <DescriptionForm initialData={course} courseId={course.id} />
            <ImageForm initialData={course} courseId={course.id} />
            <CategoryForm
              initialData={course}
              courseId={course.id}
              options={categories.map((category: { name: string; id: string }) => ({
                label: category.name,
                value: category.id,
              }))}
            />
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-x-2 mb-4">
                <IconBadge icon={ListChecks} />
                <h2 className="text-xl">فصول المادة (الدروس)</h2>
              </div>
              <ChaptersForm initialData={course} courseId={course.id} />
            </div>
            <div>
              <div className="flex items-center gap-x-2 mb-4">
                <IconBadge icon={CircleDollarSign} />
                <h2 className="text-xl">تسعير المادة</h2>
              </div>
              <PriceForm initialData={course} courseId={course.id} />
            </div>
            <div>
              <div className="flex items-center gap-x-2 mb-4">
                <IconBadge icon={File} />
                <h2 className="text-xl">المرفقات والمصادر</h2>
              </div>
              <AttachmentForm initialData={course} courseId={course.id} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}