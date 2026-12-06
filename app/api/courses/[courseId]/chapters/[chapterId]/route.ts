import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'
import { getMuxVideoClient } from '@/lib/mux'

type Params = Promise<{ chapterId: string; courseId: string }>

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    const { chapterId, courseId } = await params
    const { userId } = await auth()
    const body = await req.json()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.update({
      where: { id: chapterId, courseId },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.description !== undefined ? { description: body.description } : {}),
        ...(body.videoUrl !== undefined ? { videoUrl: body.videoUrl } : {}),
        ...(body.pdfUrl !== undefined ? { pdfUrl: body.pdfUrl } : {}),
      },
    })

    const videoClient = getMuxVideoClient()
    if (body.videoUrl && videoClient) {
      try {
        const existingMuxData = await db.muxData.findFirst({ where: { chapterId } })
        if (existingMuxData) {
          await videoClient.Assets.del(existingMuxData.assetId).catch(() => {})
          await db.muxData.delete({ where: { id: existingMuxData.id } })
        }

        const asset = await videoClient.Assets.create({
          input: body.videoUrl,
          playback_policy: 'public',
          test: false,
        })

        await db.muxData.create({
          data: {
            chapterId,
            assetId: asset.id,
            playbackId: asset.playback_ids?.[0]?.id,
          },
        })
      } catch (muxError) {
        console.warn('[MUX_OPTIONAL_ERROR]', muxError)
      }
    }

    return NextResponse.json(chapter)
  } catch (error) {
    console.error('[CHAPTER_ID_PATCH]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  try {
    const { chapterId, courseId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.findUnique({
      where: { id: chapterId, courseId },
    })

    if (!chapter) {
      return new NextResponse('Chapter not found', { status: 404 })
    }

    const videoClient = getMuxVideoClient()
    if (videoClient) {
      const existingMuxData = await db.muxData.findFirst({ where: { chapterId } })
      if (existingMuxData) {
        await videoClient.Assets.del(existingMuxData.assetId).catch(() => {})
        await db.muxData.delete({ where: { id: existingMuxData.id } })
      }
    }

    const deletedChapter = await db.chapter.delete({
      where: { id: chapterId },
    })

    return NextResponse.json(deletedChapter)
  } catch (error) {
    console.error('[CHAPTER_ID_DELETE]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
