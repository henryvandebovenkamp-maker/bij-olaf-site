'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

const kwaliteiten = [
  'Actief sporter met diepgaande kennis van het lichaam',
  'Persoonlijk bewustzijn voor rust, energie en verbinding',
  'Methodisch en professioneel in techniek en aanraking',
  'Bewust gekozen focus — kwaliteit boven kwantiteit',
]

export function OverOlafSection() {
  const { ref, isInView } = useInView()

  return (
    <section
      className="section-padding bg-cream-100"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="container-default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: text */}
          <div className="flex flex-col gap-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="label-small"
            >
              Over Olaf
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-section text-balance"
            >
              Massages vanuit <em className="font-serif not-italic text-warm-500">echte passie</em>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <p className="body-text">
                Olaf Duits is de drijvende kracht achter Bij Olaf. Als actief
                sporter heeft hij altijd veel interesse gehad in het lichaam,
                herstel en fysieke balans. Die interesse is de basis voor zijn
                sportmassages.
              </p>
              <p className="body-text">
                Zijn persoonlijke bewustzijn en interesse in rust, energie en de
                verbinding tussen lichaam en geest vormen het fundament van zijn
                holistische aanpak. En de klassieke massage? Die geeft hem de
                methodische basis die hij als professional nodig heeft.
              </p>
              <p className="body-text">
                Juist die combinatie — sport, holisme en klassieke techniek — maakt
                zijn praktijk uniek en authentiek.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="flex flex-col gap-3"
            >
              {kwaliteiten.map((kwaliteit) => (
                <li key={kwaliteit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="text-sage mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-warm-600">{kwaliteit}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex gap-4 flex-wrap"
            >
              <Link href="/over" className="btn-primary">
                Lees Olafs verhaal
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Neem contact op
              </Link>
            </motion.div>
          </div>

          {/* Right: logo / visual element */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Background shapes */}
              <div className="absolute -inset-6 rounded-[40%_60%_55%_45%/40%_55%_45%_60%] bg-blush/30" />
              <div className="absolute -inset-3 -rotate-6 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-lemon/25" />

              {/* Logo centered */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                <div className="relative w-52 h-52 md:w-64 md:h-64">
                  <Image
                    src="/images/logo.png"
                    alt="Bij Olaf — Olaf Duits"
                    fill
                    className="object-contain drop-shadow-sm"
                    sizes="(max-width: 768px) 208px, 256px"
                  />
                </div>
              </div>

              {/* Floating quote */}
              <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl p-4 shadow-md border border-cream-200 max-w-[200px]">
                <p className="text-xs text-warm-600 leading-relaxed italic font-serif">
                  &ldquo;Ik werk vanuit iets wat oprecht bij mij past.&rdquo;
                </p>
                <p className="text-xs text-warm-400 mt-1 font-medium">— Olaf</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
