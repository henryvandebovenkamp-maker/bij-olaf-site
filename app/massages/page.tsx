import type { Metadata } from 'next'
import Link from 'next/link'
import { Hand, Leaf, Zap, ArrowRight, CheckCircle2, Calendar } from 'lucide-react'
import { ContactCTA } from '@/components/sections/ContactCTA'

export const metadata: Metadata = {
  title: 'Massages',
  description:
    'Drie bewust gekozen massages: klassieke massage, holistische ontspanningsmassage en sportmassage. Professioneel, persoonlijk en afgestemd op jou.',
}

const massages = [
  {
    id: 'klassiek',
    icon: Hand,
    naam: 'Klassieke massage',
    tagline: 'De professionele basis',
    accentKleur: '#ffe0e0',
    intro:
      'De klassieke massage vormt de sterke basis van Olafs praktijk. Methodisch, professioneel en met aandacht voor techniek, ritme en aanraking.',
    beschrijving: [
      'De klassieke massage is een van de meest bekende vormen van massage en vormt de basis van vrijwel elke massageopleiding. Olaf beheerst deze massage methodisch en professioneel — met oog voor techniek, ritme en de kwaliteit van elke aanraking.',
      'Perfect voor het loslaten van dagelijkse spanning, het verbeteren van de doorbloeding en het herstellen van de balans in het lichaam. Of je nu voor het eerst een massage ondergaat of een vaste massagecliënt bent — de klassieke massage is altijd een goede keuze.',
    ],
    geschiktVoor: [
      'Algemene ontspanning en stressvermindering',
      'Spierpijn en -stijfheid',
      'Verbetering van de bloedcirculatie',
      'Herstel na inspanning',
      'Eerste kennismaking met massage',
    ],
    duur: ['60 minuten', '90 minuten'],
  },
  {
    id: 'holistisch',
    icon: Leaf,
    naam: 'Holistische ontspanningsmassage',
    tagline: 'Lichaam én geest',
    accentKleur: '#ffffe0',
    intro:
      'Een massage die het lichaam en de geest als één geheel benadert. Ruimte voor rust, energie en de diepe verbinding tussen lichaam en geest.',
    beschrijving: [
      'De holistische ontspanningsmassage past bij Olafs persoonlijke bewustzijn en interesse in rust, energie en de verbinding tussen lichaam en geest. Het gaat niet alleen om fysiek herstel, maar ook om mentale rust en het loslaten van spanning op een dieper niveau.',
      'Met langzame, vloeiende bewegingen en speciale aandacht voor de energiebalans in het lichaam, biedt deze massage diepe ontspanning voor zowel lichaam als geest. Ideaal voor mensen die meer nodig hebben dan alleen een fysieke behandeling.',
    ],
    geschiktVoor: [
      'Diepe mentale en fysieke ontspanning',
      'Stressreductie en burn-out preventie',
      'Herstel van energiebalans',
      'Verbinding tussen lichaam en geest',
      'Mensen die ruimte zoeken voor reflectie',
    ],
    duur: ['60 minuten', '90 minuten'],
  },
  {
    id: 'sport',
    icon: Zap,
    naam: 'Sportmassage',
    tagline: 'Herstel en souplesse',
    accentKleur: '#e0e0c0',
    intro:
      'Gericht op het lichaam in beweging. Vanuit Olafs eigen sportervaring en kennis van het lichaam helpt hij sporters en actieve mensen bij herstel en souplesse.',
    beschrijving: [
      'Olaf sport zelf actief en heeft daardoor een diepgaande interesse in het lichaam, herstel en fysieke balans. Die persoonlijke ervaring maakt zijn sportmassages authentiek en effectief. Hij weet wat het betekent om je lichaam te belasten en wat herstel vereist.',
      'De sportmassage is gericht op het verlichten van vastzittende spieren, het verbeteren van souplesse en het ondersteunen van herstel na training of wedstrijd. Maar ook actieve mensen die niet competitief sporten, maar merken dat hun lichaam vastloopt, profiteren van deze massage.',
    ],
    geschiktVoor: [
      'Sporters voor en na wedstrijden of trainingen',
      'Vastzittende spieren en spierspanning',
      'Verbetering van souplesse en bewegingsvrijheid',
      'Herstel na blessures (in overleg)',
      'Actieve mensen die hun lichaam goed willen onderhouden',
    ],
    duur: ['60 minuten', '90 minuten'],
  },
]

