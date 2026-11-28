import { ArrowUpRight, Heart } from 'lucide-react'
import {useState} from 'react'
import {accountApi} from '../lib/account'
import { useApp } from '../lib/store'
import { Link, useParams } from 'react-router-dom'
import { profilePhoto } from '../lib/profileImages'
import Avatar from '../components/Avatar'
import SubHeader from '../components/SubHeader'
import { Stars } from '../components/Stars'
import { useAccount } from '../lib/account'
import { categoryLabel, PEOPLE as EXAMPLES } from '../lib/data'

export default function PersonProfile() {
  const { id } = useParams()
  const [blockMessage,setBlockMessage]=useState('')
  const account=useAccount(s=>s.user),directory=useAccount(s=>s.directory)
  const PEOPLE=[...directory,...EXAMPLES]
  const liked = useApp((state) => id !== undefined && state.savedPeople.includes(id))
  const toggleSaved = useApp((state) => state.toggleSavedPerson)
  const person = PEOPLE.find((p) => p.id === id)
  if (!person) return <><SubHeader title="프로필" /><p className="p-5">프로필을 찾을 수 없어요.</p></>

  const related = PEOPLE.filter((candidate) => candidate.id !== person.id && candidate.categories.some((category) => person.categories.includes(category))).slice(0, 4)

  return (
    <div className="detail-page flex min-h-dvh flex-col">
      <SubHeader title="프로필" />
      <main className="profile-editorial flex-1">
        <div className="social-profile-cover" data-tone={person.categories[0]}>


          <div className="social-cover-message">{person.tags[0]}<br /><span>같이 나눠요.</span></div>
        </div>
        <div className="social-profile-identity">
          <Avatar src={person.photoUrl ?? (person.isExample === false ? '' : profilePhoto(person.id))} name={person.name} gradient={person.gradient} size={110} />
          <h2>{person.name}</h2>
          <p>{person.major} · {person.year}</p>
          <div className="social-profile-tags">{person.categories.map((category) => <span key={category}>{categoryLabel(category)}</span>)}</div>
          <p className="social-status-message">{person.bio}</p>{account&&person.isExample===false&&account.id!==person.id&&<div><button className="account-text-button" onClick={()=>void accountApi('/blocks','POST',{userId:person.id}).then(()=>setBlockMessage('이용자를 차단했습니다. 새 요청과 수락을 막습니다.')).catch(e=>setBlockMessage(e.message))}>이용자 차단</button><p role="status">{blockMessage}</p></div>}
          <div className="social-profile-stats">
            <a href="#profile-reviews"><strong>{person.rating.toFixed(1)}</strong><span>평균 평점</span></a>
            <a href="#profile-reviews"><strong>{person.reviewCount}</strong><span>받은 후기</span></a>
            <div><strong>{person.sessions}</strong><span>함께한 세션</span></div>
          </div>
          {person.isExample !== false && <p className="sample-photo-note">샘플 프로필 · 실제 이용자에게 요청을 전송할 수 없습니다.</p>}
          {person.availability && <p>가능 시간: {person.availability}</p>}
        </div>
        <section className="detail-section" id="profile-about">
          <h3>소개</h3><p>{person.bio}</p>
        </section>
        <section className="detail-section" id="profile-expertise">
          <h3>이런 도움을 줄 수 있어요</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">{person.tags.map(t => <span key={t} className="detail-tag">#{t}</span>)}</div>
        </section>
        <section className="detail-section" id="profile-reviews">
          <h3>최근 후기</h3>
          {person.reviews.length ? person.reviews.map((r, i) => (
            <div key={i} className="mt-3 border-t border-stone-200 pt-3">
              <div className="flex items-center gap-2"><strong className="text-sm">{r.author}</strong><Stars value={r.rating} size={12} /><span className="ml-auto text-xs text-stone-600">{r.date}</span></div>
              <p className="mt-1">{r.text}</p>
            </div>
          )) : <p>아직 등록된 후기가 없어요.</p>}
        </section>
        {related.length > 0 && (
          <section className="detail-section profile-related">
            <div className="profile-section-heading">
              <h3>같은 분야의 사람들</h3>
              <Link to={'/explore?cat=' + person.categories[0]}>전체 <ArrowUpRight size={15} /></Link>
            </div>
            <div className="profile-rail">
              {related.map((candidate) => (
                <Link key={candidate.id} to={'/person/' + candidate.id}>
                  <div className="profile-rail-tile"><Avatar name={candidate.name} gradient={candidate.gradient} size={52} /></div>
                  <strong>{candidate.name}</strong>
                  <small>{candidate.major}</small>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <div className="detail-dock detail-dock-split">
        <button type="button" className="detail-like" aria-label={liked ? '관심 해제' : '관심 등록'} aria-pressed={liked} onClick={() => toggleSaved(person.id)}>
          <Heart size={23} fill={liked ? 'currentColor' : 'none'} />
        </button>
        {account && person.isExample !== false ? <Link className="btn-primary" to="/explore">승인된 동료 찾기</Link> : account?.id === person.id ? <Link className="btn-primary" to="/me">내 프로필 수정</Link> : <Link className="btn-primary" to={`/match/request/${person.id}`}>15분 요청하기</Link>}
      </div>
    </div>
  )
}
