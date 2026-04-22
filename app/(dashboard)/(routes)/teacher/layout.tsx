import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { isTeacher } from '@/lib/teacher'

export default async function TeacherLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  // 1. جلب الهوية الحقيقية بشكل ديناميكي
  const { userId } = await auth();

  // 2. البوابة الرئيسية 🛑: طرد أي زائر أو طالب من دخول منطقة الإدارة بالكامل
  if (!userId || !isTeacher(userId)) {
    return redirect('/');
  }

  // 3. إذا كان معلماً، اسمح له بالمرور وعرض محتوى الصفحات الفرعية
  return (
    <>
      {children}
    </>
  );
}