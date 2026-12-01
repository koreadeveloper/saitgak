import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categoryLabel, PEOPLE } from '../lib/data'
import ActivityHistory from '../components/ActivityHistory'
import { useApp } from '../lib/store'

const statusLabels = {
  confirmed: '예약 확정',
  'in-progress': '진행 중',
  done: '완료',
  cancelled: '취소',
}

export default function Sessions() {
  const sessions = useApp((state) => state.sessions)
  const next = sessions.filter((session) => session.status === 'confirmed' || session.status === 'in-progress')
  const history = sessions.filter((session) => session.status === 'cancelled')

  return (
    <main className="magazine-directory booking-index">
      <header className="magazine-section">
        <h1>예약</h1>
        <nav className="magazine-topics mt-4" aria-label="예약 보기">
          <a href="#upcoming">다가오는 만남 {next.length}</a>
          <a href="#activity-history">지난 활동 {sessions.filter((session) => session.status === 'done').length}</a>
        </nav>
      </header>
      <section id="upcoming" className="magazine-section">
        <div className="magazine-heading"><h2>다가오는 만남</h2></div>
        {next.length === 0 && <p className="py-5 text-sm text-neutral-600">아직 예정된 만남이 없어요.</p>}
        {next.map((session) => (
          <Link key={session.id} className="booking-ticket" to={session.status === 'in-progress' ? '/session/' + session.id + '/live' : '/match/confirmed/' + session.id}>
            <small>{statusLabels[session.status]} · {categoryLabel(session.category)}</small>
            <strong>{PEOPLE.find((person) => person.id === session.personId)?.name ?? '캠퍼스 동료'}님과의 만남</strong>
            <span><CalendarDays size={15} /> {session.dateLabel} {session.time}</span>
            <span><MapPin size={15} /> {session.spot}</span>
            <span className="booking-ticket-action">예약 열기 <ArrowRight size={17} /></span>
          </Link>
        ))}
        <Link to="/request" className="detail-link mt-3 help-request-action">새 도움 요청 <ArrowRight size={16} /></Link>
      </section>
      <ActivityHistory />
      <section id="history" className="magazine-section">
        <div className="magazine-heading"><h2>취소된 예약</h2></div>
        {history.length === 0 && <p className="py-5 text-sm text-neutral-600">취소된 예약이 없어요.</p>}
        {history.map((session) => (
          <Link key={session.id} className="detail-link booking-history" to={'/match/confirmed/' + session.id}>
            <span><strong>{session.requestText}</strong><small>{statusLabels[session.status]} · {session.dateLabel} {session.time}</small></span>
            <ArrowRight size={17} className="shrink-0" />
          </Link>
        ))}
      </section>
    </main>
  )
}
