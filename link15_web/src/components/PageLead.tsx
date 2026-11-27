import type { ReactNode } from 'react'

export default function PageLead({ title, children }: {
  label?: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="page-lead">
      <h2>{title}</h2>
      {children && <p className="page-lead-note">{children}</p>}
    </div>
  )
}
