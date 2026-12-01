import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Category } from '../lib/types'
import CategoryFilter from './CategoryFilter'
import './ConnectionStory.css'
import FlowIllustration from './FlowIllustration'
import { REFINED_REQUESTS, categoryLabel } from '../lib/data'

const stories: Record<Category, {
  request: string
  short: string
  title: string
  personId: string
  quote: string
  dialogue: [string, string]

}> = {
  presentation: {
    request: '발표 첫 3분을 듣고, 이해하기 어려운 부분을 짚어주세요.',
    short: '발표 첫 3분 피드백',
    title: '발표 전,\n질문을 남겨요.',
    personId: 'p1',
    quote: '청중의 입장에서 발표 흐름과 전달력을 함께 살펴봐요.',
    dialogue: ['발표의 목적이 언제 드러나는지 봐주세요.', '첫 슬라이드에 핵심 질문을 넣어볼까요?'],
  },
  portfolio: {
    request: '포트폴리오 첫 페이지에서 제 역할과 강점이 잘 드러나는지 봐주세요.',
    short: '포트폴리오 첫 페이지 피드백',
    title: '내 작업에,\n다른 시선이 필요할 때.',
    personId: 'p2',
    quote: '프로젝트의 역할과 기여도가 잘 전달되는지 함께 봐드려요.',
    dialogue: ['프로젝트가 많은데, 무엇부터 보여주면 좋을까요?', '성과가 드러나는 대표 프로젝트를 첫 페이지에 두어볼까요?'],
  },
  language: {
    request: '영어 자기소개를 듣고, 자연스럽게 고칠 표현을 알려주세요.',
    short: '영어 자기소개 연습',
    title: '혼자 외운 문장을,\n대화로 꺼내봐요.',
    personId: 'p3',
    quote: '자기소개와 면접 답변을 자연스럽게 말할 수 있도록 연습해요.',
    dialogue: ['외운 문장처럼 들리지 않게 자기소개를 하고 싶어요.', '경험을 STAR 구조로 정리하고 키워드로 말해볼까요?'],
  },
  study: {
    request: '이 개념을 제가 이해한 방식으로 설명할 테니, 부족한 부분을 짚어주세요.',
    short: '개념 이해와 설명 점검',
    title: '막힌 개념부터,\n함께 풀어봐요.',
    personId: 'p5',
    quote: '어디까지 이해했는지 듣고, 예시와 함께 개념을 정리해요.',
    dialogue: ['정의는 외웠는데, 실제로 어떻게 쓰이는지 모르겠어요.', '실생활 예시 하나를 붙여서 설명해볼까요?'],
  },
  coding: { request: REFINED_REQUESTS.coding, short: '함수 가독성과 예외 처리 검토', title: '막힌 코드,\n함께 읽어봐요.', personId: 'p2', quote: '코드의 의도를 듣고 구현과 예외 처리를 함께 살펴봐요.', dialogue: ['이 함수의 예외 처리를 어떻게 분리하면 좋을까요?', '입력 검증부터 앞부분으로 나누어 볼까요?'] },
  writing: { request: REFINED_REQUESTS.writing, short: '글의 주장과 근거 검토', title: '내 글이,\n잘 전달되는지 확인해요.', personId: 'p1', quote: '독자의 입장에서 주장이 어디서 드러나는지 살펴봐요.', dialogue: ['첫 문단에서 주장이 잘 보이는지 봐주세요.', '핵심 문장을 먼저 두고 근거를 나누어 볼까요?'] },
  interview: { request: REFINED_REQUESTS.interview, short: '자기소개와 예상 질문 연습', title: '면접 전,\n한 번 더 연습해요.', personId: 'p2', quote: '경험과 역할이 구체적으로 들리는지 함께 점검해요.', dialogue: ['제 경험을 직무와 연결해서 말하고 싶어요.', '대표 경험 하나로 상황과 행동을 나누어 말해볼까요?'] },
  design: { request: REFINED_REQUESTS.design, short: '화면 구성과 사용 흐름 검토', title: '내 화면에,\n다른 시선을 더해요.', personId: 'p4', quote: '주요 정보와 동작이 먼저 보이는지 살펴봐요.', dialogue: ['처음 본 사람이 버튼을 찾기 쉬울까요?', '주요 버튼과 보조 버튼의 대비를 나누어 볼까요?'] },

}

function makeSteps(category: Category) {
  const story = stories[category]
  const label = categoryLabel(category)
  return [
    { title: story.title, text: '필요한 도움과 가능한 시간·장소를 정해 요청을 작성해요.', label: '도움 요청', path: '/request?cat=' + category, action: '이 분야로 요청하기' },
    { title: '함께 살펴볼\n동료를 찾아요.', text: label + ' 분야의 소개와 후기를 읽고, 내 질문을 함께 봐줄 동료에게 요청을 보내요.', label: '동료 선택', path: '/explore?cat=' + category, action: label + ' 동료 보기' },
    { title: '수락한 요청이\n약속이 됩니다.', text: '상대가 내용을 확인하고 수락하면 예약이 확정돼요. 예약에서 시간과 장소를 확인하세요.', label: '예약 확정', path: '/requests', action: '요청함 보기' },
    { title: '15분 동안,\n대화에 집중해요.', text: '체크인을 마치고 궁금한 내용을 이야기하세요. 녹음은 동의한 경우에만 진행하며, 동의 없이도 만날 수 있어요.', label: '15분 대화', path: '/sessions', action: '내 예약 보기' },
    { title: '대화의 핵심을,\n다음 행동으로.', text: '만남이 끝나면 요약 초안에서 핵심 피드백과 합의한 내용을 확인하고, 실천할 다음 행동을 골라요.', label: 'AI 요약', path: '/request?cat=' + category, action: '내 질문으로 시작하기' },
  ]
}

