import type { ReactNode } from 'react'

export function Section({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`px-5 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-sm font-bold uppercase tracking-wider text-primary">{children}</p>
  )
}

export function Heading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-3xl font-bold leading-tight text-ink sm:text-4xl ${className}`}>
      {children}
    </h2>
  )
}

export function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`text-accent ${className}`} aria-label="5 out of 5 stars">
      {'★★★★★'}
    </span>
  )
}

// Minimal inline icon set (no icon dependency)
export function Icon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    snow: <path d="M12 2v20M4 6l16 12M20 6L4 18M3 12h18" />,
    flame: <path d="M12 2c1 4-3 5-3 9a3 3 0 006 0c0-2-1-3-1-5 2 1 4 4 4 7a6 6 0 11-12 0c0-5 5-7 6-11z" />,
    shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
    badge: <path d="M12 2l3 3 4 .5-1 4 2 3.5-3.5 2L15 21l-3-2-3 2-1.5-3-3.5-2 2-3.5-1-4 4-.5 3-3z" />,
    tag: <path d="M3 12V5a2 2 0 012-2h7l9 9-9 9-9-9zM7 7h.01" />,
    clock: <path d="M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    card: <path d="M2 7h20v10H2zM2 11h20" />,
    home: <path d="M3 11l9-8 9 8M5 10v10h14V10" />,
    phone: <path d="M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A18 18 0 012 6a2 2 0 012-2z" />,
    pin: <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 10a1 1 0 100-2 1 1 0 000 2z" />,
    check: <path d="M4 12l5 5L20 6" />,
  }
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? paths.check}
    </svg>
  )
}
