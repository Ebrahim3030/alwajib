import { redirect } from 'next/navigation'
import DataCard from './_components/data-card'
import Chart from './_components/chart'
import { getAnalytics } from '@/actions/get-analytics'
import { getOrCreateCurrentUser } from '@/lib/current-user'

export default async function AnalyticsPage() {
  const user = await getOrCreateCurrentUser()

  if (!user) {
    return redirect('/sign-in')
  }

  const { data, totalCourses, publishedChapters, totalResources, totalCompletions } = await getAnalytics(user.id)

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
          إحصائيات المعلم
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
          ملخص المواد المسندة لك وتفاعل الطلاب مع الفصول المنشورة
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DataCard label="المواد المسندة" value={totalCourses} accent="amber" />
        <DataCard label="الفصول المنشورة" value={publishedChapters} accent="mint" />
        <DataCard label="الملفات والفيديوهات" value={totalResources} accent="coral" />
        <DataCard label="إتمامات الطلاب" value={totalCompletions} accent="mint" />
      </div>

      <Chart data={data} />
    </div>
  )
}
