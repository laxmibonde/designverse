import { useState } from 'react'
import { AppProvider } from './context/AppContext.jsx'
import LandingPage from './pages/LandingPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import Onboarding from './pages/Onboarding.jsx'
import Dashboard from './pages/Dashboard.jsx'
import RoomDesigner from './pages/RoomDesigner.jsx'
import Toast from './components/ui/Toast.jsx'
import { useApp } from './context/AppContext.jsx'

function Router() {
  const [page, setPage] = useState('landing')
  const { user, setUser, toast } = useApp()

  const navigate = (p) => setPage(p)

  return (
    <>
      {page === 'landing'    && <LandingPage  onNavigate={navigate} />}
      {page === 'auth'       && <AuthPage     onNavigate={navigate} onAuth={setUser} />}
      {page === 'onboarding' && <Onboarding   onNavigate={navigate} onDone={(u) => { setUser(u); navigate('designer') }} />}
      {page === 'dashboard'  && <Dashboard    onNavigate={navigate} user={user} />}
      {page === 'designer'   && <RoomDesigner onNavigate={navigate} user={user} />}
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
