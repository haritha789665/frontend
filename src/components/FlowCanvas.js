// // src/components/FlowCanvas.js
// import React, { useCallback, useEffect, useState } from 'react';
// import ReactFlow, {
//   Background,
//   Controls,
//   applyNodeChanges,
//   applyEdgeChanges,
//   ReactFlowProvider,
//   MarkerType,
// } from 'reactflow';
// import 'reactflow/dist/style.css';
// import Tooltip from '@mui/material/Tooltip';

// const FlowCanvas = ({
//   agents,
//   edges,
//   onAgentDrop,
//   onNodeDoubleClick,
//   setInputOptions,
//   setSelectedNode,
//   setShowPopup
// }) => {
//   const [nodes, setNodes] = useState([]);
//   const [localEdges, setLocalEdges] = useState([]);

//   const onNodesChange = useCallback(
//     (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
//     []
//   );

//   const onEdgesChange = useCallback(
//     (changes) => setLocalEdges((eds) => applyEdgeChanges(changes, eds)),
//     []
//   );

//   const handleDrop = useCallback(
//     (event) => {
//       event.preventDefault();
//       const agentId = event.dataTransfer.getData('agentId');
//       if (!agentId) return;

//       const bounds = event.target.getBoundingClientRect();
//       const position = {
//         x: event.clientX - bounds.left,
//         y: event.clientY - bounds.top,
//       };

//       if (onAgentDrop) onAgentDrop(agentId, position);
//     },
//     [onAgentDrop]
//   );

//   const handleNodeDoubleClick = (event, node) => {
//   console.log('Double clicked node:', node);

//   if (!node || !node.id) {
//     console.error('Invalid node on double click:', node);
//     return;
//   }

//   if (onNodeDoubleClick) {
//     onNodeDoubleClick(node.id);
//   }

//   if (setInputOptions && setSelectedNode && setShowPopup) {
//     const otherNodes = nodes.filter((n) => n.id !== node.id);
//     const inputOptions = [
//       { value: 'User Query', label: 'User Query' },
//       ...otherNodes.map((n) => {
//         const alias = n.data?.raw?.alias?.trim();
//         const label = alias || n.data?.label || n.id;
//         const value = alias || n.id;
//         return { value, label };
//       }),
//     ];

//     setSelectedNode(node);
//     setInputOptions(inputOptions);
//     setShowPopup(true);
//   }
// };



//   useEffect(() => {
//     const newNodes = agents.map((agent) => {
//       const agentName = agent.agent || agent.agentName || agent.label || agent.id || '(Unknown)';
//       const aliasName = agent.alias && agent.alias.trim() !== '' ? agent.alias : null;
//       const purpose = agent.purpose && agent.purpose.trim() !== '' ? agent.purpose : 'N/A';

//       return {
//         id: aliasName, // Use alias as unique ID
//       position: agent.position || { x: 100, y: 100 },
//         data: {
//           label: (
//             <Tooltip
//               title={
//                 <div style={{ whiteSpace: 'pre-line' }}>
//                   <div><strong>Agent:</strong> {agentName}</div>
//                   <div><strong>Alias:</strong> {aliasName ?? '(not set)'}</div>
//                   <div><strong>Purpose:</strong> {purpose}</div>
//                 </div>
//               }
//               arrow
//               placement="top"
//             >
//               <div
//                 style={{
//                   padding: 8,
//                   borderRadius: 6,
//                   backgroundColor: '#f0f0f0',
//                   border: '1px solid #ccc',
//                   cursor: 'pointer',
//                   fontWeight: 500,
//                   fontSize: 14,
//                   textAlign: 'center',
//                 }}
//               >
//                 {aliasName}
//               </div>
//             </Tooltip>
//           ),
//           raw: {
//             alias: agent.alias,
//             agentName,
//           },
//         },
//         type: 'default',
//       };
//     });

//     const newEdges = edges.map((edge) => ({
//       id: edge.id || `e${edge.source}-${edge.target}`,
//       source: edge.source,
//       target: edge.target,
//       type: 'smoothstep',
//       animated: true,
//       markerEnd: { type: MarkerType.ArrowClosed },
//     }));

//     setNodes(newNodes);
//     setLocalEdges(newEdges);
//   }, [agents, edges]);

