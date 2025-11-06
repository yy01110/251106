import React, { useState, useEffect, useCallback } from 'react';
import { Raindrop, Choice, GameStatus } from '../types';
import { createRaindrop, generateChoices, calculateScore } from '../utils/gameLogic';
import GameScreen from './GameScreen';

interface PracticeModeProps {
  onBack: () => void;
  onUpdateStats: (correct: number, wrong: number, score: number, wrongAnswers: any[]) => void;
}

const PracticeMode: React.FC<PracticeModeProps> = ({ onBack, onUpdateStats }) => {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [gameStatus, setGameStatus] = useState<GameStatus>('ready');
  const [raindrops, setRaindrops] = useState<Raindrop[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [nextDropId, setNextDropId] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<any[]>([]);
  const [showHint, setShowHint] = useState(false);

  // 테이블 선택 화면
  if (selectedTable === null) {
    return (
      <div className="mode-selection">
        <h2>연습할 단을 선택하세요</h2>
        <div className="table-selection">
          {[2, 3, 4, 5, 6, 7, 8, 9].map(table => (
            <button
              key={table}
              className="table-button"
              onClick={() => setSelectedTable(table)}
            >
              {table}단
            </button>
          ))}
        </div>
        <button className="back-button" onClick={onBack}>
          ← 메인으로
        </button>
      </div>
    );
  }

  // 방울 생성
  const spawnRaindrop = useCallback(() => {
    if (gameStatus !== 'playing') return;
    
    const newDrop = createRaindrop(nextDropId, [selectedTable], 1.5);
    setRaindrops(prev => [...prev, newDrop]);
    setNextDropId(prev => prev + 1);
    
    // 선택지 생성 (첫 번째 방울에 대해서만)
    if (raindrops.length === 0) {
      setChoices(generateChoices(newDrop.answer));
    }
  }, [gameStatus, nextDropId, selectedTable, raindrops.length]);

  // 게임 시작
  const startGame = () => {
    setGameStatus('playing');
    setRaindrops([]);
    setScore(0);
    setCombo(0);
    setCorrectCount(0);
    setWrongCount(0);
    setNextDropId(0);
    setWrongAnswers([]);
    setShowHint(false);
  };

  // 방울 업데이트 (낙하)
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const interval = setInterval(() => {
      setRaindrops(prev => {
        return prev
          .map(drop => ({ ...drop, y: drop.y + drop.speed }))
          .filter(drop => drop.y < 600); // 화면 밖으로 나가면 제거
      });
    }, 16); // ~60 FPS

    return () => clearInterval(interval);
  }, [gameStatus]);

  // 방울 자동 생성
  useEffect(() => {
    if (gameStatus !== 'playing') return;
    if (raindrops.length >= 1) return; // 연습 모드는 한 번에 1개만

    const timeout = setTimeout(spawnRaindrop, 2000);
    return () => clearTimeout(timeout);
  }, [gameStatus, raindrops.length, spawnRaindrop]);

  // 답안 제출
  const handleAnswer = (answer: number) => {
    if (raindrops.length === 0) return;

    const currentDrop = raindrops[0];
    const isCorrect = answer === currentDrop.answer;

    if (isCorrect) {
      const points = calculateScore(10, combo);
      setScore(prev => prev + points);
      setCombo(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      
      // 방울 제거
      setRaindrops(prev => prev.filter(d => d.id !== currentDrop.id));
      
      // 다음 문제 생성
      setTimeout(spawnRaindrop, 500);
    } else {
      setCombo(0);
      setWrongCount(prev => prev + 1);
      
      // 오답 기록
      const wrongAnswer = {
        question: currentDrop.question,
        correctAnswer: currentDrop.answer,
        userAnswer: answer,
        timestamp: Date.now(),
        multiplicand: currentDrop.multiplicand,
        multiplier: currentDrop.multiplier
      };
      setWrongAnswers(prev => [...prev, wrongAnswer]);
      
      // 방울 제거하고 다음 문제
      setRaindrops(prev => prev.filter(d => d.id !== currentDrop.id));
      setTimeout(spawnRaindrop, 500);
    }
    
    setShowHint(false);
  };

  // 힌트 보기
  const handleShowHint = () => {
    setShowHint(true);
  };

  // 게임 종료
  const handleEndGame = () => {
    setGameStatus('gameOver');
    onUpdateStats(correctCount, wrongCount, score, wrongAnswers);
  };

  // 게임 오버 화면
  if (gameStatus === 'gameOver') {
    const accuracy = correctCount + wrongCount > 0 
      ? Math.round((correctCount / (correctCount + wrongCount)) * 100)
      : 0;

    return (
      <div className="game-over">
        <h2>연습 완료!</h2>
        <div className="results">
          <div className="result-item">
            <span className="result-label">점수</span>
            <span className="result-value">{score.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span className="result-label">정답</span>
            <span className="result-value correct">{correctCount}개</span>
          </div>
          <div className="result-item">
            <span className="result-label">오답</span>
            <span className="result-value wrong">{wrongCount}개</span>
          </div>
          <div className="result-item">
            <span className="result-label">정답률</span>
            <span className="result-value">{accuracy}%</span>
          </div>
        </div>
        <div className="game-over-buttons">
          <button className="retry-button" onClick={startGame}>
            다시 하기
          </button>
          <button className="menu-button" onClick={onBack}>
            메인으로
          </button>
        </div>
      </div>
    );
  }

  // 게임 준비 화면
  if (gameStatus === 'ready') {
    return (
      <div className="game-ready">
        <h2>{selectedTable}단 연습</h2>
        <p className="game-info">
          시간 제한 없이 천천히 연습하세요!<br />
          틀린 문제는 오답 노트에 자동 저장됩니다.
        </p>
        <button className="start-button" onClick={startGame}>
          시작하기
        </button>
        <button className="back-button" onClick={() => setSelectedTable(null)}>
          ← 단 선택으로
        </button>
      </div>
    );
  }

  // 게임 화면
  return (
    <GameScreen
      raindrops={raindrops}
      score={score}
      combo={combo}
      lives={999} // 연습 모드는 무제한
      choices={choices}
      onAnswer={handleAnswer}
      onPause={() => setGameStatus('paused')}
      onResume={() => setGameStatus('playing')}
      onEnd={handleEndGame}
      isPaused={gameStatus === 'paused'}
      showHint={showHint}
      onShowHint={handleShowHint}
      currentQuestion={raindrops[0]}
    />
  );
};

export default PracticeMode;

