import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import Auth from './pages/Auth';
import Layout from './components/layout/Layout';
import Words from './pages/Words';
import Grammar from './pages/Grammar';
import Test from './pages/Test';
import LoadingSpinner from './components/ui/LoadingSpinner';

import './styles/App.css';
import './styles/components/auth.css';
import './styles/components/words.css';
import './styles/components/test.css';
import './styles/components/layout.css';
import './styles/pages/grammar.css';
import './styles/pages/main.css';

function App() {
  const { session, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('words');

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fdba74 100%)',
        color: '#2d3748',
        fontSize: '1.5rem'
      }}>
        <div>Загрузка Gelbe Katze...</div>
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'words':
        return <Words />;
      case 'grammar':
        return <Grammar />;
      case 'test':
        return <Test />;
      default:
        return <Words />;
    }
  };

  return (
    <div className="app-container">
      <Layout currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-container">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;