export default function ConnectionStory() {
  const [category, setCategory] = useState<Category>('presentation')
  const [active, setActive] = useState(0)
  const [replay, setReplay] = useState(0)
  const [visible, setVisible] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)
  const programmaticScroll = useRef(false)
  const [reduced, setReduced] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const steps = makeSteps(category)
  useEffect(() => {
    // Each mobile chapter starts at its title, even after reading a long chapter.
    const stage = root.current?.querySelector<HTMLElement>('.narrative-stage')
    if (stage) stage.scrollTop = 0
  }, [active])
  useEffect(() => {
    const stage = root.current?.querySelector('.narrative-stage')
    if (!stage) return
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting && entries[0].intersectionRatio >= .55), { threshold: [.55] })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    if (media.matches) { root.current?.style.setProperty('--scene-progress', '1'); return }
    if (!visible) return
    let frame = 0
    const start = performance.now()
    function draw(now: number) {
      const progress = Math.min(1, (now - start) / 2100)
      root.current?.style.setProperty('--scene-progress', String(progress))
      if (progress < 1) frame = requestAnimationFrame(draw)
    }
    root.current?.style.setProperty('--scene-progress', '0')
    frame = requestAnimationFrame(draw)
    const timer = autoPlay && active < 4 ? window.setTimeout(() => setActive(value => value + 1), 2600) : undefined
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer) }
  }, [active, category, replay, visible, autoPlay])
  useEffect(() => {
    let frame = 0
    let previousScene = -1
    let previousY = window.scrollY
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      frame = 0
      if (!root.current || media.matches) return
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 78
      const box = root.current.getBoundingClientRect()
      if (window.scrollY < previousY - 2 && !programmaticScroll.current && box.top <= header && box.bottom > header) setAutoPlay(false)
      previousY = window.scrollY
      programmaticScroll.current = false
      const progress = Math.max(0, Math.min(1, (header - box.top) / Math.max(1, box.height - window.innerHeight + header)))
      const scene = Math.min(4, Math.floor(progress * 5))
      if (scene !== previousScene) {
        previousScene = scene
        setActive(scene)
        setReplay(value => value + 1)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])
  function goTo(index: number) {
    setAutoPlay(true)
    programmaticScroll.current = true
    if (root.current && !reduced) {
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 78
      const box = root.current.getBoundingClientRect()
      window.scrollTo({ top: window.scrollY + box.top - header + Math.max(0, box.height - window.innerHeight + header) * ((index + .5) / 5), behavior: 'instant' })
    }
    requestAnimationFrame(() => requestAnimationFrame(() => { programmaticScroll.current = false }))
    setActive(index)
    setReplay(value => value + 1)
  }
  const step = steps[active]
  return <div className={'flow-narrative narrative-chapter click-narrative' + (reduced ? ' is-reduced' : '')} ref={root} data-scene={active}>
    <div className="narrative-stage">
      <div className={'narrative-fields' + (active !== 0 ? ' is-inactive' : '')} aria-hidden={active !== 0} inert={active !== 0}><CategoryFilter moreAfter={4} includeAll={false} value={category} onChange={value => setCategory(value ?? 'presentation')} /></div>
      <div className="narrative-layout">
        <div className="narrative-copy">
          <h2>도움 요청부터<br/><em>AI 요약까지.</em></h2>
          <p>같은 캠퍼스의 동료와 질문을 나누고,<br/>대화의 핵심을 다음 행동으로 이어가세요.</p>
          <small className="narrative-availability">이용 과정 예시 · AI 요약은 준비 중이에요.</small><div className="narrative-step-cards" aria-label="이용 과정">
            {[{title:'도움 요청',text:'질문과 시간·장소를 정해요.',index:0},{title:'동료와 만남',text:'동료를 선택하고 15분간 이야기해요.',index:1},{title:'AI 요약',text:'피드백과 다음 행동을 확인해요.',index:4}].map((item,index) => <button key={item.title} type="button" aria-pressed={(active === 0 ? 0 : active === 4 ? 2 : 1) === index} onClick={() => goTo(item.index)}><strong>{item.title}</strong><span>{item.text}</span></button>)}
          </div>
          <Link to={step.path} className={active === 0 ? 'help-request-action' : undefined}>{step.action}</Link>
        </div>
        <div className="narrative-visual">
          {!reduced && <button className="narrative-playback" type="button" onClick={() => { setAutoPlay(value => !value); if (active === 4 && !autoPlay) goTo(0) }} aria-label={autoPlay ? '이용 과정 자동 재생 일시 정지' : '이용 과정 자동 재생'}>{autoPlay ? <Pause size={13} aria-hidden="true"/> : <Play size={13} aria-hidden="true"/>}<span>{autoPlay ? '일시 정지' : '자동 재생'}</span></button>}
          <nav className={'meeting-substeps' + (active > 0 && active < 4 ? ' is-visible' : '')} aria-label="동료와 만남 세부 과정" aria-hidden={active === 0 || active === 4}>
            {['동료 선택', '예약 확정', '15분 대화'].map((label, index) => <button type="button" key={label} tabIndex={active > 0 && active < 4 ? 0 : -1} aria-current={active === index + 1 ? 'step' : undefined} onClick={() => goTo(index + 1)}><span>{label}</span><i aria-hidden="true" className={active > index + 1 ? 'is-complete' : ''}/></button>)}
          </nav>
          <FlowIllustration active={active} category={category} story={stories[category]} onStep={goTo} />
        </div>
      </div>
    </div>
  </div>
}
