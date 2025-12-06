export default function TestFeedback({ result, correctAnswer }) {
  if (!result) {
    return (
      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        background: '#f0f9ff',
        borderRadius: '10px',
        color: '#0369a1',
        fontSize: '0.9rem',
        border: '2px solid #000'
      }}>
        💡 Нажми Enter для быстрой проверки ответа
      </div>
    );
  }

  if (result === 'correct') {
    return (
      <div className="comic-speech correct">
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>😻</div>
        <div style={{ textAlign: 'center', fontWeight: 'bold' }}>
          "Gelbe за тебя рад. Ты молодец!"
        </div>
      </div>
    );
  }

  return (
    <div className="comic-speech incorrect">
      <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>😿</div>
      <div style={{ textAlign: 'center', fontWeight: 'bold' }}>
        "Gelbe грустит... Правильный ответ:"
      </div>
      <div style={{ textAlign: 'center', fontWeight: 'bold', marginTop: '0.5rem', fontSize: '1.3rem' }}>
        "{correctAnswer}"
      </div>
    </div>
  );
}