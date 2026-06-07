import { Phone, MapPin, MessageCircle, Send, ExternalLink } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { SpotlightCard } from './SpotlightCard'
import { contacts } from '@/data/site'

const socials = [
  {
    label: 'ВКонтакте',
    href: contacts.vk,
    icon: MessageCircle,
    color: 'text-blue-400',
  },
  {
    label: 'Telegram',
    href: contacts.telegram,
    icon: Send,
    color: 'text-sky-400',
  },
  {
    label: 'Viber',
    href: contacts.viber,
    icon: Phone,
    color: 'text-purple-400',
  },
]

export function Contacts() {
  return (
    <section id="contacts" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,164,184,0.08),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium tracking-widest text-rose uppercase">
              Контакты
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-cream sm:text-5xl">
              Запишитесь на приём
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-cream/50">
              Работаем по предварительной записи. Напишите нам в VK или позвоните
              — подберём идеальную причёску.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-3">
          <FadeIn delay={0}>
            <SpotlightCard className="flex h-full flex-col items-center p-8 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose/15 ring-1 ring-rose/25">
                <Phone size={24} className="text-rose" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-cream">Телефон</h3>
              <a
                href={contacts.phoneHref}
                className="text-xl font-medium text-rose transition-colors hover:text-rose-dark"
              >
                {contacts.phone}
              </a>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.1}>
            <SpotlightCard className="flex h-full flex-col items-center p-8 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 ring-1 ring-gold/25">
                <MapPin size={24} className="text-gold" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-cream">Адрес</h3>
              <p className="text-cream/70">{contacts.address}</p>
              <p className="mt-1 text-sm text-cream/50">{contacts.addressDetail}</p>
              <a
                href={contacts.yandexMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm text-gold hover:underline"
              >
                На карте
                <ExternalLink size={12} />
              </a>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.2}>
            <SpotlightCard className="flex h-full flex-col items-center p-8 text-center">
              <h3 className="mb-6 text-lg font-semibold text-cream">
                Мы в соцсетях
              </h3>
              <div className="flex flex-col gap-3 w-full">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 rounded-xl border border-white/8 bg-white/3 px-5 py-3 text-cream/80 transition-all hover:border-white/15 hover:bg-white/5"
                  >
                    <social.icon size={18} className={social.color} />
                    {social.label}
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-12 text-center">
            <a
              href={contacts.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-rose-dark px-8 py-4 text-base font-semibold text-white shadow-lg shadow-rose/20 transition-all hover:shadow-rose/40 hover:brightness-110"
            >
              <MessageCircle size={20} />
              Написать в VK
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
