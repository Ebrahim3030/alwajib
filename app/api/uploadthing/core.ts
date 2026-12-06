import { auth } from '@clerk/nextjs/server'
import { createUploadthing, type FileRouter } from 'uploadthing/next'
import { isTeacherUser } from '@/lib/teacher'

const f = createUploadthing()

const handleAuth = async () => {
  const { userId } = await auth()
  if (!userId || !(await isTeacherUser(userId))) {
    throw new Error('Unauthorized')
  }
  return { userId }
}

export const ourFileRouter = {
  courseImage: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  courseAttachment: f(['text', 'image', 'video', 'audio', 'pdf'])
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  chapterPdf: f({ pdf: { maxFileSize: '32MB', maxFileCount: 10 } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  chapterVideo: f({ video: { maxFileCount: 4, maxFileSize: '512MB' } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  chapterFile: f(['pdf', 'image', 'video', 'audio', 'text', 'blob'])
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),

  categoryFile: f({ pdf: { maxFileSize: '16MB', maxFileCount: 1 } })
    .middleware(() => handleAuth())
    .onUploadComplete(() => {}),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
