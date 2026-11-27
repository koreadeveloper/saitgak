import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../lib/store'
const steps = ['요청 작성', '동료 선택', '응답 확인', '만남']
export default function FlowBar() {
  const { pathname } = useLocation()
  const pending = useApp((state) => state.pendingRequest)
  const matches = pathname === '/request' || pathname === '/match' || pathname.startsWith('/match/request/') || pathname === '/requests' || pathname.startsWith('/match/confirmed/') || pathname.startsWith('/session/')
  if (!matches || pathname.endsWith('/record')) return null
  const active = pathname === '/request' ? 0 : pathname === '/match' || pathname.startsWith('/match/request/') ? 1 : pathname === '/requests' ? 2 : 3
  const paths = [pending ? '/request?edit=1' : '/request', pending ? '/match' : '/explore', '/requests', '/sessions']
  return <nav className="connection-flow" aria-label="연결 진행 단계">{steps.map((step, index) => <Link key={step} to={paths[index]} aria-current={index === active ? 'step' : undefined}><i aria-hidden="true" />{step}</Link>)}</nav>
}
