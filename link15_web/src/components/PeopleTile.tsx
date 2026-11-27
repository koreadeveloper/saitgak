import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { profilePhoto } from '../lib/profileImages'
import { categoryLabel } from '../lib/data'
import Avatar from './Avatar'
import type { Person } from '../lib/types'

export default function PeopleTile({ person }: { person: Person }) {
  const saved = useApp((state) => state.savedPeople.includes(person.id))
  const toggle = useApp((state) => state.toggleSavedPerson)
  return (
    <article className="people-tile photo-person-card">
      <Link to={'/person/' + person.id}>
        <div className="photo-person-cover" data-tone={person.categories[0]}>
          <span>{categoryLabel(person.categories[0])}</span>

        </div>
        <div className="photo-person-body">
          <Avatar name={person.name} src={person.photoUrl ?? (person.isExample === false ? '' : profilePhoto(person.id))} gradient={person.gradient} size={70} />
          <div className="photo-person-name"><strong>{person.name}</strong><span>{person.reviewCount > 0 ? <><Star size={12} fill="currentColor" />{person.rating.toFixed(1)}</> : '새 동료'}</span></div>
          <small>{person.major} · {person.year}</small>
          <p>{person.bio}</p>
          <div className="photo-person-tags">{person.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
      </Link>
      <button type="button" aria-label={person.name + ' 저장'} aria-pressed={saved} onClick={() => toggle(person.id)}>
        <Heart size={18} strokeWidth={1.7} fill={saved ? 'currentColor' : 'none'} />
      </button>
    </article>
  )
}
