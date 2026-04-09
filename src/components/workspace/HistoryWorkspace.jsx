// import React from 'react';
// import { Clock } from 'lucide-react';

// const HistoryWorkspace = ({ history }) => {
//   return (
//     <div className="workspace-wrapper">
//       <div className="workspace-header">
//         <h2>Activity History</h2>
//         <p>Review your past calculations and conversions.</p>
//       </div>

//       <div className="history-container">
//         {history.length === 0 ? (
//           <div className="empty-state">
//             <Clock size={48} className="text-gray-300 mb-4" />
//             <p>No history yet. Save calculations from the workspaces to see them here.</p>
//           </div>
//         ) : (
//           <ul className="history-list">
//             {history.map((entry) => (
//               <li key={entry.id} className="history-item">
//                 <div className="history-meta">
//                   <span className="history-workspace badge">{entry.workspace}</span>
//                   <span className="history-action font-medium text-gray-500" style={{ fontSize: '0.875rem' }}>{entry.action}</span>
//                 </div>
//                 <div className="history-details">{entry.details}</div>
//                 <div className="history-time">
//                   {entry.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HistoryWorkspace;


import React from 'react';
import { Clock, Loader2 } from 'lucide-react';

const HistoryWorkspace = ({ history, isLoading }) => {

  // Helper to format the display based on the operation type
  const formatDetails = (entry) => {
    if (entry.operation === 'CONVERT') {
      return `Converted ${entry.input1} ➔ Result: ${entry.result}`;
    }
    if (entry.operation === 'COMPARE') {
      return `Compared ${entry.input1} and ${entry.input2} ➔ Result: ${entry.result}`;
    }
    // For Arithmetic (ADD, SUBTRACT, MULTIPLY, DIVIDE)
    return `Calculated ${entry.input1} and ${entry.input2} ➔ Result: ${entry.result}`;
  };

  return (
    <div className="workspace-wrapper">
      <div className="workspace-header">
        <h2>Activity History</h2>
        {/* <p>Review your past calculations from the database.</p> */}
      </div>

      <div className="history-container">
        {isLoading ? (
          <div className="empty-state">
            <Loader2 size={48} className="text-prism-400 mb-4 animate-spin" />
            <p>Loading history from database...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <Clock size={48} className="text-gray-300 mb-4" />
            <p>No history yet. Perform calculations to see them here.</p>
          </div>
        ) : (
          <ul className="history-list">
            {history.map((entry) => (
              <li key={entry.id} className="history-item">
                <div className="history-meta" style={{ width: '120px' }}>
                  <span className="history-workspace badge">{entry.operation}</span>
                  <span className="history-action font-medium text-gray-500 mt-1" style={{ fontSize: '0.75rem' }}>
                    ID: {entry.id}
                  </span>
                </div>
                
                <div className="history-details ml-4">
                  {formatDetails(entry)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default HistoryWorkspace;