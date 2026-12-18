import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Page.css'

const EMOTES = ['👋', '✨', '💗', '😄', '👍']

const OTHER_USERS = [
  { id: 'momo', name: '모모', x: 73, y: 42, color: '#72bda3', emote: null },
  { id: 'hani', name: '하니', x: 28, y: 68, color: '#6aa7d8', emote: null },
]

function TownPage() {
  const [position, setPosition] = useState({ x: 50, y: 68 })
  const [direction, setDirection] = useState('down')
  const [moving, setMoving] = useState(false)
  const [emote, setEmote] = useState(null)
  const [users] = useState(OTHER_USERS)
  const [blockedUsers, setBlockedUsers] = useState([])
  const [reportUser, setReportUser] = useState(null)
  const [reportSent, setReportSent] = useState(false)

  const move = (dx, dy, nextDirection) => {
    setDirection(nextDirection)
    setMoving(true)
    setPosition((current) => ({
      x: Math.max(5, Math.min(95, current.x + dx)),
      y: Math.max(10, Math.min(88, current.y + dy)),
    }))
    window.setTimeout(() => setMoving(false), 180)
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      const controls = {
        ArrowUp: [0, -4, 'up'], w: [0, -4, 'up'], W: [0, -4, 'up'],
        ArrowDown: [0, 4, 'down'], s: [0, 4, 'down'], S: [0, 4, 'down'],
        ArrowLeft: [-4, 0, 'left'], a: [-4, 0, 'left'], A: [-4, 0, 'left'],
        ArrowRight: [4, 0, 'right'], d: [4, 0, 'right'], D: [4, 0, 'right'],
      }
      const control = controls[event.key]
      if (!control) return
      event.preventDefault()
      move(control[0], control[1], control[2])
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const showEmote = (emoji) => {
    setEmote(emoji)
    window.setTimeout(() => setEmote(null), 2200)
  }

  const moveToCanvasPoint = (event) => {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    setPosition({
      x: Math.max(5, Math.min(95, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(10, Math.min(88, ((event.clientY - bounds.top) / bounds.height) * 100)),
    })
  }

  const submitReport = (event) => {
    event.preventDefault()
    setReportSent(true)
  }

  const toggleBlock = (userId) => {
    setBlockedUsers((current) => current.includes(userId)
      ? current.filter((id) => id !== userId)
      : [...current, userId])
  }

  return (
    <main className="page town-page">
      <p className="page-kicker">COMMUNITY SPACE</p>
      <h1>광장</h1>
      <p className="page-description">방향키 또는 WASD로 캐릭터를 이동하고 이모티콘을 표시하세요.</p>

      <div className="town-layout">
        <section className="town-canvas" onClick={moveToCanvasPoint} aria-label="광장 이동 공간">
          <div className="town-path" />
          <div className="town-shop">상점</div>
          <div className="town-fountain">⛲</div>

          {users.filter((user) => !blockedUsers.includes(user.id)).map((user) => (
            <div
              key={user.id}
              className="town-avatar other-avatar"
              style={{ left: `${user.x}%`, top: `${user.y}%`, '--avatar-color': user.color }}
            >
              <span className="town-avatar-name">{user.name}</span>
              <div className="town-avatar-head" />
              <div className="town-avatar-body" />
              <button type="button" className="user-menu-button" onClick={(event) => { event.stopPropagation(); setReportUser(user); setReportSent(false) }}>···</button>
            </div>
          ))}

          <div
            className={`town-avatar current-avatar ${moving ? 'moving' : ''} facing-${direction}`}
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
          >
            {emote && <div className="town-emote-bubble" role="status">{emote}</div>}
            <span className="town-avatar-name">나</span>
            <div className="town-avatar-head" />
            <div className="town-avatar-body" />
          </div>
        </section>

        <aside className="town-controls">
          <section>
            <h2>이동</h2>
            <p>방향키 또는 WASD를 사용하거나 아래 버튼을 누르세요.</p>
            <div className="town-dpad">
              <button type="button" onClick={() => move(0, -4, 'up')}>↑</button>
              <button type="button" onClick={() => move(-4, 0, 'left')}>←</button>
              <button type="button" onClick={() => move(4, 0, 'right')}>→</button>
              <button type="button" onClick={() => move(0, 4, 'down')}>↓</button>
            </div>
          </section>

          <section>
            <h2>이모티콘</h2>
            <div className="emote-list">
              {EMOTES.map((emoji) => <button type="button" key={emoji} onClick={() => showEmote(emoji)}>{emoji}</button>)}
            </div>
          </section>

          <section>
            <h2>이웃 공간</h2>
            <div className="town-links">
              <Link to="/room">마이룸</Link>
              <Link to="/shop">상점</Link>
            </div>
          </section>

          <section>
            <h2>차단 사용자</h2>
            {users.map((user) => (
              <button
                type="button"
                key={user.id}
                className="block-button"
                onClick={() => toggleBlock(user.id)}
              >
                {user.name} {blockedUsers.includes(user.id) ? '차단 해제' : '차단'}
              </button>
            ))}
          </section>
        </aside>
      </div>

      {reportUser && (
        <div className="town-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setReportUser(null)}>
          <form className="town-modal" onSubmit={submitReport}>
            <h2>{reportUser.name} 신고</h2>
            {reportSent ? (
              <>
                <p role="status">신고가 접수되었습니다.</p>
                <button type="button" onClick={() => setReportUser(null)}>닫기</button>
              </>
            ) : (
              <>
                <label>신고 사유
                  <select required defaultValue="">
                    <option value="" disabled>사유 선택</option>
                    <option>부적절한 행동</option>
                    <option>욕설 또는 괴롭힘</option>
                    <option>스팸</option>
                  </select>
                </label>
                <div className="town-modal-actions">
                  <button type="submit">신고 접수</button>
                  <button type="button" onClick={() => setReportUser(null)}>취소</button>
                </div>
              </>
            )}
          </form>
        </div>
      )}
    </main>
  )
}

export default TownPage
