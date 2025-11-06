import React from 'react';
import { Raindrop, Choice } from '../types';
import { generateHint } from '../utils/gameLogic';

interface GameScreenProps {
  raindrops: Raindrop[];
  score: number;
  combo: number;
  lives: number;
  choices: Choice[];
  onAnswer: (answer: number) => void;
  onPause: () => void;
  onResume: () => void;
  onEnd: () => void;
  isPaused: boolean;
  showHint: boolean;
  onShowHint: () => void;
  currentQuestion?: Raindrop;
}

const GameScreen: React.FC<GameScreenProps> = ({
  raindrops,
  score,
  combo,
  lives,
  choices,
  onAnswer,
  onPause,
  onResume,
  onEnd,
  isPaused,
  showHint,
  onShowHint,
  currentQuestion
}) => {
  return (
    <div className="game-screen">
      {/* 상단 정보 */}
      <div className="game-header">
        <div className="score-display">
          <span className="label">점수</span>
          <span className="value">{score.toLocaleString()}</span>
        </div>
        
        {combo > 0 && (
          <div className="combo-display">
            <span className="combo-text">COMBO</span>
            <span className="combo-value">×{combo}</span>
          </div>
        )}
        
        <div className="lives-display">
          {lives === 999 ? (
            <span>∞</span>
          ) : (
            Array.from({ length: lives }).map((_, i) => (
              <span key={i} className="heart">❤️</span>
            ))
          )}
        </div>
        
        <div className="game-controls">
          <button className="hint-button" onClick={onShowHint}>
            💡
          </button>
          <button className="pause-button" onClick={isPaused ? onResume : onPause}>
            {isPaused ? '▶️' : '⏸️'}
          </button>
          <button className="end-button" onClick={onEnd}>
            🏁
          </button>
        </div>
      </div>

      {/* 게임 플레이 영역 */}
      <div className="game-area">
        {/* 방울들 */}
        {raindrops.map(drop => (
          <div
            key={drop.id}
            className="raindrop"
            style={{
              left: `${drop.x}%`,
              top: `${drop.y}px`,
            }}
          >
            <div className="raindrop-bubble">
              <span className="question-text">{drop.question}</span>
            </div>
          </div>
        ))}

        {/* 캐릭터 */}
        <div className="character-container">
          <div className="character">🐻</div>
          <div className="umbrella">☂️</div>
        </div>

        {/* 바닥 라인 */}
        <div className="ground-line"></div>
      </div>

      {/* 힌트 표시 */}
      {showHint && currentQuestion && (
        <div className="hint-display">
          💡 힌트: {generateHint(currentQuestion.multiplicand, currentQuestion.multiplier)}
        </div>
      )}

      {/* 답안 선택 영역 */}
      <div className="answer-area">
        <div className="choices">
          {choices.map((choice, index) => (
            <button
              key={index}
              className="choice-button"
              onClick={() => onAnswer(choice.value)}
              disabled={isPaused}
            >
              {choice.value}
            </button>
          ))}
        </div>
      </div>

      {/* 일시정지 오버레이 */}
      {isPaused && (
        <div className="pause-overlay">
          <div className="pause-menu">
            <h2>일시정지</h2>
            <button className="resume-button" onClick={onResume}>
              계속하기
            </button>
            <button className="quit-button" onClick={onEnd}>
              그만하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameScreen;

