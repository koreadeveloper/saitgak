import { ArrowUpRight, QrCode } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PageLead from '../components/PageLead'
import SubHeader from '../components/SubHeader'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

export default function MatchConfirmed() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const cancelSession = useApp((s) => s.cancelSession)
  const person = PEOPLE.find((p) => p.id === session?.personId)
  if (!session || !person) return <><SubHeader title="예약 상세" /><p className="p-5">예약을 찾을 수 없어요.</p></>
  const canCheckIn = session.status === 'confirmed' || session.status === 'in-progress'
  const status = { confirmed: '예약 확정', 'in-progress': '진행 중', done: '이용 완료', cancelled: '예약 취소' }[session.status]

  return (
    <div className="detail-page flex min-h-dvh flex-col">
      <SubHeader title="예약 상세" onBack={() => nav('/sessions')} />
      <main className="flex-1 px-5 pb-5">
        <PageLead label="RESERVATION" title={status}>{person.name} · {categoryLabel(session.category)}</PageLead>
        <dl className="detail-facts">
          <div><dt>일시</dt><dd>{session.dateLabel} {session.time}</dd></div>
          <div><dt>장소</dt><dd>{session.spot}</dd></div>
          <div><dt>보상</dt><dd>{session.reward > 0 ? `${session.reward.toLocaleString()}P · 가상 리워드` : '무료 도움'}</dd></div>
        </dl>
        <section className="detail-section px-0">
          <h3>요청 내용</h3><p className="whitespace-pre-line break-words">{session.requestText}</p>
        </section>
        <Link className="detail-link" to="/sessions">전체 일정 보기 <ArrowUpRight size={16} /></Link>
        {session.status === 'confirmed' && <button type="button" className="mt-3 min-h-11 text-sm text-stone-600 underline" onClick={() => { cancelSession(session.id); nav('/sessions') }}>예약 취소하기</button>}
      </main>
      {canCheckIn && <div className="detail-dock"><Link className="btn-primary" to={`/session/${session.id}/${session.status === 'in-progress' ? 'live' : 'checkin'}`}><QrCode size={18} /> {session.status === 'in-progress' ? '세션으로 돌아가기' : 'QR 체크인하기'}</Link></div>}
    </div>
  )
}
