import React, { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Select, MenuItem, Checkbox,
  ListItemText, FormHelperText
} from "@mui/material";

export default function AgentInputPopup({
  open,
  onClose,
  onConfirm,
  agent,
  inputOptions,
  existingInputs,
  usedAliases = [],
}) {
  const [alias, setAlias] = useState(agent?.alias || "");
  const [purpose, setPurpose] = useState(agent?.purpose || "");
  const [selectedInputs, setSelectedInputs] = useState([]);
  const [aliasError, setAliasError] = useState("");

  useEffect(() => {
    setAlias(agent?.alias || "");
    setPurpose(agent?.purpose || "");
    setSelectedInputs(existingInputs.map(i => i.value) || []);
  }, [agent, existingInputs]);

  const validateAlias = (value) => {
    if (!value.trim()) return "Alias is required.";
    if (usedAliases.includes(value.trim()) && value !== agent?.alias)
      return "Alias must be unique.";
    return "";
  };

  const handleConfirm = () => {
    const err = validateAlias(alias);
    if (err) {
      setAliasError(err);
      return;
    }
    onConfirm(alias.trim(), purpose.trim(), selectedInputs);
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
  Configure {agent?.agent || "Agent"}
</DialogTitle>
      <DialogContent>
        <TextField
          label="Alias (unique identifier)"
          fullWidth
          value={alias}
          onChange={(e) => {
            setAlias(e.target.value);
            setAliasError(validateAlias(e.target.value));
          }}
          error={!!aliasError}
          helperText={aliasError}
          margin="dense"
        />
        <TextField
          label="Purpose"
          fullWidth
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          margin="dense"
        />
        <Select
          multiple
          fullWidth
          value={selectedInputs}
          onChange={(e) => setSelectedInputs(e.target.value)}
          renderValue={(selected) =>
            selected.map(val => {
              const found = inputOptions.find(opt => opt.value === val);
              return found?.label || val;
            }).join(', ')
          }
        >
          {inputOptions.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>
              <Checkbox checked={selectedInputs.includes(opt.value)} />
              <ListItemText primary={opt.label} />
            </MenuItem>
          ))}
        </Select>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleConfirm} variant="contained" disabled={!!aliasError}>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}



// // src/components/AgentInputPopup.js
// import React, { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Checkbox,
//   ListItemText,
//   OutlinedInput,
//   TextField,
//   Stack,
// } from '@mui/material';

// const AgentInputPopup = ({
//   selectedAgent,
//   inputOptions = [],
//   existingInputs = [],
//   existingAlias = '',
//   existingPurpose = '',
//   onConfirm,
//   onCancel,
// }) => {
//   const [selectedInputs, setSelectedInputs] = useState([]);
//   const [alias, setAlias] = useState('');
//   const [purpose, setPurpose] = useState('');

//   useEffect(() => {
//     setSelectedInputs(existingInputs || []);
//     setAlias(existingAlias || '');
//     setPurpose(existingPurpose || '');
//   }, [existingInputs, existingAlias, existingPurpose]);

//   const handleInputsChange = (event) => {
//     const { value } = event.target;
//     setSelectedInputs(typeof value === 'string' ? value.split(',') : value);
//   };

//   const renderSelectedValues = (selected) =>
//     selected
//       .map((val) => {
//         const [_, alias] = val.split('::');
//         return alias || val; // fallback to raw if alias missing
//       })
//       .join(', ');

//   return (
//     <Dialog open onClose={onCancel} maxWidth="sm" fullWidth>
//       <DialogTitle>
//         Configure <b>{selectedAgent?.id}</b>
//       </DialogTitle>
//       <DialogContent sx={{ mt: 1 }}>
//         <Stack spacing={2}>
//           {/* Input selector */}
//           <FormControl fullWidth>
//             <InputLabel>Select Inputs</InputLabel>
//             <Select
//   multiple
//   value={selectedInputs}
//   onChange={(e) => setSelectedInputs(e.target.value)}
//   renderValue={(selected) =>
//     selected.map((val) => {
//       const found = inputOptions.find((opt) => opt.value === val);
//       return found?.label || val;
//     }).join(', ')
//   }
// >
//   {inputOptions.map((opt) => (
//     <MenuItem key={opt.value} value={opt.value}>
//       <Checkbox checked={selectedInputs.includes(opt.value)} />
//       <ListItemText primary={opt.label} />
//     </MenuItem>
//   ))}
// </Select>
//           </FormControl>

//           {/* Alias input */}
//           <TextField
//             label="Alias (optional)"
//             value={alias}
//             onChange={(e) => setAlias(e.target.value)}
//             placeholder="e.g. RetrieverA"
//             fullWidth
//           />

//           {/* Purpose input */}
//           <TextField
//             label="Purpose (optional)"
//             value={purpose}
//             onChange={(e) => setPurpose(e.target.value)}
//             placeholder="e.g. Extracts metadata from Neo4j"
//             multiline
//             rows={3}
//             fullWidth
//           />
//         </Stack>
//       </DialogContent>

//       <DialogActions sx={{ px: 3, pb: 2 }}>
//         <Button onClick={onCancel} variant="outlined" color="error">
//           Cancel
//         </Button>
//         <Button
//           onClick={() =>
//             onConfirm({
//               inputs: selectedInputs,
//               alias: alias.trim(),
//               purpose: purpose.trim(),
//             })
//           }
//           variant="contained"
//           color="primary"
//         >
//           Confirm
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default AgentInputPopup;
