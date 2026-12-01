import RequestSchedule, { RequestPlace } from '../components/RequestSchedule'
import { dateFromDraft, requestDateLabel, validSpot } from '../lib/scheduling'
import PageLead from '../components/PageLead'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import SubHeader from '../components/SubHeader'
import { Stars } from '../components/Stars'
import {
  categoryLabel,
  LINK_SPOTS,
  REWARD_OPTIONS,
  REFINED_REQUESTS,
} from '../lib/data'
import { useApp } from '../lib/store'
import { usePeople } from '../lib/people'
import { useAccount } from '../lib/account'
import type { Category } from '../lib/types'

export default function MatchRequest() {
  const { personId } = useParams()
  const PEOPLE=usePeople()
  const account=useAccount(s=>s.user),sendShared=useAccount(s=>s.send)
  const nav = useNavigate()
  const person = PEOPLE.find((p) => p.id === personId)
  const pending = useApp((s) => s.pendingRequest)
  const setPending = useApp((s) => s.setPendingRequest)
  const submitRequest = useApp((s) => s.submitRequest)
  const points = useApp((s) => s.points)

  const draft = pending && person?.categories.includes(pending.category) ? pending : null
  const [date, setDate] = useState(() => dateFromDraft(draft?.dateISO,draft?.dateLabel))
  const [time, setTime] = useState(draft?.time ?? '오후 3:00')
  const [spot, setSpot] = useState(draft?.spot ?? LINK_SPOTS[0])
  const [reward, setReward] = useState(draft?.reward ?? (points >= 5000 ? 5000 : 0))
  const [message, setMessage] = useState('')
  const [requestText] = useState(() => draft?.raw ?? REFINED_REQUESTS[person?.categories[0] ?? 'presentation'])
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  if (!person) return <><SubHeader title="매칭 요청" /><p className="p-5">프로필을 찾을 수 없어요.</p></>
  const category: Category = draft?.category ?? person.categories[0]
  const canSend = reward <= points && !!date && validSpot(spot)

  const send = async () => {
    if (sending || !canSend) return
    setPending({
      raw: requestText + (message.trim() ? `\n${message.trim()}` : ''),
      category,
      dateLabel: requestDateLabel(date),
      dateISO: date,
      time,
      spot,
      reward,
    })
    setSending(true)
    if(account){
      try{await sendShared(person.id,useApp.getState().pendingRequest!);nav('/requests?tab=sent',{replace:true})}catch(e){setError((e as Error).message);setSending(false)}
      return
    }
    const id = submitRequest(person.id)
    if (id) nav('/requests', { replace: true })
    else { setError('요청을 보내지 못했어요. 잔액과 요청 내용을 확인해 주세요.'); setSending(false) }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="매칭 요청하기" />

      <main className="flex-1 space-y-6 px-5 pb-6">
        <PageLead label="02 / SEND REQUEST" title="만남 조건 확인">상대가 수락하면 일정이 확정돼요.</PageLead>
        <div className="card flex items-center gap-3 p-4">
          <Avatar
            name={person.name}
            src={person.photoUrl ?? (person.isExample === false ? '' : undefined)}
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

        <div className="border-l-2 border-blue-200 bg-blue-50/80 p-4">
          <div className="text-xs font-bold text-blue-700">요청 내용</div>
          <p className="mt-1 text-[14px] leading-relaxed text-gray-800">
            {requestText}
          </p>
        </div>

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

      {error && <p role="alert" className="p-4 text-red-700">{error}</p>}
      <div className="detail-dock">
        <div className="mx-auto max-w-[430px]">
          <button onClick={send} disabled={!canSend || sending} className="btn-primary help-request-action">
            {sending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/40 border-t-current" />
                요청 전송 중…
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
