// import React, { useState } from 'react';
// import Sidebar from './components/layout/Sidebar';
// import Header from './components/layout/Header';
// import GenericWorkspace from './components/workspace/GenericWorkspace';
// import HistoryWorkspace from './components/workspace/HistoryWorkspace';
// import './App.scss';

// function App() {
//   const [activeTab, setActiveTab] = useState('Length');
//   const [history, setHistory] = useState([]);

//   const addHistoryEntry = (entry) => {
//     setHistory((prev) => [
//       { id: Date.now(), timestamp: new Date(), ...entry },
//       ...prev
//     ]);
//   };

//   return (
//     <div className="app-container">
//       <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
//       <div className="main-content">
//         <Header />
//         <main className="workspace-area">
//           {activeTab === 'History' ? (
//             <HistoryWorkspace history={history} />
//           ) : (
//             <GenericWorkspace 
//               type={activeTab} 
//               onSaveHistory={addHistoryEntry} 
//             />
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from 'react';
// import Sidebar from './components/layout/Sidebar';
// import Header from './components/layout/Header';
// import GenericWorkspace from './components/workspace/GenericWorkspace';
// import HistoryWorkspace from './components/workspace/HistoryWorkspace';
// import './App.scss';

// function App() {
//   const [activeTab, setActiveTab] = useState('Length');
//   const [history, setHistory] = useState([]);

//   const addHistoryEntry = (entry) => {
//     setHistory((prev) => [
//       { id: Date.now(), timestamp: new Date(), ...entry },
//       ...prev
//     ]);
//   };

//   return (
//     <div className="app-container">
//       <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
//       <div className="main-content">
//         <Header />
//         <main className="workspace-area">
//           {activeTab === 'History' ? (
//             <HistoryWorkspace history={history} />
//           ) : (
//             <GenericWorkspace 
//               type={activeTab} 
//               onSaveHistory={addHistoryEntry} 
//             />
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;


// history saving
import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import GenericWorkspace from './components/workspace/GenericWorkspace';
import HistoryWorkspace from './components/workspace/HistoryWorkspace';
import './App.scss';

function App() {
  const [activeTab, setActiveTab] = useState('Length');
  const [history, setHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // Fetch history directly from the database
  const fetchDatabaseHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const response = await fetch('/quantity/history');
      if (response.ok) {
        const data = await response.json();
        // Sort by ID descending so newest calculations are at the top
        const sortedData = data.sort((a, b) => b.id - a.id);
        setHistory(sortedData);
      }
    } catch (error) {
      console.error("Failed to fetch history from database", error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Whenever the user clicks the "History" tab, pull fresh data from the DB
  useEffect(() => {
    if (activeTab === 'History') {
      fetchDatabaseHistory();
    }
  }, [activeTab]);

  // We no longer need to save locally, because your backend automatically 
  // inserts into the DB whenever convert/compare/arithmetic is called!
  const handleDummySave = () => {
    // Left empty on purpose. The backend handles the saving now.
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <Header />
        <main className="workspace-area">
          {activeTab === 'History' ? (
            <HistoryWorkspace history={history} isLoading={isLoadingHistory} />
          ) : (
            <GenericWorkspace 
              type={activeTab} 
              onSaveHistory={handleDummySave} 
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;