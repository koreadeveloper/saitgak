import { useEffect, useRef } from 'react'
import ConnectionStory from '../components/ConnectionStory'
import CategoryShelf from '../components/CategoryShelf'
import { Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { developerLoginEnabled, useDeveloper } from '../lib/developer'
import HomePeople from '../components/HomePeople'
import { useRequestCatalog } from '../components/RequestCatalogProvider'
import './Landing.css'

export default function Landing() {
  const { openCatalog } = useRequestCatalog()
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function update() {
      frame = 0
      if (!hero.current) return
      const box = hero.current.getBoundingClientRect()
      const distance = window.innerHeight * 1.25
      const linear = media.matches ? 0 : Math.min(1, Math.max(0, (-box.top) / Math.max(distance, 1)))
      const progress = linear * linear * (3 - 2 * linear)
      hero.current.style.setProperty('--hero-progress', String(progress))
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    media.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', schedule)
    }
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.home-refined .landing-people, .home-refined .web-faq')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-in-view', entry.isIntersecting))
    }, { threshold: .08 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const tracks = Array.from(document.querySelectorAll<HTMLElement>('.home-discovery-track'))
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      frame = 0
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 78
      tracks.forEach(track => {
        const content = track.firstElementChild
        const fits = !!content && content.getBoundingClientRect().height <= window.innerHeight - header + 2
        track.style.setProperty('--discovery-top', header + 'px')
        track.classList.toggle('can-hold', fits && !media.matches)
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    tracks.forEach(track => { if (track.firstElementChild) observer.observe(track.firstElementChild) })
    window.addEventListener('resize', schedule)
    media.addEventListener('change', schedule)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', schedule)
    }
  }, [])

  const active = useDeveloper((state) => developerLoginEnabled && state.active)
  const sessions = useApp((state) => state.sessions)
  const requests = useApp((state) => state.requests)
  const upcoming = sessions.filter((session) => session.status === 'confirmed' || session.status === 'in-progress')
  const waiting = requests.filter((request) => request.status === 'pending').length

  return (
    <div className="sait-web home-refined">
      <a className="web-skip" href="#how">본문으로 이동</a>
      <section className="photo-hero-track" ref={hero} aria-labelledby="journey-title">
        <div className="photo-hero-stage">
          <div className="photo-hero-backdrop">
            <img src="/images/campus-editorial.webp" alt="창가에서 함께 자료를 살펴보는 두 학생의 예시 이미지" fetchPriority="high" />
          </div>
          <div className="photo-hero-copy">
            <p className="photo-hero-audience">세종대 학생 전용 · 15분 도움 연결</p>
            <h1 id="journey-title">필요한 도움을,<br /><em>같은 캠퍼스에서.</em></h1>
            <p>궁금한 것을 나누고, 서로의 경험을 빌려보세요.</p>
            <div className="photo-hero-actions"><button type="button" className="web-pill" aria-haspopup="dialog" aria-controls="category-catalog" onClick={() => openCatalog()}>도움 요청</button><Link to="/explore">동료 먼저 둘러보기</Link></div>
          </div>
          <div className="photo-hero-scroll-hint" aria-hidden="true"><span/></div>
        </div>
      </section>

      {active && (upcoming.length > 0 || waiting > 0) && <aside className="home-current" aria-label="진행 중인 연결">
        <span>진행 중인 연결</span>
        {upcoming.length > 0 && <Link to="/sessions">예정된 만남 <strong>{upcoming.length}</strong></Link>}
        {waiting > 0 && <Link to="/requests">수락 대기 <strong>{waiting}</strong></Link>}
      </aside>}



      
      <div className="home-discovery-track home-fields-track"><CategoryShelf /></div>
      <div className="home-discovery-track">
      <HomePeople />
      </div>
      <section id="how" className="page-story-container">
        <ConnectionStory />
      </section>




      <section id="faq" className="web-faq web-section">
        <div><h2>자주 묻는 질문</h2></div>
        <div>{[
          ['녹음 동의 없이도 이용할 수 있나요?', '네. 체크인 단계에서 녹음 없이 진행을 선택할 수 있습니다.'],
          ['저장한 동료는 어디서 확인하나요?', '상단 계정 메뉴에서 저장한 동료를 선택하세요.'],
          ['포인트는 어떻게 사용하나요?', '도움 활동에 사용하는 포인트입니다. 정식 오픈 전에 적립·사용 기준을 안내합니다.'],
        ].map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>
    </div>
  )
}
