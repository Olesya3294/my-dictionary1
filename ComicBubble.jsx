export default function ComicBubble({ avatar, message, type = 'default' }) {
  const getStyles = () => {
    switch (type) {
      case 'correct':
        return {
          borderColor: '#16a34a',
          background: '#f0fff4'
        };
      case 'incorrect':
        return {
          borderColor: '#f87171',
          background: '#fef2f2'
        };
      default:
        return {
          borderColor: '#f87171',
          background: 'white'
        };
    }
  };

  const styles = getStyles();

  return (
    <div className="comic-bubble" style={styles}>
      <div className="kitty-avatar">{avatar}</div>
      <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
        {message}
      </div>
    </div>
  );
}