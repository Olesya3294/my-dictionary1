import RuleCard from './RuleCard';
import { grammarRules } from '../../data/grammarRules';

export default function RulesList() {
  return (
    <div className="rules-container">
      {grammarRules.map((rule, index) => (
        <RuleCard key={index} rule={rule} index={index} />
      ))}
    </div>
  );
}