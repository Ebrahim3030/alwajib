import { Prisma } from '@prisma/client'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import CourseSidebarItem from './course-sidebar-item'
import { CourseProgress } from '@/components/course-progress'

type CourseSidebarProps = {
  course: Prisma.CourseGetPayload<{ include: { chapters: { include: { userProgress: true } } } }>
  progressCount: number
}

export default async function CourseSidebar({ course, progressCount }: CourseSidebarProps) {
  // 1. جلب الهوية (بدون طرد الزوار)
  const { userId } = await auth();

  // 2. التحقق من الشراء (نجلب البيانات فقط إذا كان هناك حساب)
  let purchase = null;
  if (userId) {
    purchase = await db.purchase.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: course.id,
        },
      },
    });
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto border-r shadow-sm">
      <div className="flex flex-col border-b p-8">
        <h1 className="text-lg font-semibold">{course.title}</h1>
        
        {/* 3. إظهار شريط التقدم فقط إذا كان المستخدم لديه حساب "شراء/تسجيل" */}
        {purchase ? (
          <div className="mt-10">
            <CourseProgress variant="success" value={progressCount} />
          </div>
        ) : null}
      </div>

      <div className="flex w-full flex-col">
        {course.chapters.map((chapter) => (
          <CourseSidebarItem
            key={chapter.id}
            id={chapter.id}
            label={chapter.title}
            // 💡 لاحظ هنا: سيقوم بجلب صح الاكتتمال من layout بفضل خدعة الـ guest
            isCompleted={!!chapter.userProgress?.[0]?.isCompleted}
            courseId={course.id}
            // 💡 الدرس سيقفل للزائر فقط إذا قمت أنت بإلغاء علامة "مجاني" من لوحة التحكم
            isLocked={!chapter.isFree && !purchase}
          />
        ))}
      </div>
    </div>
  )
}