export default function RuleCard({ rule, index }) {
  const formatContent = (content) => {
    return content.split('\n').map((line, i) => {
      const hasIcon = line.includes('🐱') || line.includes('🎯') || line.includes('❗') || 
                     line.includes('📌') || line.includes('🔸') || line.includes('🔹') || 
                     line.includes('⏰');

      return (
        <p 
          key={i}
          style={{
            margin: '0.8rem 0',
            padding: hasIcon ? '0.5rem 1rem' : '0',
            background: getBackgroundColor(line),
            borderRadius: hasIcon ? '10px' : '0',
            borderLeft: (line.includes('🔸') || line.includes('🔹')) ? '4px solid #f87171' : 'none'
          }}
        >
          {line}
        </p>
      );
    });
  };

  const getBackgroundColor = (line) => {
    if (line.includes('🐱')) return '#fffaf0';
    if (line.includes('🎯')) return '#f0f9ff';
    if (line.includes('❗')) return '#fef2f2';
    if (line.includes('📌')) return '#f0fff4';
    if (line.includes('🔸') || line.includes('🔹')) return '#f8fafc';
    if (line.includes('⏰')) return '#fdf4ff';
    return 'transparent';
  };

  return (
    <div className="rule-card">
      <h3 className="rule-title">{rule.title}</h3>
      <div className="rule-content">
        {formatContent(rule.content)}
      </div>
    </div>
  );
}