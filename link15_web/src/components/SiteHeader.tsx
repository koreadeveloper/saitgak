import { Bell, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { developerLoginEnabled, useDeveloper } from '../lib/developer'
import { useAccount } from '../lib/account'
import { useApp } from '../lib/store'
import Avatar from './Avatar'
import { useRequestCatalog } from './RequestCatalogProvider'

const links = [
  ['/', '홈'],
  ['/explore', '동료 찾기'],
  ['/requests', '요청·승인함'],
  ['/sessions', '예약'],
]

export default function SiteHeader() {
  const { openCatalog } = useRequestCatalog()
  const account = useAccount(state => state.user)
  const accountLogout = useAccount(state => state.logout)
  const [accountError, setAccountError] = useState('')
  const legacyActive = useDeveloper((state) => developerLoginEnabled && state.active)
  const active = !!account || (import.meta.env.DEV && legacyActive)
  const logout = useDeveloper((state) => state.logout)
  const accountUnread = useAccount(state => state.requests.filter(r=>r.recipient_id===state.user?.id && r.status==='pending').length)
  const legacyUnread = useApp((state) => state.notifications.filter((item) => !item.read).length)
  const unread = account ? accountUnread : legacyUnread
  const { pathname } = useLocation()
  const [overHero, setOverHero] = useState(pathname === '/')
  useEffect(() => {
    let frame = 0
    const update = () => { frame = 0; setOverHero(pathname === '/' && window.scrollY < window.innerHeight * 0.38) }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [pathname])
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const open = menuPath === pathname
  const close = () => setMenuPath(null)

  return (
    <header className={'site-header' + (pathname === '/' ? ' site-header-home' : '') + (overHero ? ' is-over-hero' : '')}>
      <div className="site-header-inner">
        <Link className="site-brand" to="/" aria-label="LINK15 홈" onClick={close}><img className="site-brand-logo" src="/brand/link15-wordmark.svg" alt="" /><img className="site-brand-logo-light" src="/brand/link15-wordmark-light.svg" alt="" /></Link>
        <nav className="site-desktop-nav" aria-label="주 메뉴">
          {links.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
        </nav>
        <div className="site-header-actions">
          {active ? <>
            <Link className="site-notifications" to="/notifications" aria-label={'알림 ' + unread + '개'}><Bell size={20} />{unread > 0 && <i />}</Link>
            <details className="site-account">
              <summary aria-label="내 계정 메뉴"><Avatar name={account?.name || "김민준"} src={account ? account.photoUrl || '' : undefined} gradient={['#b4c2d6', '#3182f6']} size={34} /></summary>
              <div className="site-account-menu">
                <strong>{account?.name || "개발자"} <small>{account?.isPeer ? "승인된 동료" : "이용자"}</small></strong>
                <Link to="/me">마이페이지</Link><Link to="/account/security">계정 보안</Link><Link to="/support">문의·신고</Link><Link to="/points">활동 포인트</Link><Link to="/saved">저장한 동료</Link>
                <Link to="/requests">요청·승인함</Link>
                {account?.role === "admin" && <Link to="/admin">동료 신청 심사</Link>}
                <button type="button" onClick={() => { if(account) void accountLogout().catch(error => setAccountError(error.message)); else logout() }}>로그아웃</button>
                {accountError && <p role="alert">{accountError}</p>}
              </div>
            </details>
          </> : <Link className="site-login-link" to="/login">로그인</Link>}
          <button type="button" className="site-main-action" aria-haspopup="dialog" aria-controls="category-catalog" onClick={() => { close(); openCatalog() }}>도움 요청</button>
          <button className="site-mobile-toggle" type="button" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} aria-controls="site-mobile-menu" onClick={() => setMenuPath(open ? null : pathname)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {open && <nav className="site-mobile-nav" id="site-mobile-menu" aria-label="모바일 주 메뉴">{links.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} onClick={close}>{label}</NavLink>)}<Link to="/#how" onClick={close}>이용 방법</Link></nav>}
    </header>
  )
}
