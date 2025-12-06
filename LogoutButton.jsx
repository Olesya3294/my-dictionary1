import { supabase } from '../../lib/supabase';

export default function LogoutButton() {
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      window.location.reload();
    } catch (error) {
      console.error('Ошибка выхода:', error);
      alert('Не удалось выйти. Попробуйте еще раз.');
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="logout-button"
    >
      Выйти
    </button>
  );
}