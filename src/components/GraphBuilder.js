import React, { useState } from 'react';
import FlowCanvas from './FlowCanvas';

export default function GraphBuilder({ agents, plan, setPlan }) {
  const [showPopup, setShowPopup] = useState(false);
  const [pending, setPending] = useState({});
  
  function onDrop(agent, pos) {
    setPending({ agent, pos });
    setShowPopup(true);
  }

  function confirm(source) {
    const step = { agent: pending.agent, input: source };
    setPlan([...plan, step]);
    setShowPopup(false);
  }

  function saveWorkflow() {
    const name = prompt('Enter usecase name:');
    if (!name) return;
    fetch('/save_usecase', {
      method: 'POST',
      body: JSON.stringify({ name, plan }),
      headers: { 'Content-Type': 'application/json' },
    }).then(() => alert('Saved.'));
  }

  return (
    <div className="main-panel">
      <FlowCanvas
        agents={plan.map(step => ({ id: step.agent }))}
        edges={plan.map(s => ({ source: s.input, target: s.agent }))}
        onAgentDrop={onDrop}
        draggableNodes
      />
      {showPopup && (
        <Popup onConfirm={confirm} agents={plan.map(s => s.agent)} />
      )}
      <button onClick={saveWorkflow} className="save-btn">
        Save Workflow
      </button>
    </div>
  );
}

function Popup({ agents, onConfirm }) {
  return (
    <div className="popup">
      <h4>Select input:</h4>
      <select onChange={e => onConfirm(e.target.value)}>
        <option>User Query</option>
        {agents.map(a => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <button onClick={() => onConfirm(null)}>Cancel</button>
    </div>
  );
}
