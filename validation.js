// Проверка, содержит ли строка только латинские символы и немецкие специфические символы
export const isValidGermanWord = (word) => {
  // Регулярное выражение для немецких символов: латинские буквы, умлауты (ä, ö, ü), эсцет (ß), дефисы, апострофы
  const germanRegex = /^[a-zA-ZäöüÄÖÜß\s\-\']+$/;
  return germanRegex.test(word);
};

// Автоматическое исправление некоторых распространенных ошибок
export const fixGermanInput = (text) => {
  if (!text) return text;
  
  let fixedText = text;
  
  // Замена русских букв, похожих на латинские
  const replacements = {
    'а': 'a', 'А': 'A',
    'е': 'e', 'Е': 'E',
    'о': 'o', 'О': 'O',
    'р': 'p', 'Р': 'P',
    'с': 'c', 'С': 'C',
    'у': 'y', 'У': 'Y',
    'х': 'x', 'Х': 'X',
    'к': 'k', 'К': 'K',
    'м': 'm', 'М': 'M',
    'т': 't', 'Т': 'T',
    'в': 'b', 'В': 'B',
    'н': 'h', 'Н': 'H'
  };
  
  // Применяем замены
  Object.keys(replacements).forEach(russianChar => {
    const latinChar = replacements[russianChar];
    const regex = new RegExp(russianChar, 'g');
    fixedText = fixedText.replace(regex, latinChar);
  });
  
  return fixedText;
};

// Функция для форматирования немецких слов (первая буква заглавная, остальные строчные для существительных)
export const formatGermanNoun = (word) => {
  if (!word) return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};