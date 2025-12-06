export default function LoadingSpinner({ message = 'Загрузка...' }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '50vh',
      color: '#000',
      fontSize: '1.2rem'
    }}>
      🐱🐱 {message}
    </div>
  );
}