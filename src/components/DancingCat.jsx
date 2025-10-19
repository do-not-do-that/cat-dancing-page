import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';

const DancingCat = () => {
  const [isAnimating, setIsAnimating] = useState(true);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat!</h1>

      <div className="cat-wrapper">
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat ${isAnimating ? 'dancing' : ''}`}
        />
      </div>

      <button
        className="control-button"
        onClick={toggleAnimation}
        aria-label={isAnimating ? 'Stop animation' : 'Start animation'}
      >
        {isAnimating ? '⏸ Stop Dancing' : '▶ Start Dancing'}
      </button>

      <p className="subtitle">
        {isAnimating ? 'Look at me dance! 🎵' : 'Click to make me dance! 🐱'}
      </p>
    </div>
  );
};

export default DancingCat;
