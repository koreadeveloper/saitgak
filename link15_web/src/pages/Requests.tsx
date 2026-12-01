import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../lib/store'
import { useDeveloper } from '../lib/developer'
import { PEOPLE } from '../lib/data'

export default function Requests() {
  const requests = useApp((state) => state.requests)
  const accept = useApp((state) => state.acceptRequest)
  const reject = useApp((state) => state.rejectRequest)
  const recipient = useDeveloper((state) => state.recipient)
  const navigate = useNavigate()
  const [error, setError] = useState('')
  return (
    <main className="web-workspace">
      <header className="workspace-page-title"><h1>{recipient ? '받은 요청' : '보낸 요청'}</h1><p>{recipient ? '함께할 시간과 내용을 확인하고 답해주세요.' : '새로운 연결을 기다리는 중이에요.'}</p></header>
      {error && <p role="alert" className="workspace-empty">{error}</p>}
      {!requests.length && <section className="workspace-empty"><h2>아직 요청이 없어요.</h2><Link className="web-pill mt-4 help-request-action" to="/request">도움 요청하기</Link></section>}
      <div className="request-web-grid">{requests.map((request) => (
        <article className="request-web-card" key={request.id}>
          <small>{request.status === 'pending' ? '수락 대기' : request.status === 'accepted' ? '수락됨' : '거절됨'}</small>
          <h2>{recipient ? '김민준님의 도움 요청' : PEOPLE.find((person) => person.id === request.personId)?.name + '님에게'}</h2>
          <p className="whitespace-pre-line">{request.draft.raw}</p>
          <dl><div><dt>시간</dt><dd>{request.draft.dateLabel} {request.draft.time}</dd></div><div><dt>장소</dt><dd>{request.draft.spot}</dd></div><div><dt>활동 포인트</dt><dd>{request.draft.reward.toLocaleString()}P</dd></div></dl>
          {request.status === 'pending' && recipient && <div className="flex flex-wrap gap-3"><button className="web-pill" onClick={() => {
            const id = accept(request.id)
            if (id) navigate('/match/confirmed/' + id)
            else setError('현재 요청을 수락할 수 없습니다. 요청자의 잔액을 확인해 주세요.')
          }}>수락하기</button><button className="web-pill request-reject" onClick={() => reject(request.id)}>거절하기</button></div>}
          {request.status === 'pending' && !recipient && <p className="request-waiting">상대가 수락하면 예약이 확정됩니다.</p>}
          {request.sessionId && <Link className="web-pill" to={'/match/confirmed/' + request.sessionId}>예약 확인</Link>}
        </article>
      ))}</div>
    </main>
  )
}
