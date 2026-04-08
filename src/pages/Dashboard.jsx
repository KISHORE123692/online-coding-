import React from 'react';
import Leaderboard from '../components/Leaderboard';
import { Activity, Award, Code2, Users } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ icon: Icon, title, value, trend, colorClass }) => (
  <div className="stat-card">
    <div className={`stat-icon ${colorClass}`}>
      <Icon size={24} />
    </div>
    <div className="stat-details">
      <h3 className="stat-title">{title}</h3>
      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        <span className={`stat-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
          {trend >= 0 ? '+' : ''}{trend}%
        </span>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome back, <span className="highlight">Kishore</span></h1>
        <p className="subtitle">Here's what's happening with your coding journey today.</p>
      </header>

      <section className="stats-grid">
        <StatCard icon={Code2} title="Problems Solved" value="142" trend={12} colorClass="icon-blue" />
        <StatCard icon={Activity} title="Current Streak" value="7 days" trend={0} colorClass="icon-orange" />
        <StatCard icon={Award} title="Global Rank" value="#4,289" trend={5} colorClass="icon-green" />
        <StatCard icon={Users} title="Community Posts" value="28" trend={-2} colorClass="icon-purple" />
      </section>

      <div className="dashboard-layout">
        <div className="dashboard-main-col">
          <div className="recent-activity section-card">
            <div className="section-header">
              <h2>Recent Activity</h2>
            </div>
            <ul className="activity-list">
              <li className="activity-item">
                <div className="activity-indicator success"></div>
                <div>
                  <p className="activity-desc">Successfully solved <span className="highlight-text">Two Sum</span></p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-indicator error"></div>
                <div>
                  <p className="activity-desc">Failed submission on <span className="highlight-text">Median of Two Sorted Arrays</span></p>
                  <span className="activity-time">Yesterday</span>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-indicator success"></div>
                <div>
                  <p className="activity-desc">Successfully solved <span className="highlight-text">Merge Intervals</span></p>
                  <span className="activity-time">Yesterday</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="dashboard-side-col">
           <Leaderboard />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
