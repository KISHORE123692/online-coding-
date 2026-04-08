import React, { useEffect, useState } from 'react';
import { useCodingContext } from '../context/CodingContext';
import { getProblems } from '../services/api';
import './ProblemList.css';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedProblem, setSelectedProblem, setCode, setExecutionResult } = useCodingContext();

  useEffect(() => {
    const fetchProblems = async () => {
      const data = await getProblems();
      setProblems(data);
      setLoading(false);
      if (data.length > 0 && !selectedProblem) {
        handleSelectProblem(data[0]);
      }
    };
    fetchProblems();
  }, []);

  const handleSelectProblem = (prob) => {
    setSelectedProblem(prob);
    setCode(prob.defaultCode);
    setExecutionResult(null); // clear previous results
  };

  if (loading) {
    return <div className="problem-list loading">Loading problems...</div>;
  }

  return (
    <div className="problem-list-container">
      <div className="list-header">
        <h3>Problems</h3>
      </div>
      <div className="problems-scroll">
        {problems.map((prob) => (
          <div 
            key={prob.id} 
            className={`problem-item ${selectedProblem?.id === prob.id ? 'active' : ''}`}
            onClick={() => handleSelectProblem(prob)}
          >
            <div className="problem-info">
              <span className="problem-title">{prob.title}</span>
              <span className={`diff-badge diff-${prob.difficulty.toLowerCase()}`}>
                {prob.difficulty}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProblemList;
