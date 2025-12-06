import { useState } from 'react';
import { supabase } from '../lib/supabase';
import AuthForm from '../components/auth/AuthForm';
import AuthMessage from '../components/auth/AuthMessage';
import ComicBubble from '../components/ui/ComicBubble';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isLogin) {
        await handleLogin();
      } else {
        await handleSignup();
      }
    } catch (error) {
      setMessage(`Ошибка: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    setMessage('Успешный вход! Добро пожаловать в Gelbe Katze!');
  };

  const handleSignup = async () => {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });
    
    if (authError) throw authError;
    
    if (authData.user) {
      await createUserProfile(authData.user);
      setMessage('Регистрация успешна! Добро пожаловать в семью Gelbe Katze! 🐱');
      setIsLogin(true);
    }
  };

  const createUserProfile = async (user) => {
    const { error } = await supabase.from('profiles').insert([{
      id: user.id,
      username: username || email.split('@')[0]
    }]);

    if (error) {
      console.log('Ошибка создания профиля:', error);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1 className="auth-title blippo-font" style={{ fontSize: '2.5rem' }}>
          🐱 Gelbe Katze
        </h1>
        
        <ComicBubble 
          avatar="🐱"
          message="Willkommen! Давай учить немецкий вместе!"
        />
        
        <AuthForm
          isLogin={isLogin}
          onSubmit={handleAuth}
          loading={loading}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          username={username}
          setUsername={setUsername}
        />
        
        <AuthMessage message={message} />
        
        <div className="auth-switch">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="switch-button"
          >
            {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
          </button>
        </div>
      </div>
    </div>
  );
}