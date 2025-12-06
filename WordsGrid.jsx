import FlashCard from './FlashCard';

export default function WordsGrid({ words, onDelete }) {
  if (words.length === 0) {
    return (
      <div style={{
        textAlign: 'center', 
        padding: '2rem', 
        color: '#666', 
        gridColumn: '1 / -1'
      }}>
        🐱 Пока нет слов в этой папке. Добавь первое слово!
      </div>
    );
  }

  return (
    <div className="words-grid">
      {words.map(word => (
        <FlashCard 
          key={word.id} 
          word={word} 
          onDelete={() => onDelete(word.id)} 
        />
      ))}
    </div>
  );
}