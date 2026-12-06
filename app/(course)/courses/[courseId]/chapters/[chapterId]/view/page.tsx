import { redirect } from 'next/navigation'

interface ChapterViewPageProps {
  params: Promise<{
    courseId: string
    chapterId: string
  }>
}

export default async function ChapterViewRedirectPage({ params }: ChapterViewPageProps) {
  const { courseId, chapterId } = await params
  redirect(`/courses/${courseId}/chapters/${chapterId}`)
}
