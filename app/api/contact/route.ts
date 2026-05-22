import { NextRequest, NextResponse } from 'next/server'

interface ContactBody {
  naam: string
  email: string
  telefoon?: string
  bericht: string
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactBody = await req.json()
    const { naam, email, telefoon, bericht } = body

    if (!naam?.trim() || !email?.trim() || !bericht?.trim()) {
      return NextResponse.json(
        { error: 'Verplichte velden ontbreken' },
        { status: 400 }
      )
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Ongeldig e-mailadres' },
        { status: 400 }
      )
    }

    if (bericht.trim().length < 10) {
      return NextResponse.json(
        { error: 'Bericht is te kort' },
        { status: 400 }
      )
    }

    // When RESEND_API_KEY is set, send email via Resend
    const resendApiKey = process.env.RESEND_API_KEY
    if (resendApiKey) {
      const { Resend } = await import('resend')
      const resend = new Resend(resendApiKey)

      await resend.emails.send({
        from: 'Bij Olaf Website <noreply@bijolaf.nl>',
        to: process.env.CONTACT_EMAIL ?? 'contact@bijolaf.nl',
        replyTo: email,
        subject: `Nieuw contactbericht van ${naam}`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #3d2810;">
            <h2 style="font-size: 24px; margin-bottom: 8px;">Nieuw bericht via bijolaf.nl</h2>
            <hr style="border: none; border-top: 1px solid #e0e0c0; margin: 20px 0;" />
            <p><strong>Naam:</strong> ${naam}</p>
            <p><strong>E-mail:</strong> <a href="mailto:${email}">${email}</a></p>
            ${telefoon ? `<p><strong>Telefoon:</strong> ${telefoon}</p>` : ''}
            <hr style="border: none; border-top: 1px solid #e0e0c0; margin: 20px 0;" />
            <p><strong>Bericht:</strong></p>
            <p style="white-space: pre-wrap; background: #faf7f2; padding: 16px; border-radius: 8px; border-left: 3px solid #a0a080;">${bericht}</p>
            <hr style="border: none; border-top: 1px solid #e0e0c0; margin: 20px 0;" />
            <p style="font-size: 12px; color: #a0a080;">Verstuurd via bijolaf.nl</p>
          </div>
        `,
      })
    } else {
      // Development: log to console
      console.log('📧 Contact form submission:', { naam, email, telefoon, bericht })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    )
  }
}
