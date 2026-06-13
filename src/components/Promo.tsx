import { biz } from '../content'
import { Section, Icon } from './ui'

export default function Promo() {
  return (
    <Section>
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent px-7 py-10 text-white shadow-lg sm:px-12 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white/80">Season Special</p>
            <h3 className="mt-2 text-3xl font-extrabold leading-tight">
              $89 Heating or A/C Tune-Up
            </h3>
            <p className="mt-2 max-w-lg text-white/90">
              Beat the rush. A full pre-season inspection keeps your system efficient and catches
              small problems before they become cold nights. New installs get a free estimate.
            </p>
          </div>
          <a
            href={biz.tel}
            className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-primary shadow transition hover:bg-surface-cool"
          >
            <Icon name="phone" className="h-5 w-5" /> Book Now
          </a>
        </div>
      </div>
    </Section>
  )
}
