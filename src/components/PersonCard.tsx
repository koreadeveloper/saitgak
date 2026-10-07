import { ChevronRight } from 'lucide-react'
import type { Person } from '../lib/types'
import Avatar from './Avatar'
import MatchRing from './MatchRing'
import { Stars } from './Stars'

export default function PersonCard({
  person,
  match,
  onClick,
}: {
  person: Person
  match?: number
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="card flex w-full items-center gap-3 p-4 text-left transition active:scale-[0.99]"
    >
      <Avatar
        name={person.name}
        gradient={person.gradient}
        size={56}
        online={person.online}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {person.online && (
            <span className="chip bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">
              지금 가능
            </span>
          )}
          <span className="text-[15px] font-bold">{person.name}</span>
          <Stars value={person.rating} />
          <span className="text-xs text-gray-400">({person.reviewCount})</span>
        </div>
        <div className="mt-0.5 text-[13px] text-gray-500">
          {person.major} · {person.year}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {person.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      {match !== undefined ? (
        <MatchRing percent={match} size={56} />
      ) : (
        <ChevronRight size={20} className="shrink-0 text-gray-300" />
      )}
    </button>
  )
}
