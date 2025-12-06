export default function TestStart({ wordsCount, onStartTest }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🐱</div>
      <h2 style={{ marginBottom: '1rem', color: '#000' }}>
        {wordsCount === 0 ? 'Добавь слова в словарь' : 'Готов к тесту?'}
      </h2>
      <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
        {wordsCount > 0
          ? `В тесте ${wordsCount} слов. Вводи немецкие переводы.`
          : 'Перейди в раздел "Слова" и добавь слова для изучения.'
        }
      </p>
      
      {wordsCount > 0 && (
        <button
          onClick={onStartTest}
          className="auth-button"
          style={{
            fontSize: '1.2rem',
            padding: '1rem 3rem',
            border: '2px solid #000',
            boxShadow: '3px 3px 0 #000'
          }}
        >
          🚀 Начать тест
        </button>
      )}
    </div>
  );
}