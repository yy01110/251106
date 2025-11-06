import React, { useState, useEffect, useCallback } from 'react';
import { Raindrop, Choice, GameStatus, Difficulty } from '../types';
import { createRaindrop, generateChoices, calculateScore, getDifficultySettings } from '../utils/gameLogic';
import GameScreen from './GameScreen';

interface ChallengeModeProps {
  onBack: () => void;
  onUpdateStats: (correct: number, wrong: number, score: number, wrongAnswers: any[]) => void;
}

const ChallengeMode: React.FC<ChallengeModeProps> = ({ onBack, onUpdateStats }) => {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [gameStatus, setGameStatus] = useState<GameStatus>('ready');
  const [raindrops, setRaindrops] = useState<Raindrop[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [nextDropId, setNextDropId] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<any[]>([]);
  const [showHint, setShowHint] = useState(false);

  // 난이도 선택 화면
  if (difficulty === null) {
    return (
      <div className="mode-selection">
        <h2>난이도를 선택하세요</h2>
        <div className="difficulty-selection">
          <button
            className="difficulty-button easy"
            onClick={() => setDifficulty('easy')}
          >
            <span className="difficulty-icon">😊</span>
            <span className="difficulty-name">쉬움</span>
            <span className="difficulty-desc">2, 5, 10단 / 느린 속도</span>
          </button>
          
          <button
            className="difficulty-button normal"
            onClick={() => setDifficulty('normal')}
          >
            <span className="difficulty-icon">😎</span>
            <span className="difficulty-name">보통</span>
            <span className="difficulty-desc">2~5단 / 보통 속도</span>
          </button>
          
          <button
            className="difficulty-button hard"
            onClick={() => setDifficulty('hard')}
          >
            <span className="difficulty-icon">🔥</span>
            <span className="difficulty-name">어려움</span>
            <span className="difficulty-desc">2~9단 / 빠른 속도</span>
          </button>
        </div>
        <button className="back-button" onClick={onBack}>
          ← 메인으로
        </button>
      </div>
    );
  }

  const settings = getDifficultySettings(difficulty);

  // 방울 생성
  const spawnRaindrop = useCallback(() => {
    if (gameStatus !== 'playing') return;
    if (raindrops.length >= settings.maxDrops) return;
    
    const newDrop = createRaindrop(nextDropId, settings.tables, settings.dropSpeed);
    setRaindrops(prev => [...prev, newDrop]);
    setNextDropId(prev => prev + 1);
    
    // 선택지 생성 (첫 번째 방울에 대해서만)
    if (raindrops.length === 0) {
      setChoices(generateChoices(newDrop.answer));
    }
  }, [gameStatus, nextDropId, settings, raindrops.length]);

  // 게임 시작
  const startGame = () => {
    setGameStatus('playing');
    setRaindrops([]);
    setScore(0);
    setCombo(0);
    setLives(settings.lives);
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
        const updated = prev.map(drop => ({ ...drop, y: drop.y + drop.speed }));
        
        // 바닥에 닿은 방울 체크
        const hitGround = updated.filter(drop => drop.y >= 500);
        if (hitGround.length > 0) {
          // 생명 감소
          setLives(current => {
            const newLives = current - hitGround.length;
            if (newLives <= 0) {
              setGameStatus('gameOver');
            }
            return Math.max(0, newLives);
          });
          
          setCombo(0); // 콤보 리셋
          setWrongCount(prev => prev + hitGround.length);
          
          // 오답 기록
          hitGround.forEach(drop => {
            setWrongAnswers(prev => [...prev, {
              question: drop.question,
              correctAnswer: drop.answer,
              userAnswer: -1, // 놓친 경우
              timestamp: Date.now(),
              multiplicand: drop.multiplicand,
              multiplier: drop.multiplier
            }]);
          });
        }
        
        return updated.filter(drop => drop.y < 500);
      });
    }, 16); // ~60 FPS

    return () => clearInterval(interval);
  }, [gameStatus]);

  // 방울 자동 생성
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const interval = setInterval(() => {
      spawnRaindrop();
    }, 2000); // 2초마다 생성

    return () => clearInterval(interval);
  }, [gameStatus, spawnRaindrop]);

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
      
      // 다음 문제의 선택지 생성
      if (raindrops.length > 1) {
        setChoices(generateChoices(raindrops[1].answer));
      }
    } else {
      setCombo(0);
      setWrongCount(prev => prev + 1);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameStatus('gameOver');
        }
        return newLives;
      });
      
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
      
      // 방울 제거
      setRaindrops(prev => prev.filter(d => d.id !== currentDrop.id));
      
      // 다음 문제의 선택지 생성
      if (raindrops.length > 1) {
        setChoices(generateChoices(raindrops[1].answer));
      }
    }
    
    setShowHint(false);
  };

  // 힌트 보기
  const handleShowHint = () => {
    setShowHint(true);
    // 힌트 사용 시 점수 약간 감소
    setScore(prev => Math.max(0, prev - 5));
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
        <h2>게임 종료!</h2>
        <div className="final-score-big">{score.toLocaleString()}</div>
        <div className="results">
          <div className="result-item">
            <span className="result-label">정답</span>
            <span className="result-value correct">{correctCount}개</span>
          </div>
          <div className="result-item">
            <span className="result-label">오답</span>
            <span className="result-value wrong">{wrongCount}개</span>
          </div>
          <div className="result-item">
            <span className="result-label">최대 콤보</span>
            <span className="result-value">{combo}연속</span>
          </div>
          <div className="result-item">
            <span className="result-label">정답률</span>
            <span className="result-value">{accuracy}%</span>
          </div>
        </div>
        
        {score > 0 && (
          <div className="encouragement">
            {score >= 1000 ? '🏆 대단해요!' : score >= 500 ? '👍 잘했어요!' : '💪 다음엔 더 잘할 수 있어요!'}
          </div>
        )}
        
        <div className="game-over-buttons">
          <button className="retry-button" onClick={startGame}>
            다시 도전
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
        <h2>도전 모드 - {difficulty === 'easy' ? '쉬움' : difficulty === 'normal' ? '보통' : '어려움'}</h2>
        <div className="game-info">
          <p>📚 출제 범위: {settings.tables.join(', ')}단</p>
          <p>❤️ 생명: {settings.lives}개</p>
          <p>⚡ 속도: {difficulty === 'easy' ? '느림' : difficulty === 'normal' ? '보통' : '빠름'}</p>
          <p>🎯 목표: 최고 점수 달성!</p>
        </div>
        <button className="start-button" onClick={startGame}>
          시작하기
        </button>
        <button className="back-button" onClick={() => setDifficulty(null)}>
          ← 난이도 선택으로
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
      lives={lives}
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

export default ChallengeMode;

