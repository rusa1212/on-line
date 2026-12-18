import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'
import { api } from './api'
import { useAuth } from './AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import CharacterPage from './pages/CharacterPage'
import MyRoomPage from './pages/MyRoomPage'
import TownPage from './pages/TownPage'
import ShopPage from './pages/ShopPage'
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'

function Layout() {
  const [apiStatus, setApiStatus] = useState('checking')
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    api.health()
      .then((data) => setApiStatus(data.status || 'ok'))
      .catch(() => setApiStatus('offline'))
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <header className="topbar">
        <NavLink className="brand" to="/" onClick={closeMenu}>on-line</NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          메뉴
        </button>
        <nav id="main-navigation" className={menuOpen ? 'open' : ''} aria-label="주요 메뉴">
          <NavLink to="/" onClick={closeMenu}>홈</NavLink>
          <NavLink to="/character" onClick={closeMenu}>캐릭터</NavLink>
          <NavLink to="/room" onClick={closeMenu}>마이룸</NavLink>
          <NavLink to="/town" onClick={closeMenu}>광장</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>상점</NavLink>
        </nav>
        {user ? (
          <button className="login-button" type="button" onClick={logout}>
            {user.email} · 로그아웃
          </button>
        ) : (
          <NavLink className="login-button" to="/login">로그인</NavLink>
        )}
      </header>

      <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/character" element={<CharacterPage />} />
          <Route path="/room" element={<MyRoomPage />} />
          <Route path="/town" element={<TownPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <footer>
        <span>API 상태: {apiStatus}</span>
        {user?.role === 'admin' && <NavLink to="/admin">관리자 콘솔</NavLink>}
        <span>on-line MVP</span>
      </footer>
    </div>
  )
}

function App() {
  return <Layout />
}

export default App
