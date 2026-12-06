'use client'

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

type ChartProps = {
  data: { name: string; total: number }[]
}

export default function Chart({ data }: ChartProps) {
  return (
    <div
      className="rounded-3xl p-6"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      <h2 className="text-base font-extrabold mb-4" style={{ color: 'var(--fg-1)' }}>
        إتمام الفصول حسب المادة
      </h2>
      {data.length === 0 ? (
        <div className="py-12 text-center text-sm" style={{ color: 'var(--fg-3)' }}>
          لا توجد بيانات إتمام مسجلة بعد
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#8A95AE" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#8A95AE"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              contentStyle={{
                background: '#14213D',
                border: '1px solid #2A3A60',
                borderRadius: 12,
                color: '#FFFFFF',
              }}
            />
            <Bar dataKey="total" fill="#FFC83D" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
