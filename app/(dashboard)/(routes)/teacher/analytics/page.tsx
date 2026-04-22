import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DataCard from './_components/data-card'
import Chart from './_components/chart'
import { getAnalytics } from '@/actions/get-analytics'

export default async function Analytics() {
  // 1. جلب هوية المستخدم
  const { userId } = await auth();

  // 2. حماية صارمة 🛑: هذه بيانات أرباح، نمنع أي زائر من الدخول!
  if (!userId) {
    return redirect('/');
  }

  // 3. نجلب الإحصائيات بأمان لأننا تأكدنا أن المستخدم مسجل
  const { data, totalRevenue, totalSales } = await getAnalytics(userId)

  return (
    <div className="p-6" dir="rtl">
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <DataCard label="إجمالي الأرباح" value={totalRevenue} shouldFormat />
        <DataCard label="إجمالي المبيعات" value={totalSales} />
      </div>

      <Chart data={data} />
    </div>
  )
}