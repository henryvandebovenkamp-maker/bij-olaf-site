import type { Metadata } from 'next'
import Image from 'next/image'
import { Heart, Star, Shield } from 'lucide-react'
import { ContactCTA } from '@/components/sections/ContactCTA'

export const metadata: Metadata = {
  title: 'Over Bij Olaf',
  description:
    'Leer Olaf Duits kennen — de gedreven massagetherapeut achter Bij Olaf. Zijn verhaal, zijn filosofie en waarom hij bewust kiest voor drie specialisaties.',
}

const waarden = [
  {
    icon: Heart,
    titel: 'Authenticiteit',
    tekst:
      'Alleen massages die echt bij Olaf passen. Geen aangeboden behandelingen om het aanbod te vergroten, maar een eerlijk verhaal.',
  },
  {
    icon: Star,
    titel: 'Kwaliteit boven kwantiteit',
    tekst:
      'Bewust gekozen voor drie specialisaties — zodat elke massage vanuit echte expertise en passie wordt gegeven.',
  },
  {
    icon: Shield,
    titel: 'Vertrouwen',
    tekst:
      'Een veilige, warme ruimte waar aandacht en echte aanwezigheid centraal staan. Geen haast, geen standaardwerk.',
  },
]

export default function OverPage() {
  return (
    <>
      {/* Page hero */}
      <div className="pt-32 pb-20 bg-gradient-to-b from-cream-100 to-blush-light/30">
        <div className="container-default">
          <div className="max-w-3xl">
            <p className="label-small mb-4">Het verhaal</p>
            <h1 className="heading-display mb-6 text-balance">
              Bij Olaf.<br />
              <span className="text-warm-500">Massage vanuit het hart.</span>
            </h1>
            <p className="body-large">
              Welkom bij een massagepraktijk die draait om echte verbinding,
              oprechte aandacht en kwaliteit boven kwantiteit.
            </p>
          </div>
        </div>
      </div>

      {/* Main story */}
      <section className="section-padding bg-cream-100">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Visual */}
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-[40%_60%_55%_45%/40%_55%_45%_60%] bg-blush/30" />
                <div className="absolute -inset-3 -rotate-3 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-lemon/20" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                  <div className="relative w-52 h-52 md:w-64 md:h-64">
                    <Image
                      src="/images/logo.png"
                      alt="Bij Olaf — Olaf Duits massagepraktijk"
                      fill
                      className="object-contain drop-shadow-sm"
                      sizes="(max-width: 768px) 208px, 256px"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-6">
              <h2 className="heading-section">Wie is Olaf?</h2>

              <div className="flex flex-col gap-4">
                <p className="body-text">
                  Olaf Duits is de massagetherapeut achter Bij Olaf. Een
                  gedreven professional die massage niet ziet als een dienst,
                  maar als een ambacht dat hij met aandacht en integriteit
                  uitoefent.
                </p>
                <p className="body-text">
                  Als actief sporter heeft Olaf altijd veel interesse gehad in
                  het lichaam, herstel en fysieke balans. Die persoonlijke
                  betrokkenheid bij sport en beweging is direct merkbaar in zijn
                  sportmassages — hij weet uit eigen ervaring wat het lichaam
                  nodig heeft na inspanning.
                </p>
                <p className="body-text">
                  Zijn persoonlijke bewustzijn en interesse in rust, energie en
                  de verbinding tussen lichaam en geest vormen de basis van zijn
                  holistische aanpak. En de klassieke massage geeft hem de
                  methodische en technische basis die elke goede massagetherapeut
                  nodig heeft.
                </p>
                <p className="body-text">
                  Juist deze combinatie — sport, holisme en klassieke techniek —
                  maakt zijn praktijk uniek. Olaf biedt geen eindeloze menukaart,
                  maar drie bewust gekozen massages die echt bij hem passen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofie */}
      <section className="section-padding bg-cream-200/50 border-y border-cream-200">
        <div className="container-default">
          <div className="max-w-3xl mx-auto">
            <p className="label-small mb-4">Filosofie</p>
            <h2 className="heading-section mb-8 text-balance">
              Waarom bewust minder?
            </h2>

            <div className="flex flex-col gap-5">
              <p className="body-text">
                &ldquo;Ik geloof dat je alleen echt goede behandelingen kunt geven
                wanneer je werkt vanuit iets wat oprecht bij je past. Daarom
                kies ik bewust voor focus in plaats van tientallen verschillende
                massages aan te bieden.&rdquo;
              </p>
              <p className="body-text">
                Die authenticiteit zorgt niet alleen voor meer rust en kwaliteit
                in het werk, maar ook voor een meer persoonlijke en oprechte
                verbinding met de cliënt. Wanneer Olaf een massage geeft, doet
                hij dat vanuit echte kennis, interesse en passie — niet vanuit
                een geleerde techniek die hij af en toe toepast.
              </p>
              <p className="body-text">
                Bij Olaf staat een warme, veilige en persoonlijke sfeer centraal.
                Aandacht, vertrouwen en echte aanwezigheid zijn hier
                belangrijker dan haast of standaardwerk.
              </p>
            </div>

            <blockquote className="mt-10 pl-6 border-l-2 border-sage">
              <p className="font-serif text-xl md:text-2xl text-warm-700 italic leading-snug">
                &ldquo;Mijn massages zijn rustig, professioneel en afgestemd op
                wat iemand op dat moment nodig heeft — ontspanning, herstel,
                aandacht of juist verlichting van spanning.&rdquo;
              </p>
              <cite className="block mt-4 text-sm text-warm-400 not-italic font-medium">
                — Olaf Duits
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Kernwaarden */}
      <section className="section-padding bg-cream-100">
        <div className="container-default">
          <div className="text-center mb-14">
            <p className="label-small mb-4">Kernwaarden</p>
            <h2 className="heading-section">Waar Bij Olaf op gebouwd is</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {waarden.map((waarde) => {
              const Icon = waarde.icon
              return (
                <div key={waarde.titel} className="card-warm text-center">
                  <div className="w-12 h-12 rounded-2xl bg-blush/40 flex items-center justify-center mx-auto mb-5">
                    <Icon size={22} className="text-warm-600" />
                  </div>
                  <h3 className="heading-card mb-3">{waarde.titel}</h3>
                  <p className="text-sm text-warm-500 leading-relaxed">
                    {waarde.tekst}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
