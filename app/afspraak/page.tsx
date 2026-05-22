import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, MessageCircle, Clock, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Afspraak maken',
  description:
    'Plan een massage bij Bij Olaf. Kies je massage en neem contact op voor een persoonlijke afspraak op maat.',
}

const stappen = [
  {
    nummer: '01',
    titel: 'Kies je massage',
    beschrijving:
      'Bekijk de drie massages en kies wat het beste bij je past. Twijfel je? Olaf helpt je graag.',
    link: '/massages',
    linkLabel: 'Bekijk massages',
  },
  {
    nummer: '02',
    titel: 'Neem contact op',
    beschrijving:
      'Stuur een bericht of e-mail met je voorkeur. Olaf neemt persoonlijk contact op.',
    link: '/contact',
    linkLabel: 'Neem contact op',
  },
  {
    nummer: '03',
    titel: 'Bevestig de afspraak',
    beschrijving:
      'Olaf stelt een datum en tijd voor die bij jullie beiden past. Persoonlijk afgestemd.',
    link: null,
    linkLabel: null,
  },
]

const massageOpties = [
  {
    naam: 'Klassieke massage',
    duur: '60 of 90 min',
    kleur: '#ffe0e0',
    href: '/massages#klassiek',
  },
  {
    naam: 'Holistische ontspanningsmassage',
    duur: '60 of 90 min',
    kleur: '#ffffe0',
    href: '/massages#holistisch',
  },
  {
    naam: 'Sportmassage',
    duur: '60 of 90 min',
    kleur: '#e0e0c0',
    href: '/massages#sport',
  },
]

export default function AfspraakPage() {
  return (
    <>
      {/* Hero */}
      <div className="pt-32 pb-20 bg-gradient-to-b from-cream-100 to-cream-200/50">
        <div className="container-default">
          <div className="max-w-2xl">
            <p className="label-small mb-4">Een afspraak maken</p>
            <h1 className="heading-display mb-6 text-balance">
              Plan jouw massage
            </h1>
            <p className="body-large">
              Een afspraak maken bij Olaf is eenvoudig. Kies je massage, neem
              contact op en Olaf maakt een persoonlijke afspraak voor je.
            </p>
          </div>
        </div>
      </div>

      {/* Booking steps */}
      <section className="section-padding bg-cream-100">
        <div className="container-default">
          <div className="text-center mb-14">
            <p className="label-small mb-4">Zo werkt het</p>
            <h2 className="heading-section">Drie eenvoudige stappen</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stappen.map((stap, i) => (
              <div
                key={stap.nummer}
                className="relative flex flex-col gap-5 p-8 bg-white rounded-3xl border border-cream-200 shadow-sm"
              >
                {/* Connecting line */}
                {i < stappen.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-4 w-8 h-px bg-cream-300 z-10" />
                )}

                <div className="flex items-center gap-4">
                  <span className="font-serif text-4xl text-cream-300 font-bold leading-none">
                    {stap.nummer}
                  </span>
                  <div className="w-px h-8 bg-cream-300" />
                  <h3 className="heading-card">{stap.titel}</h3>
                </div>

                <p className="text-sm text-warm-500 leading-relaxed">
                  {stap.beschrijving}
                </p>

                {stap.link && (
                  <Link href={stap.link} className="btn-ghost text-xs mt-auto">
                    {stap.linkLabel}
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Massage overview */}
      <section className="section-padding bg-cream-200/50 border-y border-cream-200">
        <div className="container-default">
          <div className="text-center mb-12">
            <p className="label-small mb-4">Kies je massage</p>
            <h2 className="heading-section">Welke massage past bij jou?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {massageOpties.map((massage) => (
              <Link
                key={massage.naam}
                href={massage.href}
                className="group flex flex-col gap-4 p-6 bg-white rounded-2xl border border-cream-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: massage.kleur }}
                >
                  <Calendar size={18} className="text-warm-700" />
                </div>
                <div>
                  <h3 className="font-medium text-warm-800 mb-1">
                    {massage.naam}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-sage" />
                    <span className="text-xs text-warm-400">{massage.duur}</span>
                  </div>
                </div>
                <span className="btn-ghost text-xs mt-auto">
                  Meer info
                  <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="max-w-xl mx-auto text-center p-7 bg-white rounded-3xl border border-cream-200">
            <MessageCircle size={20} className="text-sage mx-auto mb-4" />
            <p className="font-medium text-warm-700 mb-2">
              Hulp bij de keuze?
            </p>
            <p className="text-sm text-warm-400 mb-5 leading-relaxed">
              Twijfel je welke massage het beste bij je past? Stuur Olaf een
              bericht — hij helpt je graag bij de keuze.
            </p>
            <Link href="/contact" className="btn-primary text-xs">
              Stuur een bericht
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Info block */}
      <section className="section-padding bg-cream-100">
        <div className="container-default">
          <div className="max-w-2xl mx-auto">
            <p className="label-small mb-4">Praktische informatie</p>
            <h2 className="heading-section mb-8">Goed om te weten</h2>

            <div className="flex flex-col gap-4">
              {[
                'Massages zijn op afspraak — geen vaste openingstijden',
                'Olaf stemt de massage altijd persoonlijk af op jouw wensen en behoeften',
                'Geef eventuele klachten, blessures of bijzonderheden van tevoren door',
                'Annuleren kan tot 24 uur voor de afspraak kosteloos',
                'Betaling achteraf via contant of overboeking',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="text-sage mt-0.5 flex-shrink-0"
                  />
                  <p className="text-sm text-warm-600">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link href="/contact" className="btn-primary">
                <Calendar size={16} />
                Afspraak maken
              </Link>
              <Link href="/massages" className="btn-secondary">
                Bekijk massages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
