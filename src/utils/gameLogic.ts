import { Raindrop, Choice, Difficulty } from '../types';

// 구구단 문제 생성
export const generateQuestion = (tables: number[]): { multiplicand: number; multiplier: number; answer: number } => {
  const table = tables[Math.floor(Math.random() * tables.length)];
  const multiplier = Math.floor(Math.random() * 9) + 1; // 1-9
  const answer = table * multiplier;
  
  return {
    multiplicand: table,
    multiplier,
    answer
  };
};

// 방울 생성
export const createRaindrop = (id: number, tables: number[], speed: number): Raindrop => {
  const { multiplicand, multiplier, answer } = generateQuestion(tables);
  const x = Math.random() * 80 + 10; // 10-90% 범위
  
  return {
    id,
    question: `${multiplicand} × ${multiplier}`,
    answer,
    x,
    y: -50,
    speed,
    multiplicand,
    multiplier
  };
};

// 객관식 선택지 생성 (정답 1개 + 오답 3개)
export const generateChoices = (correctAnswer: number): Choice[] => {
  const choices: Choice[] = [{ value: correctAnswer, isCorrect: true }];
  const wrongAnswers = new Set<number>();
  
  // 오답 3개 생성
  while (wrongAnswers.size < 3) {
    let wrong: number;
    const random = Math.random();
    
    if (random < 0.3) {
      // 30%: 정답 ±1
      wrong = correctAnswer + (Math.random() < 0.5 ? 1 : -1);
    } else if (random < 0.6) {
      // 30%: 정답 ±5 이내
      wrong = correctAnswer + Math.floor(Math.random() * 10) - 5;
    } else {
      // 40%: 완전 랜덤 (1-81 범위)
      wrong = Math.floor(Math.random() * 81) + 1;
    }
    
    if (wrong !== correctAnswer && wrong > 0 && wrong <= 81) {
      wrongAnswers.add(wrong);
    }
  }
  
  wrongAnswers.forEach(value => {
    choices.push({ value, isCorrect: false });
  });
  
  // 섞기
  return choices.sort(() => Math.random() - 0.5);
};

// 난이도별 설정 가져오기
export const getDifficultySettings = (difficulty: Difficulty) => {
  switch (difficulty) {
    case 'easy':
      return {
        dropSpeed: 1.5,
        maxDrops: 2,
        tables: [2, 5, 10],
        lives: 5
      };
    case 'normal':
      return {
        dropSpeed: 2.5,
        maxDrops: 3,
        tables: [2, 3, 4, 5],
        lives: 3
      };
    case 'hard':
      return {
        dropSpeed: 3.5,
        maxDrops: 4,
        tables: [2, 3, 4, 5, 6, 7, 8, 9],
        lives: 3
      };
  }
};

// 콤보 보너스 계산
export const calculateComboBonus = (combo: number): number => {
  if (combo >= 10) return 5;
  if (combo >= 7) return 3;
  if (combo >= 5) return 2;
  if (combo >= 3) return 1.5;
  return 1;
};

// 점수 계산
export const calculateScore = (baseScore: number, combo: number): number => {
  const bonus = calculateComboBonus(combo);
  return Math.floor(baseScore * bonus);
};

// 로컬 스토리지 키
export const STORAGE_KEYS = {
  LEARNING_STATS: 'multiplicationRain_learningStats',
  HIGH_SCORE: 'multiplicationRain_highScore',
  BADGES: 'multiplicationRain_badges'
};

// 로컬 스토리지에서 데이터 가져오기
export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error loading from storage:', error);
    return defaultValue;
  }
};

// 로컬 스토리지에 데이터 저장
export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to storage:', error);
  }
};

// 학습 통계 초기화
export const getInitialLearningStats = () => ({
  totalGamesPlayed: 0,
  totalCorrectAnswers: 0,
  totalWrongAnswers: 0,
  highScore: 0,
  tableStats: {},
  wrongAnswerHistory: [],
  lastPlayedDate: new Date().toISOString()
});

// 단별 정답률 업데이트
export const updateTableStats = (
  stats: any,
  multiplicand: number,
  isCorrect: boolean
) => {
  if (!stats.tableStats[multiplicand]) {
    stats.tableStats[multiplicand] = { correct: 0, wrong: 0, accuracy: 0 };
  }
  
  if (isCorrect) {
    stats.tableStats[multiplicand].correct++;
  } else {
    stats.tableStats[multiplicand].wrong++;
  }
  
  const total = stats.tableStats[multiplicand].correct + stats.tableStats[multiplicand].wrong;
  stats.tableStats[multiplicand].accuracy = 
    Math.round((stats.tableStats[multiplicand].correct / total) * 100);
};

// 힌트 생성 (덧셈으로 표현)
export const generateHint = (multiplicand: number, multiplier: number): string => {
  const parts = Array(multiplier).fill(multiplicand);
  return `${parts.join(' + ')} = ?`;
};

