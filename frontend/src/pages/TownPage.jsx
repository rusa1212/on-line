import './Page.css'

function TownPage() {
  return (
    <main className="page">
      <p className="page-kicker">COMMUNITY SPACE</p>
      <h1>광장</h1>
      <p className="page-description">캐릭터 이동과 이모티콘 기반의 가상 광장 화면 골격입니다.</p>
      <div className="page-grid">
        <article className="page-card"><h2>캐릭터 이동</h2><p>광장 내 캐릭터 이동과 애니메이션을 구현할 영역입니다.</p></article>
        <article className="page-card"><h2>이모티콘</h2><p>짧은 감정 표현을 사용자에게 표시합니다.</p></article>
        <article className="page-card"><h2>이웃 공간</h2><p>상점, 마이룸, 이벤트로 이동하는 진입점을 제공합니다.</p></article>
      </div>
    </main>
  )
}

export default TownPage
