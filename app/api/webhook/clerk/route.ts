import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { Webhook } from 'svix'
import { db } from '@/lib/db'

// Clerk webhook event shapes we care about
interface ClerkEmailAddress {
  email_address: string
  id: string
}

interface ClerkUserCreatedData {
  id: string
  email_addresses: ClerkEmailAddress[]
  primary_email_address_id: string
  first_name: string | null
  last_name: string | null
  image_url: string | null
}

interface ClerkUserDeletedData {
  id: string
  deleted: boolean
}

interface ClerkWebhookEvent {
  type: string
  data: ClerkUserCreatedData | ClerkUserDeletedData
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET

  if (!webhookSecret) {
    return new NextResponse('CLERK_WEBHOOK_SECRET is not set', { status: 500 })
  }

  // ── Verify Svix signature ──────────────────────────────
  const headerPayload = await headers()
  const svixId        = headerPayload.get('svix-id')
  const svixTimestamp = headerPayload.get('svix-timestamp')
  const svixSignature = headerPayload.get('svix-signature')

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new NextResponse('Missing Svix headers', { status: 400 })
  }

  const body = await req.text()

  let event: ClerkWebhookEvent
  try {
    const wh = new Webhook(webhookSecret)
    event = wh.verify(body, {
      'svix-id':        svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    }) as ClerkWebhookEvent
  } catch {
    return new NextResponse('Invalid webhook signature', { status: 400 })
  }

  // ── Handle events ──────────────────────────────────────
  if (event.type === 'user.created') {
    const data = event.data as ClerkUserCreatedData

    // Find the primary email from the email_addresses array
    const primaryEmail = data.email_addresses.find(
      (e) => e.id === data.primary_email_address_id
    )

    if (!primaryEmail) {
      return new NextResponse('No primary email found', { status: 400 })
    }

    const name = [data.first_name, data.last_name]
      .filter(Boolean)
      .join(' ') || null

    await db.user.create({
      data: {
        id:       data.id,
        email:    primaryEmail.email_address,
        name,
        imageUrl: data.image_url,
        // role defaults to STUDENT via schema
      },
    })
  }

  if (event.type === 'user.updated') {
    const data = event.data as ClerkUserCreatedData

    const primaryEmail = data.email_addresses.find(
      (e) => e.id === data.primary_email_address_id
    )

    if (!primaryEmail) {
      return new NextResponse('No primary email found', { status: 400 })
    }

    const name = [data.first_name, data.last_name]
      .filter(Boolean)
      .join(' ') || null

    await db.user.upsert({
      where: { id: data.id },
      create: {
        id:       data.id,
        email:    primaryEmail.email_address,
        name,
        imageUrl: data.image_url,
      },
      update: {
        email:    primaryEmail.email_address,
        name,
        imageUrl: data.image_url,
      },
    })
  }

  if (event.type === 'user.deleted') {
    const data = event.data as ClerkUserDeletedData

    // Cascade delete in schema handles UserProgress + Purchase cleanup
    await db.user.delete({ where: { id: data.id } }).catch(() => {
      // User may not exist yet if created before this webhook was active
    })
  }

  return new NextResponse(null, { status: 200 })
}
