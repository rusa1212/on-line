import { useEffect, useState } from 'react'
import { api } from '../api'
import './Page.css'

const FURNITURE_CATALOG = [
  { type: 'bed', name: '쿠션 침대', icon: '🛏️' },
  { type: 'desk', name: '작은 책상', icon: '▰' },
  { type: 'plant', name: '화분', icon: '🪴' },
  { type: 'lamp', name: '무드등', icon: '💡' },
  { type: 'rug', name: '러그', icon: '▨' },
]

const INITIAL_FURNITURE = [
  { id: 'bed-1', type: 'bed', name: '쿠션 침대', icon: '🛏️', x: 16, y: 58, rotation: 0 },
  { id: 'plant-1', type: 'plant', name: '화분', icon: '🪴', x: 78, y: 56, rotation: 0 },
]

function MyRoomPage() {
  const [furniture, setFurniture] = useState(INITIAL_FURNITURE)
  const [selectedId, setSelectedId] = useState('bed-1')
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.loadRoom().then((room) => {
      if (room?.furniture?.length) setFurniture(room.furniture)
    }).catch(() => {})
  }, [])

  const selected = furniture.find((item) => item.id === selectedId)

  const addFurniture = (item) => {
    const id = `${item.type}-${Date.now()}`
    setFurniture((current) => [...current, { ...item, id, x: 45, y: 72, rotation: 0 }])
    setSelectedId(id)
  }

  const updateSelected = (changes) => {
    setFurniture((current) => current.map((item) => item.id === selectedId ? { ...item, ...changes } : item))
  }

  const nudge = (dx, dy) => {
    if (!selected) return
    updateSelected({
      x: Math.max(4, Math.min(94, selected.x + dx)),
      y: Math.max(8, Math.min(88, selected.y + dy)),
    })
  }

  const removeSelected = () => {
    if (!selectedId) return
    setFurniture((current) => current.filter((item) => item.id !== selectedId))
    setSelectedId(null)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    const id = event.dataTransfer.getData('text/plain')
    if (!id) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    setFurniture((current) => current.map((item) => item.id === id
      ? { ...item, x: Math.max(4, Math.min(94, x)), y: Math.max(8, Math.min(88, y)) }
      : item))
  }

  const saveRoom = async () => {
    setSaving(true)
    setStatus('방 구성을 저장하는 중입니다...')
    try {
      await api.saveRoom(furniture)
      setStatus('마이룸 구성이 저장되었습니다.')
    } catch (error) {
      setStatus(`저장 실패: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page room-page">
      <p className="page-kicker">MY ROOM</p>
      <h1>마이룸</h1>
      <p className="page-description">가구를 선택해 방에 배치하고 위치와 방향을 조정하세요.</p>

      <div className="room-layout">
        <section className="room-canvas" onDragOver={(event) => event.preventDefault()} onDrop={handleDrop} aria-label="마이룸 편집 공간">
          <div className="room-window" />
          <div className="room-floor" />
          {furniture.map((item) => (
            <button
              key={item.id}
              type="button"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('text/plain', item.id)
                setSelectedId(item.id)
              }}
              onClick={() => setSelectedId(item.id)}
              className={`room-furniture furniture-${item.type} ${selectedId === item.id ? 'selected' : ''}`}
              style={{ left: `${item.x}%`, top: `${item.y}%`, transform: `translate(-50%, -50%) rotate(${item.rotation}deg)` }}
              aria-label={`${item.name} 선택`}
            >
              <span>{item.icon}</span>
            </button>
          ))}
        </section>

        <aside className="room-controls">
          <section>
            <h2>보유 가구</h2>
            <div className="furniture-catalog">
              {FURNITURE_CATALOG.map((item) => (
                <button type="button" key={item.type} onClick={() => addFurniture(item)}>
                  <span>{item.icon}</span>{item.name}
                </button>
              ))}
            </div>
          </section>

          <section className="selected-controls">
            <h2>선택 가구</h2>
            {selected ? (
              <>
                <p>{selected.name}</p>
                <div className="nudge-controls" aria-label="가구 위치 조정">
                  <button type="button" onClick={() => nudge(0, -4)}>↑</button>
                  <button type="button" onClick={() => nudge(-4, 0)}>←</button>
                  <button type="button" onClick={() => nudge(4, 0)}>→</button>
                  <button type="button" onClick={() => nudge(0, 4)}>↓</button>
                </div>
                <button type="button" onClick={() => updateSelected({ rotation: (selected.rotation + 45) % 360 })}>45° 회전</button>
                <button type="button" className="danger-action" onClick={removeSelected}>제거</button>
              </>
            ) : <p>방에서 가구를 선택하세요.</p>}
          </section>

          <button type="button" className="room-save" onClick={saveRoom} disabled={saving}>
            {saving ? '저장 중...' : '방 구성 저장'}
          </button>
          <p className="character-status" role="status">{status}</p>
        </aside>
      </div>
    </main>
  )
}

export default MyRoomPage
