'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Hand, Leaf, Zap, ArrowRight } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const massages = [
  {
    id: 'klassiek',
    icon: Hand,
    naam: 'Klassieke massage',
    tagline: 'De professionele basis',
    beschrijving:
      'Methodisch, professioneel en met aandacht voor techniek, ritme en aanraking. De klassieke massage vormt de sterke basis van Olafs praktijk — perfect voor het loslaten van dagelijkse spanning en het herstellen van de balans in het lichaam.',
    kleur: 'bg-blush/40',
    rand: 'border-blush-dark',
    accent: '#ffe0e0',
    delay: 0,
  },
  {
    id: 'holistisch',
    icon: Leaf,
    naam: 'Holistische ontspanningsmassage',
    tagline: 'Lichaam én geest',
    beschrijving:
      'Een massage die het lichaam en de geest als geheel benadert. Ruimte voor rust, energie en de verbinding tussen beide. Past bij Olafs persoonlijke bewustzijn en interesse in ontspanning, energie en de relatie tussen lichaam en geest.',
    kleur: 'bg-lemon/40',
    rand: 'border-sand-dark',
    accent: '#ffffe0',
    delay: 0.12,
  },
  {
    id: 'sport',
    icon: Zap,
    naam: 'Sportmassage',
    tagline: 'Herstel en souplesse',
    beschrijving:
      'Gericht op het lichaam in beweging. Olaf sport zelf actief en heeft veel kennis van herstel en fysieke balans. Ideaal voor sporters én actieve mensen die werken aan souplesse, herstel en het verlichten van vastzittende spieren.',
    kleur: 'bg-sand/40',
    rand: 'border-sage-light',
    accent: '#e0e0c0',
    delay: 0.24,
  },
]

export function MassageCards() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="section-padding bg-cream-200/50"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container-default">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="label-small mb-4"
          >
            Drie specialisaties
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-section max-w-2xl mx-auto text-balance"
          >
            Bewust gekozen.<br />
            <span className="text-warm-500">Authentiek bij Olaf.</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-12 h-px bg-sage mx-auto mt-6"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {massages.map((massage) => {
            const Icon = massage.icon
            return (
              <motion.div
                key={massage.id}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: massage.delay + 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <div className="group h-full flex flex-col bg-white rounded-3xl border border-cream-200 shadow-sm overflow-hidden transition-all duration-400 hover:shadow-lg hover:-translate-y-1.5">
                  {/* Card top accent */}
                  <div
                    className="h-2 w-full"
                    style={{ backgroundColor: massage.accent }}
                  />

                  <div className="flex flex-col flex-1 p-8">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: massage.accent }}
                    >
                      <Icon size={22} className="text-warm-700" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <p className="label-small mb-2">{massage.tagline}</p>
                      <h3 className="heading-card mb-4">{massage.naam}</h3>
                      <p className="text-sm text-warm-500 leading-relaxed">
                        {massage.beschrijving}
                      </p>
                    </div>

                    {/* Footer link */}
                    <div className="mt-8 pt-6 border-t border-cream-200">
                      <Link
                        href={`/massages#${massage.id}`}
                        className="btn-ghost text-xs"
                      >
                        Meer lezen
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-12"
        >
          <Link href="/massages" className="btn-secondary">
            Bekijk alle massages
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
