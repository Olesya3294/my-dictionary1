import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const useFolders = () => {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [defaultFolderCreated, setDefaultFolderCreated] = useState(false);

  useEffect(() => {
    fetchFolders();
  }, []);

  const fetchFolders = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('folders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at');

      if (error) throw error;

      // Проверяем, есть ли папка "Животные"
      const hasAnimalsFolder = data?.some(folder => folder.name === 'Животные');
      
      // Если нет папки "Животные" и мы еще не создавали её
      if (!hasAnimalsFolder && !defaultFolderCreated) {
        setDefaultFolderCreated(true);
        await createAnimalsFolder(user.id);
      } else {
        setFolders(data || []);
        setLoading(false);
      }
    } catch (error) {
      console.error('Ошибка загрузки папок:', error);
      setLoading(false);
    }
  };

  const createAnimalsFolder = async (userId) => {
    try {
      // Сначала проверяем еще раз
      const { data: existingFolders } = await supabase
        .from('folders')
        .select('id')
        .eq('user_id', userId)
        .eq('name', 'Животные');

      if (existingFolders && existingFolders.length > 0) {
        // Папка уже существует
        await fetchFolders();
        return;
      }

      // Создаем папку
      const { data: newFolder, error: folderError } = await supabase
        .from('folders')
        .insert([{
          name: 'Животные',
          user_id: userId
        }])
        .select()
        .single();

      if (folderError) {
        // Если папка уже существует
        await fetchFolders();
        return;
      }

      if (newFolder) {
        // Добавляем слова
        await addDefaultWords(newFolder.id);
        // Ждем немного чтобы слова успели добавиться
        await new Promise(resolve => setTimeout(resolve, 300));
        // Загружаем обновленный список папок
        await fetchFolders();
      }
    } catch (error) {
      console.error('Ошибка создания папки:', error);
      setLoading(false);
    }
  };

  const addDefaultWords = async (folderId) => {
    try {
      // Проверяем, есть ли уже слова
      const { data: existingWords } = await supabase
        .from('words')
        .select('id')
        .eq('folder_id', folderId);

      if (existingWords && existingWords.length > 0) {
        return;
      }

      const animalsWords = [
        { russian: 'Кошка', german: 'Katze', folder_id: folderId },
        { russian: 'Собака', german: 'Hund', folder_id: folderId }
      ];

      await supabase
        .from('words')
        .insert(animalsWords);
    } catch (error) {
      console.error('Ошибка добавления слов:', error);
    }
  };

  const addFolder = async (folderName) => {
    if (!folderName.trim()) return { success: false, error: 'Название папки не может быть пустым' };

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { success: false, error: 'Пользователь не авторизован' };

      const { data, error } = await supabase
        .from('folders')
        .insert([{
          name: folderName,
          user_id: user.id
        }])
        .select();

      if (error) {
        if (error.code === '23505') {
          return { success: false, error: 'Папка с таким именем уже существует' };
        }
        throw error;
      }

      setFolders([...folders, data[0]]);
      return { success: true };
    } catch (error) {
      console.error('Ошибка создания папки:', error);
      return { success: false, error: error.message };
    }
  };

  const deleteFolder = async (folderId) => {
    if (!confirm('Удалить папку и все слова в ней?')) return { success: false };

    try {
      const { error } = await supabase
        .from('folders')
        .delete()
        .eq('id', folderId);

      if (error) throw error;

      setFolders(folders.filter(f => f.id !== folderId));
      return { success: true };
    } catch (error) {
      console.error('Ошибка удаления папки:', error);
      return { success: false, error: error.message };
    }
  };

  return {
    folders,
    loading,
    addFolder,
    deleteFolder,
    refetch: fetchFolders
  };
};