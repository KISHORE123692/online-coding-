import React from 'react';
import { useCodingContext } from '../context/CodingContext';
import { submitCode } from '../services/api';
import ProblemList from '../components/ProblemList';
import CodeEditor from '../components/CodeEditor';
import ResultPanel from '../components/ResultPanel';
import Timer from '../components/Timer';
import { Play } from 'lucide-react';
import './Practice.css';

const Practice = () => {
  const { selectedProblem, code, setIsSubmitting, setExecutionResult, isSubmitting } = useCodingContext();

  const handleRunCode = async () => {
    if (!selectedProblem) return;
    
    setIsSubmitting(true);
    setExecutionResult(null);
    
    const result = await submitCode(selectedProblem.id, code);
    
    setExecutionResult(result);
    setIsSubmitting(false);
  };

  return (
    <div className="practice-layout">
      {/* Left Sidebar - Problem List */}
      <ProblemList />

      {/* Main Content */}
      <div className="practice-workspace">
        {/* Top Bar */}
        <div className="workspace-header">
          <div className="problem-meta">
            {selectedProblem ? (
              <>
                <h2>{selectedProblem.title}</h2>
                <span className={`diff-badge diff-${selectedProblem.difficulty.toLowerCase()}`}>
                  {selectedProblem.difficulty}
                </span>
              </>
            ) : (
              <h2>Select a problem to start</h2>
            )}
          </div>
          
          <div className="workspace-actions">
            <Timer />
            <button 
               className="btn-primary" 
               onClick={handleRunCode}
               disabled={!selectedProblem || isSubmitting}
            >
              <Play size={16} fill="currentColor" />
              {isSubmitting ? 'Running...' : 'Run Code'}
            </button>
          </div>
        </div>

        {/* Editor & Results Area */}
        <div className="editor-result-split">
          <div className="editor-pane">
            <div className="problem-description-overlay">
              {selectedProblem && (
                <div className="desc-content">
                  {selectedProblem.description.split('\n').map((line, i) => (
                    <span key={i}>{line}<br/></span>
                  ))}
                </div>
              )}
            </div>
            <div className="editor-wrapper">
               <CodeEditor />
            </div>
          </div>
          <div className="result-pane">
            <ResultPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;
