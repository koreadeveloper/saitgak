import { Calendar, Home, PlusCircle, User } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const TABS = [
  { to: '/home', icon: Home, label: '홈' },
  { to: '/request', icon: PlusCircle, label: '요청하기' },
  { to: '/sessions', icon: Calendar, label: '일정' },
  { to: '/me', icon: User, label: 'MY' },
]

const HIDDEN = ['/', '/onboarding', '/request', '/match', '/person/', '/session/']

export default function BottomNav() {
  const { pathname } = useLocation()
  if (HIDDEN.some((p) => (p === '/' ? pathname === '/' : pathname.startsWith(p))))
    return null

  return (
    <nav className="pb-safe sticky bottom-0 z-20 border-t border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto grid max-w-[430px] grid-cols-4">
        {TABS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              }`
            }
          >
            <Icon size={22} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
