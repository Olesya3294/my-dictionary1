export default function AuthForm({ 
  isLogin, 
  onSubmit, 
  loading, 
  email, 
  setEmail, 
  password, 
  setPassword, 
  username, 
  setUsername 
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Ваш email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="form-input"
        required
      />
      
      <input
        type="password"
        placeholder="Ваш пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="form-input"
        required
      />
      
      {!isLogin && (
        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="form-input"
        />
      )}
      
      <button
        type="submit"
        disabled={loading}
        className="auth-button"
      >
        {loading ? 'Загрузка...' : (isLogin ? 'Войти' : 'Зарегистрироваться')}
      </button>
    </form>
  );
}