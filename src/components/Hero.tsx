import { biz, img } from '../content'
import { Icon, Stars } from './ui'

const chips = ['Licensed & Insured', 'NATE-Certified', '5.0★ 460+ Reviews', '24/7 Emergency']

export default function Hero() {
  return (
    <div id="top" className="bg-surface-cool">
      <div className="mx-auto grid max-w-content items-center gap-10 px-5 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-primary shadow-sm">
            <Stars className="text-base" /> {biz.rating.toFixed(1)} from {biz.reviews}+ Google reviews
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl">
            Year-round comfort for the{' '}
            <span className="text-primary">Merrimack Valley</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
            Heating and cooling you can count on — installed, repaired, and maintained by
            NATE-certified local technicians. No heat at midnight or no AC in a heat wave?
            We answer 24/7.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-ink shadow-sm"
              >
                <Icon name="check" className="h-4 w-4 text-primary" /> {c}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-primary px-6 py-3 text-center font-bold text-white shadow-sm transition hover:bg-primary-dark"
            >
              Get a Free Quote
            </a>
            <a
              href={biz.tel}
              className="flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-6 py-3 font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              <Icon name="phone" className="h-5 w-5" /> Call {biz.phone}
            </a>
          </div>
        </div>

        <div className="relative">
          <img
            src={img.hero}
            alt="NATE-certified HVAC technician servicing a home heating and cooling system"
            loading="eager"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
          />
          <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-accent px-5 py-3 text-white shadow-lg sm:block">
            <p className="text-2xl font-extrabold leading-none">25+ yrs</p>
            <p className="text-sm font-medium">serving the Valley</p>
          </div>
        </div>
      </div>
    </div>
  )
}
