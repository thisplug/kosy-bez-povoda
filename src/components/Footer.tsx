import { contacts } from '@/data/site'

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold text-cream">
            Косы без повода
          </p>
          <p className="text-sm text-cream/40">
            © {new Date().getFullYear()} Студия плетения, Челябинск
          </p>
        </div>

        <div className="flex gap-6 text-sm text-cream/50">
          <a
            href={contacts.vk}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-rose"
          >
            VK
          </a>
          <a
            href={contacts.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-rose"
          >
            Telegram
          </a>
          <a href="#services" className="transition-colors hover:text-rose">
            Услуги
          </a>
          <a href="#contacts" className="transition-colors hover:text-rose">
            Контакты
          </a>
        </div>
      </div>
    </footer>
  )
}
