import './Page.css'

function LoginPage() {
  return (
    <main className="page">
      <p className="page-kicker">WELCOME</p>
      <h1>로그인</h1>
      <p className="page-description">계정 로그인 또는 회원가입 화면을 구현할 기본 페이지입니다.</p>
      <form className="auth-card">
        <label>이메일<input type="email" name="email" placeholder="name@example.com" /></label>
        <label>비밀번호<input type="password" name="password" placeholder="비밀번호" /></label>
        <button type="submit">로그인</button>
      </form>
    </main>
  )
}

export default LoginPage
