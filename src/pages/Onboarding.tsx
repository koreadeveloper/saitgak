import { ArrowRight, MessageCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { useApp } from '../lib/store'

export default function Onboarding() {
  const nav = useNavigate()
  const complete = useApp((s) => s.completeOnboarding)

  const start = () => {
    complete()
    nav('/home')
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-blue-600 via-blue-600 to-blue-500 text-white">
      <div className="flex items-center justify-between px-6 pt-6">
        <span className="text-xl font-extrabold tracking-tight">Link15</span>
        <span className="text-xs font-medium text-white/60">데모</span>
      </div>

      <div className="px-6 pt-12">
        <p className="text-[15px] font-medium text-blue-100">
          필요한 사람과, 필요한 순간에
        </p>
        <h1 className="mt-3 text-[38px] leading-[1.15] font-extrabold tracking-tight">
          15분의 대화가
          <br />
          내일을 바꿉니다
        </h1>
      </div>

      <div className="relative mt-8 flex-1 px-6">
        <div className="animate-float absolute top-0 left-8">
          <div className="flex items-start gap-2">
            <Avatar name="김" gradient={['#fbbf24', '#f97316']} size={72} />
            <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[13px] font-semibold text-gray-800 shadow-lg">
              발표 피드백
              <br />
              가능할까요?
            </div>
          </div>
        </div>
        <div
          className="animate-float absolute top-36 right-4"
          style={{ animationDelay: '1.2s' }}
        >
          <div className="flex items-start gap-2">
            <div className="rounded-2xl rounded-br-sm bg-teal-200 px-4 py-3 text-[13px] font-semibold text-gray-800 shadow-lg">
              좋아요!
              <br />
              언제 만날까요?
            </div>
            <Avatar name="이" gradient={['#34d399', '#0d9488']} size={72} />
          </div>
        </div>
        <div
          className="animate-float absolute top-64 left-16 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"
          style={{ animationDelay: '2s' }}
        >
          <MessageCircle size={16} />
          <span className="text-xs font-semibold">Link Spot에서 만나요</span>
        </div>
      </div>

      <div className="pb-safe px-6 pb-8">
        <button
          onClick={start}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 py-4 text-base font-bold text-white shadow-xl transition active:scale-[0.98]"
        >
          지금 매칭 시작하기 <ArrowRight size={18} />
        </button>
        <p className="mt-4 text-center text-xs text-white/60">
          연결 → 몰입 → 회고 → 실행
        </p>
      </div>
    </div>
  )
}
