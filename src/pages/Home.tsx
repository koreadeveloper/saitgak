import { Bell, ChevronRight, Clock, MapPin, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import PersonCard from '../components/PersonCard'
import { CATEGORIES, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

export default function Home() {
  const nav = useNavigate()
  const unread = useApp((s) => s.notifications.some((n) => !n.read))
  const upcoming = useApp((s) =>
    s.sessions.find((x) => x.status === 'confirmed'),
  )

  return (
    <div className="pb-6">
      <header className="flex items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top,0px))]">
        <span className="text-xl font-extrabold tracking-tight text-blue-600">
          Link15
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => nav('/notifications')}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition active:bg-gray-100"
          >
            <Bell size={22} />
            {unread && (
              <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>
          <button onClick={() => nav('/me')}>
            <Avatar name="김" gradient={['#60a5fa', '#4f46e5']} size={34} />
          </button>
        </div>
      </header>

      <main className="px-5">
        <h1 className="mt-6 text-[26px] leading-snug font-extrabold tracking-tight">
          어떤 도움이
          <br />
          필요하신가요?
        </h1>

        <button
          onClick={() => nav('/request')}
          className="mt-5 flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-left text-[15px] text-gray-400 shadow-sm"
        >
          <Search size={18} />
          발표 전에 15분만 피드백 받고 싶어요
        </button>

        <div className="mt-5 grid grid-cols-4 gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => nav(`/request?cat=${c.key}`)}
              className="flex flex-col items-center gap-2 transition active:scale-95"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${c.bg}`}
              >
                {c.emoji}
              </span>
              <span className="text-xs font-semibold text-gray-700">
                {c.label}
              </span>
            </button>
          ))}
        </div>

        {upcoming && (
          <Link
            to={`/session/${upcoming.id}/checkin`}
            className="animate-fade-up mt-6 flex items-center gap-3 rounded-3xl bg-gray-900 p-4 text-white shadow-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl">
              ⏰
            </span>
            <div className="flex-1">
              <div className="text-[15px] font-bold">
                {upcoming.dateLabel} {upcoming.time} 세션이 있어요
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-300">
                <MapPin size={12} /> {upcoming.spot}
              </div>
            </div>
            <span className="rounded-full bg-blue-500 px-3 py-1.5 text-xs font-bold">
              체크인
            </span>
          </Link>
        )}

        <div className="mt-8 mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">지금 만날 수 있는 사람</h2>
          <button
            onClick={() => nav('/match')}
            className="flex items-center text-[13px] font-semibold text-gray-400"
          >
            전체보기 <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {PEOPLE.slice(0, 4).map((p) => (
            <PersonCard
              key={p.id}
              person={p}
              onClick={() => nav(`/person/${p.id}`)}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-[13px] text-blue-700">
          <Clock size={15} className="shrink-0" />
          15분 세션은 Link Spot에서 대면으로 진행돼요
        </div>
      </main>
    </div>
  )
}
