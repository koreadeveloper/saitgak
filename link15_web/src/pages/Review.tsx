import PageLead from '../components/PageLead'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { StarInput } from '../components/Stars'
import SubHeader from '../components/SubHeader'
import { PEOPLE, REVIEW_CHIPS } from '../lib/data'
import { useApp } from '../lib/store'

export default function Review() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const saveReview = useApp((s) => s.saveReview)
  const finishSession = useApp((s) => s.finishSession)
  const person = PEOPLE.find((p) => p.id === session?.personId)

  const [rating, setRating] = useState(5)
  const [chips, setChips] = useState<string[]>(['친절해요'])
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  if (!session || !person) return <main className="p-8"><h1 className="text-xl font-bold">세션을 찾을 수 없습니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약으로 돌아가기</button></main>

  const submit = () => {
    if (session.status !== 'in-progress' && session.status !== 'done') return
    if (session.status !== 'done') finishSession(session.id, rating)
    saveReview({ sessionId: session.id, rating, text: text.trim(), chips })
    setDone(true)
    setTimeout(() => nav('/home', { replace: true }), 1600)
  }

  if (done) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-8 text-center">
        <div className="animate-pop-in flex h-16 w-16 items-center justify-center rounded-none bg-neutral-900">
          <Check size={32} className="text-white" strokeWidth={3} />
        </div>
        <h1 className="mt-5 text-xl font-extrabold">리뷰를 남겼어요</h1>
        <p className="mt-2 text-[14px] text-gray-500">
          {session.reward > 0
            ? `보류된 ${session.reward.toLocaleString()}P가 상대에게 이전되었어요.`
            : '오늘도 좋은 연결이었어요!'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="리뷰 남기기" />

      <main className="flex-1 px-5 pb-6">
        <PageLead label="05 / REVIEW" title="이번 만남은 어땠나요?">다음 만남에 도움이 될 후기를 남겨주세요.</PageLead>
        <div className="mt-4 flex flex-col items-center border-b border-stone-200 pb-5">
          <Avatar
            name={person.name}
            gradient={person.gradient}
            size={72}
          />
          <h1 className="mt-4 text-xl font-extrabold">
            {person.name}님과의 매칭이 끝났나요?
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            소중한 피드백을 남겨주세요!
          </p>
        </div>

        <div className="mt-6">
          <StarInput value={rating} onChange={setRating} />
          <p className="mt-2 text-center text-[13px] font-semibold text-gray-500">
            어떤 점이 좋았나요?
          </p>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {REVIEW_CHIPS.map((c) => (
            <button
              key={c}
              onClick={() =>
                setChips((x) =>
                  x.includes(c) ? x.filter((y) => y !== c) : [...x, c],
                )
              }
              className={`chip border transition ${
                chips.includes(c)
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-200 bg-white text-gray-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <textarea
          aria-label="후기 내용 (선택)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          maxLength={200}
          placeholder="구체적인 후기는 다음 참여자에게 큰 도움이 돼요 (선택)"
          className="input mt-5 resize-none"
        />
      </main>

      <div className="detail-dock">
        <div className="mx-auto max-w-[430px]">
          <button onClick={submit} className="btn-primary">
            리뷰 제출하기
          </button>
          <button
            onClick={() => nav('/home')}
            className="w-full py-3 text-sm font-semibold text-stone-200"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  )
}
