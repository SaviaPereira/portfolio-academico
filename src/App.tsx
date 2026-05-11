import { useCallback, useState } from 'react'
import { clearAuthSession, readAuthSession, writeAuthSession } from './authStorage'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { DashboardPreview } from './components/DashboardPreview'
import { LoginPage } from './components/LoginPage'
import { Footer } from './components/Footer'

function App() {
  const [authenticated, setAuthenticated] = useState(readAuthSession)

  const login = useCallback(() => {
    writeAuthSession()
    setAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    clearAuthSession()
    setAuthenticated(false)
  }, [])

  if (!authenticated) {
    return <LoginPage onLogin={login} />
  }

  return (
    <div className="min-h-svh">
      <Header onLogout={logout} />
      <main>
        <Hero />
        <About />
        <Skills />
        <DashboardPreview />
      </main>
      <Footer />
    </div>
  )
}

export default App
