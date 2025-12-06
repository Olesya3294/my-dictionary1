import { isValidGermanWord, fixGermanInput } from '../../utils/validation';

export default function TestQuestion({ 
  currentWord, 
  userAnswer, 
  onAnswerChange, 
  onCheckAnswer, 
  result,
  wordsCount,
  currentIndex,
  score 
}) {
  
  const handleAnswerChange = (value) => {
    // Автоматическое исправление ввода
    const fixedValue = fixGermanInput(value);
    onAnswerChange(fixedValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !result) {
      if (userAnswer.trim() && isValidGermanWord(userAnswer)) {
        onCheckAnswer();
      }
    }
  };

  return (
    <>
      <div className="test-progress">
        Слово {currentIndex + 1} из {wordsCount}
        <span style={{ marginLeft: '2rem', color: '#16a34a', fontWeight: 'bold' }}>
          ✅ Правильно: {score}
        </span>
      </div>
      
      <div className="test-word">
        <div>
          <div style={{ fontSize: '1rem', color: '#666', marginBottom: '1rem' }}>
            Как будет по-немецки:
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#000' }}>
            {currentWord?.russian}
          </div>
        </div>
      </div>
      
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => handleAnswerChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Введите немецкое слово (только латинские буквы)..."
        className={`test-input ${result ? (result === 'correct' ? 'correct' : 'incorrect') : ''}`}
        disabled={result !== null}
        autoFocus
        style={{ 
          border: '2px solid #000',
          borderColor: userAnswer && !isValidGermanWord(userAnswer) ? '#dc2626' : '#000'
        }}
      />
      
      {userAnswer && !isValidGermanWord(userAnswer) && (
        <div style={{
          marginTop: '0.5rem',
          padding: '0.5rem',
          background: '#fef2f2',
          color: '#dc2626',
          borderRadius: '6px',
          fontSize: '0.9rem',
          border: '1px solid #fecaca'
        }}>
          ⚠️ Используйте только латинские буквы (a-z, ä, ö, ü, ß)
        </div>
      )}
      
      <button
        onClick={onCheckAnswer}
        disabled={result !== null || !userAnswer.trim() || !isValidGermanWord(userAnswer)}
        className="test-button"
        style={{ 
          border: '2px solid #000', 
          boxShadow: '3px 3px 0 #000',
          opacity: (!userAnswer.trim() || !isValidGermanWord(userAnswer)) ? 0.5 : 1,
          cursor: (!userAnswer.trim() || !isValidGermanWord(userAnswer)) ? 'not-allowed' : 'pointer'
        }}
      >
        {result ? 'Проверяем...' : 'Проверить'}
      </button>
    </>
  );
}