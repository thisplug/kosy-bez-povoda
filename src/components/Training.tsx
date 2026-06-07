import { CheckCircle, GraduationCap, ArrowRight } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { SpotlightCard } from './SpotlightCard'
import { contacts, trainingInfo } from '@/data/site'

function formatPrice(price: number) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₽'
}

export function Training() {
  return (
    <section id="training" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,165,116,0.06),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium tracking-widest text-gold uppercase">
              Курсы
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-cream sm:text-5xl">
              {trainingInfo.title}
            </h2>
          </div>
        </FadeIn>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <FadeIn direction="left">
            <SpotlightCard className="p-8 lg:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 ring-1 ring-gold/25">
                <GraduationCap size={28} className="text-gold" />
              </div>

              <p className="text-lg leading-relaxed text-cream/70">
                {trainingInfo.description}
              </p>

              <ul className="mt-8 space-y-4">
                {trainingInfo.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-cream/80">
                    <CheckCircle
                      size={20}
                      className="mt-0.5 shrink-0 text-rose"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <div>
                  <p className="text-sm text-cream/50">Стоимость курса</p>
                  <p className="font-display text-4xl font-bold text-gold">
                    {formatPrice(trainingInfo.price)}
                  </p>
                </div>

                <a
                  href={contacts.vkTraining}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-gold/15 px-6 py-3 text-sm font-semibold text-gold ring-1 ring-gold/30 transition-all hover:bg-gold/25"
                >
                  Подробнее в VK
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </SpotlightCard>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="flex flex-col gap-4">
              {[
                'https://avatars.mds.yandex.net/get-altay/15288133/2a00000196973007d17ec85e94544364ab5f/XXL_height',
                'https://avatars.mds.yandex.net/get-altay/14702189/2a00000196972fdbe9f55890d2e097dabf52/XXL_height',
                'https://avatars.mds.yandex.net/get-altay/18109934/2a0000019cdae1b5fbfca964e9f7cfe69cda/XXL_height',
              ].map((src, i) => (
                <div
                  key={src}
                  className="aspect-[16/9] overflow-hidden rounded-2xl border border-white/10"
                >
                  <img
                    src={src}
                    alt={`Работа студии ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
