import React from 'react';
import { GameMode } from '../types';

interface MainMenuProps {
  onSelectMode: (mode: GameMode) => void;
  highScore: number;
}

const MainMenu: React.FC<MainMenuProps> = ({ onSelectMode, highScore }) => {
  return (
    <div className="main-menu">
      <div className="game-title">
        <h1>🌧️ 구구단 산성비 게임</h1>
        <p className="subtitle">재미있게 배우는 곱셈구구!</p>
      </div>

      <div className="character-display">
        <div className="character">🐻</div>
        <div className="umbrella">☂️</div>
      </div>

      <div className="menu-buttons">
        <button 
          className="menu-button practice"
          onClick={() => onSelectMode('practice')}
        >
          <span className="button-icon">📚</span>
          <span className="button-text">연습 모드</span>
          <span className="button-desc">원하는 단을 연습해요</span>
        </button>

        <button 
          className="menu-button challenge"
          onClick={() => onSelectMode('challenge')}
        >
          <span className="button-icon">🏆</span>
          <span className="button-text">도전 모드</span>
          <span className="button-desc">고득점에 도전해요</span>
        </button>

        <button 
          className="menu-button statistics"
          onClick={() => onSelectMode('statistics')}
        >
          <span className="button-icon">📊</span>
          <span className="button-text">학습 통계</span>
          <span className="button-desc">내 실력을 확인해요</span>
        </button>

        <button 
          className="menu-button wrong-answers"
          onClick={() => onSelectMode('wrongAnswers')}
        >
          <span className="button-icon">📝</span>
          <span className="button-text">오답 노트</span>
          <span className="button-desc">틀린 문제를 복습해요</span>
        </button>
      </div>

      <div className="high-score">
        <span className="high-score-label">최고 점수</span>
        <span className="high-score-value">{highScore.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default MainMenu;

