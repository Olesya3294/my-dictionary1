export default function NavLink({ id, label, currentPage, onClick }) {
  return (
    <button
      className={`nav-link ${currentPage === id ? 'active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}