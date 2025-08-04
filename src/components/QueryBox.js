import React from 'react';

export default function QueryBox({ query, setQuery, run }) {
  return (
    <div className="query-box">
      <h2>Ask your question</h2>
      <textarea
        placeholder="Enter your query..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button onClick={run} disabled={!query.trim()}>Run</button>
    </div>
  );
}
