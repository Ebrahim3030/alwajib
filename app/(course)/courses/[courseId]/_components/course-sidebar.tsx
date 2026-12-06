import Link from 'next/link'
import { Prisma } from '@prisma/client'
import { ArrowRight, Gamepad2, Settings } from 'lucide-react'
import CourseSidebarItem from './course-sidebar-item'
import { CourseProgress } from '@/components/course-progress'
import { getGradeLabel, getTermLabel, getTermSlug } from '@/lib/curriculum'

type CourseWithChapters = Prisma.CourseGetPayload<{
  include: { chapters: { include: { userProgress: true } } }
}>

type CourseSidebarProps = {
  course: CourseWithChapters
  progressCount: number
  isSignedIn: boolean
  canManage: boolean
}

export default function CourseSidebar({
  course,
  progressCount,
  isSignedIn,
  canManage,
}: CourseSidebarProps) {
  const gradeHref = course.grade ? `/${getTermSlug(course.term)}/${course.grade}` : '/'

  return (
    <div
      className="flex h-full flex-col overflow-y-auto"
      style={{ background: 'var(--bg-1)', borderLeft: '1px solid var(--bg-line)' }}
    >
      <div className="flex flex-col p-6" style={{ borderBottom: '1px solid var(--bg-line)' }}>
        <Link
          href={gradeHref}
          className="inline-flex items-center gap-1.5 text-xs font-bold mb-4 hover:opacity-80"
          style={{ color: 'var(--fg-3)' }}
        >
          <ArrowRight size={14} />
          {course.grade ? `مواد الصف ${getGradeLabel(course.grade)}` : 'العودة للمواد'}
        </Link>

        <Link href={`/courses/${course.id}`} className="group">
          <h1 className="text-lg font-extrabold group-hover:text-amber-400 transition-colors" style={{ color: 'var(--fg-1)' }}>
            {course.title}
          </h1>
        </Link>

        {course.grade && (
          <p className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
            {getGradeLabel(course.grade)} · {getTermLabel(course.term)}
          </p>
        )}

        {isSignedIn ? (
          <div className="mt-5">
            <CourseProgress variant="success" value={progressCount} />
          </div>
        ) : (
          <div className="mt-4">
            <Link
              href="/sign-in"
              className="text-xs font-bold inline-block hover:underline"
              style={{ color: 'var(--brand-amber)' }}
            >
              سجّل دخولك بحساب Google لحفظ تقدمك
            </Link>
          </div>
        )}

        {canManage && (
          <Link
            href={`/teacher/courses/${course.id}`}
            className="mj-btn mj-btn-outline mj-btn-sm mt-4 justify-center"
          >
            <Settings size={14} /> إدارة فصول المادة
          </Link>
        )}
      </div>

      <div className="flex w-full flex-col py-2">
        {course.id === 'sa-t2-g1-math' && (
          <Link
            href="/courses/sa-t2-g1-math/game"
            className="mx-3 my-2 px-4 py-3 rounded-xl flex items-center gap-2.5 text-sm font-extrabold transition-all"
            style={{
              background: 'rgba(255, 200, 61, 0.14)',
              border: '1.5px solid rgba(255, 200, 61, 0.45)',
              color: 'var(--brand-amber)',
            }}
          >
            <Gamepad2 size={18} />
            <span>لعبة أبطال الرياضيات</span>
          </Link>
        )}

        {course.chapters.map((chapter) => (
          <CourseSidebarItem
            key={chapter.id}
            id={chapter.id}
            label={chapter.title}
            position={chapter.position}
            isCompleted={Boolean(chapter.userProgress?.[0]?.isCompleted)}
            courseId={course.id}
          />
        ))}

        {course.chapters.length === 0 && (
          <div className="p-6 text-xs text-center" style={{ color: 'var(--fg-3)' }}>
            لا توجد فصول منشورة بعد
          </div>
        )}
      </div>
    </div>
  )
}
