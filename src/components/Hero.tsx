import { ArrowRight, Star, MapPin } from 'lucide-react'
import { Aurora } from './Aurora'
import { ShinyText } from './ShinyText'
import { contacts } from '@/data/site'

const heroImage =
  'https://avatars.mds.yandex.net/get-altay/18118126/2a0000019da380871811a1c35345c59854c1/XXL_height'

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative mx-auto w-full md:aspect-[16/9] md:max-h-[min(100svh,900px)]">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Работы студии Косы без повода"
            className="h-full w-full object-cover"
          />
          <Aurora className="opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-plum-dark via-plum-dark/90 to-plum-dark/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-dark/80 via-plum-dark/30 to-plum-dark/50 md:from-plum-dark/90 md:via-transparent md:to-plum-dark/40" />
        </div>

        <div className="relative z-10 px-5 pt-[calc(4.5rem+env(safe-area-inset-top))] pb-10 sm:px-8 md:flex md:h-full md:items-center md:px-10 md:pt-20 md:pb-10 lg:px-16">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-cream/70 backdrop-blur-sm sm:px-4 sm:text-sm">
                <Star size={14} className="shrink-0 fill-gold text-gold" />
                <span className="truncate">
                  {contacts.rating} · {contacts.reviewsCount} отзывов
                </span>
              </div>

              <h1 className="font-display hero-title mb-4 text-4xl leading-[1.15] font-bold text-cream sm:text-5xl lg:text-6xl xl:text-7xl">
                Косы без повода
              </h1>

              <p className="mb-6 max-w-xl text-[15px] leading-relaxed text-cream/70 sm:text-lg">
                Студия плетения в Челябинске. Афрокосы, брейды, локоны и причёски,
                которые носятся{' '}
                <ShinyText text="2–3 недели" className="font-medium" /> — красиво и
                без повода.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href={contacts.vk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose to-rose-dark px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose/20 transition-all hover:shadow-rose/40 hover:brightness-110"
                >
                  Записаться в VK
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-cream/80 transition-all hover:border-rose/30 hover:bg-white/5"
                >
                  Смотреть прайс
                </a>
              </div>

              <div className="mt-6 flex items-start gap-2 text-sm text-cream/50">
                <MapPin size={16} className="mt-0.5 shrink-0 text-rose" />
                <span>{contacts.address}</span>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="rounded-2xl border border-white/10 bg-plum-dark/50 p-6 backdrop-blur-md">
                <p className="font-display text-3xl font-semibold text-cream">
                  15+ видов причёсок
                </p>
                <p className="mt-2 text-cream/60">
                  От миниатюр до афрокудрей — для любого образа
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {['Брейды', 'Афрокосы', 'Локоны'].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/8 bg-white/5 px-3 py-2 text-center text-sm text-cream/80"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
