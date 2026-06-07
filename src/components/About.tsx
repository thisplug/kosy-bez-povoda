import { FadeIn } from './FadeIn'
import { features } from '@/data/site'

export function About() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="left">
            <span className="text-sm font-medium tracking-widest text-rose uppercase">
              О студии
            </span>
            <h2 className="font-display mt-2 mb-6 text-4xl font-bold text-cream sm:text-5xl">
              Место, где происходят чудеса
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-cream/60">
              «Косы без повода» — студия плетения в ЖК Король Плаза. Мастера
              воплощают в жизнь самые смелые идеи: от нежных французских косичек
              до ярких афрокудрей.
            </p>
            <p className="text-lg leading-relaxed text-cream/60">
              Работаем по предварительной записи. Wi-Fi, подарочные сертификаты,
              удобная оплата наличными и переводом.
            </p>
          </FadeIn>

          <FadeIn direction="right" delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              {features.map((feature, i) => (
                <div
                  key={feature}
                  className="rounded-xl border border-white/8 bg-plum-light/40 px-4 py-3 text-sm text-cream/80 transition-colors hover:border-rose/20 hover:bg-plum-light/60"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {feature}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
