import { Star, Quote } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { SpotlightCard } from './SpotlightCard'
import { contacts, reviews } from '@/data/site'

export function Reviews() {
  return (
    <section id="reviews" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium tracking-widest text-rose uppercase">
              Отзывы
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-cream sm:text-5xl">
              Что говорят клиенты
            </h2>
            <div className="mt-4 inline-flex items-center gap-2 text-cream/60">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(contacts.rating)
                        ? 'fill-gold text-gold'
                        : 'text-cream/20'
                    }
                  />
                ))}
              </div>
              <span>
                {contacts.rating} из 5 · {contacts.reviewsCount} оценок
              </span>
            </div>
          </div>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2">
          {reviews.map((review, i) => (
            <FadeIn key={review.author} delay={0.1 * i}>
              <SpotlightCard className="flex h-full flex-col p-7">
                <Quote size={24} className="mb-4 text-rose/40" />
                <p className="flex-1 leading-relaxed text-cream/70">
                  {review.text}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="font-medium text-cream">{review.author}</span>
                  <span className="text-sm text-cream/40">{review.date}</span>
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
