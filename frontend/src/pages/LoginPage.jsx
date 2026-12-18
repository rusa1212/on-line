import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import './Page.css'

function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/" replace />

  const submit = (event) => {
    event.preventDefault()
    if (!email || !password) {
      setError('이메일과 비밀번호를 모두 입력해 주세요.')
      return
    }
    login(email)
    navigate(location.state?.from?.pathname || '/', { replace: true })
  }

  return (
    <main className="page">
      <p className="page-kicker">WELCOME</p>
      <h1>로그인</h1>
      <p className="page-description">프론트 기본 인증 상태를 확인할 임시 로그인 화면입니다. 실제 인증은 백엔드 연동 후 교체됩니다.</p>
      <form className="auth-card" onSubmit={submit}>
        <label>이메일<input type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" /></label>
        <label>비밀번호<input type="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="비밀번호" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit">로그인</button>
      </form>
      <p className="auth-help">관리자 권한 확인용 예시: <code>admin@example.com</code></p>
    </main>
  )
}

export default LoginPage
