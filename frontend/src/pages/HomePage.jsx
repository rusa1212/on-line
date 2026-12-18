import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">CHARACTER COMMUNITY</p>
          <h1>나만의 캐릭터로<br />세상을 채워보세요</h1>
          <p className="description">캐릭터를 만들고 꾸미고, 마이룸과 광장에서 새로운 이야기를 시작하세요.</p>
          <div className="hero-actions">
            <Link className="primary-link" to="/character">캐릭터 만들기</Link>
            <Link className="secondary-link" to="/town">둘러보기</Link>
          </div>
        </div>
        <div className="character-preview" aria-label="캐릭터 미리보기">
          <div className="preview-sun" />
          <div className="avatar">
            <div className="avatar-hair" />
            <div className="avatar-face"><span /><span /></div>
            <div className="avatar-body" />
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <Link to="/character"><span>01</span><h2>캐릭터 커스터마이징</h2><p>머리, 얼굴, 의상과 액세서리를 조합해 나만의 캐릭터를 완성하세요.</p></Link>
        <Link to="/room"><span>02</span><h2>마이룸과 광장</h2><p>공간을 꾸미고 이동하며 이모티콘으로 다른 사용자와 소통하세요.</p></Link>
        <Link to="/shop"><span>03</span><h2>상점과 활동</h2><p>아이템을 탐색하고 미션을 완료해 보상을 얻으세요.</p></Link>
      </section>
    </main>
  )
}

export default HomePage
