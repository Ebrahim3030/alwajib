import { auth, currentUser } from '@clerk/nextjs/server'
import { db } from '@/lib/db'

const USER_INCLUDE = {
  teacherAssignments: {
    include: {
      course: {
        include: { category: true },
      },
    },
    orderBy: { createdAt: 'asc' as const },
  },
  teacherApplications: {
    include: {
      course: {
        include: { category: true },
      },
    },
    orderBy: { createdAt: 'desc' as const },
  },
}

export async function getOrCreateCurrentUser() {
  const { userId } = await auth()
  if (!userId) return null

  const existing = await db.user.findUnique({
    where: { id: userId },
    include: USER_INCLUDE,
  })

  if (existing) return existing

  const clerkUser = await currentUser()
  const primaryEmail =
    clerkUser?.emailAddresses?.find((e) => e.id === clerkUser.primaryEmailAddressId)?.emailAddress ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    `${userId}@clerk.local`

  const fullName = [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(' ').trim() || null

  return db.user.upsert({
    where: { id: userId },
    create: {
      id: userId,
      email: primaryEmail,
      name: fullName,
      imageUrl: clerkUser?.imageUrl ?? null,
    },
    update: {
      email: primaryEmail,
      name: fullName,
      imageUrl: clerkUser?.imageUrl ?? null,
    },
    include: USER_INCLUDE,
  })
}
