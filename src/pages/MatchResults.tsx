import { Check, Pencil } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import MatchRing from '../components/MatchRing'
import PersonCard from '../components/PersonCard'
import SubHeader from '../components/SubHeader'
import { Stars } from '../components/Stars'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

const MATCHES = [98, 92, 87, 81, 76]

export default function MatchResults() {
  const nav = useNavigate()
  const req = useApp((s) => s.pendingRequest)

  const pool = req
    ? PEOPLE.filter((p) => p.categories.includes(req.category))
    : PEOPLE
  const candidates = (pool.length >= 3 ? pool : PEOPLE).slice(0, 3)
  const [first, ...rest] = candidates

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/50">
      <SubHeader title="매칭 결과" onBack={() => nav('/home')} />

      <main className="flex-1 px-5 pb-10">
        <h1 className="mt-2 text-[22px] font-extrabold tracking-tight">
          지금 만날 수 있는{' '}
          <span className="text-blue-600">{candidates.length}명</span>을
          찾았어요
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          요청 내용을 바탕으로 가장 잘 맞는 분들을 추천했어요.
        </p>

        {req && (
          <button
            onClick={() => nav('/request')}
            className="card mt-4 flex w-full items-center gap-3 p-4 text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm">
              {categoryLabel(req.category).slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold">
                {req.raw}
              </div>
              <div className="mt-0.5 text-xs text-gray-400">
                {categoryLabel(req.category)} · {req.dateLabel} {req.time}
              </div>
            </div>
            <Pencil size={16} className="shrink-0 text-gray-300" />
          </button>
        )}

        {first && (
          <div className="card animate-fade-up mt-5 overflow-hidden p-5">
            <div className="flex items-center justify-between">
              <span className="chip bg-blue-600 text-xs font-bold text-white">
                1순위 추천
              </span>
              {first.online && (
                <span className="chip bg-emerald-50 text-[11px] font-semibold text-emerald-600">
                  ● 지금 가능
                </span>
              )}
            </div>

            <div className="mt-4 flex items-start gap-4">
              <Avatar
                name={first.name}
                gradient={first.gradient}
                size={72}
                online={first.online}
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-bold">{first.name}</span>
                  <Stars value={first.rating} />
                  <span className="text-xs text-gray-400">
                    ({first.reviewCount})
                  </span>
                </div>
                <div className="text-[13px] text-gray-500">
                  {first.major} · {first.year}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {first.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <MatchRing percent={MATCHES[0]} />
            </div>

            <div className="mt-4 rounded-2xl bg-gray-50 p-4">
              <div className="text-[13px] font-bold text-gray-700">
                이런 점에서 딱 맞는 분이에요!
              </div>
              <ul className="mt-2 space-y-1.5">
                {first.matchReasons.map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-2 text-[13px] text-gray-600"
                  >
                    <Check size={14} className="shrink-0 text-blue-600" /> {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => nav(`/match/request/${first.id}`)}
                className="btn-primary flex-1 py-3.5"
              >
                15분 요청하기
              </button>
              <button
                onClick={() => nav(`/person/${first.id}`)}
                className="btn-outline flex-1 py-3.5"
              >
                프로필 보기
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3">
          {rest.map((p, i) => (
            <PersonCard
              key={p.id}
              person={p}
              match={MATCHES[i + 1]}
              onClick={() => nav(`/person/${p.id}`)}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          적합한 상대가 없으면 대기 등록하거나 다른 시간대를 안내해드려요.
        </p>
      </main>
    </div>
  )
}
