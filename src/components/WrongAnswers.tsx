import React, { useState } from 'react';
import { WrongAnswer } from '../types';

interface WrongAnswersProps {
  wrongAnswers: WrongAnswer[];
  onBack: () => void;
  onClearHistory: () => void;
}

const WrongAnswers: React.FC<WrongAnswersProps> = ({ wrongAnswers, onBack, onClearHistory }) => {
  const [filterTable, setFilterTable] = useState<number | null>(null);

  // 필터링된 오답 목록
  const filteredAnswers = filterTable
    ? wrongAnswers.filter(wa => wa.multiplicand === filterTable)
    : wrongAnswers;

  // 오답이 있는 단 목록
  const tablesWithErrors = Array.from(
    new Set(wrongAnswers.map(wa => wa.multiplicand))
  ).sort((a, b) => a - b);

  // 날짜 포맷팅
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;
    if (diffHours < 24) return `${diffHours}시간 전`;
    if (diffDays < 7) return `${diffDays}일 전`;
    
    return date.toLocaleDateString('ko-KR');
  };

  return (
    <div className="wrong-answers-screen">
      <h2>📝 오답 노트</h2>

      {wrongAnswers.length === 0 ? (
        <div className="no-data">
          <div className="empty-icon">✨</div>
          <p>아직 틀린 문제가 없습니다!</p>
          <p>게임을 플레이하면 틀린 문제가 여기에 저장됩니다.</p>
        </div>
      ) : (
        <>
          {/* 필터 버튼 */}
          <div className="filter-section">
            <button
              className={`filter-button ${filterTable === null ? 'active' : ''}`}
              onClick={() => setFilterTable(null)}
            >
              전체 ({wrongAnswers.length})
            </button>
            {tablesWithErrors.map(table => {
              const count = wrongAnswers.filter(wa => wa.multiplicand === table).length;
              return (
                <button
                  key={table}
                  className={`filter-button ${filterTable === table ? 'active' : ''}`}
                  onClick={() => setFilterTable(table)}
                >
                  {table}단 ({count})
                </button>
              );
            })}
          </div>

          {/* 오답 목록 */}
          <div className="wrong-answers-list">
            {filteredAnswers.length === 0 ? (
              <div className="no-filtered-data">
                <p>해당 단에 틀린 문제가 없습니다.</p>
              </div>
            ) : (
              filteredAnswers.slice().reverse().map((wa, index) => (
                <div key={index} className="wrong-answer-card">
                  <div className="wrong-answer-header">
                    <span className="table-badge">{wa.multiplicand}단</span>
                    <span className="timestamp">{formatDate(wa.timestamp)}</span>
                  </div>
                  <div className="wrong-answer-content">
                    <div className="question-display">
                      <span className="question">{wa.question}</span>
                      <span className="equals">=</span>
                      <span className="answer correct-answer">{wa.correctAnswer}</span>
                    </div>
                    {wa.userAnswer !== -1 && (
                      <div className="user-answer-display">
                        <span className="label">내 답:</span>
                        <span className="answer wrong-answer">{wa.userAnswer}</span>
                      </div>
                    )}
                    {wa.userAnswer === -1 && (
                      <div className="missed-display">
                        <span className="missed-label">⏱️ 시간 초과</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* 기록 삭제 버튼 */}
          <div className="actions">
            <button 
              className="clear-button"
              onClick={() => {
                if (window.confirm('오답 노트를 모두 삭제하시겠습니까?')) {
                  onClearHistory();
                }
              }}
            >
              🗑️ 기록 삭제
            </button>
          </div>
        </>
      )}

      <button className="back-button" onClick={onBack}>
        ← 메인으로
      </button>
    </div>
  );
};

export default WrongAnswers;

