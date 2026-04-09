// import React, { useState, useEffect } from 'react';
// import { ArrowLeftRight, TrendingUp, Save } from 'lucide-react';

// const ComparisonCard = ({ type, units, baseUnit, onSaveHistory }) => {
//   const [valA, setValA] = useState(1);
//   const [unitA, setUnitA] = useState(baseUnit);
//   const [valB, setValB] = useState(1);
//   const [unitB, setUnitB] = useState(baseUnit);
//   const [resultString, setResultString] = useState("Equal");

//   useEffect(() => {
//     setUnitA(baseUnit);
//     setUnitB(baseUnit);
//   }, [baseUnit]);

//   useEffect(() => {
//     const fetchComparison = async () => {
//       try {
//         const response = await fetch('/quantity/compare', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             value1: valA,
//             unit1: unitA,
//             value2: valB,
//             unit2: unitB
//           })
//         });
//         const data = await response.text();
//         setResultString(data);
//       } catch (error) {
//         console.error("Comparison API failed", error);
//       }
//     };

//     const timeoutId = setTimeout(fetchComparison, 300);
//     return () => clearTimeout(timeoutId);
//   }, [valA, valB, unitA, unitB]);

//   const handleSave = () => {
//     onSaveHistory({
//       workspace: type,
//       action: 'Comparison',
//       details: `Compared ${valA} ${unitA} and ${valB} ${unitB}. Result: ${resultString}`
//     });
//   };

//   return (
//     <div className="card comparison-card">
//       <div className="card-title flex justify-between items-center">
//         <div className="flex items-center gap-2">
//           <ArrowLeftRight size={20} />
//           <span>Comparison</span>
//         </div>
//         <button onClick={handleSave} className="action-btn" title="Save to History">
//           <Save size={16} />
//         </button>
//       </div>

//       <div>
//         <div className="field-group">
//           <label>ITEM A</label>
//           <div className="input-wrapper from">
//             <input 
//               type="number" 
//               value={valA} 
//               onChange={(e) => setValA(Number(e.target.value))}
//             />
//             <select value={unitA} onChange={(e) => setUnitA(e.target.value)} className="bg-transparent font-medium text-prism-700 outline-none ml-2">
//               {units.map(u => <option key={u} value={u}>{u}</option>)}
//             </select>
//           </div>
//         </div>

//         <div className="field-group">
//           <label>ITEM B</label>
//           <div className="input-wrapper from">
//             <input 
//               type="number" 
//               value={valB} 
//               onChange={(e) => setValB(Number(e.target.value))}
//             />
//              <select value={unitB} onChange={(e) => setUnitB(e.target.value)} className="bg-transparent font-medium text-prism-700 outline-none ml-2">
//               {units.map(u => <option key={u} value={u}>{u}</option>)}
//             </select>
//           </div>
//         </div>
//       </div>

//       <div className="difference-box">
//         <div className="diff-header">
//           <span>ANALYSIS RESULT</span>
//           <TrendingUp />
//         </div>
//         <div className="diff-value mt-2">
//           <span className="unit text-xl font-bold text-white">{resultString}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ComparisonCard;


import React, { useState, useEffect } from 'react';
import { ArrowLeftRight, TrendingUp, Save } from 'lucide-react';

const ComparisonCard = ({ type, units, baseUnit, onSaveHistory }) => {
  const [valA, setValA] = useState('');
  const [unitA, setUnitA] = useState(baseUnit);
  const [valB, setValB] = useState('');
  const [unitB, setUnitB] = useState(baseUnit);
  const [resultString, setResultString] = useState("Awaiting input...");

  useEffect(() => {
    setUnitA(baseUnit);
    setUnitB(baseUnit);
  }, [baseUnit]);

  useEffect(() => {
    const fetchComparison = async () => {
      // STOP HERE if either box is empty
      if (valA === '' || valB === '') {
        setResultString("Awaiting input...");
        return;
      }

      try {
        const response = await fetch('/quantity/compare', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            value1: Number(valA),
            unit1: unitA,
            value2: Number(valB),
            unit2: unitB
          })
        });
        const data = await response.text();
        setResultString(data);
      } catch (error) {
        console.error("Comparison API failed", error);
      }
    };

    const timeoutId = setTimeout(fetchComparison, 300);
    return () => clearTimeout(timeoutId);
  }, [valA, valB, unitA, unitB]);

  const handleSave = () => {
    if (valA === '' || valB === '') return;
    onSaveHistory({
      workspace: type,
      action: 'Comparison',
      details: `Compared ${valA} ${unitA} and ${valB} ${unitB}. Result: ${resultString}`
    });
  };

  return (
    <div className="card comparison-card">
      <div className="card-title flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ArrowLeftRight size={20} />
          <span>Comparison</span>
        </div>
        <button onClick={handleSave} className="action-btn" title="Save to History">
          <Save size={16} />
        </button>
      </div>

      <div>
        <div className="field-group">
          <label>ITEM A</label>
          <div className="input-wrapper from">
            <input 
              type="number" 
              value={valA} 
              onChange={(e) => setValA(e.target.value)}
              placeholder="0"
            />
            <select value={unitA} onChange={(e) => setUnitA(e.target.value)} className="bg-transparent font-medium text-prism-700 outline-none ml-2">
              {units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="field-group">
          <label>ITEM B</label>
          <div className="input-wrapper from">
            <input 
              type="number" 
              value={valB} 
              onChange={(e) => setValB(e.target.value)}
              placeholder="0"
            />
             <select value={unitB} onChange={(e) => setUnitB(e.target.value)} className="bg-transparent font-medium text-prism-700 outline-none ml-2">
              {units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="difference-box">
        <div className="diff-header">
          <span>ANALYSIS RESULT</span>
          <TrendingUp />
        </div>
        <div className="diff-value mt-2">
          <span className="unit text-xl font-bold text-white">{resultString}</span>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCard;