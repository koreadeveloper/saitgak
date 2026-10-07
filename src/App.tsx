import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import { useApp } from './lib/store'
import CheckIn from './pages/CheckIn'
import Home from './pages/Home'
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

export default function App() {
  const onboarded = useApp((s) => s.onboarded)

  return (
    <BrowserRouter>
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-white shadow-2xl shadow-gray-300/50">
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={onboarded ? <Navigate to="/home" replace /> : <Onboarding />}
            />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/home" element={<Home />} />
            <Route path="/request" element={<RequestNew />} />
            <Route path="/match" element={<MatchResults />} />
            <Route path="/match/request/:personId" element={<MatchRequest />} />
            <Route path="/match/confirmed/:sessionId" element={<MatchConfirmed />} />
            <Route path="/person/:id" element={<PersonProfile />} />
            <Route path="/session/:sessionId/checkin" element={<CheckIn />} />
            <Route path="/session/:sessionId/live" element={<LiveSession />} />
            <Route path="/session/:sessionId/review" element={<Retrospective />} />
            <Route path="/session/:sessionId/rating" element={<Review />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/me" element={<MyPage />} />
            <Route path="/points" element={<Points />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
