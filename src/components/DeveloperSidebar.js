// src/components/DeveloperSidebar.js
import React from 'react';
import './styles.css';

const DeveloperSidebar = ({ agents, onDragStart }) => {
  return (
    <div className="developer-sidebar">
      <h3 className="sidebar-title">🧩 Agents</h3>
      <div className="agent-list">
        {agents.map((agent, idx) => (
          <div
            key={idx}
            className="agent-button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('agentId', agent.id)}
          >
            {agent.label || agent.id}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeveloperSidebar;
