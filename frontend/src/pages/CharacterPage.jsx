import { useState } from 'react'
import { CHARACTER_OPTIONS, DEFAULT_CHARACTER } from '../characterOptions'
import { api } from '../api'
import './Page.css'

const OPTION_FIELDS = [
  ['preset', '체형'],
  ['skin', '피부색'],
  ['hair', '머리 모양'],
  ['hairColor', '머리 색상'],
  ['eyes', '눈'],
  ['outfit', '상의'],
  ['pants', '하의'],
  ['shoes', '신발'],
  ['background', '배경'],
]

function getOption(field, value) {
  return CHARACTER_OPTIONS[field].find((option) => option.value === value)
}

function CharacterPage() {
  const [character, setCharacter] = useState(DEFAULT_CHARACTER)
  const [activeField, setActiveField] = useState('preset')
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)

  const updateCharacter = (field, value) => {
    setCharacter((current) => ({ ...current, [field]: value }))
  }

  const toggleAccessory = (value) => {
    setCharacter((current) => ({
      ...current,
      accessories: current.accessories.includes(value)
        ? current.accessories.filter((item) => item !== value)
        : [...current.accessories, value],
    }))
  }

  const randomize = () => {
    const randomCharacter = Object.fromEntries(
      OPTION_FIELDS.map(([field]) => {
        const options = CHARACTER_OPTIONS[field]
        return [field, options[Math.floor(Math.random() * options.length)].value]
      }),
    )
    const accessories = CHARACTER_OPTIONS.accessories.filter((option) => option.value !== 'none')
    randomCharacter.accessories = accessories
      .filter(() => Math.random() > 0.55)
      .map((option) => option.value)
    setCharacter(randomCharacter)
    setStatus('랜덤 캐릭터를 생성했습니다.')
  }

  const saveCharacter = async () => {
    setSaving(true)
    setStatus('캐릭터를 저장하는 중입니다...')
    try {
      await api.saveCharacter(character)
      setStatus('캐릭터가 저장되었습니다.')
    } catch (error) {
      setStatus(`저장 실패: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  const skin = getOption('skin', character.skin)?.color
  const hairColor = getOption('hairColor', character.hairColor)?.color
  const outfitColor = getOption('outfit', character.outfit)?.color
  const pantsColor = getOption('pants', character.pants)?.color
  const shoesColor = getOption('shoes', character.shoes)?.color
  const backgroundColor = getOption('background', character.background)?.color

  return (
    <main className="page character-page">
      <p className="page-kicker">CHARACTER STUDIO</p>
      <h1>캐릭터 생성소</h1>
      <p className="page-description">부위별 옵션을 선택하고 실시간 미리보기에서 캐릭터를 확인하세요.</p>

      <div className="character-layout studio-layout">
        <section className="character-stage" style={{ background: backgroundColor }} aria-label="캐릭터 미리보기">
          <div className={`studio-avatar ${character.preset} hair-${character.hair} eyes-${character.eyes}`}>
            {character.accessories.includes('backpack-blue') && <div className="avatar-backpack" />}
            <div className="avatar-hair" style={{ background: hairColor }} />
            <div className="avatar-face" style={{ background: skin }}>
              <span /><span />
              {character.accessories.includes('glasses-round') && <div className="avatar-glasses" />}
            </div>
            <div className="avatar-body" style={{ background: outfitColor }} />
            <div className="avatar-pants" style={{ background: pantsColor }} />
            <div className="avatar-shoes" style={{ '--shoe-color': shoesColor }} />
          </div>
        </section>

        <section className="character-options-panel" aria-label="캐릭터 옵션">
          <div className="option-tabs" role="tablist" aria-label="캐릭터 부위">
            {OPTION_FIELDS.map(([field, label]) => (
              <button
                key={field}
                type="button"
                role="tab"
                aria-selected={activeField === field}
                className={activeField === field ? 'active' : ''}
                onClick={() => setActiveField(field)}
              >
                {label}
              </button>
            ))}
          </div>

          <fieldset className="option-list">
            <legend>{OPTION_FIELDS.find(([field]) => field === activeField)?.[1]} 선택</legend>
            {CHARACTER_OPTIONS[activeField].map((option) => (
              <label key={option.value} className={character[activeField] === option.value ? 'selected' : ''}>
                <input
                  type="radio"
                  name={activeField}
                  value={option.value}
                  checked={character[activeField] === option.value}
                  onChange={() => updateCharacter(activeField, option.value)}
                />
                {option.color && <span className="color-swatch" style={{ background: option.color }} />}
                {option.label}
              </label>
            ))}
          </fieldset>

          <fieldset className="option-list accessory-list">
            <legend>액세서리</legend>
            {CHARACTER_OPTIONS.accessories.map((option) => (
              <label key={option.value} className={character.accessories.includes(option.value) ? 'selected' : ''}>
                <input
                  type="checkbox"
                  checked={character.accessories.includes(option.value)}
                  onChange={() => option.value === 'none'
                    ? setCharacter((current) => ({ ...current, accessories: [] }))
                    : toggleAccessory(option.value)}
                />
                {option.label}
              </label>
            ))}
          </fieldset>

          <div className="character-actions">
            <button type="button" onClick={randomize}>랜덤 생성</button>
            <button type="button" className="secondary-action" onClick={() => { setCharacter(DEFAULT_CHARACTER); setStatus('기본값으로 복원했습니다.') }}>기본값 복원</button>
            <button type="button" onClick={saveCharacter} disabled={saving}>{saving ? '저장 중...' : '캐릭터 저장'}</button>
          </div>
          <p className="character-status" role="status">{status}</p>
        </section>
      </div>
    </main>
  )
}

export default CharacterPage
