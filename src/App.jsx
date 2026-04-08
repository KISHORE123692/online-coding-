import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import { Terminal, LayoutDashboard } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <Terminal className="logo-icon" size={28} />
            <h2>CodeElevate</h2>
          </div>
          <nav className="sidebar-nav">
            <Link to="/" className="nav-link">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/practice" className="nav-link">
              <Terminal size={20} />
              <span>Practice</span>
            </Link>
          </nav>
        </aside>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/practice" element={<Practice />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
