'use client'

import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

const waarden = [
  { label: 'Rust', beschrijving: 'Elke behandeling begint met rust — voor Olaf én voor jou.' },
  { label: 'Aandacht', beschrijving: 'Volledige aanwezigheid. Geen haast, geen standaardwerk.' },
  { label: 'Balans', beschrijving: 'Herstel van lichaam én geest als één geheel.' },
  { label: 'Verbinding', beschrijving: 'Oprechte, persoonlijke verbinding is de kern van elke massage.' },
]

export function SfeerBlok() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="section-padding bg-warm-700 overflow-hidden relative"
      ref={ref as React.RefObject<HTMLElement>}
    >
      {/* Botanical background decoration */}
      <svg
        viewBox="0 0 300 500"
        className="absolute right-0 top-0 h-full w-auto opacity-[0.06] pointer-events-none"
        aria-hidden="true"
      >
        <path d="M 150 500 Q 120 380 135 260 Q 150 140 120 40" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="75" cy="270" rx="55" ry="28" transform="rotate(-30 75 270)" fill="white"/>
        <ellipse cx="60" cy="380" rx="48" ry="24" transform="rotate(-25 60 380)" fill="white"/>
        <ellipse cx="80" cy="180" rx="45" ry="22" transform="rotate(-20 80 180)" fill="white"/>
        <ellipse cx="95" cy="110" rx="38" ry="18" transform="rotate(-15 95 110)" fill="white"/>
      </svg>

      <div className="container-default relative z-10">
        {/* Main quote */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="w-10 h-px bg-sage-light mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="label-small text-sage-light mb-6"
          >
            Waar Bij Olaf voor staat
          </motion.p>

          <motion.blockquote
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-2xl md:text-3xl lg:text-4xl text-cream-100 leading-snug text-balance"
          >
            &ldquo;Een warme, veilige en persoonlijke sfeer — waarin aandacht, vertrouwen en echte
            aanwezigheid belangrijker zijn dan haast of standaardwerk.&rdquo;
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 text-sm text-warm-300 font-medium"
          >
            — Olaf Duits, Bij Olaf
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-10 h-px bg-sage-light mx-auto mt-8"
          />
        </div>

        {/* Kernwaarden */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {waarden.map((waarde, i) => (
            <motion.div
              key={waarde.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.1 }}
              className="text-center"
            >
              <div className="w-8 h-px bg-sage-light mx-auto mb-5" />
              <p className="font-serif text-xl text-cream-100 mb-3">
                {waarde.label}
              </p>
              <p className="text-xs text-warm-300 leading-relaxed">
                {waarde.beschrijving}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
