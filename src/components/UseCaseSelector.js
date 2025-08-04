import { useState } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

const API_URL = "http://localhost:8000";

export default function useUseCaseSelector(useCases, onUseCaseSelected) {
  const [sessionId] = useState(uuidv4());
  const [history, setHistory] = useState([]);
  const [response, setResponse] = useState(null);
  const [complete, setComplete] = useState(false);
  const [typing, setIsTyping] = useState(false); // ✅ agent typing

  const reset = async () => {
    await axios.post(`${API_URL}/reset?session_id=${sessionId}`);
    setHistory([]);
    setResponse(null);
    setComplete(false);
    setIsTyping(false);
  };

  const sendMessage = async (message) => {
    const userMsg = { role: "user", content: message };
    const newHistory = [...history, userMsg];
    setHistory(newHistory);
    setIsTyping(true); // ✅ agent typing
    const res = await axios.post(`${API_URL}/chat`, {
      session_id: sessionId,
      message,
    });

    const data = res.data;

    // ✅ Add agent message to history (green bubble)
    const agentMsg = {
      role: "assistant",
      content: data.message,
    };
    setHistory((prev) => [...prev, agentMsg]);

    setResponse(data); // options only now
    setIsTyping(false); // ✅ stop typing dots

    if (data.options.length === 0) {
      setComplete(true);
      const uc = useCases.find((u) => u.name === data.message);
      if (uc) {
        onUseCaseSelected(uc, newHistory[0]?.content);
      } else {
        alert("❌ Use case not found: " + data.message);
      }
    }
  };

  const selectOption = async (opt) => {
    setResponse(null); // ✅ hide options immediately
    await sendMessage(opt);
  };

  return {
    history,
    response,
    complete,
    typing,
    sendMessage,
    selectOption,
    reset,
  };
}
