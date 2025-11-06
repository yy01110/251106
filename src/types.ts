// 게임 모드
export type GameMode = 'menu' | 'practice' | 'challenge' | 'statistics' | 'wrongAnswers';

// 난이도
export type Difficulty = 'easy' | 'normal' | 'hard';

// 게임 상태
export type GameStatus = 'ready' | 'playing' | 'paused' | 'gameOver';

// 방울 (산성비 문제)
export interface Raindrop {
  id: number;
  question: string; // 예: "3 × 4"
  answer: number;
  x: number; // 가로 위치 (%)
  y: number; // 세로 위치 (px)
  speed: number; // 낙하 속도
  multiplicand: number; // 피승수 (예: 3)
  multiplier: number; // 승수 (예: 4)
}

// 게임 설정
export interface GameSettings {
  mode: GameMode;
  difficulty: Difficulty;
  selectedTables: number[]; // 선택된 단 (예: [2, 3, 4])
  lives: number;
  dropSpeed: number;
  maxDrops: number; // 동시에 떨어지는 최대 방울 수
}

// 게임 통계
export interface GameStats {
  score: number;
  combo: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalQuestions: number;
  lives: number;
}

// 오답 기록
export interface WrongAnswer {
  question: string;
  correctAnswer: number;
  userAnswer: number;
  timestamp: number;
  multiplicand: number;
  multiplier: number;
}

// 학습 통계 (로컬 스토리지용)
export interface LearningStats {
  totalGamesPlayed: number;
  totalCorrectAnswers: number;
  totalWrongAnswers: number;
  highScore: number;
  tableStats: {
    [key: number]: {
      correct: number;
      wrong: number;
      accuracy: number;
    };
  };
  wrongAnswerHistory: WrongAnswer[];
  lastPlayedDate: string;
}

// 뱃지
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

// 선택지 (객관식용)
export interface Choice {
  value: number;
  isCorrect: boolean;
}

