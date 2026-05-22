import Link from 'next/link'
import Image from 'next/image'

const footerLinks = [
  { href: '/massages', label: 'Massages' },
  { href: '/over', label: 'Over Bij Olaf' },
  { href: '/contact', label: 'Contact' },
  { href: '/afspraak', label: 'Afspraak maken' },
]

export function Footer() {
  return (
    <footer className="bg-warm-800 text-cream-200">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="flex flex-col items-start gap-5">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-cream-100/10 p-1">
              <Image
                src="/images/logo.png"
                alt="Bij Olaf Massagepraktijk"
                fill
                className="object-contain"
                sizes="64px"
              />
            </div>
            <div>
              <p className="font-serif text-xl text-cream-100">Bij Olaf</p>
              <p className="label-small text-sage-light mt-1">Massagepraktijk</p>
            </div>
            <p className="text-sm text-warm-300 leading-relaxed max-w-xs">
              Rust, aandacht en echte verbinding. Bewust gekozen massages die
              authentiek bij Olaf passen.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-small text-sage-light mb-5">Navigatie</p>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-warm-300 hover:text-cream-100 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="label-small text-sage-light mb-5">Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:contact@bijolaf.nl"
                className="text-sm text-warm-300 hover:text-cream-100 transition-colors duration-200"
              >
                contact@bijolaf.nl
              </a>
            </div>
            <div className="mt-8">
              <Link href="/afspraak" className="btn-secondary text-xs border-warm-600 text-cream-200 hover:bg-warm-700 hover:border-warm-500">
                Plan een massage
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-warm-700 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-warm-400">
            © {new Date().getFullYear()} Bij Olaf. Alle rechten voorbehouden.
          </p>
          <p className="label-small text-warm-500 text-[10px]">
            Rust · Aandacht · Balans
          </p>
        </div>
      </div>
    </footer>
  )
}
