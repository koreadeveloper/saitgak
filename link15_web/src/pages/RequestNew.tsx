import RequestSchedule, { RequestPlace } from '../components/RequestSchedule'
import { dateFromDraft, requestDateLabel, validSpot } from '../lib/scheduling'
import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import CategoryFilter from '../components/CategoryFilter'
import PageLead from '../components/PageLead'
import SubHeader from '../components/SubHeader'
import {
  CATEGORIES,
  categoryLabel,
  LINK_SPOTS,
  REFINED_REQUESTS,
  REWARD_OPTIONS,
} from '../lib/data'
import { useApp } from '../lib/store'
import type { Category } from '../lib/types'

export default function RequestNew() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const setPending = useApp((s) => s.setPendingRequest)
  const points = useApp((s) => s.points)
  const pending = useApp((s) => s.pendingRequest)
  const previous = params.get('edit') === '1' ? pending : null
  const requestedCategory = CATEGORIES.find((c) => c.key === params.get('cat'))?.key

  const [raw, setRaw] = useState(previous?.raw.split('\n추가: ')[0] ?? '')
  const [category, setCategory] = useState<Category>(
    previous?.category ?? requestedCategory ?? 'presentation',
  )
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)
  const [date, setDate] = useState(() => dateFromDraft(previous?.dateISO, previous?.dateLabel))
  const [time, setTime] = useState(previous?.time ?? '오후 3:00')
  const [spot, setSpot] = useState(previous?.spot ?? LINK_SPOTS[0])
  const [reward, setReward] = useState(previous?.reward ?? (points >= 5000 ? 5000 : 0))
  const [extra, setExtra] = useState(previous?.raw.split('\n추가: ').slice(1).join('\n추가: ') ?? '')

  const text = suggestion ?? raw
  const canSubmit = text.trim().length > 0 && reward <= points && !!date && validSpot(spot)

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
      dateLabel: requestDateLabel(date),
      dateISO: date,
      time,
      spot,
      reward,
    })
    nav('/match')
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="도움 요청하기" />

      <main className="flex-1 space-y-6 px-5 pb-6">
        <div className="request-category-tabs"><CategoryFilter moreAfter={4} includeAll={false} onCatalogSelect={(value) => { setCategory(value); setSuggestion(null) }} value={category} onChange={(value) => { setCategory(value ?? 'presentation'); setSuggestion(null) }} /></div>
        <PageLead label="01 / REQUEST" title={categoryLabel(category) + ' 도움 요청'}>선택한 분야의 동료에게 보낼 내용을 작성하고, 시간과 장소를 정하세요.</PageLead>

        <section>
          <label htmlFor="request-text" className="text-[15px] font-bold">어떤 도움이 필요한가요?</label>
          <textarea
            id="request-text"
            value={text}
            onChange={(e) => {
              setRaw(e.target.value)
              setSuggestion(null)
            }}
            rows={3}
            maxLength={300}
            placeholder={'예: ' + REFINED_REQUESTS[category]}
            className="input mt-2 resize-none"
          />
          <div className="mt-1 text-right text-xs text-gray-400">
            {text.length}/300
          </div>

          <div className="mt-2 border-l-2 border-blue-200 bg-blue-50/80 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[13px] font-bold text-blue-700">
                <Sparkles size={15} /> 요청 작성 예시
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
                {suggestion ? '예시 다시 보기' : '예시 불러오기'}
              </button>
            </div>
            {generating ? (
              <p className="mt-2 text-[13px] text-blue-500">
                분야별 예시를 불러오는 중이에요.
              </p>
            ) : suggestion ? (
              <div className="animate-fade-up mt-2 rounded-xl bg-white p-3 text-[13px] leading-relaxed text-gray-800">
                {suggestion}
              </div>
            ) : (
              <p className="mt-2 text-[13px] text-blue-500">
                분야별 예시를 불러와 내 요청에 맞게 수정할 수 있어요.
              </p>
            )}
          </div>
        </section>


        <RequestSchedule date={date} time={time} onDate={setDate} onTime={setTime}/>
        <RequestPlace value={spot} onChange={setSpot}/>

        <section>
          <div className="flex items-center justify-between">
            <label className="text-[15px] font-bold">활동 포인트</label>
            <span className="text-xs text-gray-400">
              잔액 {points.toLocaleString()}P
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {REWARD_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setReward(r)}
                aria-pressed={reward === r}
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
          <label htmlFor="request-extra" className="text-[15px] font-bold">추가 요청 사항 (선택)</label>
          <textarea
            id="request-extra"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            rows={2}
            maxLength={200}
            placeholder="특별히 봐줬으면 하는 부분이 있으면 적어주세요"
            className="input mt-2 resize-none"
          />
        </section>
      </main>

      <div className="detail-dock">
        <div className="mx-auto max-w-[430px]">
          <p className="request-next-hint" aria-live="polite">{!text.trim() ? '필요한 도움을 한 문장으로 적어주세요.' : reward > points ? '포인트가 부족해요. 무료 요청도 선택할 수 있어요.' : '다음 단계에서 함께할 동료를 선택합니다.'}</p>
          <button onClick={submit} disabled={!canSubmit} className="btn-primary">
            함께할 동료 보기 <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
