import React, { useState } from "react";

function GraphRAGUpload() {
  const [nodesFile, setNodesFile] = useState(null);
  const [relationsFile, setRelationsFile] = useState(null);
  const [status, setStatus] = useState("");
  const [step, setStep] = useState(1); // 1: Nodes upload, 2: Relations

  const handleUpload = async (file, endpoint) => {
    const formData = new FormData();
    formData.append("files", file);

    try {
      const res = await fetch(`http://localhost:8000/${endpoint}`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setStatus(`✅ Success: ${JSON.stringify(data)}`);
      if (endpoint === "graph/nodes") setStep(2); // Move to next step
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Graph RAG Data Ingestion</h2>
      
      {step === 1 && (
        <>
          <h4>Step 1: Upload Nodes CSV</h4>
          <input type="file" accept=".csv" onChange={(e) => setNodesFile(e.target.files[0])} />
          <button onClick={() => handleUpload(nodesFile, "graph/nodes")} disabled={!nodesFile}>
            Upload Nodes
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h4>Step 2: Upload Relations CSV</h4>
          <input type="file" accept=".csv" onChange={(e) => setRelationsFile(e.target.files[0])} />
          <button onClick={() => handleUpload(relationsFile, "graph/relations")} disabled={!relationsFile}>
            Upload Relations
          </button>
        </>
      )}

      {status && <p style={{ marginTop: "1rem" }}>{status}</p>}
    </div>
  );
}

export default GraphRAGUpload;
