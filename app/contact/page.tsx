import type { Metadata } from 'next'
import { ContactForm } from '@/components/sections/ContactForm'
import { Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Neem contact op met Bij Olaf voor vragen of om een massage te plannen. Olaf neemt persoonlijk contact op.',
}

export default function ContactPage() {
  return (
    <>
      {/* Page hero */}
      <div className="pt-32 pb-16 bg-gradient-to-b from-cream-100 to-lemon/20">
        <div className="container-default">
          <div className="max-w-xl">
            <p className="label-small mb-4">In contact komen</p>
            <h1 className="heading-display mb-5 text-balance">
              Neem contact op
            </h1>
            <p className="body-large">
              Een vraag, een kennismaking of direct een afspraak maken — Olaf
              neemt persoonlijk contact op.
            </p>
          </div>
        </div>
      </div>

      <section className="section-padding bg-cream-100">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact info */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="heading-section mb-6">
                  Hoe kun je contact opnemen?
                </h2>
                <p className="body-text">
                  Gebruik het contactformulier, of stuur direct een e-mail.
                  Olaf reageert persoonlijk en zo snel mogelijk.
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-cream-200">
                  <div className="w-10 h-10 bg-blush rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-warm-700" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-warm-500 mb-1">
                      E-mail
                    </p>
                    <a
                      href="mailto:contact@bijolaf.nl"
                      className="text-warm-800 font-medium hover:text-warm-600 transition-colors"
                    >
                      contact@bijolaf.nl
                    </a>
                  </div>
                </div>
              </div>

              {/* Info block */}
              <div className="bg-gradient-to-br from-blush/30 to-lemon/20 rounded-3xl p-7 border border-cream-200">
                <p className="font-serif text-lg text-warm-700 mb-3">
                  Weet je niet welke massage je moet kiezen?
                </p>
                <p className="text-sm text-warm-500 leading-relaxed">
                  Geen probleem. Stuur een berichtje en omschrijf wat je zoekt
                  of wat je ervaart. Olaf helpt je graag bij het kiezen van de
                  massage die op dit moment het beste bij je past.
                </p>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
