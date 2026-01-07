import './WelcomeScreen.css';

function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <h1 className="welcome-title">🎓 상식 마스터</h1>
        <p className="welcome-message">지식의 세계로 오신 것을 환영합니다</p>
        <p className="welcome-description">
          100가지 상식 문제에 도전해보세요!
        </p>
        <button className="start-button" onClick={onStart}>
          🚀 도전 시작
        </button>
      </div>
    </div>
  );
}

export default WelcomeScreen;
