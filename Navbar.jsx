import NavLink from './NavLink';
import LogoutButton from './LogoutButton';

export default function Navbar({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'words', label: 'Слова' },
    { id: 'grammar', label: 'Правила' },
    { id: 'test', label: 'Тест' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand blippo-font" style={{ fontSize: '2.2rem' }}>
        <span style={{ fontSize: '2.5rem', marginRight: '0.5rem' }}>🐱</span>
        Gelbe Katze
      </div>
      
      <ul className="nav-links">
        {navItems.map(item => (
          <li key={item.id}>
            <NavLink
              id={item.id}
              label={item.label}
              currentPage={currentPage}
              onClick={() => setCurrentPage(item.id)}
            />
          </li>
        ))}
      </ul>
      
      <LogoutButton />
    </nav>
  );
}