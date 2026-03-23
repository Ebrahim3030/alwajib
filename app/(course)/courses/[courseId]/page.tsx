import { redirect } from 'next/navigation'
import { db } from '@/lib/db'

const CourseIdPage = async ({ params }: { params: Promise<{ courseId: string }> }) => {
  const { courseId } = await params
  const course = await db.course.findUnique({
    where: {
      id: courseId,
    },
    include: {
      chapters: {
        where: {
          isPublished: true,
        },
        orderBy: {
          position: 'asc',
        },
      },
    },
  })
  console.log(`the cours is ${courseId}`)
  if (!course) {
    return redirect('/')
  }

  // return redirect(`/courses/${course.id}/chapters/${course.chapters[0].id}`)
    // return redirect(`/courses/${course.id}`)
    
    return(
      <>
      <div>
        course is {courseId}
      </div>
      </>
    )
}

export default CourseIdPage
