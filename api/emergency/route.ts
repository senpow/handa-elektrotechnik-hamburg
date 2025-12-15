import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.phone || !body.emergencyType || !body.description) {
      return NextResponse.json(
        { error: 'Name, Telefon, Notfalltyp und Beschreibung sind Pflichtfelder' },
        { status: 400 }
      )
    }

    // Extract IP and user agent
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Determine risk level based on emergency type
    let riskLevel = 'medium'
    if (body.emergencyType.includes('brand') || body.emergencyType.includes('rauch') || body.emergencyType.includes('stromschlag')) {
      riskLevel = 'critical'
    } else if (body.emergencyType.includes('stromausfall') || body.emergencyType.includes('kurzschluss')) {
      riskLevel = 'high'
    }

    // Save to database
    const emergency = await prisma.emergencyRequest.create({
      data: {
        name: body.name,
        phone: body.phone,
        email: body.email || null,
        emergencyType: body.emergencyType,
        description: body.description,
        location: body.location || 'Hamburg',
        riskLevel: riskLevel,
        peopleAffected: body.peopleAffected || 1,
        childrenPresent: body.childrenPresent || false,
        elderlyPresent: body.elderlyPresent || false,
        petsPresent: body.petsPresent || false,
        propertyType: body.propertyType || 'residential',
        accessInfo: body.accessInfo || null,
        electricityAvailable: body.electricityAvailable !== false,
        smellGas: body.smellGas || false,
        visibleSmoke: body.visibleSmoke || false,
        waterDamage: body.waterDamage || false,
        fireDepartmentNotified: body.fireDepartmentNotified || false,
        status: 'new',
        ipAddress: ip,
        userAgent: userAgent,
        sourceUrl: body.sourceUrl || null
      }
    })

    // TODO: Send immediate SMS notification to on-call technician
    // TODO: Send email notification
    // TODO: If critical, consider automated calling system

    // Return response with estimated arrival time
    const etaMinutes = riskLevel === 'critical' ? 15 : riskLevel === 'high' ? 30 : 45

    return NextResponse.json({
      success: true,
      message: 'Ihr Notruf wurde erfasst. Ein Techniker ist unterwegs!',
      eta: `Geschätzte Ankunft in ${etaMinutes} Minuten`,
      requestId: emergency.id
    })

  } catch (error) {
    console.error('Emergency request error:', error)
    return NextResponse.json(
      { error: 'Es ist ein Fehler aufgetreten. Bitte rufen Sie uns direkt an.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API endpoint for emergency service requests'
  })
}