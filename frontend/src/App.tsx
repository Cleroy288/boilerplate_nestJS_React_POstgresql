import { useState } from 'react'
import { useAuth } from './hooks/useAuth'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { DashboardPage } from './pages/DashboardPage'
import './App.css'

type AuthPage = 'login' | 'register'

function App() {
  const { user, loading, logout, setUser } = useAuth()
  const [authPage, setAuthPage] = useState<AuthPage>('login')

  // Show loading state while checking session
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  // If authenticated, show dashboard
  if (user) {
    return <DashboardPage user={user} onLogout={logout} />
  }

  // Otherwise show login/register
  if (authPage === 'register') {
    return (
      <RegisterPage
        onSwitchToLogin={() => setAuthPage('login')}
        onSuccess={setUser}
      />
    )
  }

  return (
    <LoginPage
      onSwitchToRegister={() => setAuthPage('register')}
      onSuccess={setUser}
    />
  )
}

export default App



