import { useState, useEffect } from 'react';
import { useFolders } from '../hooks/useFolders';
import { useWords } from '../hooks/useWords';
import FolderList from '../components/words/FolderList';
import WordsGrid from '../components/words/WordsGrid';
import WordForm from '../components/words/WordForm';
import ComicBubble from '../components/ui/ComicBubble';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function Words() {
  const [currentFolder, setCurrentFolder] = useState(null);
  const { folders, loading: foldersLoading, addFolder, deleteFolder } = useFolders();
  const { words, addWord, deleteWord, loading: wordsLoading } = useWords(currentFolder?.id);

  useEffect(() => {
    if (folders.length > 0 && !currentFolder) {
      setCurrentFolder(folders[0]);
    }
  }, [folders, currentFolder]);

  if (foldersLoading) {
    return <LoadingSpinner message="🐱 Загрузка папок..." />;
  }

  return (
    <div>
      <ComicBubble
        avatar="🐱"
        message="Ура! Новые слова! Ты на шаг ближе к стране Gelbe."
      />
      
      <div className="words-layout">
        <FolderList 
          currentFolder={currentFolder}
          onFolderSelect={setCurrentFolder}
          folders={folders}
          onAddFolder={addFolder}
          onDeleteFolder={deleteFolder}
        />
        
        <div className="words-panel">
          {currentFolder ? (
            <>
              <h2 className="current-folder">Слова в "{currentFolder.name}"</h2>
              {wordsLoading ? (
                <LoadingSpinner message="🐱 Загрузка слов..." />
              ) : (
                <>
                  <WordsGrid words={words} onDelete={deleteWord} />
                  <WordForm 
                    folderId={currentFolder.id}
                    onAddWord={addWord}
                  />
                </>
              )}
            </>
          ) : (
            <div style={{textAlign: 'center', padding: '2rem', color: '#666'}}>
              🐱 Создай первую папку для слов!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}