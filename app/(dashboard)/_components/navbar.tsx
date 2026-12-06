import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { isAdminUser } from '@/lib/admin'
import { getGradeProgress } from '@/actions/get-grade-progress'
import { getGradeLabel, getTermSlug } from '@/lib/curriculum'
import { NavbarClient } from './navbar-client'

export const Navbar = async () => {
  const user = await getOrCreateCurrentUser()

  const isSignedIn = Boolean(user)
  const isAdmin = await isAdminUser(user?.id)
  const isTeacher = isAdmin || user?.role === 'TEACHER'
  const isPendingTeacher = !isTeacher && user?.role === 'PENDING_TEACHER'

  let progressPercentage = 0
  let completedChapters = 0
  let totalChapters = 0
  let pendingApplicationsCount = 0

  if (isAdmin) {
    pendingApplicationsCount = await db.teacherApplication.count({
      where: { status: 'PENDING' },
    })
  }

  if (user && !isTeacher && user.grade) {
    const progress = await getGradeProgress(user.id, user.grade, user.term)
    progressPercentage = progress.percentage
    completedChapters = progress.completedChapters
    totalChapters = progress.totalChapters
  }

  return (
    <NavbarClient
      isSignedIn={isSignedIn}
      isAdmin={isAdmin}
      isTeacher={isTeacher}
      isPendingTeacher={isPendingTeacher}
      pendingApplicationsCount={pendingApplicationsCount}
      grade={user?.grade ?? null}
      termSlug={getTermSlug(user?.term)}
      gradeLabel={getGradeLabel(user?.grade)}
      progressPercentage={progressPercentage}
      completedChapters={completedChapters}
      totalChapters={totalChapters}
    />
  )
}
