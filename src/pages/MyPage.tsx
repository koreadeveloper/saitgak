import {
  Bell,
  ChevronRight,
  ClipboardList,
  HeartHandshake,
  Play,
  RotateCcw,
  Settings,
  Star,
  Users,
  Wallet,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { useApp } from '../lib/store'

export default function MyPage() {
  const nav = useNavigate()
  const points = useApp((s) => s.points)
  const escrow = useApp((s) => s.escrow)
  const sessions = useApp((s) => s.sessions)
  const actionsDone = useApp((s) => s.actionsDone)
  const reset = useApp((s) => s.reset)
  const doneCount = sessions.filter((s) => s.status === 'done').length + 11

  const menu = [
    { icon: Users, label: '내 활동', to: '/sessions' },
    { icon: HeartHandshake, label: '제공한 도움', to: '/sessions' },
    { icon: Bell, label: '알림 설정', to: '/notifications' },
    { icon: Settings, label: '앱 설정', to: '/me' },
    { icon: Play, label: '시작 화면 다시 보기', to: '/onboarding' },
  ]

  return (
    <div className="pb-6">
      <header className="px-5 pt-[max(1.5rem,env(safe-area-inset-top,0px))]">
        <h1 className="text-xl font-extrabold tracking-tight">내 활동</h1>
      </header>

      <main className="mt-4 space-y-4 px-5">
        <div className="card flex items-center gap-4 p-5">
          <Avatar name="김" gradient={['#60a5fa', '#4f46e5']} size={64} />
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold">김민준</span>
              <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-600">
                시연 계정
              </span>
            </div>
            <div className="text-[13px] text-gray-500">
              컴퓨터공학과 · 3학년
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </div>

        <div className="card grid grid-cols-3 divide-x divide-gray-100 py-4">
          {[
            ['매칭 수', doneCount],
            ['평균 평점', '4.8'],
            ['받은 리뷰', doneCount - 5],
          ].map(([label, v]) => (
            <div key={label} className="text-center">
              <div className="text-xl font-extrabold">{v}</div>
              <div className="mt-0.5 text-xs text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => nav('/points')}
          className="card flex w-full items-center gap-4 p-5 text-left transition active:scale-[0.99]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Wallet size={20} />
          </span>
          <div className="flex-1">
            <div className="text-[13px] font-semibold text-gray-500">
              내 마일리지 (가상)
            </div>
            <div className="text-lg font-extrabold">
              {points.toLocaleString()}P
              {escrow > 0 && (
                <span className="ml-2 text-[12px] font-semibold text-gray-400">
                  보류 {escrow.toLocaleString()}P
                </span>
              )}
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>

        {actionsDone.length > 0 && (
          <div className="card p-5">
            <h2 className="flex items-center gap-1.5 text-[15px] font-bold">
              <ClipboardList size={16} className="text-indigo-500" /> 선택한 다음
              행동
            </h2>
            <ul className="mt-3 space-y-2">
              {actionsDone.map((a) => (
                <li
                  key={a.text}
                  className="flex items-start gap-2 text-[14px] text-gray-600"
                >
                  <Star size={14} className="mt-1 shrink-0 text-indigo-400" />
                  <span>
                    {a.text}
                    <span className="ml-1.5 text-xs text-gray-400">
                      · {a.due}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="card divide-y divide-gray-50">
          {menu.map(({ icon: Icon, label, to }) => (
            <button
              key={label}
              onClick={() => nav(to)}
              className="flex w-full items-center gap-3 px-5 py-4 text-left transition active:bg-gray-50"
            >
              <Icon size={19} className="text-gray-400" />
              <span className="flex-1 text-[15px] font-semibold">{label}</span>
              <ChevronRight size={17} className="text-gray-300" />
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            reset()
            nav('/')
          }}
          className="flex w-full items-center justify-center gap-2 py-3 text-[13px] font-semibold text-gray-400"
        >
          <RotateCcw size={14} /> 데모 데이터 초기화
        </button>
      </main>
    </div>
  )
}
