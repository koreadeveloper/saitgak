import { ArrowLeft, House } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'

export default function SubHeader({ title, right, onBack }: {
  title: string
  right?: ReactNode
  onBack?: () => void
}) {
  const nav = useNavigate()
  return (
    <header className="detail-header pt-safe">
      <button type="button" onClick={onBack ?? (() => window.history.state?.idx > 0 ? nav(-1) : nav('/home'))} className="editorial-icon" aria-label="뒤로">
        <ArrowLeft size={22} strokeWidth={1.55} />
      </button>
      <h1>{title}</h1>
      <div className="detail-header-actions">
        {right}
        <Link className="editorial-icon" to="/home" aria-label="홈"><House size={20} strokeWidth={1.55} /></Link>
      </div>
    </header>
  )
}
