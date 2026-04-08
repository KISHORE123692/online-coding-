import React from 'react';
import { useCodingContext } from '../context/CodingContext';
import { TerminalSquare, Loader2 } from 'lucide-react';
import './ResultPanel.css';

const ResultPanel = () => {
  const { isSubmitting, executionResult } = useCodingContext();

  return (
    <div className="result-panel">
      <div className="result-header">
        <TerminalSquare size={18} />
        <span>Execution Result</span>
      </div>
      <div className="result-content">
        {isSubmitting ? (
          <div className="loading-state">
             <Loader2 className="spinner" size={24} />
             <p>Executing code...</p>
          </div>
        ) : executionResult ? (
          <div className={`result-display ${executionResult.status === 'Accepted' ? 'success' : 'error'}`}>
             <h4 className="status-title">{executionResult.status}</h4>
             <pre className="output-console">{executionResult.output}</pre>
             
             {executionResult.stats && (
               <div className="stats-row">
                 <span className="stat-badge">Time: {executionResult.stats.time}</span>
                 <span className="stat-badge">Memory: {executionResult.stats.memory}</span>
               </div>
             )}
          </div>
        ) : (
          <div className="empty-state">
             <p>Run your code to see the output here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultPanel;
