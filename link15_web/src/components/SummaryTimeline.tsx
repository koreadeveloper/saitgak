import type { SessionSummary } from '../lib/types'

const labels = { discussion: '논의', feedback: '피드백', agreement: '합의' }

export default function SummaryTimeline({ summary }: { summary: SessionSummary }) {
  const segments = summary.timeline?.length ? summary.timeline : [
    ...summary.points.map((point) => ({ start: point.at, title: '핵심 피드백', overview: point.text, details: [], kind: 'feedback' as const })),
    ...summary.agreements.map((point) => ({ start: point.at, title: '함께 정한 내용', overview: point.text, details: [], kind: 'agreement' as const })),
  ].sort((a, b) => a.start.localeCompare(b.start))
  return <section className="summary-timeline" aria-labelledby="summary-timeline-title">
    <div className="summary-timeline-heading"><h2 id="summary-timeline-title">시간대별 대화 요약</h2><p>시간은 대화 시작 후 경과 시간입니다.</p></div>
    <nav className="summary-time-nav" aria-label="대화 구간 바로가기">{segments.map((segment, index) => <a href={`#summary-segment-${index}`} key={index}>{segment.start}</a>)}</nav>
    <ol className="summary-segments">{segments.map((segment, index) => <li id={`summary-segment-${index}`} key={index} className={`summary-segment is-${segment.kind}`}>
      <div className="summary-segment-time"><span>{segment.start}</span>{'end' in segment && segment.end && <small>– {segment.end}</small>}</div>
      <article className="summary-segment-content"><span className="summary-kind">{labels[segment.kind]}</span><h3>{segment.title}</h3><p>{segment.overview}</p>
        {segment.details.length > 0 && <ul>{segment.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
        {'takeaway' in segment && segment.takeaway && <div className="summary-takeaway"><strong>{segment.kind === 'agreement' ? '합의한 내용' : '기억할 내용'}</strong><p>{segment.takeaway}</p></div>}
      </article>
    </li>)}</ol>
  </section>
}
