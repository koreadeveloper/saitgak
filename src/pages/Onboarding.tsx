import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'

export default function Onboarding() {
  const nav = useNavigate()
  const complete = useApp((s) => s.completeOnboarding)

  useEffect(() => {
    document.body.classList.add('screen-onboarding')
    return () => document.body.classList.remove('screen-onboarding')
  }, [])

  const start = () => {
    complete()
    nav('/home')
  }

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[linear-gradient(180deg,#0e54fd_0%,#3271fd_35%,#6c9efd_75%,#7caefc_100%)] text-white">
      <div className="flex items-center justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top,0px))]">
        <span className="text-xl font-extrabold tracking-tight">Link15</span>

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

      <div className="relative mt-2">
        <img
          src="/images/hero.webp"
          alt="Link15 대화 일러스트"
          className="w-full object-cover [mask-image:linear-gradient(180deg,transparent,black_10%,black_90%,transparent)]"
          draggable={false}
        />
        <div className="animate-float absolute top-[7%] left-[32%] w-[47%]">
          <div className="relative rotate-[-7deg] rounded-[20px] bg-white px-4 py-3 text-center shadow-xl shadow-blue-900/20">
            <p className="text-[14px] leading-snug font-bold text-[#33415e]">
              발표 피드백
              <br />
              가능할까요?
            </p>
            <span className="absolute -bottom-1.5 left-[16%] h-4 w-4 rotate-45 rounded-[4px] bg-white" />
          </div>
        </div>
        <div className="animate-float absolute top-[57%] left-[11%] w-[46%] [animation-delay:1.4s]">
          <div className="relative rotate-[-5deg] rounded-[20px] bg-[#c9fbe8] px-4 py-3 text-center shadow-xl shadow-blue-900/20">
            <p className="text-[14px] leading-snug font-bold text-[#263343]">
              좋아요!
              <br />
              언제 만날까요?
            </p>
            <span className="absolute right-[16%] -bottom-1.5 h-4 w-4 rotate-45 rounded-[4px] bg-[#c9fbe8]" />
          </div>
        </div>
      </div>

      <div className="px-6 pt-5 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))]">
        <button
          onClick={start}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 py-4 text-base font-bold text-white shadow-xl transition active:scale-[0.98]"
        >
          지금 매칭 시작하기 <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
