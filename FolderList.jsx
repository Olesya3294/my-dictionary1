import { useState } from 'react';

export default function FolderList({ currentFolder, onFolderSelect, folders, onAddFolder, onDeleteFolder }) {
  const [newFolderName, setNewFolderName] = useState('');

  const handleAddFolder = async () => {
    if (!newFolderName.trim()) return;
    
    const result = await onAddFolder(newFolderName);
    if (result.success) {
      setNewFolderName('');
    }
  };

  return (
    <div className="folders-panel">
      <h2 className="folders-title"> Мои папки</h2>
      
      <div className="folder-list">
        {folders.map(folder => (
          <div
            key={folder.id}
            className={`folder-item ${currentFolder?.id === folder.id ? 'active' : ''}`}
            onClick={() => onFolderSelect(folder)}
          >
            <span>{folder.name}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteFolder(folder.id);
              }}
              className="delete-button"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
      
      <div className="add-folder-form">
        <input
          type="text"
          placeholder="Название папки"
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          className="add-folder-input"
          onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
        />
        <button onClick={handleAddFolder} className="add-folder-button">
          +
        </button>
      </div>
    </div>
  );
}