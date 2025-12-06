import RulesList from '../components/grammar/RulesList';
import ComicBubble from '../components/ui/ComicBubble';

export default function Grammar() {
  return (
    <div>
      <div className="rules-container">
        <ComicBubble
          avatar="🐱"
          message="Gelbe расскажет всё, что нужно знать о немецком языке!"
        />
        <RulesList />
      </div>
    </div>
  );
}