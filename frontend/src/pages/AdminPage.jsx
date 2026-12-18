import './Page.css'

function AdminPage() {
  return (
    <main className="page">
      <p className="page-kicker">ADMIN CONSOLE</p>
      <h1>관리자 콘솔</h1>
      <p className="page-description">권한이 있는 관리자만 사용할 신고 검토 및 운영 화면의 기본 골격입니다.</p>
      <div className="page-grid">
        <article className="page-card"><h2>신고 검토</h2><p>접수된 신고와 처리 상태를 확인합니다.</p></article>
        <article className="page-card"><h2>사용자 관리</h2><p>경고, 이용 제한 및 제재 해제를 관리합니다.</p></article>
        <article className="page-card"><h2>공지 및 감사 로그</h2><p>공지 관리와 관리자 활동 기록을 확인합니다.</p></article>
      </div>
    </main>
  )
}

export default AdminPage
