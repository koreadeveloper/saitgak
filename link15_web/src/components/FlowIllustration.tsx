import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import Avatar from './Avatar'
import { AI_REVIEWS, PEOPLE, categoryLabel } from '../lib/data'
import type { Category } from '../lib/types'

type Story = { request: string; short: string; personId: string; quote: string; dialogue: [string, string] }
export default function FlowIllustration({ active, category, story, onStep }: { active: number; category: Category; story: Story; onStep: (step: number) => void }) {
  const person = PEOPLE.find(person => person.id === story.personId)!
  const review = AI_REVIEWS[category]
  const labels = ['질문을 남기고', '함께할 사람을 만나', '약속을 정하고', '15분을 나누면', '다음 행동이 남습니다.']
  return <div className="flow-illustration" data-scene={active}>
    <figure className="flow-illustration-scene" key={active + category} aria-label={labels[active]} aria-live="polite">
      {active === 0 && <div className="flow-question-scene">
        <span className="flow-illustration-eyebrow">{categoryLabel(category)}</span>
        <span className="flow-quote-mark" aria-hidden="true">“</span>
        <blockquote>{story.request}</blockquote>
        <div className="flow-question-underline" aria-hidden="true" />
        <p className="flow-question-context">질문 하나에, 필요한 도움을 담아요.</p>
        <div className="flow-question-meta"><span>15분</span><i aria-hidden="true" /><span>같은 캠퍼스</span></div>
      </div>}
      {active === 1 && <div className="flow-connection-scene">
        <span className="flow-illustration-eyebrow">{story.short}</span>
        <div className="flow-connection-portraits"><div><Avatar name="나" gradient={['#f1eaf8', '#e4d7f0']} size={104} src="/images/people/profile-6.webp" /><strong>도움이 필요한 나</strong></div><div className="flow-connection-thread" aria-hidden="true"><i /><span /><i /></div><div><Avatar name={person.name} gradient={person.gradient} size={104} /><strong>{person.name}</strong></div></div>
        <blockquote>{story.quote}</blockquote>
        <p className="flow-illustration-subtext">내 질문을 함께 살펴볼 동료를 선택해요.</p>
      </div>}
      {active === 2 && <div className="flow-meeting-scene">
        <span className="flow-illustration-eyebrow"><Check size={16} />서로의 약속이 되었습니다.</span>
        <div className="flow-meeting-duration"><strong>15</strong><span>분</span></div>
        <h3>{person.name}님과<br />함께 살펴볼 시간.</h3>
        <div className="flow-meeting-line" aria-hidden="true"><i /><span /><i /></div>
        <div className="flow-meeting-conditions"><span>서로 확인한 시간</span><span>캠퍼스에서 만날 장소</span></div>
      </div>}
      {active === 3 && <div className="flow-dialogue-scene">
        <span className="flow-illustration-eyebrow">{story.short} · 15분의 대화</span>
        <div className="flow-dialogue-entry"><span>나의 질문</span><blockquote>“{story.dialogue[0]}”</blockquote></div>
        <div className="flow-dialogue-entry"><span>{person.name}님의 피드백</span><blockquote>“{story.dialogue[1]}”</blockquote></div>
        <p className="flow-illustration-subtext">혼자 고민하던 질문에, 다른 시선이 더해져요.</p>
      </div>}
      {active === 4 && <div className="flow-recap-scene">
        <span className="flow-illustration-eyebrow">대화에서 남은 것</span>
        <div className="flow-recap-line"><span>핵심 피드백</span><p>{review.points[0].text}</p></div>
        <div className="flow-recap-line"><span>함께 정한 내용</span><p>{review.agreements[0].text}</p></div>
        <div className="flow-recap-line is-action"><span>이제 할 일</span><p>{review.suggestions[0]}</p></div>
        <small>AI 요약 예시 · 실제 음성인식·AI 연동 준비 중</small>
      </div>}
    </figure>
    <div className="flow-illustration-navigation"><span>{labels[active]}</span><div><button type="button" aria-label="이전 이용 단계" disabled={active === 0} onClick={() => onStep(active - 1)}><ChevronLeft size={19} /></button><button type="button" aria-label="다음 이용 단계" disabled={active === 4} onClick={() => onStep(active + 1)}><ChevronRight size={19} /></button></div></div>
  </div>
}
