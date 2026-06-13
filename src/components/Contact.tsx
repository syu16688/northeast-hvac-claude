import { useState } from 'react'
import { biz } from '../content'
import { Section, Eyebrow, Heading, Icon } from './ui'

const services = ['AC Repair', 'AC Installation', 'Heating Repair', 'Furnace / Boiler Install', 'Mini-Split', 'Maintenance Plan', 'Other']

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Get a quote</Eyebrow>
          <Heading>Free estimates, fast scheduling</Heading>
          <p className="mt-3 max-w-md text-ink-muted">
            Tell us what’s going on and we’ll get back to you the same day. For emergencies, call —
            we’re available 24/7.
          </p>

          <div className="mt-6 space-y-3">
            <a href={biz.tel} className="flex items-center gap-3 font-semibold text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              {biz.phone}
            </a>
            <p className="flex items-center gap-3 text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name="pin" className="h-5 w-5" />
              </span>
              {biz.address}
            </p>
            <p className="flex items-center gap-3 text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name="clock" className="h-5 w-5" />
              </span>
              {biz.hours}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-surface p-6 shadow-sm sm:p-8">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                <Icon name="check" className="h-7 w-7" />
              </span>
              <h3 className="text-xl font-bold text-ink">Thanks — we’ve got it!</h3>
              <p className="mt-2 text-ink-muted">
                We’ll reach out shortly. Need help now?{' '}
                <a href={biz.tel} className="font-semibold text-primary">
                  Call {biz.phone}
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="grid gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Name" className="rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-primary" />
                <input required type="tel" placeholder="Phone" className="rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-primary" />
              </div>
              <input type="email" placeholder="Email" className="rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-primary" />
              <select required defaultValue="" className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-ink outline-none focus:border-primary">
                <option value="" disabled>
                  Service needed…
                </option>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <textarea rows={3} placeholder="Tell us what’s going on" className="rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-primary" />
              <button type="submit" className="rounded-lg bg-accent px-6 py-3 font-bold text-white transition hover:bg-accent-light">
                Request My Free Quote
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
