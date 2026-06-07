import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { SpotlightCard } from './SpotlightCard'
import { contacts, services, type Service } from '@/data/site'

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'braids', label: 'Косы и брейды' },
  { id: 'afro', label: 'Афро и кудри' },
  { id: 'other', label: 'Другое' },
  { id: 'training', label: 'Обучение' },
] as const

function formatPrice(price: number) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₽'
}

export function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filtered =
    activeCategory === 'all'
      ? services
      : services.filter((s) => s.category === activeCategory)

  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mb-4 text-center">
            <span className="text-sm font-medium tracking-widest text-rose uppercase">
              Прайс-лист
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-cream sm:text-5xl">
              Услуги и цены
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/50">
              Полный прайс доступен в{' '}
              <a
                href={contacts.vkServices}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose underline decoration-rose/30 underline-offset-4 hover:decoration-rose"
              >
                VK Услуги
              </a>
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-rose/20 text-rose ring-1 ring-rose/40'
                    : 'text-cream/50 hover:bg-white/5 hover:text-cream/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, i) => (
            <FadeIn key={service.name} delay={0.05 * (i % 6)}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 text-center">
            <a
              href={contacts.vkServices}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-rose transition-colors hover:text-rose-dark"
            >
              Все услуги в VK
              <ExternalLink size={14} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <SpotlightCard className="flex h-full flex-col p-6">
      {service.popular && (
        <span className="mb-3 w-fit rounded-full bg-gold/15 px-3 py-0.5 text-xs font-medium text-gold ring-1 ring-gold/25">
          Популярное
        </span>
      )}
      <h3 className="flex-1 text-base leading-snug font-medium text-cream">
        {service.name}
      </h3>
      <p className="font-display mt-4 text-2xl font-bold text-rose">
        {formatPrice(service.price)}
      </p>
    </SpotlightCard>
  )
}
