import React from 'react';
import { LearningStats } from '../types';

interface StatisticsProps {
  stats: LearningStats;
  onBack: () => void;
}

const Statistics: React.FC<StatisticsProps> = ({ stats, onBack }) => {
  const totalQuestions = stats.totalCorrectAnswers + stats.totalWrongAnswers;
  const overallAccuracy = totalQuestions > 0
    ? Math.round((stats.totalCorrectAnswers / totalQuestions) * 100)
    : 0;

  // 단별 통계를 배열로 변환하고 정렬
  const tableStatsArray = Object.entries(stats.tableStats)
    .map(([table, data]) => ({
      table: parseInt(table),
      ...data
    }))
    .sort((a, b) => a.table - b.table);

  return (
    <div className="statistics-screen">
      <h2>📊 학습 통계</h2>

      {/* 전체 통계 */}
      <div className="overall-stats">
        <div className="stat-card">
          <div className="stat-icon">🎮</div>
          <div className="stat-content">
            <div className="stat-label">총 게임 수</div>
            <div className="stat-value">{stats.totalGamesPlayed}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <div className="stat-label">최고 점수</div>
            <div className="stat-value">{stats.highScore.toLocaleString()}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">총 정답 수</div>
            <div className="stat-value">{stats.totalCorrectAnswers}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-label">전체 정답률</div>
            <div className="stat-value">{overallAccuracy}%</div>
          </div>
        </div>
      </div>

      {/* 단별 통계 */}
      <div className="table-stats-section">
        <h3>단별 정답률</h3>
        {tableStatsArray.length > 0 ? (
          <div className="table-stats-grid">
            {tableStatsArray.map(({ table, correct, wrong, accuracy }) => {
              const total = correct + wrong;
              return (
                <div key={table} className="table-stat-card">
                  <div className="table-number">{table}단</div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${accuracy}%` }}
                    ></div>
                  </div>
                  <div className="table-stat-details">
                    <span className="accuracy">{accuracy}%</span>
                    <span className="count">({correct}/{total})</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="no-data">
            <p>아직 학습 기록이 없습니다.</p>
            <p>게임을 플레이하면 통계가 표시됩니다!</p>
          </div>
        )}
      </div>

      {/* 취약한 단 분석 */}
      {tableStatsArray.length > 0 && (
        <div className="weak-tables-section">
          <h3>💪 더 연습이 필요한 단</h3>
          <div className="weak-tables">
            {tableStatsArray
              .filter(t => t.accuracy < 70 && (t.correct + t.wrong) >= 5)
              .sort((a, b) => a.accuracy - b.accuracy)
              .slice(0, 3)
              .map(({ table, accuracy }) => (
                <div key={table} className="weak-table-badge">
                  {table}단 ({accuracy}%)
                </div>
              ))}
            {tableStatsArray.filter(t => t.accuracy < 70 && (t.correct + t.wrong) >= 5).length === 0 && (
              <p className="no-weak-tables">모든 단을 잘하고 있어요! 🎉</p>
            )}
          </div>
        </div>
      )}

      <button className="back-button" onClick={onBack}>
        ← 메인으로
      </button>
    </div>
  );
};

export default Statistics;

