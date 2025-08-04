// import React from "react";
// import {
//   Drawer,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   Divider,
// } from "@mui/material";
// import MenuBookIcon from "@mui/icons-material/MenuBook";
// import BuildIcon from "@mui/icons-material/Build";
// import CategoryIcon from "@mui/icons-material/Category";
// import EngineeringIcon from "@mui/icons-material/Engineering";
// import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
// import ExpandLess from "@mui/icons-material/ExpandLess";
// import ExpandMore from "@mui/icons-material/ExpandMore";

// const drawerWidth = 240;

// function SidebarMenu({ open, onSelectMenu }) {
//   const [dataIngestOpen, setDataIngestOpen] = React.useState(false);

//   const handleToggleDataIngest = () => {
//     setDataIngestOpen(!dataIngestOpen);
//   };

//   return (
//     <Drawer
//       variant="persistent"
//       anchor="left"
//       open={open}
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         '& .MuiDrawer-paper': {
//           width: drawerWidth,
//           top: '64px', // below top bar
//           boxSizing: 'border-box',
//         },
//       }}
//     >
//       <List>
//         <ListItemButton onClick={handleToggleDataIngest}>
//           <ListItemIcon><MenuBookIcon /></ListItemIcon>
//           <ListItemText primary="Data Ingestion" />
//           {dataIngestOpen ? <ExpandLess /> : <ExpandMore />}
//         </ListItemButton>
//         <Collapse in={dataIngestOpen} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             <ListItemButton sx={{ pl: 4 }}>
//               <ListItemIcon><InsertDriveFileIcon /></ListItemIcon>
//               <ListItemText primary="Graph RAG" />
//             </ListItemButton>
//             <ListItemButton sx={{ pl: 4 }}>
//               <ListItemIcon><InsertDriveFileIcon /></ListItemIcon>
//               <ListItemText primary="RAG" />
//             </ListItemButton>
//           </List>
//         </Collapse>

//         <Divider />

//         <ListItemButton onClick={() => onSelectMenu("developer")}>
//           <ListItemIcon><BuildIcon /></ListItemIcon>
//           <ListItemText primary="Create Usecase" />
//         </ListItemButton>

//         <ListItemButton disabled>
//           <ListItemIcon><CategoryIcon /></ListItemIcon>
//           <ListItemText primary="Agent Registry" />
//         </ListItemButton>

//         <ListItemButton disabled>
//           <ListItemIcon><EngineeringIcon /></ListItemIcon>
//           <ListItemText primary="Tool Registry" />
//         </ListItemButton>
//       </List>
//     </Drawer>
//   );
// }

// export default SidebarMenu;


import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import BuildIcon from "@mui/icons-material/Build";
import CategoryIcon from "@mui/icons-material/Category";
import EngineeringIcon from "@mui/icons-material/Engineering";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const drawerWidth = 240;

function SidebarMenu({ open, onSelectMenuItem }) {
  const [dataIngestOpen, setDataIngestOpen] = React.useState(false);

  const handleToggleDataIngest = () => {
    setDataIngestOpen(!dataIngestOpen);
  };

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          top: '64px',
          boxSizing: 'border-box',
        },
      }}
    >
      <List>
        <ListItemButton onClick={handleToggleDataIngest}>
          <ListItemIcon><MenuBookIcon /></ListItemIcon>
          <ListItemText primary="Data Ingestion" />
          {dataIngestOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={dataIngestOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 4 }}
              onClick={() => onSelectMenuItem("graph-rag")}
            >
              <ListItemIcon><InsertDriveFileIcon /></ListItemIcon>
              <ListItemText primary="Graph RAG" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 4 }}
              onClick={() => onSelectMenuItem("rag")}
            >
              <ListItemIcon><InsertDriveFileIcon /></ListItemIcon>
              <ListItemText primary="RAG" />
            </ListItemButton>
          </List>
        </Collapse>

        <Divider />

        <ListItemButton onClick={() => onSelectMenuItem("developer")}>
          <ListItemIcon><BuildIcon /></ListItemIcon>
          <ListItemText primary="Create Usecase" />
        </ListItemButton>

        <ListItemButton disabled>
          <ListItemIcon><CategoryIcon /></ListItemIcon>
          <ListItemText primary="Agent Registry" />
        </ListItemButton>

        <ListItemButton disabled>
          <ListItemIcon><EngineeringIcon /></ListItemIcon>
          <ListItemText primary="Tool Registry" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default SidebarMenu;
