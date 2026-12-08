import type { ReactNode } from 'react'

export function Panel({ title, children, actions }: { title: ReactNode; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="panel">
      <header>
        <h2>{title}</h2>
        {actions}
      </header>
      {children}
    </section>
  )
}

// Read-only label/value pairs in two columns. Empty values show "N/A", like the mockup.
export function KeyValues({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="kv">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value === '' || value == null ? <span className="muted">N/A</span> : value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>
}

export function Info({ children }: { children: ReactNode }) {
  return <div className="info">{children}</div>
}

// Collapsible card with a title and tags, e.g. one per policyholder or vehicle.
export function Accordion({ title, tags, open, children }: { title: string | null; tags: string[]; open?: boolean; children: ReactNode }) {
  return (
    <details className="accordion" open={open}>
      <summary>
        {title || 'N/A'} {tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </summary>
      <div className="accordion-body">{children}</div>
    </details>
  )
}
