import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'

export default function Onboarding() {
  const nav = useNavigate()
  const complete = useApp((s) => s.completeOnboarding)

  const start = () => {
    complete()
    nav('/home')
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[linear-gradient(180deg,#0e54fd_0%,#3271fd_35%,#6c9efd_75%,#7caefc_100%)] text-white">
      <div className="flex items-center justify-between px-6 pt-6">
        <span className="text-xl font-extrabold tracking-tight">Link15</span>
        <span className="text-xs font-medium text-white/60">데모</span>
      </div>

      <div className="px-6 pt-10">
        <h1 className="text-[32px] leading-[1.2] font-extrabold tracking-tight">
          15분의 대화가
          <br />
          내일을 바꿉니다
        </h1>
        <p className="mt-3 text-[15px] font-medium text-blue-100">
          필요한 사람과, 필요한 순간에
        </p>
      </div>

      <div className="relative mt-2 flex-1">
        <img
          src="/images/hero.webp"
          alt="Link15 대화 일러스트"
          className="w-full object-cover [mask-image:linear-gradient(180deg,transparent,black_10%,black_90%,transparent)]"
          draggable={false}
        />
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
