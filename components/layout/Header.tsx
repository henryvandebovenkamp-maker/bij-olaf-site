'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/massages', label: 'Massages' },
  { href: '/over', label: 'Over Bij Olaf' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-cream-100/95 backdrop-blur-md shadow-sm border-b border-cream-200'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo.png"
                  alt="Bij Olaf Massagepraktijk"
                  fill
                  className="object-contain"
                  sizes="48px"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <span className="font-serif text-lg text-warm-800 leading-none block">
                  Bij Olaf
                </span>
                <span className="label-small text-[10px]">
                  Massagepraktijk
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium transition-colors duration-200 relative group',
                    pathname === link.href
                      ? 'text-warm-800'
                      : 'text-warm-500 hover:text-warm-800'
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-px bg-sage transition-all duration-300',
                      pathname === link.href
                        ? 'w-full'
                        : 'w-0 group-hover:w-full'
                    )}
                  />
                </Link>
              ))}
              <Link
                href="/afspraak"
                className="btn-primary text-xs px-6 py-2.5"
              >
                Plan een massage
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 -mr-2 text-warm-700 hover:text-warm-900 transition-colors"
              aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-500',
          menuOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-warm-900/20 backdrop-blur-sm transition-opacity duration-500',
            menuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 bottom-0 w-72 bg-cream-100 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex flex-col h-full pt-24 pb-10 px-8">
            {/* Logo in panel */}
            <div className="mb-10 flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image
                  src="/images/logo.png"
                  alt="Bij Olaf"
                  fill
                  className="object-contain"
                  sizes="40px"
                />
              </div>
              <span className="font-serif text-lg text-warm-800">Bij Olaf</span>
            </div>

            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'py-3 text-base font-medium border-b border-cream-200 transition-colors duration-200',
                    pathname === link.href
                      ? 'text-warm-800'
                      : 'text-warm-500 hover:text-warm-800'
                  )}
                  style={{ transitionDelay: menuOpen ? `${i * 50}ms` : '0ms' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <Link
                href="/afspraak"
                className="btn-primary w-full text-center text-sm"
              >
                Plan een massage
              </Link>
            </div>

            <div className="mt-auto pt-8">
              <p className="label-small text-center">
                Rust · Aandacht · Balans
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
