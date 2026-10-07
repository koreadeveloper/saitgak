import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'

export default function SubHeader({
  title,
  right,
  onBack,
}: {
  title: string
  right?: ReactNode
  onBack?: () => void
}) {
  const nav = useNavigate()
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-white/90 px-2 backdrop-blur">
      <button
        onClick={onBack ?? (() => nav(-1))}
        className="flex h-10 w-10 items-center justify-center rounded-full transition active:bg-gray-100"
        aria-label="뒤로"
      >
        <ChevronLeft size={24} />
      </button>
      <h1 className="text-[17px] font-bold">{title}</h1>
      <div className="flex h-10 w-10 items-center justify-center">{right}</div>
    </header>
  )
}
