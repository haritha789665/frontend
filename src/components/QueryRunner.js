import React, { useState } from 'react';

const QueryRunner = ({ query, setQuery, result, runQuery, outputs = {} }) => {
  return (
    <div className="query-runner">
      <h2>Ask your query</h2>
      <textarea
        placeholder="Enter your query..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={runQuery} disabled={!query.trim()}>
        Run Workflow
      </button>

      {result && (
        <div className="final-result">
          <h4>Final Result:</h4>
          <p>{result}</p>
        </div>
      )}

      {outputs && Object.keys(outputs).length > 0 && (
        <div className="agent-outputs">
          <h4>Agent Outputs:</h4>
          {Object.entries(outputs).map(([agent, output], index) => (
            <div key={index} className="agent-output-block">
              <strong>{agent}</strong>
              <p>{output}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QueryRunner;
