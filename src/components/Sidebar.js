// import React, { useState } from 'react';
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Typography,
//   Button,
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// const Sidebar = ({
//   mode,
//   agents = [],
//   useCases = [],
//   onDragStart = () => {},
//   onSelectUseCase = () => {},
// }) => {
//   const [expanded, setExpanded] = useState('agents');

//   const handleAccordionChange = (panel) => (event, isExpanded) => {
//     setExpanded(isExpanded ? panel : false);
//   };

//   if (mode !== 'developer') return null;

//   return (
//     <div className="sidebar" style={{ width: 250, padding: '0.5rem' }}>
//       <Accordion
//         expanded={expanded === 'agents'}
//         onChange={handleAccordionChange('agents')}
//       >
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>🤖 Agents</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           {agents.map((agent, idx) => (
//             <div
//               key={idx}
//               className="agent-button"
//               draggable
//               onDragStart={(e) =>
//                 e.dataTransfer.setData(
//                   'agentId',
//                   typeof agent === 'string' ? agent : agent.id
//                 )
//               }
//               style={{
//                 padding: '0.3rem',
//                 border: '1px solid gray',
//                 borderRadius: '4px',
//                 marginBottom: '0.5rem',
//                 cursor: 'grab',
//               }}
//             >
//               {typeof agent === 'string'
//                 ? agent
//                 : agent.label || agent.id || `Agent ${idx + 1}`}
//             </div>
//           ))}
//         </AccordionDetails>
//       </Accordion>

//       <Accordion
//         expanded={expanded === 'usecases'}
//         onChange={handleAccordionChange('usecases')}
//       >
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>📦 Use Cases</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           {useCases.map((uc, idx) => (
//             <Button
//               key={idx}
//               onClick={() => onSelectUseCase(uc)}
//               variant="outlined"
//               fullWidth
//               style={{ marginBottom: '0.5rem', textTransform: 'none' }}
//             >
//               {uc.name}
//             </Button>
//           ))}
//         </AccordionDetails>
//       </Accordion>
//     </div>
//   );
// };

// export default Sidebar;

import React, { useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  Tooltip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const Sidebar = ({
  mode,
  agents = [],
  useCases = [],
  onDragStart = () => {},
  onSelectUseCase = () => {},
}) => {
  const [expanded, setExpanded] = useState('agents');

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  if (mode !== 'developer') return null;

  return (
    <div
      className="sidebar"
      style={{
        width: 250,
        display: 'flex',
        flexDirection: 'column',
        padding: '0.5rem',
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* ✅ Fixed Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.5rem 0.25rem',
          borderBottom: '1px solid #ccc',
        }}
      >
        <Typography variant="inherit" fontWeight={600}>
          Workflow Builder
        </Typography>
        <Tooltip
          title="💡 Drag and drop agents into the canvas to build your use case workflow."
          arrow
        >
          <InfoOutlinedIcon fontSize="small" style={{ cursor: 'pointer' }} />
        </Tooltip>
      </div>

      {/* ✅ Scrollable Accordion Section */}
      <div
        style={{
          overflowY: 'auto',
          flex: 1,
          paddingRight: '4px',
          marginTop: '0.5rem',
        }}
      >
        <Accordion
          expanded={expanded === 'agents'}
          onChange={handleAccordionChange('agents')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>🤖 Agents</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {agents.map((agent, idx) => (
              <div
                key={idx}
                className="agent-button"
                draggable
                onDragStart={(e) =>
                  e.dataTransfer.setData(
                    'agentId',
                    typeof agent === 'string' ? agent : agent.id
                  )
                }
                style={{
                  padding: '0.3rem',
                  border: '1px solid gray',
                  borderRadius: '4px',
                  marginBottom: '0.5rem',
                  cursor: 'grab',
                }}
              >
                {typeof agent === 'string'
                  ? agent
                  : agent.label || agent.id || `Agent ${idx + 1}`}
              </div>
            ))}
          </AccordionDetails>
        </Accordion>

        <Accordion
          expanded={expanded === 'usecases'}
          onChange={handleAccordionChange('usecases')}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>📦 Use Cases</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {useCases.map((uc, idx) => (
              <Button
                key={idx}
                onClick={() => onSelectUseCase(uc)}
                variant="outlined"
                fullWidth
                style={{ marginBottom: '0.5rem', textTransform: 'none' }}
              >
                {uc.name}
              </Button>
            ))}
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};

export default Sidebar;
