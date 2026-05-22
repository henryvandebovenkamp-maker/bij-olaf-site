'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export function Introductie() {
  const { ref, isInView } = useInView()

  return (
    <section className="section-padding bg-cream-100" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container-default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: decorative element */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Background circle */}
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-blush/40 flex items-center justify-center">
                {/* Inner circle with text */}
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-full bg-cream-100 flex flex-col items-center justify-center gap-3 shadow-inner border border-blush">
                  <p className="font-serif text-5xl text-warm-700">3</p>
                  <p className="label-small text-center px-4">
                    bewust gekozen<br />massages
                  </p>
                  <div className="w-8 h-px bg-sage" />
                  <p className="text-xs text-warm-400 text-center px-6 leading-relaxed">
                    Klassiek · Holistisch · Sport
                  </p>
                </div>
              </div>

              {/* Floating label */}
              <div className="absolute -top-4 -right-4 bg-lemon border border-sand-dark rounded-2xl px-4 py-3 shadow-sm">
                <p className="text-xs font-medium text-warm-700">Persoonlijk afgestemd</p>
              </div>

              {/* Botanical accent */}
              <svg
                viewBox="0 0 80 120"
                className="absolute -bottom-6 -left-6 w-16 h-auto opacity-30"
                aria-hidden="true"
              >
                <path d="M 40 120 Q 30 80 35 50 Q 40 20 30 5" stroke="#a0a080" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                <ellipse cx="18" cy="55" rx="16" ry="8" transform="rotate(-25 18 55)" fill="#a0a080"/>
                <ellipse cx="15" cy="80" rx="14" ry="7" transform="rotate(-20 15 80)" fill="#a0a080"/>
              </svg>
            </div>
          </motion.div>

          {/* Right: text */}
          <div className="flex flex-col gap-7">
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="label-small"
            >
              Waarom Bij Olaf
            </motion.p>

            <motion.h2
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="heading-section text-balance"
            >
              Geen menukaart. Wel echte aandacht.
            </motion.h2>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-4"
            >
              <p className="body-text">
                Bij Olaf draait massage om rust, aandacht en echte verbinding.
                Geen snelle wellnessmassage of een uitgebreide menukaart met
                tientallen behandelingen, maar{' '}
                <strong className="text-warm-700 font-medium">
                  bewust gekozen massages die authentiek bij Olaf als persoon
                  passen.
                </strong>
              </p>
              <p className="body-text">
                Olaf gelooft dat je alleen echt goede behandelingen kunt geven
                wanneer je werkt vanuit iets wat oprecht bij je past. Daarom
                kiest hij bewust voor focus — niet voor een groot aanbod. Die
                authenticiteit zorgt voor meer rust en kwaliteit in het werk, en
                voor een persoonlijkere verbinding met de cliënt.
              </p>
              <p className="body-text">
                De massages zijn rustig, professioneel en afgestemd op wat jij
                op dat moment nodig hebt — ontspanning, herstel, aandacht of
                verlichting van spanning.
              </p>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <Link href="/over" className="btn-ghost">
                Meer over Olaf
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
