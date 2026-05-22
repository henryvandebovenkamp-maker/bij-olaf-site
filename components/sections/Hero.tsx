'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const BotanicalLeft = () => (
  <svg
    viewBox="0 0 180 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute left-0 bottom-0 h-[70vh] w-auto opacity-[0.13] pointer-events-none select-none"
    aria-hidden="true"
  >
    <path d="M 90 520 Q 70 420 80 320 Q 90 220 70 120 Q 55 60 40 20" stroke="#a0a080" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    <path d="M 80 320 Q 35 295 10 265" stroke="#a0a080" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    <path d="M 80 320 Q 20 295 10 265" stroke="none" fill="#a0a080" fillOpacity="0.6"/>
    <ellipse cx="15" cy="268" rx="18" ry="10" transform="rotate(-30 15 268)" fill="#a0a080" fillOpacity="0.5"/>
    <path d="M 82 380 Q 40 360 18 345" stroke="#a0a080" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    <ellipse cx="20" cy="347" rx="16" ry="9" transform="rotate(-25 20 347)" fill="#a0a080" fillOpacity="0.45"/>
    <path d="M 78 260 Q 42 240 25 220" stroke="#a0a080" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <ellipse cx="27" cy="222" rx="15" ry="8" transform="rotate(-20 27 222)" fill="#a0a080" fillOpacity="0.4"/>
    <path d="M 76 200 Q 50 175 38 152" stroke="#a0a080" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
    <ellipse cx="40" cy="154" rx="14" ry="7" transform="rotate(-15 40 154)" fill="#a0a080" fillOpacity="0.35"/>
    <path d="M 72 130 Q 55 108 48 88" stroke="#a0a080" strokeWidth="1" fill="none" strokeLinecap="round"/>
    <ellipse cx="50" cy="90" rx="12" ry="6" transform="rotate(-10 50 90)" fill="#a0a080" fillOpacity="0.3"/>
  </svg>
)

const BotanicalRight = () => (
  <svg
    viewBox="0 0 180 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute right-0 bottom-0 h-[70vh] w-auto opacity-[0.13] pointer-events-none select-none"
    aria-hidden="true"
    style={{ transform: 'scaleX(-1)' }}
  >
    <path d="M 90 520 Q 70 420 80 320 Q 90 220 70 120 Q 55 60 40 20" stroke="#a0a080" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    <path d="M 80 320 Q 35 295 10 265" stroke="#a0a080" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    <ellipse cx="15" cy="268" rx="18" ry="10" transform="rotate(-30 15 268)" fill="#a0a080" fillOpacity="0.5"/>
    <path d="M 82 380 Q 40 360 18 345" stroke="#a0a080" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
    <ellipse cx="20" cy="347" rx="16" ry="9" transform="rotate(-25 20 347)" fill="#a0a080" fillOpacity="0.45"/>
    <path d="M 78 260 Q 42 240 25 220" stroke="#a0a080" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <ellipse cx="27" cy="222" rx="15" ry="8" transform="rotate(-20 27 222)" fill="#a0a080" fillOpacity="0.4"/>
    <path d="M 76 200 Q 50 175 38 152" stroke="#a0a080" strokeWidth="1.1" fill="none" strokeLinecap="round"/>
    <ellipse cx="40" cy="154" rx="14" ry="7" transform="rotate(-15 40 154)" fill="#a0a080" fillOpacity="0.35"/>
    <path d="M 72 130 Q 55 108 48 88" stroke="#a0a080" strokeWidth="1" fill="none" strokeLinecap="round"/>
    <ellipse cx="50" cy="90" rx="12" ry="6" transform="rotate(-10 50 90)" fill="#a0a080" fillOpacity="0.3"/>
  </svg>
)

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream-100 via-cream-100 to-blush-light pt-20">
      {/* Background gradient circles for warmth */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blush/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-lemon/20 blur-3xl pointer-events-none" />

      {/* Botanical decorations */}
      <BotanicalLeft />
      <BotanicalRight />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex justify-center mb-8"
        >
          <div className="relative w-28 h-28 md:w-36 md:h-36">
            <Image
              src="/images/logo.png"
              alt="Bij Olaf Massagepraktijk"
              fill
              className="object-contain drop-shadow-sm"
              sizes="(max-width: 768px) 112px, 144px"
              priority
            />
          </div>
        </motion.div>

        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="label-small mb-6"
        >
          Rust · Aandacht · Balans
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl text-warm-800 leading-[1.1] tracking-tight mb-6 text-balance"
        >
          Rust, aandacht en balans —{' '}
          <em className="not-italic text-warm-600">afgestemd op jou</em>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="text-lg md:text-xl text-warm-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Persoonlijke massages met aandacht voor ontspanning, herstel en
          verbinding. Bewust gekozen. Authentiek bij Olaf.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/afspraak" className="btn-primary">
            Plan een massage
            <ArrowRight size={16} />
          </Link>
          <Link href="/massages" className="btn-secondary">
            Ontdek de massages
          </Link>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-100 to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="label-small text-[10px]">Ontdek meer</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-sage to-transparent"
        />
      </motion.div>
    </section>
  )
}
