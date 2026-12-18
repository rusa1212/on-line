import './Page.css'

function MyRoomPage() {
  return (
    <main className="page">
      <p className="page-kicker">MY ROOM</p>
      <h1>마이룸</h1>
      <p className="page-description">가구를 배치하고 나만의 공간을 꾸미는 페이지의 기본 골격입니다.</p>
      <div className="page-grid">
        <article className="page-card"><h2>방 편집</h2><p>가구 이동, 회전, 제거 기능이 들어갈 영역입니다.</p></article>
        <article className="page-card"><h2>보유 아이템</h2><p>마이룸에 사용할 아이템 목록을 표시합니다.</p></article>
        <article className="page-card"><h2>대표 이미지</h2><p>캐릭터와 함께 방의 대표 이미지를 저장합니다.</p></article>
      </div>
    </main>
  )
}

export default MyRoomPage
