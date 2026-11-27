import { useState } from 'react'
import { useApp } from '../lib/store'

export default function ManualActivityNotes({ sessionId }: { sessionId: string }) {
  const session = useApp((state) => state.sessions.find((item) => item.id === sessionId))!
  const save = useApp((state) => state.saveActivityRecord)
  const [editing, setEditing] = useState(!session.record)
  const [summary, setSummary] = useState(session.record?.summary ?? '')
  const [activities, setActivities] = useState(session.record?.activities ?? '')
  const [next, setNext] = useState(session.record?.nextSteps.map((action) => action.text).join('\n') ?? '')
  const [saved, setSaved] = useState(false)
  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!summary.trim() || !activities.trim()) return
    save(sessionId, { summary, activities, source: 'manual', nextSteps: next.split('\n').filter((text) => text.trim()).map((text) => ({ text, due: '기한 없음', completed: session.record?.nextSteps.find((action) => action.text === text)?.completed ?? false })) })
    setEditing(false); setSaved(true)
  }
  return <section className="manual-activity-notes">
    <h2>직접 작성한 활동 기록</h2>
    {saved && <p role="status" className="activity-saved">활동 기록을 저장했어요.</p>}
    {editing ? <form onSubmit={submit}>
      <p className="activity-record-context">녹음하지 않아도 만남에서 다룬 내용과 다음 할 일을 남길 수 있어요.</p>
      <label className="activity-field">활동 요약<textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={3} maxLength={3000} required placeholder="이번 만남에서 다룬 핵심 내용을 적어주세요." /></label>
      <label className="activity-field">진행한 활동<textarea value={activities} onChange={(event) => setActivities(event.target.value)} rows={5} maxLength={6000} required placeholder="함께 검토한 자료, 받은 피드백, 연습한 내용을 적어주세요." /></label>
      <label className="activity-field">다음 할 일 · 선택<textarea value={next} onChange={(event) => setNext(event.target.value)} rows={3} maxLength={3000} placeholder="한 줄에 한 가지씩 적어주세요." /></label>
      <div className="activity-record-controls"><button type="submit" className="web-pill primary">기록 저장</button>{session.record && <button type="button" className="web-pill" onClick={() => { setSummary(session.record!.summary); setActivities(session.record!.activities); setNext(session.record!.nextSteps.map((action) => action.text).join('\n')); setEditing(false) }}>취소</button>}</div>
    </form> : <>
      <div className="activity-record-block"><h3>활동 요약</h3><p>{session.record?.summary}</p></div>
      <div className="activity-record-block"><h3>진행한 활동</h3><p>{session.record?.activities}</p></div>
      <button className="web-pill" onClick={() => { setEditing(true); setSaved(false) }}>기록 수정</button>
    </>}
  </section>
}
