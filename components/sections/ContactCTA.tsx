'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

export function ContactCTA() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="section-padding bg-gradient-to-br from-cream-200 via-blush-light to-lemon/30 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      {/* Background botanical */}
      <svg
        viewBox="0 0 200 300"
        className="absolute left-0 top-0 h-full w-auto opacity-[0.08] pointer-events-none"
        aria-hidden="true"
      >
        <path d="M 100 300 Q 80 220 90 150 Q 100 80 80 20" stroke="#a0a080" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="50" cy="155" rx="38" ry="19" transform="rotate(-28 50 155)" fill="#a0a080"/>
        <ellipse cx="45" cy="220" rx="32" ry="16" transform="rotate(-22 45 220)" fill="#a0a080"/>
        <ellipse cx="58" cy="100" rx="28" ry="14" transform="rotate(-18 58 100)" fill="#a0a080"/>
      </svg>

      <div className="container-default relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="label-small mb-6"
          >
            Klaar voor echte rust?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-800 leading-tight mb-6 text-balance"
          >
            Gun jezelf een moment van{' '}
            <em className="not-italic text-warm-600">echte aandacht</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="body-large mb-10 max-w-xl mx-auto"
          >
            Neem contact op of plan direct een massage. Olaf neemt persoonlijk
            contact op om een afspraak op maat te maken.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/afspraak" className="btn-primary">
              <Calendar size={16} />
              Plan een massage
            </Link>
            <Link href="/contact" className="btn-secondary">
              Neem contact op
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Trust signal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex items-center justify-center gap-8 flex-wrap"
          >
            {['Persoonlijk afgestemd', 'Professioneel', 'Warme sfeer'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-sage" />
                <span className="text-xs text-warm-500 font-medium">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
