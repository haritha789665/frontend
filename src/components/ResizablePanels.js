import React from "react";
import ChatPanel from "./ChatPanel";
import FlowCanvasToggle from "./FlowCanvasToggle";
import FlowCanvas from "./FlowCanvas";
import "./ResizablePanels.css";

const ResizablePanels = ({
  isCanvasExpanded,
  toggleCanvas,
  query,
  setQuery,
  outputs,
  onSend,
  onClear,
  canvasAgents,
  canvasEdges,
}) => {
  return (
    <div className="resizable-layout">
      <div className="chat-section">
        <ChatPanel
          query={query}
          setQuery={setQuery}
          outputs={outputs}
          onSend={onSend}
          onClear={onClear}
        />
      </div>

      <div className={`toggle-and-canvas ${isCanvasExpanded ? "expanded" : ""}`}>
        <FlowCanvasToggle
          isExpanded={isCanvasExpanded}
          toggleExpanded={toggleCanvas}
        />

        {isCanvasExpanded && (
          <div className="canvas-area">
            <FlowCanvas agents={canvasAgents} edges={canvasEdges} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ResizablePanels;
