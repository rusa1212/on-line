import { useEffect, useState } from 'react'
import './App.css'

function App() {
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
        <a className="brand" href="/">on-line</a>
        <nav aria-label="주요 메뉴">
          <a href="#home">홈</a>
          <a href="#character">캐릭터</a>
          <a href="#town">광장</a>
          <a href="#shop">상점</a>
        </nav>
        <button className="login-button" type="button">로그인</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">CHARACTER COMMUNITY</p>
            <h1>나만의 캐릭터로<br />세상을 채워보세요</h1>
            <p className="description">캐릭터를 만들고 꾸미고, 마이룸과 광장에서 새로운 이야기를 시작하세요.</p>
            <div className="hero-actions">
              <button type="button">캐릭터 만들기</button>
              <button className="secondary" type="button">둘러보기</button>
            </div>
          </div>
          <div className="character-preview" aria-label="캐릭터 미리보기">
            <div className="preview-sun" />
            <div className="avatar">
              <div className="avatar-hair" />
              <div className="avatar-face">
                <span />
                <span />
              </div>
              <div className="avatar-body" />
            </div>
          </div>
        </section>

        <section className="feature-grid" id="character">
          <article>
            <span>01</span>
            <h2>캐릭터 커스터마이징</h2>
            <p>머리, 얼굴, 의상과 액세서리를 조합해 나만의 캐릭터를 완성하세요.</p>
          </article>
          <article id="town">
            <span>02</span>
            <h2>마이룸과 광장</h2>
            <p>공간을 꾸미고 이동하며 이모티콘으로 다른 사용자와 소통하세요.</p>
          </article>
          <article id="shop">
            <span>03</span>
            <h2>상점과 활동</h2>
            <p>아이템을 탐색하고 미션을 완료해 보상을 얻으세요.</p>
          </article>
        </section>
      </main>

      <footer>
        <span>API 상태: {apiStatus}</span>
        <span>on-line MVP</span>
      </footer>
    </div>
  )
}

export default App