export default function MassagesPage() {
  return (
    <>
      {/* Page hero */}
      <div className="pt-32 pb-20 bg-gradient-to-b from-cream-100 to-cream-200/50">
        <div className="container-default">
          <div className="max-w-2xl">
            <p className="label-small mb-4">De massages</p>
            <h1 className="heading-display mb-6 text-balance">
              Drie massages.<br />
              <span className="text-warm-500">Bewust gekozen.</span>
            </h1>
            <p className="body-large">
              Geen eindeloze menukaart. Olaf kiest bewust voor drie
              specialisaties die authentiek bij hem passen — zodat elke massage
              die hij geeft vanuit echte expertise en passie komt.
            </p>
          </div>
        </div>
      </div>

      {/* Massages detail */}
      <div className="bg-cream-100">
        {massages.map((massage, index) => {
          const Icon = massage.icon
          const isEven = index % 2 === 0

          return (
            <section
              key={massage.id}
              id={massage.id}
              className={`section-padding ${index > 0 ? 'border-t border-cream-200' : ''}`}
            >
              <div className="container-default">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex flex-col gap-6 ${!isEven ? 'lg:col-start-2' : ''}`}>
                    <div>
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                        style={{ backgroundColor: massage.accentKleur }}
                      >
                        <Icon size={22} className="text-warm-700" />
                      </div>
                      <p className="label-small mb-2">{massage.tagline}</p>
                      <h2 className="heading-section mb-4">{massage.naam}</h2>
                      <p className="body-large">{massage.intro}</p>
                    </div>

                    <div className="w-10 h-px bg-sage" />

                    <div className="flex flex-col gap-4">
                      {massage.beschrijving.map((alinea, i) => (
                        <p key={i} className="body-text">
                          {alinea}
                        </p>
                      ))}
                    </div>

                    <div className="flex gap-4 mt-2">
                      <Link href="/afspraak" className="btn-primary">
                        <Calendar size={16} />
                        Plan deze massage
                      </Link>
                    </div>
                  </div>

                  {/* Info card */}
                  <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div
                      className="rounded-3xl p-8 border border-cream-200"
                      style={{ backgroundColor: massage.accentKleur + '33' }}
                    >
                      <div className="mb-8">
                        <p className="label-small mb-4">Geschikt voor</p>
                        <ul className="flex flex-col gap-3">
                          {massage.geschiktVoor.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <CheckCircle2
                                size={15}
                                className="text-sage mt-0.5 flex-shrink-0"
                              />
                              <span className="text-sm text-warm-600">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-cream-300 pt-6">
                        <p className="label-small mb-3">Duur</p>
                        <div className="flex gap-3 flex-wrap">
                          {massage.duur.map((d) => (
                            <span
                              key={d}
                              className="px-3 py-1.5 bg-white rounded-full text-xs font-medium text-warm-700 border border-cream-200"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-5 bg-white rounded-2xl border border-cream-200">
                      <p className="text-xs text-warm-500 leading-relaxed">
                        <strong className="text-warm-700">Persoonlijk advies?</strong>{' '}
                        Weet je niet zeker welke massage het beste bij je past?
                        Neem contact op — Olaf helpt je graag bij de keuze.
                      </p>
                      <Link
                        href="/contact"
                        className="btn-ghost text-xs mt-3"
                      >
                        Neem contact op
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <ContactCTA />
    </>
  )
}
