import { ArrowRight, Heart } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import SubHeader from '../components/SubHeader'
import { Stars } from '../components/Stars'
import { PEOPLE } from '../lib/data'

export default function PersonProfile() {
  const { id } = useParams()
  const nav = useNavigate()
  const [liked, setLiked] = useState(false)
  const person = PEOPLE.find((p) => p.id === id)

  if (!person) return null

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader
        title=""
        right={
          <button onClick={() => setLiked(!liked)} className="active:scale-90 transition">
            <Heart
              size={22}
              className={liked ? 'text-red-500' : 'text-gray-300'}
              fill={liked ? 'currentColor' : 'none'}
            />
          </button>
        }
      />

      <main className="flex-1 px-5 pb-32">
        <div
          className="relative -mx-5 flex h-44 items-end justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${person.gradient[0]}22, ${person.gradient[1]}33)`,
          }}
        >
          <div className="translate-y-8">
            <Avatar
              name={person.name}
              gradient={person.gradient}
              size={96}
              online={person.online}
            />
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-2">
            {person.online && (
              <span className="chip bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">
                지금 가능
              </span>
            )}
            <h1 className="text-xl font-extrabold">{person.name}</h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {person.major} · {person.year}
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-sm">
            <Stars value={person.rating} size={16} />
            <span className="text-gray-400">({person.reviewCount})</span>
            <span className="text-gray-300">|</span>
            <span className="font-semibold text-gray-600">
              15분 세션 {person.sessions}회
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {person.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-blue-50 px-3 py-1.5 text-[13px] font-medium text-blue-600"
            >
              {t}
            </span>
          ))}
        </div>

        <section className="card mt-6 p-5">
          <h2 className="text-[15px] font-bold">소개</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
            {person.bio}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-[15px] font-bold">
            최근 후기 <span className="text-gray-400">{person.reviews.length}</span>
          </h2>
          <div className="mt-3 space-y-3">
            {person.reviews.map((r, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold">{r.author}</span>
                  <Stars value={r.rating} size={12} />
                  <span className="ml-auto text-xs text-gray-400">{r.date}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-gray-600">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-white via-white to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto max-w-[430px]">
          <button
            onClick={() => nav(`/match/request/${person.id}`)}
            className="btn-primary"
          >
            15분 요청하기 <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
