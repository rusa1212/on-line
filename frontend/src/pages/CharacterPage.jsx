import './Page.css'

function CharacterPage() {
  return (
    <main className="page">
      <p className="page-kicker">CHARACTER STUDIO</p>
      <h1>캐릭터 생성소</h1>
      <p className="page-description">머리, 얼굴, 의상과 액세서리 선택을 준비하는 캐릭터 생성 화면입니다.</p>
      <div className="character-layout">
        <section className="character-stage" aria-label="캐릭터 미리보기">
          <div className="avatar"><div className="avatar-hair" /><div className="avatar-face"><span /><span /></div><div className="avatar-body" /></div>
        </section>
        <section className="character-options">
          <button type="button">성별 / 체형 프리셋</button>
          <button type="button">머리 모양 및 색상</button>
          <button type="button">얼굴 및 표정</button>
          <button type="button">상의 / 하의 / 신발</button>
          <button type="button">액세서리</button>
          <div className="character-actions"><button type="button">캐릭터 저장</button></div>
        </section>
      </div>
    </main>
  )
}

export default CharacterPage
