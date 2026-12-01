import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ServiceErrorBoundary from './components/ServiceErrorBoundary'
import { useEffect } from 'react'
import SharedMeeting from './pages/SharedMeeting'
import {SecuritySettings,StudentVerification,SupportPage,LegalPage} from './pages/ServiceOperations'
import { useAccount } from './lib/account'
import { SharedMyPage, SharedRequests, AdminWorkspace, SharedNotifications } from './pages/AccountWorkspace'
import { developerLoginEnabled, useDeveloper } from './lib/developer'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import FlowBar from './components/FlowBar'
import Requests from './pages/Requests'
import CheckIn from './pages/CheckIn'
import Edition from './pages/Edition'
import Explore from './pages/Explore'
import Landing from './pages/Landing'
import Login from './pages/Login'
import LiveSession from './pages/LiveSession'
import MatchConfirmed from './pages/MatchConfirmed'
import MatchRequest from './pages/MatchRequest'
import MatchResults from './pages/MatchResults'
import MyPage from './pages/MyPage'
import Notifications from './pages/Notifications'
import Onboarding from './pages/Onboarding'
import PersonProfile from './pages/PersonProfile'
import Points from './pages/Points'
import RequestNew from './pages/RequestNew'
import Retrospective from './pages/Retrospective'
import Review from './pages/Review'
import Sessions from './pages/Sessions'
import RequestCatalogProvider from './components/RequestCatalogProvider'
import ActivityRecordPage from './pages/ActivityRecord'

function ScrollOnPageChange() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const anchor = hash === '#moments' ? 'how' : hash === '#request-guide' ? 'how' : hash.slice(1)
    const target = hash ? document.getElementById(anchor) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function AppContent() {
  const location = useLocation()
  const { pathname } = location
  const developerActive = useDeveloper((state) => state.active)
  const account = useAccount(state => state.user)
  const ready = useAccount(state => state.ready)
  const loadAccount = useAccount(state => state.load)
  useEffect(() => { void loadAccount() }, [loadAccount])
  const cobaltTabs = ['/explore', '/requests', '/sessions'].includes(pathname)
  const publicPage = ['/', '/login', '/terms', '/privacy'].includes(pathname)
  if (!publicPage && !ready) return <main className="account-workspace" role="status">로그인 상태를 확인하고 있습니다.</main>
  if (!publicPage && !account && (!import.meta.env.DEV || !developerLoginEnabled || !developerActive)) return <Navigate to="/login" state={{ from: location.pathname + location.search + location.hash }} replace />
  return (
    <div className="site-app" data-cobalt-tabs={cobaltTabs || undefined}>
      <SiteHeader key={location.pathname + location.search} />
      {pathname === '/' ? <Landing /> : pathname === '/login' ? <Login /> : pathname === '/terms' ? <LegalPage/> : pathname === '/privacy' ? <LegalPage privacy/> : (
      <div className="magazine-shell web-service-shell">
        <FlowBar />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />
            <Route path="/account/security" element={<SecuritySettings/>}/><Route path="/account/student" element={<StudentVerification/>}/><Route path="/support" element={<SupportPage/>}/><Route path="/meeting/:id" element={<SharedMeeting/>}/>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/developer" element={<Navigate to="/home" replace />} />
            <Route path="/requests" element={account ? <SharedRequests /> : <Requests />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/saved" element={<Explore savedOnly />} />
            <Route path="/edition/:category" element={<Edition />} />
            <Route path="/request" element={<RequestNew />} />
            <Route path="/match" element={<MatchResults />} />
            <Route path="/match/request/:personId" element={<MatchRequest />} />
            <Route path="/match/confirmed/:sessionId" element={<MatchConfirmed />} />
            <Route path="/person/:id" element={<PersonProfile />} />
            <Route path="/session/:sessionId/checkin" element={<CheckIn />} />
            <Route path="/session/:sessionId/live" element={<LiveSession />} />
            <Route path="/session/:sessionId/review" element={<Retrospective />} />
            <Route path="/session/:sessionId/rating" element={<Review />} />
            <Route path="/session/:sessionId/record" element={<ActivityRecordPage />} />
            <Route path="/sessions" element={account ? <SharedRequests bookings /> : <Sessions />} />
            <Route path="/notifications" element={account ? <SharedNotifications /> : <Notifications />} />
            <Route path="/me" element={account ? <SharedMyPage /> : <MyPage />} />
            <Route path="/admin" element={account ? <AdminWorkspace /> : <Navigate to="/login" replace />} />
            <Route path="/points" element={<Points />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

      </div>)}
      <SiteFooter />
    </div>
  )
}

export default function App() {
  return <BrowserRouter><RequestCatalogProvider><ScrollOnPageChange /><ServiceErrorBoundary><AppContent /></ServiceErrorBoundary></RequestCatalogProvider></BrowserRouter>
}
