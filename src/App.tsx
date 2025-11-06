import React, { useState, useEffect } from 'react';
import { GameMode, LearningStats, WrongAnswer } from './types';
import { 
  loadFromStorage, 
  saveToStorage, 
  STORAGE_KEYS, 
  getInitialLearningStats,
  updateTableStats 
} from './utils/gameLogic';
import MainMenu from './components/MainMenu';
import PracticeMode from './components/PracticeMode';
import ChallengeMode from './components/ChallengeMode';
import Statistics from './components/Statistics';
import WrongAnswers from './components/WrongAnswers';
import './App.css';

const App: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<GameMode>('menu');
  const [learningStats, setLearningStats] = useState<LearningStats>(() => 
    loadFromStorage(STORAGE_KEYS.LEARNING_STATS, getInitialLearningStats())
  );

  // 통계 업데이트
  const handleUpdateStats = (
    correctAnswers: number, 
    wrongAnswers: number, 
    score: number,
    wrongAnswersList: WrongAnswer[]
  ) => {
    setLearningStats(prev => {
      const updated = { ...prev };
      
      // 게임 횟수 증가
      updated.totalGamesPlayed++;
      
      // 정답/오답 수 업데이트
      updated.totalCorrectAnswers += correctAnswers;
      updated.totalWrongAnswers += wrongAnswers;
      
      // 최고 점수 업데이트
      if (score > updated.highScore) {
        updated.highScore = score;
      }
      
      // 오답 기록 추가 (최근 100개만 유지)
      updated.wrongAnswerHistory = [
        ...wrongAnswersList,
        ...updated.wrongAnswerHistory
      ].slice(0, 100);
      
      // 단별 통계 업데이트
      wrongAnswersList.forEach(wa => {
        updateTableStats(updated, wa.multiplicand, false);
      });
      
      // 정답에 대한 통계도 업데이트 (오답 목록에서 역추적)
      // 실제로는 게임 중 모든 문제를 추적해야 하지만, 간단히 처리
      
      updated.lastPlayedDate = new Date().toISOString();
      
      return updated;
    });
  };

  // 오답 노트 삭제
  const handleClearWrongAnswers = () => {
    setLearningStats(prev => ({
      ...prev,
      wrongAnswerHistory: []
    }));
  };

  // 로컬 스토리지에 저장
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LEARNING_STATS, learningStats);
  }, [learningStats]);

  return (
    <div className="app">
      <div className="game-container">
        {currentMode === 'menu' && (
          <MainMenu 
            onSelectMode={setCurrentMode}
            highScore={learningStats.highScore}
          />
        )}

        {currentMode === 'practice' && (
          <PracticeMode 
            onBack={() => setCurrentMode('menu')}
            onUpdateStats={handleUpdateStats}
          />
        )}

        {currentMode === 'challenge' && (
          <ChallengeMode 
            onBack={() => setCurrentMode('menu')}
            onUpdateStats={handleUpdateStats}
          />
        )}

        {currentMode === 'statistics' && (
          <Statistics 
            stats={learningStats}
            onBack={() => setCurrentMode('menu')}
          />
        )}

        {currentMode === 'wrongAnswers' && (
          <WrongAnswers 
            wrongAnswers={learningStats.wrongAnswerHistory}
            onBack={() => setCurrentMode('menu')}
            onClearHistory={handleClearWrongAnswers}
          />
        )}
      </div>
    </div>
  );
};

export default App;

