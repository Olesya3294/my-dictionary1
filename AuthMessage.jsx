export default function AuthMessage({ message }) {
  if (!message) return null;

  const isError = message.includes('❌') || message.includes('Ошибка');
  
  return (
    <div style={{
      marginTop: '1rem',
      padding: '1rem',
      borderRadius: '10px',
      background: isError ? '#fed7d7' : '#f0fff4',
      color: isError ? '#742a2a' : '#22543d',
      textAlign: 'center',
      border: `2px solid ${isError ? '#dc2626' : '#16a34a'}`
    }}>
      {message}
    </div>
  );
}