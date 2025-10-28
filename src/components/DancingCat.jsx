import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import AnimationControls from './AnimationControls'
import '../styles/animations.css'
import './DancingCat.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)
  const [danceStyle, setDanceStyle] = useState('dance')

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const handleStyleChange = (style) => {
    setDanceStyle(style)
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? danceStyle : ''}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        onToggle={toggleAnimation}
        danceStyle={danceStyle}
        onStyleChange={handleStyleChange}
      />
    </div>
  )
}

export default DancingCat
