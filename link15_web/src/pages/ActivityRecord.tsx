import { Link, useParams } from 'react-router-dom'
import { categoryLabel, PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'
import '../components/ActivityHistory.css'
import SummaryTimeline from '../components/SummaryTimeline'
import { exampleTimeline } from '../lib/summaryTimeline'
import ManualActivityNotes from '../components/ManualActivityNotes'

export default function ActivityRecordPage() {
  const { sessionId } = useParams()
  const session = useApp((state) => state.sessions.find((item) => item.id === sessionId))
  const toggleReminder = useApp((state) => state.toggleActivityReminder)
  if (!session || session.status !== 'done') return <main className="magazine-section"><h1>완료된 활동을 찾을 수 없어요.</h1><Link to="/sessions">예약으로 돌아가기</Link></main>
  const summary = session.aiSummary
  const person = PEOPLE.find((item) => item.id === session.personId)
  return <main className="magazine-directory activity-record-page">
    <header className="magazine-section">
      <Link to="/me#activity-history" className="activity-back">지난 활동</Link>
      <p className="activity-record-category">{categoryLabel(session.category)} · 완료</p>
      <h1>지난 활동 요약</h1>
      <h2 className="activity-record-title">{session.requestText}</h2>
      <p className="activity-record-context">{person?.name ?? '캠퍼스 동료'} · {session.dateLabel} {session.time}<br />{session.spot}</p>
    </header>
    <section className="magazine-section activity-record-body">
      {summary ? <>
        {summary.source === 'example' && <p className="activity-example-notice">현재 음성인식·AI 연동 전으로, 회고 화면에서 제공한 예시 결과입니다. 실제 대화를 분석한 결과는 아닙니다.</p>}
        <SummaryTimeline summary={summary.timeline || summary.source !== 'example' ? summary : { ...summary, timeline: exampleTimeline(session.category) }} />
        <div className="activity-record-block"><h2>남은 질문</h2>{summary.openQuestions.length ? <ul>{summary.openQuestions.map((question) => <li key={question}>{question}</li>)}</ul> : <p>남은 질문이 없어요.</p>}</div>
        <div className="activity-record-block"><h2>리마인드</h2>{session.record?.nextSteps.length ? <ul>{session.record.nextSteps.map((action, index) => <li key={index}><label className="activity-detail-reminder"><input type="checkbox" checked={action.completed ?? false} onChange={() => toggleReminder(session.id, index)} /><span>{action.text}<small>{action.completed ? '완료' : action.due}</small></span></label></li>)}</ul> : <p>아직 선택한 다음 행동이 없어요. 아래 AI 제안에서 이어서 할 일을 확인할 수 있어요.</p>}</div>
        <div className="activity-record-block"><h2>AI가 제안한 다음 행동</h2><ul>{summary.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}</ul></div>
        <p className="activity-record-updated">요약 저장 · {new Date(summary.generatedAt).toLocaleString('ko-KR')}</p>
        <div className="activity-record-controls"><Link className="web-pill primary" to={`/session/${session.id}/review`}>리마인드 설정</Link><Link className="web-pill" to={`/session/${session.id}/rating`}>후기 남기기</Link></div>
      </> : <>
        {!session.record && <p className="activity-record-context">{session.recordConsent === false ? '녹음 없이 진행해 AI 요약이 없어요. 아래에 직접 활동을 기록할 수 있어요.' : '저장된 AI 요약이 없어요. 기억나는 내용을 직접 기록할 수 있어요.'}</p>}
        <ManualActivityNotes key={session.id} sessionId={session.id} />
        {session.record?.nextSteps.length ? <div className="activity-record-block mt-6"><h2>리마인드</h2><ul>{session.record.nextSteps.map((action, index) => <li key={index}><label className="activity-detail-reminder"><input type="checkbox" checked={action.completed ?? false} onChange={() => toggleReminder(session.id, index)} /><span>{action.text}<small>{action.completed ? '완료' : action.due}</small></span></label></li>)}</ul></div> : null}
      </>}
      <p className="activity-storage-note">요약과 리마인드는 이 브라우저에 보관됩니다. 브라우저 데이터나 데모 데이터를 초기화하면 삭제돼요.</p>
    </section>
  </main>
}
