import { ArrowDown, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'

const CHAPTERS = [
  { title: '필요한 도움을 남겨요.', label: '요청', detail: '발표 도입부를 봐줄 사람이 필요하다면, 분야와 가능한 시간·장소를 적어요.', example: '발표 피드백 · 오늘 오후 3시' },
  { title: '상대의 수락을 기다려요.', label: '수락', detail: '후보에게 요청을 보내요. 상대가 수락하기 전까지는 예약이 확정되지 않아요.', example: '매칭 요청 전송 · 수락 대기' },
  { title: '캠퍼스에서 15분 만나요.', label: '만남', detail: '확정된 시간과 Link Spot을 확인하고, 만남 장소에서 체크인해요.', example: '예약 확정 · 중앙도서관 2층' },
]

export default function Onboarding() {
  const nav = useNavigate()
  const complete = useApp((s) => s.completeOnboarding)
  const scope = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!scope.current || !('IntersectionObserver' in window)) return
    const chapters = scope.current.querySelectorAll<HTMLElement>('[data-chapter]')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const section = entry.target as HTMLElement
        setActive(Number(section.dataset.chapter))
        section.classList.add('chapter-seen')
      }
    }, { rootMargin: '-20% 0px -25% 0px', threshold: 0.15 })
    chapters.forEach((chapter) => observer.observe(chapter))
    return () => observer.disconnect()
  }, [])

  function start() {
    complete()
    nav('/home')
  }

  return (
    <div className="editorial-guide" ref={scope}>
      <header className="editorial-masthead">
        <span className="editorial-logo">Link<span>15</span></span>
        <button type="button" className="editorial-skip" onClick={start}>건너뛰기 <ArrowRight size={15} /></button>
      </header>
      <section className="editorial-cover guide-cover">
        <img src="/images/campus-editorial.webp" alt="" fetchPriority="high" />
        <div className="editorial-cover-copy">

          <h1>처음 만나는<br />Link15.</h1>
          <p className="editorial-deck">도움 요청이 만남으로 이어지는 세 단계.</p>
        </div>
        <a className="editorial-cover-arrow" href="#chapter-1" aria-label="첫 단계 보기"><ArrowDown size={22} /></a>
      </section>
      <nav className="editorial-guide-nav" aria-label="가이드 단계">
        {CHAPTERS.map((c, i) => <a href={`#chapter-${i + 1}`} key={c.label} aria-current={active === i ? 'step' : undefined}>0{i + 1} {c.label}</a>)}
      </nav>
      {CHAPTERS.map((c, i) => (
        <section className="editorial-chapter" data-chapter={i} key={c.label} id={`chapter-${i + 1}`}>
          <div className="chapter-content">
            <span className="editorial-chapter-number">0{i + 1}</span>
            <h2>{c.title}</h2>
            <p>{c.detail}</p>
            <div className="editorial-example">{c.example}</div>
          </div>
        </section>
      ))}
      <div className="editorial-section"><button type="button" className="btn-primary" onClick={start}>Link15 시작하기 <ArrowRight size={17} /></button></div>
    </div>
  )
}
