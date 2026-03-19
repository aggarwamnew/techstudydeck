import { useState, useEffect } from 'react'
import { cards, categories } from './data/cards'
import './index.css'

const STORAGE_KEY = 'interview-prep-progress'

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch { return {} }
}

function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [activeCat, setActiveCat] = useState('all')
  const [filter, setFilter] = useState('all') // all, unseen, practice, known
  const [currentIdx, setCurrentIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => { saveProgress(progress) }, [progress])

  // Filter cards
  const filtered = cards.filter(c => {
    if (activeCat !== 'all' && c.cat !== activeCat) return false
    const status = progress[c.id]?.status
    if (filter === 'unseen') return !status
    if (filter === 'practice') return status === 'practice'
    if (filter === 'known') return status === 'known'
    return true
  })

  const current = filtered[currentIdx]
  const total = filtered.length

  // Stats
  const knownCount = cards.filter(c => progress[c.id]?.status === 'known').length
  const practiceCount = cards.filter(c => progress[c.id]?.status === 'practice').length
  const unseenCount = cards.length - knownCount - practiceCount

  function markCard(status) {
    if (!current) return
    setProgress(p => ({
      ...p,
      [current.id]: {
        status,
        lastSeen: new Date().toISOString(),
        count: (p[current.id]?.count || 0) + 1,
      }
    }))
    nextCard()
  }

  function nextCard() {
    setFlipped(false)
    setTimeout(() => {
      setCurrentIdx(i => (i + 1) % Math.max(filtered.length, 1))
    }, 100)
  }

  function resetProgress() {
    if (window.confirm('Reset all progress? This cannot be undone.')) {
      setProgress({})
      setCurrentIdx(0)
    }
  }

  const catColor = current ? categories.find(c => c.id === current.cat)?.color : '#7b2ff7'

  return (
    <div className="app">
      <header className="header">
        <h1>Interview Prep</h1>
        <p>React · Java · Spring Boot · System Design</p>
      </header>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat">
          <div className="stat-value" style={{ color: 'var(--green)' }}>{knownCount}</div>
          <div className="stat-label">Know It</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ color: 'var(--red)' }}>{practiceCount}</div>
          <div className="stat-label">Need Practice</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ color: 'var(--yellow)' }}>{unseenCount}</div>
          <div className="stat-label">Unseen</div>
        </div>
        <div className="stat">
          <div className="stat-value">{cards.length}</div>
          <div className="stat-label">Total Cards</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-bar-bg">
          <div className="progress-know" style={{ width: `${(knownCount / cards.length) * 100}%` }} />
          <div className="progress-practice" style={{ width: `${(practiceCount / cards.length) * 100}%` }} />
        </div>
        <div className="progress-labels">
          <span>✅ {Math.round((knownCount / cards.length) * 100)}% known</span>
          <span>🔴 {Math.round((practiceCount / cards.length) * 100)}% practice</span>
        </div>
      </div>

      {/* Category Filters */}
      <div className="categories">
        <button className={`cat-btn ${activeCat === 'all' ? 'active' : ''}`} onClick={() => { setActiveCat('all'); setCurrentIdx(0); setFlipped(false); }}>All</button>
        {categories.map(c => (
          <button key={c.id} className={`cat-btn ${activeCat === c.id ? 'active' : ''}`} onClick={() => { setActiveCat(c.id); setCurrentIdx(0); setFlipped(false); }} style={activeCat === c.id ? { background: c.color, borderColor: c.color } : {}}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {/* Status Filters */}
      <div className="filters">
        {['all', 'unseen', 'practice', 'known'].map(f => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => { setFilter(f); setCurrentIdx(0); setFlipped(false); }}>
            {f === 'all' ? '📋 All' : f === 'unseen' ? '🆕 Unseen' : f === 'practice' ? '🔴 Need Practice' : '✅ Known'}
          </button>
        ))}
      </div>

      {/* Flashcard */}
      {current ? (
        <>
          <div className="card-container" onClick={() => setFlipped(!flipped)}>
            <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
              <div className="card-face card-front">
                <span className="card-number">{currentIdx + 1} / {total}</span>
                <div className="card-cat" style={{ color: catColor }}>{categories.find(c => c.id === current.cat)?.icon} {categories.find(c => c.id === current.cat)?.name}</div>
                <div className="card-text">{current.q}</div>
                <div className="card-hint">tap to reveal answer</div>
              </div>
              <div className="card-face card-back">
                <span className="card-number">{currentIdx + 1} / {total}</span>
                <div className="card-cat" style={{ color: catColor }}>Answer</div>
                <div className="card-text">{current.a}</div>
              </div>
            </div>
          </div>

          <div className="actions">
            <button className="action-btn btn-know" onClick={() => markCard('known')}>✅ Know It</button>
            <button className="action-btn btn-practice" onClick={() => markCard('practice')}>🔴 Need Practice</button>
            <button className="action-btn btn-skip" onClick={nextCard}>⏭️ Skip</button>
          </div>
        </>
      ) : (
        <div className="empty-state">
          <div className="emoji">🎉</div>
          <h3>No cards here!</h3>
          <p>Try a different filter or category.</p>
        </div>
      )}

      <button className="reset-btn" onClick={resetProgress}>🗑️ Reset Progress</button>
    </div>
  )
}
