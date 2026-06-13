import { biz, towns } from '../content'
import { Icon } from './ui'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Icon name="snow" className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold">Northeast H&amp;C</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Heating &amp; cooling for the Merrimack Valley.
            <br />
            MA HVAC License #XXXXX · Fully Insured · NATE-Certified
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={biz.tel} className="hover:text-white">
                {biz.phone}
              </a>
            </li>
            <li>{biz.address}</li>
            <li>{biz.hours}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Service Area</h4>
          <p className="mt-3 text-sm leading-relaxed">{towns.join(' · ')}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-content px-5 py-5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {biz.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
