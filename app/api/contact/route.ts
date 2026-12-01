import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const body = await request.json()
    const { name, email, subject, message, howFound, drawnTo } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      subject ? `Subject: ${subject}` : null,
      howFound ? `How they found you: ${howFound}` : null,
      drawnTo ? `What drew them to the work: ${drawnTo}` : null,
      '',
      'Message:',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n')

    // Resend reports failures in its result instead of throwing: check it, so
    // a visitor never sees "sent" when nothing reached her inbox (1 Dec 2026)
    const { error } = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: 'aboussidan@gmail.com',
      replyTo: email,
      subject: `Contact: ${subject || 'New message'} — ${name}`,
      text: textBody,
    })

    if (error) {
      console.error('Contact form error (Resend):', error)
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