//   return (
//     <ReactFlowProvider>
//       <div
//         style={{ width: '100%', height: '100%' }}
//         onDrop={handleDrop}
//         onDragOver={(e) => e.preventDefault()}
//       >
//         <ReactFlow
//           nodes={nodes}
//           edges={localEdges}
//           onNodesChange={onNodesChange}
//           onEdgesChange={onEdgesChange}
//           onNodeDoubleClick={handleNodeDoubleClick}
//           nodesDraggable
//           nodesConnectable
//           fitView
//         >
//           <Background color="#aaa" gap={16} />
//           <Controls />
//         </ReactFlow>
//       </div>
//     </ReactFlowProvider>
//   );
// };

// export default FlowCanvas;


// src/components/FlowCanvas.js
import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
  ReactFlowProvider,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import Tooltip from '@mui/material/Tooltip';

const FlowCanvas = ({
  agents,
  edges,
  onAgentDrop,
  onNodeDoubleClick,
  setInputOptions,
  setSelectedNode,
  setShowPopup,
}) => {
  const [nodes, setNodes] = useState([]);
  const [localEdges, setLocalEdges] = useState([]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setLocalEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      const agentId = event.dataTransfer.getData('agentId');
      if (!agentId) return;

      const bounds = event.target.getBoundingClientRect();
      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      if (onAgentDrop) onAgentDrop(agentId, position);
    },
    [onAgentDrop]
  );

  const handleNodeDoubleClick = useCallback((event, node) => {
  if (!node || !node.id) {
    console.error("Double-clicked node is invalid:", node);
    return;
  }

  const agentId = node.id;

  // Safely build input options (exclude current node itself)
  const inputOptions = agents
    .filter((agent) => {
      const alias = agent.alias?.trim();
      return alias && alias !== agentId;
    })
    .map((agent) => {
      const alias = agent.alias?.trim();
      return {
        value: alias,
        label: alias,
      };
    });

  setSelectedNode(node);
  setInputOptions([{ value: 'User Query', label: 'User Query' }, ...inputOptions]);
  setShowPopup(true);
}, [agents, setSelectedNode, setInputOptions, setShowPopup]);


  useEffect(() => {
    const newNodes = agents
      .map((agent) => {
        const aliasName = agent.alias?.trim();
        if (!aliasName) {
          console.warn('Skipping agent with missing alias:', agent);
          return null;
        }

        const agentName =
          agent.agent || agent.agentName || agent.label || agent.id || '(Unknown)';
        const purpose = agent.purpose?.trim() || 'N/A';

        return {
          id: aliasName,
          position: agent.position || { x: 100, y: 100 },
          data: {
            label: (
              <Tooltip
                title={
                  <div style={{ whiteSpace: 'pre-line' }}>
                    <div><strong>Agent:</strong> {agentName}</div>
                    <div><strong>Alias:</strong> {aliasName}</div>
                    <div><strong>Purpose:</strong> {purpose}</div>
                  </div>
                }
                arrow
                placement="top"
              >
                <div
                  style={{
                    padding: 8,
                    borderRadius: 6,
                    backgroundColor: '#f0f0f0',
                    border: '1px solid #ccc',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: 14,
                    textAlign: 'center',
                  }}
                >
                  {aliasName}
                </div>
              </Tooltip>
            ),
            raw: {
              alias: aliasName,
              agentName,
            },
          },
          type: 'default',
        };
      })
      .filter(Boolean); // remove nulls

    const newEdges = edges.map((edge) => ({
      id: edge.id || `e${edge.source}-${edge.target}`,
      source: edge.source,
      target: edge.target,
      type: 'smoothstep',
      animated: true,
      markerEnd: { type: MarkerType.ArrowClosed },
    }));

    setNodes(newNodes);
    setLocalEdges(newEdges);
  }, [agents, edges]);

  return (
    <ReactFlowProvider>
      <div
        style={{ width: '100%', height: '100%' }}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <ReactFlow
          nodes={nodes}
          edges={localEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeDoubleClick={handleNodeDoubleClick}
          nodesDraggable
          nodesConnectable
          fitView
        >
          <Background color="#aaa" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  );
};

export default FlowCanvas;
