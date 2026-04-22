import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { DataTable } from './_component/data-table'
import { columns } from './_component/columns'

export default async function Courses() {
  // 1. جلب هوية المستخدم
  const { userId } = await auth();

  // 2. حماية مسار المعلم: الطرد المباشر لأي زائر أو طالب
  if (!userId) {
    return redirect('/');
  }

  // 3. جلب دورات هذا المعلم فقط (الآن userId مضمون أنه string ولن تشتكي Prisma)
  const courses = await db.course.findMany({ 
    where: { 
      createdById: userId 
    }, 
    orderBy: { 
      createdAt: 'desc' 
    } 
  });

  return (
    <div className="space-y-6 p-6" dir="rtl">
      <DataTable columns={columns} data={courses} />
    </div>
  )
}