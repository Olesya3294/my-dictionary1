export default function TestResult({ score, totalWords, onRestart }) {
  const percentage = Math.round((score / totalWords) * 100);
  
  const getResultMessage = () => {
    if (score === totalWords) return "Потрясающе! Gelbe гордится тобой!";
    if (score >= totalWords * 0.7) return "Отлично! Продолжай в том же духе!";
    return "Хорошая попытка! Продолжай учиться!";
  };

  const getResultEmoji = () => {
    if (score === totalWords) return '😻';
    if (score >= totalWords * 0.7) return '😺';
    return '🐱';
  };

  return (
    <div style={{
      marginTop: '3rem',
      padding: '2rem',
      background: 'linear-gradient(135deg, #000, #333)',
      color: 'white',
      borderRadius: '20px',
      textAlign: 'center',
      border: '3px solid #000'
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</div>
      <h2 style={{ marginBottom: '1rem' }}>Тест завершен!</h2>
      <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
        Результат: {score} из {totalWords}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        {percentage}%
      </div>
      
      <div style={{
        padding: '1rem',
        background: 'rgba(255,255,255,0.2)',
        borderRadius: '10px',
        marginBottom: '1rem',
        border: '2px solid #fff'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          {getResultEmoji()}
        </div>
        <div>{getResultMessage()}</div>
      </div>
      
      <button
        onClick={onRestart}
        style={{
          marginTop: '1rem',
          padding: '1rem 2rem',
          background: 'rgba(255,255,255,0.2)',
          color: 'white',
          border: '2px solid white',
          borderRadius: '10px',
          fontSize: '1.1rem',
          cursor: 'pointer'
        }}
      >
        Пройти еще раз
      </button>
    </div>
  );
}