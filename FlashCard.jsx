import { useState } from 'react';

export default function FlashCard({ word, onDelete }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <h3>{word.russian}</h3>
          </div>
          <div className="flashcard-back">
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{word.german}</h3>
            <div style={{ fontSize: '1rem', color: '#7c2d12' }}>
              Кликните для переворота
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="delete-button"
        style={{
          position: 'absolute',
          top: '5px',
          right: '5px',
          zIndex: 10
        }}
      >
        🗑️
      </button>
    </div>
  );
}