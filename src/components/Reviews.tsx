import { biz, reviews } from '../content'
import { Section, Eyebrow, Heading, Stars } from './ui'

export default function Reviews() {
  return (
    <Section id="reviews">
      <div className="mb-10 text-center">
        <Eyebrow>Reviews</Eyebrow>
        <Heading>Rated {biz.rating.toFixed(1)} ★ by {biz.reviews}+ neighbors</Heading>
        <p className="mt-3 text-ink-muted">Real reviews from real Merrimack Valley homeowners.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <Stars className="text-lg" />
            <blockquote className="mt-3 flex-1 leading-relaxed text-ink">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink">
              {r.name} <span className="font-normal text-ink-muted">· {r.town}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
