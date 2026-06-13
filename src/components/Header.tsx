import { biz } from '../content'
import { Icon } from './ui'

const links = [
  ['Services', '#services'],
  ['Why Us', '#why'],
  ['Service Area', '#area'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <Icon name="snow" className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold leading-none text-ink">
            Northeast<span className="text-primary"> H&amp;C</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-ink-muted hover:text-primary">
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-accent-light"
        >
          Get a Quote
        </a>
      </div>
    </header>
  )
}
