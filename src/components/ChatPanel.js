import React, { useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import { Button, IconButton, TextareaAutosize } from "@mui/material";
import "./ChatPanel.css";

const ChatPanel = ({ onSend, onClear, query, setQuery, outputs }) => {
  return (
    <div className="chat-panel">
      <div className="chat-controls">
        <Button
          onClick={onClear}
          variant="contained"
          color="primary"
          className="clear-button"
        >
          Clear
        </Button>
      </div>

      <div className="input-area">
        <TextareaAutosize
          className="query-input"
          minRows={3}
          maxRows={8}
          placeholder="Type your query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <IconButton
          onClick={onSend}
          color="primary"
          className="send-button"
          aria-label="send"
        >
          <SendIcon />
        </IconButton>
      </div>

      <div className="response-area">
        <h3>📤 Response</h3>
        <pre>{JSON.stringify(outputs, null, 2)}</pre>
      </div>
    </div>
  );
};

export default ChatPanel;
