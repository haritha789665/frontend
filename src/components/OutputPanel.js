// import React from 'react';
// import ReactMarkdown from 'react-markdown';

// const OutputPanel = ({ outputs }) => {
//   if (!outputs) return null;

//   return (
//     <div className="outputs">
//       <h3>AI Response</h3>
//       <div className="output-box">
//         <ReactMarkdown>{String(outputs)}</ReactMarkdown>
//       </div>
//     </div>
//   );
// };

// export default OutputPanel;

import React from 'react';
import ReactMarkdown from 'react-markdown';

const OutputPanel = ({ outputs }) => {
  if (!outputs || typeof outputs !== "string") return null;

  return (
    <div className="outputs">
      {/* <h3>AI Response</h3> */}
      <div className="output-box">
        <ReactMarkdown>{outputs}</ReactMarkdown>
      </div>
    </div>
  );
};

export default OutputPanel;
