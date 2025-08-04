import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SmartToyIcon from "@mui/icons-material/SmartToy"; // ✅ new icon
import SettingsIcon from "@mui/icons-material/Settings";
import Switch from "@mui/material/Switch";
// import StorageIcon from '@mui/icons-material/Storage';       // For Graph Data Ingestion
import HubIcon from '@mui/icons-material/Hub';             // For Graph Data Ingestion
import BuildIcon from '@mui/icons-material/Build';           // For Workflow Builder
// import { Link } from 'react-router-dom';                     // For navigation
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import DescriptionIcon from "@mui/icons-material/Description"; // For Graph Data Ingestion


function TopBar({ toggleDrawer, darkMode, toggleTheme, setMode }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleSettingsClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton color="inherit" edge="start" onClick={toggleDrawer}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Dynamic Workflow Automation
        </Typography>

        {/* ✅ Replaced Home button */}
        <Tooltip title="Chatbot">
        <IconButton
        className="chat-button"
        color="inherit"
        onClick={() => setMode("home")}
      >
        <SmartToyIcon />
        <span>Chat</span>
      </IconButton>
        </Tooltip>
        <Tooltip title="Data Ingestion">
            <IconButton
              className="graph-button"
              color="inherit"
              onClick={() => setMode("graph-rag")}
            >
              <DescriptionIcon />
              <span>Data</span>
            </IconButton>
          </Tooltip>
      <Tooltip title="Workflow Builder">
        <IconButton
          className="workflow-button"
          color="inherit"
          onClick={() => setMode("createusecase")}
        >
          <AccountTreeIcon />
          <span>Build</span>
        </IconButton>
      </Tooltip>

        <IconButton color="inherit" onClick={handleSettingsClick}>
          <SettingsIcon />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
        >
          <MenuItem>
            Dark Mode
            <Switch checked={darkMode} onChange={toggleTheme} />
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
