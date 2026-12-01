import { Pencil } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import PeopleTile from '../components/PeopleTile'
import SubHeader from '../components/SubHeader'
import { categoryLabel } from '../lib/data'
import { useApp } from '../lib/store'
import { usePeople } from '../lib/people'
import { useAccount } from '../lib/account'

export default function MatchResults() {
  const nav = useNavigate()
  const PEOPLE=usePeople()
  const myId=useAccount(s=>s.user?.id)
  const request = useApp((state) => state.pendingRequest)
  const candidates = request ? PEOPLE.filter((person) => person.id !== myId && person.categories.includes(request.category)) : []
  const editPath = request ? '/request?cat=' + request.category + '&edit=1' : '/request'

  return (
    <div>
      <SubHeader title="함께할 동료" onBack={() => nav(editPath)} />
      <main className="match-editorial">
        <header className="workspace-page-title"><h1>{request ? '이 질문, 함께 볼까요?' : '어떤 도움이 필요한가요?'}</h1><p>{request ? '소개와 후기를 살펴보고 요청을 보낼 동료를 선택하세요.' : '질문을 적으면 분야에 맞는 동료를 만나볼 수 있어요.'}</p></header>
        {!request ? <Link className="web-pill help-request-action" to="/request">요청 작성하기</Link> : <>
          <Link className="match-request-summary" to={editPath}><div><small>{categoryLabel(request.category)} · 나의 요청</small><p>{request.raw}</p><span>{request.dateLabel} {request.time} · {request.spot}</span></div><Pencil size={17} /><span className="sr-only">요청 조건 수정</span></Link>
          <p className="match-count">{candidates.length}명의 동료 · 분야 기준으로 찾았어요</p>
          <div className="match-people-grid">{candidates.map((person) => <div key={person.id}><PeopleTile person={person} /><Link className="match-person-action help-request-action" to={'/match/request/' + person.id}>{person.name}님에게 요청하기</Link></div>)}</div>
          {!candidates.length && <div className="workspace-empty"><p>조건에 맞는 동료가 없어요.</p><Link to={editPath}>요청 조건 수정</Link></div>}
        </>}
      </main>
    </div>
  )
}
