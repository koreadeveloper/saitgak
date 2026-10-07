import { CalendarDays, MapPin, QrCode } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

export default function Sessions() {
  const nav = useNavigate()
  const sessions = useApp((s) => s.sessions)
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')

  const upcoming = sessions.filter(
    (s) => s.status === 'confirmed' || s.status === 'in-progress',
  )
  const past = sessions.filter(
    (s) => s.status === 'done' || s.status === 'cancelled',
  )
  const list = tab === 'upcoming' ? upcoming : past

  return (
    <div className="pb-6">
      <header className="px-5 pt-[max(1.5rem,env(safe-area-inset-top,0px))]">
        <h1 className="text-xl font-extrabold tracking-tight">매칭 일정</h1>
        <div className="mt-4 flex rounded-2xl bg-gray-100 p-1">
          {(
            [
              ['upcoming', `예정된 매칭 ${upcoming.length}`],
              ['past', `지난 매칭 ${past.length}`],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`flex-1 rounded-xl py-2.5 text-[13px] font-bold transition ${
                tab === k ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="mt-4 space-y-3 px-5">
        {list.length === 0 && (
          <div className="flex flex-col items-center py-20 text-center">
            <CalendarDays size={40} className="text-gray-200" />
            <p className="mt-3 text-sm text-gray-400">
              {tab === 'upcoming'
                ? '예정된 매칭이 없어요'
                : '지난 매칭이 없어요'}
            </p>
          </div>
        )}

        {list.map((s) => {
          const person = PEOPLE.find((p) => p.id === s.personId)
          if (!person) return null
          return (
            <div key={s.id} className="card p-4">
              <div className="flex items-center gap-1.5 text-[12px] font-bold">
                <span
                  className={
                    s.status === 'done'
                      ? 'text-emerald-600'
                      : s.status === 'cancelled'
                        ? 'text-gray-400'
                        : 'text-blue-600'
                  }
                >
                  {s.status === 'done'
                    ? '완료됨'
                    : s.status === 'cancelled'
                      ? '취소됨'
                      : '예정됨'}
                </span>
                <span className="text-gray-300">·</span>
                <span className="text-gray-600">
                  {s.dateLabel} {s.time}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Avatar
                  name={person.name}
                  gradient={person.gradient}
                  size={48}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-bold">{person.name}</div>
                  <div className="truncate text-[13px] text-gray-500">
                    {s.requestText}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={11} /> {s.spot} ·{' '}
                    {categoryLabel(s.category)}
                  </div>
                </div>
              </div>
              {(s.status === 'confirmed' || s.status === 'in-progress') && (
                <button
                  onClick={() => nav(`/session/${s.id}/checkin`)}
                  className="btn-primary mt-3 py-3 text-sm"
                >
                  <QrCode size={16} /> QR 체크인
                </button>
              )}
            </div>
          )
        })}
      </main>
    </div>
  )
}
