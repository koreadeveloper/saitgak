import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import SubHeader from '../components/SubHeader'
import { Stars } from '../components/Stars'
import {
  categoryLabel,
  LINK_SPOTS,
  nextDays,
  PEOPLE,
  REWARD_OPTIONS,
  REFINED_REQUESTS,
  TIME_SLOTS,
} from '../lib/data'
import { useApp } from '../lib/store'
import type { Category } from '../lib/types'

export default function MatchRequest() {
  const { personId } = useParams()
  const nav = useNavigate()
  const person = PEOPLE.find((p) => p.id === personId)
  const pending = useApp((s) => s.pendingRequest)
  const setPending = useApp((s) => s.setPendingRequest)
  const createSession = useApp((s) => s.createSession)
  const points = useApp((s) => s.points)

  const [day, setDay] = useState(0)
  const [time, setTime] = useState('오후 3:00')
  const [spot, setSpot] = useState(LINK_SPOTS[0])
  const [reward, setReward] = useState(5000)
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  if (!person) return null
  const days = nextDays(7)
  const category: Category = pending?.category ?? person.categories[0]
  const requestText = pending?.raw ?? REFINED_REQUESTS[category]
  const canSend = reward <= points

  const send = () => {
    setPending({
      raw: requestText + (message.trim() ? `\n${message.trim()}` : ''),
      category,
      dateLabel: days[day].full,
      time,
      spot,
      reward,
    })
    setSending(true)
    // 상대방 수락 시뮬레이션
    setTimeout(() => {
      const id = createSession(person.id)
      nav(`/match/confirmed/${id}`, { replace: true })
    }, 1800)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="매칭 요청하기" />

      <main className="flex-1 space-y-6 px-5 pb-32">
        <div className="card flex items-center gap-3 p-4">
          <Avatar
            name={person.name}
            gradient={person.gradient}
            size={52}
            online={person.online}
          />
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] font-bold">{person.name}</span>
              <Stars value={person.rating} />
            </div>
            <div className="text-[13px] text-gray-500">
              {person.major} · {categoryLabel(category)}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-blue-50/80 p-4">
          <div className="text-xs font-bold text-blue-700">요청 내용</div>
          <p className="mt-1 text-[14px] leading-relaxed text-gray-800">
            {requestText}
          </p>
        </div>

        <section>
          <label className="text-[15px] font-bold">희망하는 시간 선택</label>
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            {days.map((d) => (
              <button
                key={d.key}
                onClick={() => setDay(d.key)}
                className={`shrink-0 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  day === d.key
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={`rounded-xl border py-2.5 text-[13px] font-semibold transition ${
                  time === t
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="text-[15px] font-bold">Link Spot</label>
          <div className="mt-2 flex flex-col gap-2">
            {LINK_SPOTS.map((s) => (
              <button
                key={s}
                onClick={() => setSpot(s)}
                className={`rounded-2xl border px-4 py-3 text-left text-[14px] font-semibold transition ${
                  spot === s
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                📍 {s}
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between">
            <label className="text-[15px] font-bold">보상 (가상 리워드)</label>
            <span className="text-xs text-gray-400">
              잔액 {points.toLocaleString()}P
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {REWARD_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setReward(r)}
                className={`rounded-xl border py-3 text-[13px] font-bold transition ${
                  reward === r
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {r === 0 ? '무료' : `${r.toLocaleString()}P`}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="text-[15px] font-bold">요청 메시지 (선택)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            maxLength={200}
            placeholder="안녕하세요! 발표 피드백 부탁드려요. 15분 정말 큰 도움이 될 것 같아요!"
            className="input mt-2 resize-none"
          />
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-white via-white to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto max-w-[430px]">
          <button onClick={send} disabled={!canSend || sending} className="btn-primary">
            {sending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                상대방 수락 대기 중...
              </>
            ) : (
              '매칭 요청 보내기'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
