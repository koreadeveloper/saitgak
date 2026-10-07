import { Check, QrCode, X } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

const CONFETTI_COLORS = ['#2563eb', '#5eead4', '#fbbf24', '#f472b6', '#a78bfa']

export default function MatchConfirmed() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const cancelSession = useApp((s) => s.cancelSession)
  const person = PEOPLE.find((p) => p.id === session?.personId)

  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i % 12) * 0.35}s`,
        duration: `${3.5 + (i % 4)}s`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 6 + (i % 3) * 3,
      })),
    [],
  )

  if (!session || !person) return null

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden px-6">
      {confetti.map((c, i) => (
        <span
          key={i}
          className="animate-confetti pointer-events-none absolute top-0 rounded-sm"
          style={{
            left: c.left,
            width: c.size,
            height: c.size * 0.6,
            background: c.color,
            animationDelay: c.delay,
            animationDuration: c.duration,
          }}
        />
      ))}

      <div className="animate-pop-in mt-20 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 shadow-lg shadow-blue-600/30">
        <Check size={40} className="text-white" strokeWidth={3} />
      </div>

      <h1 className="mt-6 text-2xl font-extrabold tracking-tight">
        매칭이 확정되었어요!
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        {person.name}님과 15분 후에 만나요 😊
      </p>

      <div className="card animate-fade-up mt-8 w-full p-5">
        <div className="flex items-center gap-3">
          <Avatar
            name={person.name}
            gradient={person.gradient}
            size={52}
          />
          <div>
            <div className="text-[15px] font-bold">{person.name}</div>
            <div className="text-[13px] text-gray-500">
              {categoryLabel(session.category)}
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-[14px]">
          <div className="flex justify-between">
            <span className="text-gray-500">일시</span>
            <span className="font-semibold">
              {session.dateLabel} {session.time}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">장소</span>
            <span className="font-semibold">{session.spot}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">보상</span>
            <span className="font-semibold text-blue-600">
              {session.reward > 0
                ? `${session.reward.toLocaleString()}P · 가상 리워드`
                : '무료 도움'}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-auto w-full space-y-3 pb-10">
        <button
          onClick={() => nav(`/session/${session.id}/checkin`)}
          className="btn-primary"
        >
          <QrCode size={18} /> QR 체크인하기
        </button>
        <button onClick={() => nav('/sessions')} className="btn-outline">
          일정에서 확인하기
        </button>
        <button
          onClick={() => {
            cancelSession(session.id)
            nav('/home')
          }}
          className="flex w-full items-center justify-center gap-1 py-2 text-sm font-semibold text-gray-400"
        >
          <X size={15} /> 매칭 취소하기
        </button>
      </div>
    </div>
  )
}
