import { Calendar, Inbox, LayoutGrid, Search, User } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const TABS = [
  { to: '/home', icon: LayoutGrid, label: '홈' },
  { to: '/explore', icon: Search, label: '탐색' },
  { to: '/requests', icon: Inbox, label: '요청함' },
  { to: '/sessions', icon: Calendar, label: '일정' },
  { to: '/me', icon: User, label: '마이페이지' },
]

const HIDDEN = ['/', '/onboarding', '/request', '/match', '/person/', '/edition/', '/session/']

export default function BottomNav() {
  const { pathname } = useLocation()
  if (HIDDEN.some((p) => (p === '/' ? pathname === '/' : pathname.startsWith(p))))
    return null

  return (
    <nav className="magazine-tabbar pb-safe" aria-label="주 메뉴">
      <div className="mx-auto grid max-w-[560px] grid-cols-5">
        {TABS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${
                isActive ? 'text-neutral-950 font-bold' : 'text-neutral-600'
              }`
            }
          >
            <Icon size={21} strokeWidth={1.6} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
