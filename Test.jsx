import { useTest } from '../hooks/useTest';
import TestStart from '../components/test/TestStart';
import TestQuestion from '../components/test/TestQuestion';
import TestResult from '../components/test/TestResult';
import TestFeedback from '../components/test/TestFeedback';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function Test() {
  const {
    words,
    loading,
    testStarted,
    currentWordIndex,
    userAnswer,
    result,
    score,
    startTest,
    checkAnswer,
    setUserAnswer
  } = useTest();

  if (loading) {
    return <LoadingSpinner message="🐱 Загрузка теста..." />;
  }

  const currentWord = words[currentWordIndex];

  return (
    <div>
      <div className="test-container">
        {!testStarted ? (
          <TestStart 
            wordsCount={words.length} 
            onStartTest={startTest} 
          />
        ) : (
          <>
            <TestQuestion
              currentWord={currentWord}
              userAnswer={userAnswer}
              onAnswerChange={setUserAnswer}
              onCheckAnswer={checkAnswer}
              result={result}
              wordsCount={words.length}
              currentIndex={currentWordIndex}
              score={score}
            />
            
            <TestFeedback 
              result={result} 
              correctAnswer={currentWord?.german} 
            />
          </>
        )}
        
        {!testStarted && currentWordIndex >= words.length - 1 && words.length > 0 && (
          <TestResult 
            score={score} 
            totalWords={words.length} 
            onRestart={startTest} 
          />
        )}
      </div>
    </div>
  );
}