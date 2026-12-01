import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PeopleTile from '../components/PeopleTile'
import SubHeader from '../components/SubHeader'
import { categoryLabel, PEOPLE } from '../lib/data'
import { editions } from '../lib/editions'

export default function Edition() {
  const { category } = useParams()
  const edition = editions.find((item) => item.category === category)
  if (!edition) return <Navigate to="/home" replace />
  const people = PEOPLE.filter((person) => person.categories.includes(edition.category))

  return (
    <>
      <SubHeader title="분야별 도움" />
      <main>
        <div className="edition-art edition-cover" data-tone={edition.tone}>
          {edition.category === 'presentation' && <img src="/images/campus-editorial.webp" alt="" />}
          
          <span>{categoryLabel(edition.category)}</span>
        </div>
        <section className="magazine-section edition-intro">
          <h2>{edition.title}</h2>
          <p>{edition.intro}</p>
          <blockquote>{edition.prompt}</blockquote>
          <Link className="btn-primary help-request-action" to={'/request?cat=' + edition.category}>이 분야로 도움 요청하기 <ArrowRight size={18} /></Link>
        </section>
        <section className="magazine-section">
          <div className="magazine-heading"><h2>함께할 사람들</h2><Link to={'/explore?cat=' + edition.category}>전체 <ArrowRight size={16} /></Link></div>
          <div className="people-grid">{people.map((person) => <PeopleTile key={person.id} person={person} />)}</div>
        </section>
      </main>
    </>
  )
}
