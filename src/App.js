// src/App.js
import React, { useState, useEffect, useRef } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import TopBar from "./components/TopBar";
import SidebarMenu from "./components/SidebarMenu";
import FlowCanvas from "./components/FlowCanvas";
import useUseCaseSelector from "./components/UseCaseSelector";
import GraphRAGUpload from "./components/GraphRAGUpload";
import OutputPanel from "./components/OutputPanel";
import Sidebar from "./components/Sidebar";
import AgentInputPopup from "./components/AgentInputPopup";
import SendIcon from "@mui/icons-material/Send";
import ClearIcon from "@mui/icons-material/Clear";
import RefreshIcon from "@mui/icons-material/Refresh";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import "./styles.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState("home");

  const [agents, setAgents] = useState([]);
  const [useCaseList, setUseCaseList] = useState([]);

  const [droppedAgents, setDroppedAgents] = useState([]);
  const [Edges, setEdges] = useState([]);
  const [workflowName, setWorkflowName] = useState("");
  const [currentInputOptions, setCurrentInputOptions] = useState([]);

  const [selectedUseCase, setSelectedUseCase] = useState(null);
  const [query, setQuery] = useState("");
  const [outputs, setOutputs] = useState({});
  const [chatHistory, setChatHistory] = useState([]);
  const [flowVisible, setFlowVisible] = useState(false);
  const [status, setStatus] = useState(false);

  const [selectedNode, setSelectedNode] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedAgentForInput, setSelectedAgentForInput] = useState(null);
  const [editingInputs, setEditingInputs] = useState([]);

  const textareaRef = useRef(null);

  const theme = createTheme({ palette: { mode: darkMode ? "dark" : "light" } });

  useEffect(() => {
    fetch("http://localhost:8000/agents")
      .then((res) => res.json())
      .then((data) => setAgents(data.agents || []))
      .catch((err) => console.error("Failed to load agents", err));

    fetch("http://localhost:8000/usecases/")
      .then((res) => res.json())
      .then((data) => setUseCaseList(data.usecases || []))
      .catch((err) => console.error("Failed to load use cases", err));
  }, []);

  const handleUseCaseSelected = (uc, queryText) => {
    setSelectedUseCase(uc);
    setQuery(queryText);
    fetch("http://localhost:8000/run/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: queryText, plan: uc.plan }),
    })
      .then((res) => res.json())
      .then((data) => {
        setOutputs(data);
        setStatus(true);
        setChatHistory((prev) => [
          ...prev,
          { query: queryText, response: data.response },
        ]);
      })
      .catch((err) => console.error("Run error:", err));
  };

  const {
    history,
    response,
    complete,
    typing,
    sendMessage,
    selectOption,
    reset: resetChat,
  } = useUseCaseSelector(useCaseList, handleUseCaseSelected);

  const handleDevUseCaseSelect = (uc) => {
  setWorkflowName(uc.name);

  // 1️⃣ Create nodes from saved plan using alias as ID
  const dropped = uc.plan.map((step) => ({
    id: step.alias, // ✅ Use alias as ID
    agent: step.agent,
    alias: step.alias,
    purpose: step.purpose || "",
    inputs: step.inputs || [],
    position: {
      x: step.position?.x || 100,
      y: step.position?.y || 150,
    },
  }));

  // 2️⃣ Create edges using alias names for connections
  const edges = [];
  uc.plan.forEach((step) => {
    (step.inputs || []).forEach((inp) => {
      if (inp !== "User Query") {
        edges.push({
          id: `e-${inp}-${step.alias}`,
          source: inp,
          target: step.alias,
          animated: true,
          style: { stroke: "#555" },
        });
      }
    });
  });

  // 3️⃣ Update React Flow state
  setDroppedAgents(dropped);
  setEdges(edges);
};


  const handleSend = () => {
    if (!query.trim()) return;
    sendMessage(query);
    setQuery("");
    setStatus(false);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleClear = () => {
    setQuery("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleDropAgent = (agentId, position) => {
  const newAgent = {
    agent: agentId,
    position,
  };
  setSelectedAgentForInput(newAgent);
  setEditingInputs([]);
  setCurrentInputOptions([
    { value: "User Query", label: "User Query" },
    ...droppedAgents.map((a) => ({
      value: a.id,
      label: a.alias,
    })),
  ]);
  setShowPopup(true);
};

// const handleDropAgent = (agentId, position) => {
//   const agent = agents.find((a) => a.id === agentId || a.agentName === agentId);
//   if (!agent) return;

//   const alias = prompt("Enter a unique alias name for this agent:");
//   if (!alias || droppedAgents.find((a) => a.alias === alias)) {
//     alert("Alias is required and must be unique.");
//     return;
//   }

//   const newAgent = {
//     ...agent,
//     id: alias,
//     alias,
//     position,
//     purpose: "",
//     inputs: [],
//   };

//   const inputOptions = [
//     { value: "User Query", label: "User Query" },
//     ...droppedAgents.map((a) => ({ value: a.alias, label: a.alias })),
//   ];

//   setSelectedAgentForInput(newAgent);
//   setEditingInputs([]);
//   setCurrentInputOptions(inputOptions);
//   setShowPopup(true);
// };




  const handleNodeDoubleClick = (event, node) => {
  const agent = droppedAgents.find((a) => a.id === node.id);
  if (!agent) return;

  const inputOptions = [
    { value: "User Query", label: "User Query" },
    ...droppedAgents
      .filter((a) => a.id !== agent.id)
      .map((a) => ({ value: a.alias, label: a.alias })),
  ];

  setEditingInputs((agent.inputs || []).map((input) => ({
    value: input,
    label: input,
  })));

  setSelectedAgentForInput(agent);
  setCurrentInputOptions(inputOptions);
  setShowPopup(true);
};




  const confirmAgentInput = (alias, purpose, selectedInputs) => {
  if (!alias || droppedAgents.some(a => a.alias === alias && a !== selectedAgentForInput)) {
    alert("Alias must be unique and not empty.");
    return;
  }

  const updatedAgent = {
    ...selectedAgentForInput,
    id: alias,
    alias,
    purpose,
    inputs: selectedInputs,
  };

  setDroppedAgents((prev) => {
    const withoutOld = prev.filter((a) => a.id !== selectedAgentForInput.id);
    return [...withoutOld, updatedAgent];
  });

  const newEdges = selectedInputs.map((source) => ({
    id: `${source}-${alias}`,
    source,
    target: alias,
  }));

  setEdges((prev) => {
    const filtered = prev.filter((e) => e.target !== alias);
    return [...filtered, ...newEdges];
  });

  setShowPopup(false);
  setSelectedAgentForInput(null);
};




  const handleSave = () => {
    const plan= droppedAgents.map((a) => ({
  agent: a.agent, // 👈 instead of a.id
  inputs: a.inputs.length > 0 ? a.inputs : ["User Query"],
  position: { x: a.x, y: a.y },
  alias: a.alias,
  purpose: a.purpose || "",
}))

    fetch("http://localhost:8000/save_workflow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: workflowName, plan }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save");
        alert("Workflow saved!");
        setWorkflowName("");
        setDroppedAgents([]);
        setEdges([]);
      })
      .catch((err) => console.error("Save error:", err));
  };

  const inputOptions = ["User Query", ...droppedAgents.map((a) => a.id)];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app-container">
        <TopBar
          drawerOpen={drawerOpen}
          toggleDrawer={() => setDrawerOpen(!drawerOpen)}
          darkMode={darkMode}
          toggleTheme={() => setDarkMode(!darkMode)}
          setMode={setMode}
        />
        <SidebarMenu
          open={drawerOpen}
          onSelectMenuItem={(tab) => {
            setMode(tab);
            setDrawerOpen(false);
          }}
        />

        <div className="content-area">
          {mode === "home" ? (
            <div className="chat-home-container">
              {/* Chat UI */}
            </div>
          ) : mode === "graph-rag" ? (
            <GraphRAGUpload />
          ) : (
            <>
              <div className="left-panel">
                <Sidebar
                  mode="developer"
                  agents={agents}
                  useCases={useCaseList}
                  onSelectUseCase={handleDevUseCaseSelect}
                  onDragStart={(e, agentId) =>
                    e.dataTransfer.setData("agentId", agentId)
                  }
                />
              </div>
              <div className="center-panel">
                <FlowCanvas
                  agents={droppedAgents}
                  edges={Edges}
                  onAgentDrop={handleDropAgent}
                  onNodeDoubleClick={handleNodeDoubleClick}
                  setInputOptions={setCurrentInputOptions}
  setSelectedNode={setSelectedNode}
  setShowPopup={setShowPopup}
                />
                <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
                  <input
                    value={workflowName}
                    onChange={(e) => setWorkflowName(e.target.value)}
                    placeholder="Enter Use Case Name"
                    style={{
                      flex: 1,
                      padding: "0.5rem",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <button
                    onClick={handleSave}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: "4px",
                      backgroundColor: "#1976d2",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    💾 Save UseCase
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {showPopup && (
          <AgentInputPopup
  open={showPopup}
  onClose={() => setShowPopup(false)}
  onConfirm={confirmAgentInput}
  agent={selectedAgentForInput}
  inputOptions={currentInputOptions}
  existingInputs={editingInputs}
  usedAliases={droppedAgents.map(a => a.alias)}
/>

        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
