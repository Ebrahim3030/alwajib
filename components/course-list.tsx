import { CourseWithProgressAndCategory } from '@/actions/get-courses'
import { getGradeLabel, getTermLabel } from '@/lib/curriculum'
import CourseCard from './course-card'

type CoursesListProps = {
  items: CourseWithProgressAndCategory[]
}

export default function CoursesList({ items }: CoursesListProps) {
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            imageUrl={course.imageUrl}
            progress={course.progress}
            chaptersLength={course.chapters.length}
            category={course?.category?.name ?? ''}
            subtitle={
              course.grade
                ? `${getGradeLabel(course.grade)} · ${getTermLabel(course.term)}`
                : undefined
            }
            hasGame={course.id === 'sa-t2-g1-math'}
          />
        ))}
      </div>

      {items.length === 0 ? (
        <div
          className="mt-10 rounded-3xl p-10 text-center text-sm"
          style={{ background: 'var(--bg-2)', border: '1px dashed var(--bg-line)', color: 'var(--fg-3)' }}
        >
          لم يتم العثور على مواد مطابقة لبحثك.
        </div>
      ) : null}
    </div>
  )
}
