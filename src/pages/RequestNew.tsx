import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SubHeader from '../components/SubHeader'
import {
  CATEGORIES,
  LINK_SPOTS,
  nextDays,
  REFINED_REQUESTS,
  REWARD_OPTIONS,
  TIME_SLOTS,
} from '../lib/data'
import { useApp } from '../lib/store'
import type { Category } from '../lib/types'

export default function RequestNew() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const setPending = useApp((s) => s.setPendingRequest)
  const points = useApp((s) => s.points)

  const [raw, setRaw] = useState('')
  const [category, setCategory] = useState<Category>(
    (params.get('cat') as Category) || 'presentation',
  )
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('오후 3:00')
  const [spot, setSpot] = useState(LINK_SPOTS[0])
  const [reward, setReward] = useState(5000)
  const [extra, setExtra] = useState('')

  const days = nextDays(7)
  const text = suggestion ?? raw
  const canSubmit = text.trim().length > 0 && reward <= points

  const generate = () => {
    setGenerating(true)
    setTimeout(() => {
      setSuggestion(REFINED_REQUESTS[category])
      setGenerating(false)
    }, 1200)
  }

  const submit = () => {
    setPending({
      raw: text.trim() + (extra.trim() ? `\n추가: ${extra.trim()}` : ''),
      category,
      dateLabel: days[day].full,
      time,
      spot,
      reward,
    })
    nav('/match')
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="도움 요청하기" />

      <main className="flex-1 space-y-6 px-5 pb-32">
        <section>
          <label className="text-[15px] font-bold">어떤 도움이 필요한가요?</label>
          <textarea
            value={text}
            onChange={(e) => {
              setRaw(e.target.value)
              setSuggestion(null)
            }}
            rows={3}
            maxLength={300}
            placeholder="내일 발표인데 발표 연습을 한번 봐줄 사람이 필요해요"
            className="input mt-2 resize-none"
          />
          <div className="mt-1 text-right text-xs text-gray-400">
            {text.length}/300
          </div>

          <div className="mt-2 rounded-2xl bg-blue-50/80 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[13px] font-bold text-blue-700">
                <Sparkles size={15} /> AI 정리 제안
              </span>
              <button
                onClick={generate}
                disabled={generating}
                className="flex items-center gap-1 text-xs font-semibold text-blue-600"
              >
                <RefreshCw
                  size={12}
                  className={generating ? 'animate-spin' : ''}
                />
                {suggestion ? '다시 제안하기' : '15분 활동으로 정리'}
              </button>
            </div>
            {generating ? (
              <p className="mt-2 text-[13px] text-blue-500">
                요청을 15분에 가능한 활동으로 정리하고 있어요...
              </p>
            ) : suggestion ? (
              <div className="animate-fade-up mt-2 rounded-xl bg-white p-3 text-[13px] leading-relaxed text-gray-800">
                {suggestion}
              </div>
            ) : (
              <p className="mt-2 text-[13px] text-blue-500">
                넓은 요청을 15분에 끝낼 수 있는 구체적인 활동으로 바꿔드려요.
              </p>
            )}
          </div>
        </section>

        <section>
          <label className="text-[15px] font-bold">분야</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => {
                  setCategory(c.key)
                  setSuggestion(null)
                }}
                className={`chip border transition ${
                  category === c.key
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="text-[15px] font-bold">희망 시간</label>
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
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[14px] font-semibold transition ${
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
                {r === 0 ? '무료' : `${(r / 1000).toLocaleString()},000P`}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-400">
            보상은 세션 확정 시 보류되고, 만남 완료 후 상대에게 이전돼요.
          </p>
        </section>

        <section>
          <label className="text-[15px] font-bold">추가 요청 사항 (선택)</label>
          <textarea
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            rows={2}
            maxLength={200}
            placeholder="특별히 봐줬으면 하는 부분이 있으면 적어주세요"
            className="input mt-2 resize-none"
          />
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-white via-white to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto max-w-[430px]">
          <button onClick={submit} disabled={!canSubmit} className="btn-primary">
            매칭 찾기 <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
