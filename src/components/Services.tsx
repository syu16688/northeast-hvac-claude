import { cooling, heating } from '../content'
import { Section, Eyebrow, Heading, Icon } from './ui'

function Column({
  kind,
  items,
}: {
  kind: 'cool' | 'heat'
  items: { title: string; body: string }[]
}) {
  const cool = kind === 'cool'
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
            cool ? 'bg-primary' : 'bg-accent'
          }`}
        >
          <Icon name={cool ? 'snow' : 'flame'} />
        </span>
        <h3 className="text-2xl font-bold text-ink">{cool ? 'Cooling' : 'Heating'}</h3>
      </div>
      <div className="grid gap-4">
        {items.map((s) => (
          <div
            key={s.title}
            className={`rounded-xl border p-5 transition hover:shadow-md ${
              cool ? 'border-primary/15 bg-surface-cool' : 'border-accent/20 bg-surface-warm'
            }`}
          >
            <h4 className="font-bold text-ink">{s.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <Section id="services">
      <div className="mb-10 text-center">
        <Eyebrow>What we do</Eyebrow>
        <Heading>Complete heating &amp; cooling, one local team</Heading>
        <p className="mx-auto mt-3 max-w-2xl text-ink-muted">
          From a midsummer AC emergency to a full furnace replacement before winter — we install,
          repair, and maintain it all.
        </p>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        <Column kind="cool" items={cooling} />
        <Column kind="heat" items={heating} />
      </div>
    </Section>
  )
}
