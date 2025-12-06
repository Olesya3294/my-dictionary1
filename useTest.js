import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useTest = () => {
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [testStarted, setTestStarted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllWords();
  }, []);

  const fetchAllWords = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data: foldersData } = await supabase
        .from('folders')
        .select('id')
        .eq('user_id', user.id);

      if (!foldersData || foldersData.length === 0) {
        setWords([]);
        setLoading(false);
        return;
      }

      const folderIds = foldersData.map(f => f.id);
      
      const { data, error } = await supabase
        .from('words')
        .select('*')
        .in('folder_id', folderIds);

      if (error) throw error;
      
      // Убираем дубликаты по немецкому слову
      const uniqueWords = [];
      const seenGermanWords = new Set();
      
      data.forEach(word => {
        const germanLower = word.german.toLowerCase();
        if (!seenGermanWords.has(germanLower)) {
          seenGermanWords.add(germanLower);
          uniqueWords.push(word);
        }
      });
      
      const shuffled = [...uniqueWords].sort(() => Math.random() - 0.5);
      setWords(shuffled);
    } catch (error) {
      console.error('Ошибка загрузки слов:', error);
    } finally {
      setLoading(false);
    }
  };

  const startTest = () => {
    if (words.length === 0) {
      alert('Добавьте слова в словарь перед началом теста!');
      return;
    }
    setTestStarted(true);
    setCurrentWordIndex(0);
    setScore(0);
    setUserAnswer('');
    setResult(null);
  };

  const checkAnswer = () => {
    if (!words.length || !testStarted) return;
    
    const currentWord = words[currentWordIndex];
    const isCorrect = userAnswer.trim().toLowerCase() === currentWord.german.toLowerCase();
    
    setResult(isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setResult(null);
      setUserAnswer('');
      
      if (currentWordIndex < words.length - 1) {
        setCurrentWordIndex(currentWordIndex + 1);
      } else {
        setTestStarted(false);
      }
    }, 2000);
  };

  return {
    words,
    loading,
    testStarted,
    currentWordIndex,
    userAnswer,
    result,
    score,
    startTest,
    checkAnswer,
    setUserAnswer
  };
};