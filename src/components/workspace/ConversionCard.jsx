// import React, { useState, useEffect } from 'react';
// import { ArrowUpDown, Save } from 'lucide-react';

// const ConversionCard = ({ type, units, onSaveHistory }) => {
//   const [fromValue, setFromValue] = useState(10);
//   const [fromUnit, setFromUnit] = useState(units[0]);
//   const [toUnit, setToUnit] = useState(units[1] || units[0]);
//   const [toValue, setToValue] = useState(0);
//   const [isConverting, setIsConverting] = useState(false);

//   useEffect(() => {
//     setFromUnit(units[0]);
//     setToUnit(units[1] || units[0]);
//   }, [units]);

//   useEffect(() => {
//     const fetchConversion = async () => {
//       if (fromValue === '' || isNaN(fromValue)) return;
      
//       setIsConverting(true);
//       try {
//         const response = await fetch('/quantity/convert', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             value: fromValue,
//             fromUnit: fromUnit,
//             toUnit: toUnit
//           })
//         });
//         const data = await response.json();
//         setToValue(data.result);
//       } catch (error) {
//         console.error("Conversion API failed", error);
//       } finally {
//         setIsConverting(false);
//       }
//     };

//     const timeoutId = setTimeout(fetchConversion, 300);
//     return () => clearTimeout(timeoutId);
//   }, [fromValue, fromUnit, toUnit]);

//   const handleSwap = () => {
//     setFromUnit(toUnit);
//     setToUnit(fromUnit);
//     setFromValue(toValue);
//   };

//   const handleSave = () => {
//     onSaveHistory({
//       workspace: type,
//       action: 'Conversion',
//       details: `${fromValue} ${fromUnit} = ${toValue} ${toUnit}`
//     });
//   };

//   return (
//     <div className="card conversion-card">
//       <div className="card-title flex justify-between items-center">
//         <div className="flex items-center gap-2">
//           <ArrowUpDown size={20} />
//           <span>Conversion</span>
//           {isConverting && <span className="text-xs text-prism-400 ml-2">Loading...</span>}
//         </div>
//         <button onClick={handleSave} className="action-btn" title="Save to History">
//           <Save size={16} />
//         </button>
//       </div>

//       <div className="input-section">
//         <div className="field-group">
//           <label>FROM</label>
//           <div className="input-wrapper from">
//             <input
//               type="number"
//               value={fromValue}
//               onChange={(e) => setFromValue(Number(e.target.value))}
//             />
//             <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
//               {units.map(u => <option key={u} value={u}>{u}</option>)}
//             </select>
//           </div>
//         </div>

//         <div className="swap-btn-container">
//           <button onClick={handleSwap}>
//             <ArrowUpDown size={20} />
//           </button>
//         </div>

//         <div className="field-group">
//           <label>TO</label>
//           <div className="input-wrapper to">
//             <input type="text" value={isConverting ? '...' : toValue} readOnly className="to-input" />
//             <select 
//               value={toUnit} 
//               onChange={(e) => setToUnit(e.target.value)}
//               className="transparent-select"
//             >
//               {units.map(u => <option key={u} value={u}>{u}</option>)}
//             </select>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConversionCard;

import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Save } from 'lucide-react';

const ConversionCard = ({ type, units, onSaveHistory }) => {
  // Start with empty string instead of 10
  const [fromValue, setFromValue] = useState(''); 
  const [fromUnit, setFromUnit] = useState(units[0]);
  const [toUnit, setToUnit] = useState(units[1] || units[0]);
  const [toValue, setToValue] = useState('');
  const [isConverting, setIsConverting] = useState(false);

  useEffect(() => {
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  }, [units]);

  useEffect(() => {
    const fetchConversion = async () => {
      // STOP HERE if the box is empty. This prevents the auto-save on tab switch.
      if (fromValue === '') {
        setToValue('');
        return;
      }
      
      setIsConverting(true);
      try {
        const response = await fetch('/quantity/convert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            value: Number(fromValue),
            fromUnit: fromUnit,
            toUnit: toUnit
          })
        });
        const data = await response.json();
        setToValue(data.result);
      } catch (error) {
        console.error("Conversion API failed", error);
      } finally {
        setIsConverting(false);
      }
    };

    const timeoutId = setTimeout(fetchConversion, 300);
    return () => clearTimeout(timeoutId);
  }, [fromValue, fromUnit, toUnit]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setFromValue(toValue);
  };

  const handleSave = () => {
    if (fromValue === '') return;
    onSaveHistory({
      workspace: type,
      action: 'Conversion',
      details: `${fromValue} ${fromUnit} = ${toValue} ${toUnit}`
    });
  };

  return (
    <div className="card conversion-card">
      <div className="card-title flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ArrowUpDown size={20} />
          <span>Conversion</span>
          {isConverting && <span className="text-xs text-prism-400 ml-2">Loading...</span>}
        </div>
        <button onClick={handleSave} className="action-btn" title="Save to History">
          <Save size={16} />
        </button>
      </div>

      <div className="input-section">
        <div className="field-group">
          <label>FROM</label>
          <div className="input-wrapper from">
            <input
              type="number"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              placeholder="0"
            />
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="swap-btn-container">
          <button onClick={handleSwap}>
            <ArrowUpDown size={20} />
          </button>
        </div>

        <div className="field-group">
          <label>TO</label>
          <div className="input-wrapper to">
            <input 
              type="text" 
              value={isConverting ? '...' : toValue} 
              readOnly 
              className="to-input" 
              placeholder="0"
            />
            <select 
              value={toUnit} 
              onChange={(e) => setToUnit(e.target.value)}
              className="transparent-select"
            >
              {units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionCard;