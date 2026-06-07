import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { contacts } from '@/data/site'

const navItems = [
  { label: 'Услуги', href: '#services' },
  { label: 'Обучение', href: '#training' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-white/5 bg-plum-dark/90 py-3 backdrop-blur-xl'
          : 'bg-plum-dark/40 py-4 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose/30 to-gold/20 ring-1 ring-rose/20 sm:h-10 sm:w-10">
            <span className="font-display text-base font-bold text-rose sm:text-lg">К</span>
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="font-display truncate text-base leading-tight font-semibold text-cream sm:text-lg">
              Косы без повода
            </p>
            <p className="text-xs text-cream/50">студия плетения</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-cream/70 transition-colors hover:text-rose"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={contacts.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-rose/20 px-5 py-2.5 text-sm font-medium text-rose ring-1 ring-rose/30 transition-all hover:bg-rose/30 sm:flex"
          >
            <Phone size={16} />
            Записаться
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-cream/70 transition-colors hover:bg-white/5 md:hidden"
            aria-label="Меню"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/5 bg-plum-dark/95 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-cream/80 transition-colors hover:bg-white/5 hover:text-rose"
              >
                {item.label}
              </a>
            ))}
            <a
              href={contacts.phoneHref}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-rose/20 px-5 py-3 text-sm font-medium text-rose ring-1 ring-rose/30"
            >
              <Phone size={16} />
              {contacts.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
