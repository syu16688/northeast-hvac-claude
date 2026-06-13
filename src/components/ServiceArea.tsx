import { towns } from '../content'
import { Section, Eyebrow, Heading, Icon } from './ui'

export default function ServiceArea() {
  return (
    <div id="area" className="bg-primary-dark text-white">
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>
              <span className="text-accent-light">Service Area</span>
            </Eyebrow>
            <Heading className="text-white">Proudly serving the Merrimack Valley</Heading>
            <p className="mt-3 max-w-md text-white/80">
              Based in Haverhill, we cover the surrounding towns with fast response times — because
              local means we’re only minutes away when you need us.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {towns.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15"
              >
                <Icon name="pin" className="h-4 w-4 text-accent-light" /> {t}
              </span>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}
