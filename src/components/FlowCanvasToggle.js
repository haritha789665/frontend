import React from "react";
import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const FlowCanvasToggle = ({ isExpanded, toggleExpanded }) => {
  return (
    <div style={{ textAlign: "center", padding: "0.5rem" }}>
      <IconButton onClick={toggleExpanded} color="primary">
        {isExpanded ? <ChevronRightIcon /> : <ChevronLeftIcon />}
      </IconButton>
    </div>
  );
};

export default FlowCanvasToggle;
