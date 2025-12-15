import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Name, E-Mail und Nachricht sind Pflichtfelder' },
        { status: 400 }
      )
    }

    // Extract IP and user agent
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Save to database
    const contact = await prisma.contactForm.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        company: body.company || null,
        service: body.service || 'Allgemein',
        location: body.location || 'Hamburg',
        urgency: body.urgency || 'medium',
        subject: body.subject || 'Kontaktanfrage',
        message: body.message,
        sourceUrl: body.sourceUrl || null,
        ipAddress: ip,
        userAgent: userAgent,
        referrer: request.headers.get('referer') || null,
        priority: body.urgency === 'emergency' ? 'emergency' : 'medium',
        status: 'new'
      }
    })

    // TODO: Send email notification
    // TODO: Send SMS notification for urgent requests

    return NextResponse.json({
      success: true,
      message: 'Vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich bei Ihnen!',
      id: contact.id
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API endpoint for contact form submissions'
  })
}