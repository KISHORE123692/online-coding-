import React from 'react';
import Editor from '@monaco-editor/react';
import { useCodingContext } from '../context/CodingContext';

const CodeEditor = () => {
  const { code, setCode } = useCodingContext();

  const handleEditorChange = (value) => {
    setCode(value);
  };

  return (
    <div style={{ height: '100%', width: '100%', borderBottom: '1px solid var(--border-color)' }}>
      <Editor
        height="100%"
        defaultLanguage="javascript"
        theme="vs-dark"
        value={code}
        onChange={handleEditorChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          padding: { top: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: "smooth"
        }}
      />
    </div>
  );
};

export default CodeEditor;
