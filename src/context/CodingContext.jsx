import React, { createContext, useState, useContext } from 'react';

const CodingContext = createContext();

export const useCodingContext = () => useContext(CodingContext);

export const CodingProvider = ({ children }) => {
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  
  // Timer State
  const [timerActive, setTimerActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  const value = {
    selectedProblem,
    setSelectedProblem,
    code,
    setCode,
    isSubmitting,
    setIsSubmitting,
    executionResult,
    setExecutionResult,
    timerActive,
    setTimerActive,
    timeElapsed,
    setTimeElapsed
  };

  return (
    <CodingContext.Provider value={value}>
      {children}
    </CodingContext.Provider>
  );
};
