import PageLead from '../components/PageLead'
import {
  ArrowRight,
  CircleHelp,
  Play,
  Sparkles,
  SquareCheckBig,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SubHeader from '../components/SubHeader'
import { AI_REVIEWS } from '../lib/data'
import { useApp } from '../lib/store'

const STEPS = [
  '회고 예시를 불러오고 있어요…',
  '핵심 내용과 합의 예시를 준비하고 있어요…',
  '다음 행동 예시를 준비하고 있어요…',
]
const DUE_OPTIONS = ['오늘까지', '이번 주까지', '다음 세션 전까지', '기한 없음']

export default function Retrospective() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const saveActivityRecord = useApp((s) => s.saveActivityRecord)
  const finishSession = useApp((s) => s.finishSession)

  const [step, setStep] = useState(0)
  const [ready, setReady] = useState(false)
  const [checked, setChecked] = useState<number[]>(() => session?.record ? (session.aiSummary ?? AI_REVIEWS[session.category]).suggestions.flatMap((text, index) => session.record?.nextSteps.some((action) => action.text === text) ? [index] : []) : [0])
  const [due, setDue] = useState(session?.record?.nextSteps[0]?.due ?? DUE_OPTIONS[1])

  useEffect(() => {
    const timers = STEPS.map((_, i) =>
      setTimeout(() => setStep(i + 1), (i + 1) * 900),
    )
    const done = setTimeout(() => setReady(true), 3000)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
    }
  }, [])

  if (!session) return <main className="p-8"><h1>세션을 찾을 수 없습니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약 확인</button></main>
  const review = session.aiSummary ?? AI_REVIEWS[session.category]

  if (!ready) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-none bg-neutral-900">
          <Sparkles size={30} className="animate-pulse text-white" />
        </div>
        <h1 className="mt-6 text-xl font-extrabold">회고 예시를 준비하고 있어요</h1>
        <p className="animate-fade-up mt-3 text-[14px] text-gray-500" key={step}>
          {STEPS[Math.min(step, STEPS.length - 1)]}
        </p>
      </div>
    )
  }

  const confirm = () => {
    finishSession(session.id)
    saveActivityRecord(session.id, {
      summary: review.points.map((point) => point.text).join('\n'),
      activities: review.agreements.map((agreement) => agreement.text).join('\n'),
      nextSteps: checked.map((i) => ({ text: review.suggestions[i], due, completed: session.record?.nextSteps.find((action) => action.text === review.suggestions[i])?.completed ?? false })),
      source: 'example',
    })
    nav(`/session/${session.id}/record`, { replace: true })
  }

  return (
    <div className="flex min-h-dvh flex-col bg-gray-50/50">
      <SubHeader title="오늘의 회고" />

      <main className="flex-1 px-5 pb-6">
        <PageLead label="04 / SESSION NOTES" title="대화를 다음 행동으로">아래 내용은 데모 예시예요. 필요한 다음 행동을 골라 저장할 수 있어요.</PageLead>
        <div className="flex items-center gap-2">
          <h1 className="text-[22px] font-extrabold tracking-tight">
            오늘의 회고
          </h1>
          <span className="chip bg-amber-100 text-[11px] font-bold text-amber-700">
            데모 예시
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          아래 시간은 예시 대화의 구간 표시예요.
        </p>

        <section className="card animate-fade-up mt-5 p-5">
          <h2 className="text-[15px] font-bold">대화에서 나온 내용</h2>
          <ul className="mt-3 space-y-3">
            {review.points.map((p) => (
              <li key={p.at} className="text-[14px] leading-relaxed text-gray-700">
                {p.text}
                <button className="chip ml-2 bg-blue-50 px-2 py-0.5 align-middle text-[11px] font-bold text-blue-600">
                  <Play size={10} /> 원문 {p.at}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card animate-fade-up mt-4 p-5" style={{ animationDelay: '0.1s' }}>
          <h2 className="flex items-center gap-1.5 text-[15px] font-bold">
            <SquareCheckBig size={17} className="text-emerald-500" /> 실제 합의
          </h2>
          <ul className="mt-3 space-y-2.5">
            {review.agreements.map((a) => (
              <li key={a.at} className="text-[14px] leading-relaxed text-gray-700">
                {a.text}
                <button className="chip ml-2 bg-blue-50 px-2 py-0.5 align-middle text-[11px] font-bold text-blue-600">
                  <Play size={10} /> 원문 {a.at}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card animate-fade-up mt-4 p-5" style={{ animationDelay: '0.2s' }}>
          <h2 className="flex items-center gap-1.5 text-[15px] font-bold">
            <CircleHelp size={17} className="text-gray-400" /> 미해결 질문
          </h2>
          <ul className="mt-3 space-y-2">
            {review.openQuestions.map((q) => (
              <li key={q} className="text-[14px] leading-relaxed text-gray-600">
                · {q}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="animate-fade-up mt-4 border border-stone-200 bg-stone-50 p-5"
          style={{ animationDelay: '0.3s' }}
        >
          <h2 className="flex items-center gap-1.5 text-[15px] font-bold text-blue-700">
            <Sparkles size={17} /> AI의 다음 행동 제안
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            대화에서 합의된 내용이 아닌, AI의 제안이에요. 원하는 것만 선택하세요.
          </p>
          <ul className="mt-3 space-y-2">
            {review.suggestions.map((s, i) => (
              <li key={s}>
                <button
                  onClick={() =>
                    setChecked((c) =>
                      c.includes(i) ? c.filter((x) => x !== i) : [...c, i],
                    )
                  }
                  className={`flex w-full items-start gap-3 rounded-none border p-3.5 text-left text-[14px] leading-relaxed transition ${
                    checked.includes(i)
                      ? 'border-blue-400 bg-white font-medium text-gray-800 shadow-sm'
                      : 'border-transparent bg-white/60 text-gray-500'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-white transition ${
                      checked.includes(i)
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300 bg-white'
                    }`}
                  >
                    {checked.includes(i) && '✓'}
                  </span>
                  {s}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[13px] font-semibold text-blue-700">
              기한은 직접 선택해요
            </span>
            <select
              aria-label="다음 행동 기한"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="ml-auto rounded-none border border-stone-300 bg-white px-3 py-2 text-[13px] font-semibold text-gray-700"
            >
              {DUE_OPTIONS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </section>
      </main>

      <div className="detail-dock">
        <div className="mx-auto max-w-[430px]">
          <button onClick={confirm} className="btn-primary">
            {checked.length > 0
              ? `행동 ${checked.length}개 저장하고 완료`
              : '행동 없이 완료하기'}{' '}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
