import { Suspense } from 'react'
import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { Layers } from 'lucide-react'
import { db } from '@/lib/db'
import { Categories } from './_component/category'
import { SearchInput } from '@/components/search-input'
import { getCourses } from '@/actions/get-courses'
import CoursesList from '@/components/course-list'
import { GRADE_NAMES } from '@/lib/curriculum'

interface SearchPageProps {
  searchParams: Promise<{
    title?: string
    categoryId?: string
    grade?: string
    term?: string
  }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { userId } = await auth()
  const resolvedSearchParams = await searchParams

  const gradeNum = resolvedSearchParams.grade ? parseInt(resolvedSearchParams.grade, 10) : undefined
  const termNum = resolvedSearchParams.term ? parseInt(resolvedSearchParams.term, 10) : undefined

  const [categories, courses] = await Promise.all([
    db.category.findMany({ orderBy: { name: 'asc' } }),
    getCourses({
      userId,
      title: resolvedSearchParams.title,
      categoryId: resolvedSearchParams.categoryId,
      grade: gradeNum && !Number.isNaN(gradeNum) ? gradeNum : undefined,
      term: termNum && !Number.isNaN(termNum) ? termNum : undefined,
    }),
  ])

  return (
    <div className="mj-container mj-fade-in" style={{ paddingTop: 28, paddingBottom: 80 }} dir="rtl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold mb-1" style={{ color: 'var(--brand-mint)' }}>
            <Layers size={14} /> دليل المقررات السعودية
          </div>
          <h1 className="text-3xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            تصفح وبحث المواد الدراسية
          </h1>
        </div>

        <Suspense fallback={null}>
          <SearchInput />
        </Suspense>
      </div>

      {/* Term & Grade quick filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Link
          href="/search"
          className={`mj-btn mj-btn-sm ${!termNum && !gradeNum ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          جميع الصفوف
        </Link>
        <Link
          href="/search?term=1"
          className={`mj-btn mj-btn-sm ${termNum === 1 ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          الفصل الأول
        </Link>
        <Link
          href="/search?term=2"
          className={`mj-btn mj-btn-sm ${termNum === 2 ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          الفصل الثاني
        </Link>
        {Object.entries(GRADE_NAMES).map(([gId, gLabel]) => {
          const active = gradeNum === Number(gId)
          return (
            <Link
              key={gId}
              href={`/search?grade=${gId}${termNum ? `&term=${termNum}` : ''}`}
              className="rounded-full px-3 py-1.5 text-xs font-bold transition-all"
              style={{
                background: active ? 'var(--brand-mint)' : 'var(--bg-2)',
                color: active ? '#1A2440' : 'var(--fg-3)',
                border: `1px solid ${active ? 'var(--brand-mint)' : 'var(--bg-line)'}`,
              }}
            >
              {gLabel}
            </Link>
          )
        })}
      </div>

      <div className="mb-6">
        <Suspense fallback={null}>
          <Categories items={categories} />
        </Suspense>
      </div>

      <CoursesList items={courses} />
    </div>
  )
}
