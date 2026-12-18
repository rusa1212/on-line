import './Page.css'

function ShopPage() {
  return (
    <main className="page">
      <p className="page-kicker">ITEM SHOP</p>
      <h1>상점</h1>
      <p className="page-description">의상과 액세서리, 가구 아이템을 둘러보는 상점 화면 골격입니다.</p>
      <div className="page-grid">
        <article className="page-card"><h2>의상</h2><p>상의, 하의, 신발 아이템 목록을 표시합니다.</p></article>
        <article className="page-card"><h2>액세서리</h2><p>착용 가능한 액세서리와 미리보기 영역입니다.</p></article>
        <article className="page-card"><h2>보유 아이템</h2><p>사용자 인벤토리와 장착 상태를 관리합니다.</p></article>
      </div>
    </main>
  )
}

export default ShopPage
