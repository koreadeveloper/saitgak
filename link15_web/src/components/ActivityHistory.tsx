import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'
import './ActivityHistory.css'

export default function ActivityHistory() {
  const ensureExample = useApp((state) => state.ensureExampleActivity)
  useEffect(() => { ensureExample() }, [ensureExample])
  const sessions = useApp((state) => state.sessions)
  const toggleReminder = useApp((state) => state.toggleActivityReminder)
  const completed = sessions.filter((session) => session.status === 'done')
    .sort((a, b) => (b.completedAt ?? b.createdAt) - (a.completedAt ?? a.createdAt))
  return <section id="activity-history" className="magazine-section activity-history">
    <div className="magazine-heading"><h2>지난 활동</h2><span>{completed.length}건</span></div>
    {completed.length === 0 && <p>완료된 만남의 요약과 진행 내용이 이곳에 모여요.</p>}
    <div className="activity-history-grid">
      {completed.map((session) => <article key={session.id} className="activity-history-card">
        <div className="activity-history-meta"><span>{categoryLabel(session.category)}</span><span>{session.dateLabel} · {session.time}</span></div>
        <h3><Link to={`/session/${session.id}/record`}>{session.requestText}</Link></h3>
        <p className="activity-history-person">{PEOPLE.find((person) => person.id === session.personId)?.name ?? '캠퍼스 동료'} · {session.spot}</p>
        {session.aiSummary ? <>
          {session.aiSummary.source === 'example' && <small className="activity-example-label">AI 요약 예시</small>}
          <div className="activity-history-excerpt"><strong>대화 요약</strong><p>{session.aiSummary.points.map((point) => point.text).join('\n')}</p></div>
          <div className="activity-history-excerpt"><strong>함께 정한 내용</strong><p>{session.aiSummary.agreements.map((point) => point.text).join('\n')}</p></div>
          <div className="activity-reminders"><strong>다음에 기억할 일</strong>{!session.record?.nextSteps.length && <p>{session.aiSummary.suggestions[0]}</p>}
          {session.record?.nextSteps.map((action, index) => <label key={index} className={action.completed ? 'is-complete' : ''}><input type="checkbox" checked={action.completed ?? false} onChange={() => toggleReminder(session.id, index)} /><span>{action.text}<small>{action.completed ? '완료' : action.due}</small></span></label>)}
          </div>
        </> : session.record ? <><div className="activity-history-excerpt"><strong>직접 작성한 활동 요약</strong><p>{session.record.summary}</p></div><div className="activity-history-excerpt"><strong>진행한 활동</strong><p>{session.record.activities}</p></div></> : <p className="activity-record-empty">저장된 AI 요약이 없어요.{session.recordConsent === false ? ' 녹음 없이 진행한 활동입니다.' : ' 이 활동은 요약 결과가 저장되기 전에 완료됐어요.'}</p>}
        <Link to={`/session/${session.id}/record`} className="activity-record-open">{session.aiSummary ? 'AI 요약 상세보기' : session.record ? '활동 기록 보기' : '활동 직접 기록하기'}</Link>
      </article>)}
    </div>
  </section>
}
