import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import ActivityHistory from '../components/ActivityHistory'
import { useApp } from '../lib/store'

export default function MyPage() {
  const navigate = useNavigate()
  const points = useApp((state) => state.points)
  const escrow = useApp((state) => state.escrow)
  const savedCount = useApp((state) => state.savedPeople.length)
  const reset = useApp((state) => state.reset)

  return (
    <main className="magazine-directory">
      <header className="magazine-section account-intro">

        <h1>김민준</h1>
        <span>컴퓨터공학과 · 시연 계정</span>
      </header>
      <section className="magazine-section">
        <div className="magazine-heading"><h2>내 활동</h2></div>
        <Link className="detail-link" to="/requests">보낸 요청과 받은 응답</Link>
        <Link className="detail-link" to="/sessions">예약과 지난 기록 <ArrowRight size={17} /></Link>
        <Link className="detail-link" to="/saved">저장한 사람 {savedCount}명 <ArrowRight size={17} /></Link>
        <Link className="detail-link" to="/notifications">알림 내역 <ArrowRight size={17} /></Link>

      </section>
      <ActivityHistory />
      <section className="magazine-section magazine-guide">
        <div className="magazine-heading"><h2>활동 포인트</h2><Link to="/points">내역 <ArrowRight size={17} /></Link></div>
        <strong className="text-3xl">{points.toLocaleString()}P</strong>
        <p>활동 포인트{escrow > 0 && ' · 보류 ' + escrow.toLocaleString() + 'P'}</p>
      </section>
      <section className="magazine-section">
        <Link className="detail-link" to="/onboarding">이용 가이드 <ArrowRight size={17} /></Link>
        <button type="button" className="mt-5 min-h-11 text-sm text-neutral-600" onClick={() => { reset(); navigate('/home') }}>데모 데이터 초기화</button>
      </section>
    </main>
  )
}
