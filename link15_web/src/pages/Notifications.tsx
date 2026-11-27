import PageLead from '../components/PageLead'
import {
  Bell,
  CalendarClock,
  Gift,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import SubHeader from '../components/SubHeader'
import { timeAgo } from '../lib/data'
import { useApp } from '../lib/store'
import type { AppNotification } from '../lib/types'

const ICONS: Record<AppNotification['type'], { icon: typeof Bell; bg: string }> = {
  match: { icon: Users, bg: 'bg-blue-100 text-blue-600' },
  session: { icon: CalendarClock, bg: 'bg-amber-100 text-amber-600' },
  review: { icon: Star, bg: 'bg-emerald-100 text-emerald-600' },
  reward: { icon: Gift, bg: 'bg-indigo-100 text-indigo-600' },
  system: { icon: Sparkles, bg: 'bg-gray-100 text-gray-500' },
}

export default function Notifications() {
  const list = useApp((s) => s.notifications)
  const markAll = useApp((s) => s.markAllRead)

  return (
    <div className="pb-6">
      <SubHeader
        title="알림"
        right={
          <button
            onClick={markAll}
            className="text-xs font-semibold text-gray-400"
          >
            모두 읽음
          </button>
        }
      />
      <main className="px-5">
        <PageLead label="MY / INBOX" title="받은 알림">매칭과 세션의 변경 내역을 확인하세요.</PageLead>
        {list.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <Bell size={40} className="text-gray-200" />
            <p className="mt-3 text-sm text-gray-400">알림이 없어요</p>
          </div>
        ) : (
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {list.map((n) => {
              const { icon: Icon, bg } = ICONS[n.type]
              return (
                <div key={n.id} className="flex gap-3 p-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-none ${bg}`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-bold">{n.title}</span>
                      {!n.read && (
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-gray-500">
                      {n.body}
                    </p>
                    <div className="mt-1 text-[11px] text-gray-300">
                      {timeAgo(n.at)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
