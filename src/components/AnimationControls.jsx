import './AnimationControls.css'

function AnimationControls({ isAnimating, onToggle, danceStyle, onStyleChange }) {
  const danceStyles = [
    { id: 'dance', name: 'Dance' },
    { id: 'bounce', name: 'Bounce' },
    { id: 'spin', name: 'Spin' },
    { id: 'wiggle', name: 'Wiggle' }
  ]

  return (
    <div className="animation-controls">
      <button
        className="control-button primary"
        onClick={onToggle}
        aria-label={isAnimating ? 'Stop animation' : 'Start animation'}
      >
        {isAnimating ? '⏸ Stop Dancing' : '▶ Start Dancing'}
      </button>

      <div className="style-selector">
        <label htmlFor="dance-style" className="style-label">
          Dance Style:
        </label>
        <div className="style-buttons">
          {danceStyles.map((style) => (
            <button
              key={style.id}
              className={`style-button ${danceStyle === style.id ? 'active' : ''}`}
              onClick={() => onStyleChange(style.id)}
              disabled={!isAnimating}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AnimationControls
