import { useState } from 'react';
import { isValidGermanWord, fixGermanInput, formatGermanNoun } from '../../utils/validation';

export default function WordForm({ folderId, onAddWord }) {
  const [newWord, setNewWord] = useState({ russian: '', german: '' });
  const [validationError, setValidationError] = useState('');

  const handleGermanChange = (value) => {
    // Автоматическое исправление ввода
    const fixedValue = fixGermanInput(value);
    setNewWord({ ...newWord, german: fixedValue });
    
    // Валидация
    if (value && !isValidGermanWord(fixedValue)) {
      setValidationError('Немецкие слова пишутся только латинскими буквами (a-z, ä, ö, ü, ß)');
    } else {
      setValidationError('');
    }
  };

  const handleAddWord = async () => {
    if (!newWord.russian || !newWord.german || !folderId) {
      alert('Заполните оба поля слова');
      return;
    }

    // Проверка валидности немецкого слова
    if (!isValidGermanWord(newWord.german)) {
      alert('Немецкие слова пишутся только латинскими буквами. Используйте a-z, ä, ö, ü, ß');
      return;
    }

    // Форматируем существительное (первая буква заглавная)
    const formattedGerman = formatGermanNoun(newWord.german.trim());

    const result = await onAddWord({
      russian: newWord.russian.trim(),
      german: formattedGerman,
      folder_id: folderId
    });

    if (result.success) {
      setNewWord({ russian: '', german: '' });
      setValidationError('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddWord();
    }
  };

  return (
    <div className="add-word-form">
      <input
        type="text"
        placeholder="Русское слово"
        value={newWord.russian}
        onChange={(e) => setNewWord({...newWord, russian: e.target.value})}
        className="add-word-input"
      />
      <input
        type="text"
        placeholder="Немецкое слово (только латинские буквы)"
        value={newWord.german}
        onChange={(e) => handleGermanChange(e.target.value)}
        className="add-word-input"
        onKeyPress={handleKeyPress}
        style={{
          borderColor: validationError ? '#dc2626' : '#e2e8f0',
          background: validationError ? '#fef2f2' : '#f7fafc'
        }}
      />
      <button onClick={handleAddWord} className="add-word-button">
        Добавить
      </button>
      
      {validationError && (
        <div style={{
          gridColumn: '1 / -1',
          padding: '0.5rem',
          background: '#fef2f2',
          color: '#dc2626',
          borderRadius: '6px',
          fontSize: '0.9rem',
          border: '1px solid #fecaca'
        }}>
          ⚠️ {validationError}
        </div>
      )}
    </div>
  );
}