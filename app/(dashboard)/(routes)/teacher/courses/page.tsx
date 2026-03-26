import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { DataTable } from './_component/data-table'
import { columns } from './_component/columns'

export default async function Courses() {
  // const userId = "user_3A830xm533ptPpeCm9o";
  const userId = "user_3A830xm533ptPwAaIqy3rpeCm9o";
  if (!userId) {
   // اترك الكود يكمل ليعرض الصفحة العامة أو الكورسات المتاحة للجميع
}

  const courses = await db.course.findMany({ where: { createdById: userId }, orderBy: { createdAt: 'desc' } })

  return (
    <div className="space-y-6 p-6">
      <DataTable columns={columns} data={courses} />
    </div>
  )
}
