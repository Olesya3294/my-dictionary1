import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useWords = (folderId) => {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWords = async () => {
    if (!folderId) {
      setWords([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('words')
        .select('*')
        .eq('folder_id', folderId)
        .order('created_at');

      if (error) throw error;
      setWords(data || []);
    } catch (error) {
      console.error('Ошибка загрузки слов:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWords();
  }, [folderId]);

  const addWord = async (wordData) => {
    try {
      const { error } = await supabase
        .from('words')
        .insert([{
          russian: wordData.russian,
          german: wordData.german,
          folder_id: wordData.folder_id
        }]);

      if (error) throw error;
      await fetchWords();
      return { success: true };
    } catch (error) {
      console.error('Ошибка добавления слова:', error);
      return { success: false, error: error.message };
    }
  };

  const deleteWord = async (wordId) => {
    try {
      const { error } = await supabase
        .from('words')
        .delete()
        .eq('id', wordId);

      if (error) throw error;
      setWords(words.filter(w => w.id !== wordId));
      return { success: true };
    } catch (error) {
      console.error('Ошибка удаления слова:', error);
      return { success: false, error: error.message };
    }
  };

  return {
    words,
    loading,
    addWord,
    deleteWord,
    refetch: fetchWords
  };
};