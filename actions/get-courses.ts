import { Category, Course } from '@prisma/client'
import { db } from '@/lib/db'
import { getProgress } from './get-progress'

export type CourseWithProgressAndCategory = Course & {
  category: Category | null
  chapters: { id: string }[]
  progress: number | null
}

type GetCoursesArgs = {
  userId: string | null
  title?: string
  categoryId?: string
}

export async function getCourses({
  userId,
  title,
  categoryId,
}: GetCoursesArgs): Promise<CourseWithProgressAndCategory[]> {
  try {
    const courses = await db.course.findMany({
      where: { 
        isPublished: true, 
        title: { contains: title }, 
        categoryId 
      },
      include: {
        category: true,
        chapters: { 
          where: { isPublished: true }, 
          select: { id: true } 
        },
        purchases: { 
          // 👈 1. الحماية من الانهيار للزوار
          where: { userId: userId ?? "guest" } 
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // ملاحظة: الـ pdfUrl موجود في الـ chapters وليس هنا، لذلك سيعطيك undefined
    // console.log("Check first course PDF:", courses[1]?.pdfUrl); 

    const coursesWithProgress: CourseWithProgressAndCategory[] = await Promise.all(
      courses.map(async (course) => {
        if (course.purchases.length === 0) {
          return { ...course, progress: null }
        }

        // 👈 2. لا نرسل طلب حساب التقدم إلا لمن لديه حساب فعلي
        let progressPercentage = null;
        if (userId) {
          progressPercentage = await getProgress(userId, course.id)
        }

        return {
          ...course,
          progress: progressPercentage,
        }
      }),
    )

    return coursesWithProgress
  } catch (error) {
    // 👈 3. أضفت تسجيل الخطأ لمساعدتك في التتبع لاحقاً
    console.log("[GET_COURSES_ERROR]", error) 
    return []
  }
}