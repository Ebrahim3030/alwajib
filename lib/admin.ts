import { auth, clerkClient } from '@clerk/nextjs/server'

function getEnvAdminIds(): Set<string> {
  const raw = [
    process.env.ADMIN_USER_ID || '',
    process.env.NEXT_PUBLIC_TEACHER_ID || '',
  ]
    .join(',')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)

  return new Set(raw)
}

export async function isAdminUser(userId?: string | null): Promise<boolean> {
  if (!userId) return false

  const envAdminIds = getEnvAdminIds()
  if (envAdminIds.has(userId)) {
    return true
  }

  try {
    const client = await clerkClient()
    const clerkUser = await client.users.getUser(userId)
    return clerkUser?.publicMetadata?.role === 'admin'
  } catch {
    return false
  }
}

export async function requireAdmin(): Promise<{ userId: string } | null> {
  const { userId } = await auth()
  if (!userId) return null
  const allowed = await isAdminUser(userId)
  return allowed ? { userId } : null
}
