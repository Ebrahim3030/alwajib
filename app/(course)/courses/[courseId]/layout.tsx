import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import CourseNavbar from './_components/course-navbar';
import CourseSidebar from './_components/course-sidebar';
import { getProgress } from '@/actions/get-progress';

type CourseLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>;
};

export default async function CourseLayout({ children, params }: CourseLayoutProps) {
  // 1. جلب هوية المستخدم (قد يكون مسجلاً string أو زائراً null)
  const { userId } = await auth(); 
  const resolvedParams = await params;

  // 2. جلب بيانات الدورة والفصول
  const course = await db.course.findUnique({
    where: { id: resolvedParams.courseId },
    include: {
      chapters: {
        where: { isPublished: true },
        include: { 
          // 💡 خدعة ذكية: إذا كان userId غير موجود، نمرر نصاً وهمياً "guest" 
          // لكي لا تعترض Prisma، وفي نفس الوقت لا ترجع أي بيانات تقدم للزائر
          userProgress: { 
            where: { userId: userId ?? "guest" } 
          } 
        },
        orderBy: { position: 'asc' },
      },
    },
  });

  if (!course) {
    return redirect('/');
  }

  // 3. حساب نسبة التقدم في الدورة (فقط إذا كان المستخدم مسجلاً)
  let progressCount = 0; // القيمة الافتراضية للزوار هي 0%
  if (userId) {
    // نجلب النسبة الحقيقية فقط لمن لديه حساب
    progressCount = await getProgress(userId, course.id);
  }

  return (
    <div className="h-full">
      {/* القائمة العلوية (Navbar) */}
      <div className="fixed inset-y-0 z-50 h-20 w-full md:pl-80">
        <CourseNavbar course={course} progressCount={progressCount} />
      </div>

      {/* القائمة الجانبية (Sidebar) */}
      <div className="fixed inset-y-0 z-50 hidden h-full w-80 flex-col md:flex">
        <CourseSidebar course={course} progressCount={progressCount} />
      </div>

      {/* المحتوى الرئيسي (الدرس) */}
      {/* 💡 أضفت pt-20 و md:pl-80 لكي لا يختفي المحتوى تحت القوائم الثابتة */}
      <main className="h-full pt-20 md:pl-80">
        {children}
      </main>
    </div>
  );
}