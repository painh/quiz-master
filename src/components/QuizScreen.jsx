import { useState, useEffect } from 'react';
import { quizData } from '../data/quizData';
import './QuizScreen.css';

function QuizScreen({ onRestart }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // 100문제 중 10문제를 랜덤으로 선택
    const shuffled = [...quizData].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10));
  }, []);

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    setShowResult(true);

    if (index === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  if (questions.length === 0) {
    return <div className="loading">로딩 중...</div>;
  }

  if (isFinished) {
    const percentage = (score / questions.length) * 100;
    let message = '';
    if (percentage === 100) message = '🏆 완벽합니다! 상식의 달인!';
    else if (percentage >= 80) message = '🎉 훌륭해요! 상식 마스터!';
    else if (percentage >= 60) message = '👍 좋아요! 조금만 더!';
    else if (percentage >= 40) message = '📚 더 공부해봐요!';
    else message = '💪 다시 도전해보세요!';

    return (
      <div className="quiz-screen">
        <div className="result-card">
          <h2>퀴즈 완료!</h2>
          <div className="score-display">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {questions.length}</span>
          </div>
          <p className="result-message">{message}</p>
          <button className="restart-button" onClick={onRestart}>
            🔄 다시 도전하기
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="quiz-screen">
      <div className="quiz-container">
        <div className="quiz-header">
          <span className="question-counter">
            문제 {currentIndex + 1} / {questions.length}
          </span>
          <span className="score-counter">
            점수: {score}
          </span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="question-card">
          <h2 className="question-text">{currentQuestion.question}</h2>

          <div className="options-container">
            {currentQuestion.options.map((option, index) => {
              let optionClass = 'option-button';
              if (showResult) {
                if (index === currentQuestion.answer) {
                  optionClass += ' correct';
                } else if (index === selectedAnswer) {
                  optionClass += ' wrong';
                }
              } else if (selectedAnswer === index) {
                optionClass += ' selected';
              }

              return (
                <button
                  key={index}
                  className={optionClass}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                >
                  <span className="option-number">{index + 1}</span>
                  <span className="option-text">{option}</span>
                </button>
              );
            })}
          </div>

          {showResult && (
            <button className="next-button" onClick={handleNext}>
              {currentIndex < questions.length - 1 ? '다음 문제 →' : '결과 보기 🎯'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizScreen;
