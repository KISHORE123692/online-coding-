import React from 'react';
import { Trophy } from 'lucide-react';
import './Leaderboard.css';

const MOCK_LEADERS = [
  { rank: 1, name: "Alex Chen", score: 24500, avatar: "AC" },
  { rank: 2, name: "Jessica Wong", score: 23100, avatar: "JW" },
  { rank: 3, name: "Samir Patel", score: 21850, avatar: "SP" },
  { rank: 4, name: "Kishore", score: 20400, avatar: "K", isCurrentUser: true },
  { rank: 5, name: "Elena Rostova", score: 19900, avatar: "ER" }
];

const Leaderboard = () => {
  return (
    <div className="section-card leaderboard">
      <div className="section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Trophy size={20} color="var(--warning-color)" />
          <h2>Leaderboard</h2>
        </div>
      </div>
      
      <div className="leaderboard-list">
        {MOCK_LEADERS.map((user) => (
          <div key={user.rank} className={`leaderboard-item ${user.isCurrentUser ? 'current-user' : ''}`}>
            <span className={`rank rank-${user.rank}`}>{user.rank}</span>
            <div className="avatar">{user.avatar}</div>
            <div className="user-info">
              <span className="name">{user.name}</span>
            </div>
            <span className="score">{user.score.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
