import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import CharacterPage from './pages/CharacterPage'
import MyRoomPage from './pages/MyRoomPage'
import TownPage from './pages/TownPage'
import ShopPage from './pages/ShopPage'
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'

function Layout() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    fetch('http://localhost:8000/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('API request failed')
        return response.json()
      })
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('offline'))
  }, [])

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">on-line</NavLink>
        <nav aria-label="주요 메뉴">
          <NavLink to="/">홈</NavLink>
          <NavLink to="/character">캐릭터</NavLink>
          <NavLink to="/room">마이룸</NavLink>
          <NavLink to="/town">광장</NavLink>
          <NavLink to="/shop">상점</NavLink>
        </nav>
        <NavLink className="login-button" to="/login">로그인</NavLink>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/character" element={<CharacterPage />} />
        <Route path="/room" element={<MyRoomPage />} />
        <Route path="/town" element={<TownPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer>
        <span>API 상태: {apiStatus}</span>
        <NavLink to="/admin">관리자 콘솔</NavLink>
        <span>on-line MVP</span>
      </footer>
    </div>
  )
}

function App() {
  return <Layout />
}

export default App
