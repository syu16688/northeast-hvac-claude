import { why } from '../content'
import { Section, Eyebrow, Heading, Icon } from './ui'

const icons = ['shield', 'badge', 'tag', 'clock', 'card', 'home']

export default function WhyUs() {
  return (
    <div id="why" className="bg-surface">
      <Section>
        <div className="mb-10 max-w-2xl">
          <Eyebrow>Why Northeast</Eyebrow>
          <Heading>The contractor your neighbors already trust</Heading>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <div key={w.t} className="rounded-xl bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={icons[i]} />
              </span>
              <h3 className="font-bold text-ink">{w.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{w.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
