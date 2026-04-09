// import React, { useState, useEffect } from 'react';
// import { Calculator, Plus, Minus, X, Divide, Save } from 'lucide-react';

// const ArithmeticCard = ({ type, units, baseUnit, onSaveHistory }) => {
//   const [val1, setVal1] = useState(10);
//   const [unit1, setUnit1] = useState(baseUnit);
//   const [val2, setVal2] = useState(5);
//   const [unit2, setUnit2] = useState(baseUnit);
//   const [resultUnit, setResultUnit] = useState(baseUnit);
//   const [operator, setOperator] = useState('ADD');
//   const [result, setResult] = useState(0);

//   useEffect(() => {
//     setUnit1(baseUnit);
//     setUnit2(baseUnit);
//     setResultUnit(baseUnit);
//   }, [baseUnit]);

//   const operators = [
//     { symbol: '+', enumValue: 'ADD', icon: Plus },
//     { symbol: '-', enumValue: 'SUBTRACT', icon: Minus },
//     { symbol: '*', enumValue: 'MULTIPLY', icon: X },
//     { symbol: '/', enumValue: 'DIVIDE', icon: Divide },
//   ];

//   useEffect(() => {
//     const fetchArithmetic = async () => {
//       try {
//         const response = await fetch('/quantity/arithmetic', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             operation: operator,
//             value1: val1,
//             unit1: unit1,
//             value2: val2,
//             unit2: unit2,
//             resultUnit: resultUnit
//           })
//         });
        
//         if (response.ok) {
//            const data = await response.json();
//            setResult(data.result);
//         } else {
//            setResult("Error");
//         }
//       } catch (error) {
//         console.error("Calculation API failed", error);
//       }
//     };

//     const timeoutId = setTimeout(fetchArithmetic, 300);
//     return () => clearTimeout(timeoutId);
//   }, [val1, unit1, val2, unit2, operator, resultUnit]);

//   const handleSave = () => {
//     const opSymbol = operators.find(o => o.enumValue === operator).symbol;
//     onSaveHistory({
//       workspace: type,
//       action: 'Arithmetic',
//       details: `${val1}${unit1} ${opSymbol} ${val2}${unit2} = ${result} ${resultUnit}`
//     });
//   };

//   return (
//     <div className="card arithmetic-card">
//       <div className="card-title flex justify-between items-center">
//         <div className="flex items-center gap-2">
//           <Calculator size={20} />
//           <span>Arithmetic</span>
//         </div>
//         <button onClick={handleSave} className="action-btn" title="Save to History">
//           <Save size={16} />
//         </button>
//       </div>

//       <div className="calc-container">
//         <div className="input-wrapper flex items-center">
//           <input 
//             type="number" 
//             value={val1} 
//             onChange={(e) => setVal1(Number(e.target.value))}
//           />
//           <select value={unit1} onChange={(e) => setUnit1(e.target.value)} className="bg-transparent font-medium text-gray-500 outline-none ml-2">
//              {units.map(u => <option key={u} value={u}>{u}</option>)}
//           </select>
//         </div>

//         <div className="operators">
//           {operators.map((op) => {
//             const Icon = op.icon;
//             return (
//               <button
//                 key={op.enumValue}
//                 onClick={() => setOperator(op.enumValue)}
//                 className={operator === op.enumValue ? 'active' : ''}
//               >
//                 <Icon />
//               </button>
//             );
//           })}
//         </div>

//         <div className="input-wrapper flex items-center">
//           <input 
//             type="number" 
//             value={val2} 
//             onChange={(e) => setVal2(Number(e.target.value))}
//           />
//           <select value={unit2} onChange={(e) => setUnit2(e.target.value)} className="bg-transparent font-medium text-gray-500 outline-none ml-2">
//              {units.map(u => <option key={u} value={u}>{u}</option>)}
//           </select>
//         </div>
//       </div>

//       <div className="result-box">
//         <div className="res-header">
//           <span>TOTAL RESULT</span>
//           <select value={resultUnit} onChange={(e) => setResultUnit(e.target.value)} className="bg-transparent text-xs font-bold outline-none text-white cursor-pointer border-b border-white/30 pb-1">
//              {units.map(u => <option key={u} value={u} className="text-black">{u}</option>)}
//           </select>
//         </div>
//         <div className="res-value mt-3">
//           <span className="num">{typeof result === 'number' ? result.toFixed(2) : result}</span>
//           <span className="unit">{resultUnit}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ArithmeticCard;

import React, { useState, useEffect } from 'react';
import { Calculator, Plus, Minus, X, Divide, Save } from 'lucide-react';

const ArithmeticCard = ({ type, units, baseUnit, onSaveHistory }) => {
  const [val1, setVal1] = useState('');
  const [unit1, setUnit1] = useState(baseUnit);
  const [val2, setVal2] = useState('');
  const [unit2, setUnit2] = useState(baseUnit);
  const [resultUnit, setResultUnit] = useState(baseUnit);
  const [operator, setOperator] = useState('ADD');
  const [result, setResult] = useState('');

  useEffect(() => {
    setUnit1(baseUnit);
    setUnit2(baseUnit);
    setResultUnit(baseUnit);
  }, [baseUnit]);

  const operators = [
    { symbol: '+', enumValue: 'ADD', icon: Plus },
    { symbol: '-', enumValue: 'SUBTRACT', icon: Minus },
    { symbol: '*', enumValue: 'MULTIPLY', icon: X },
    { symbol: '/', enumValue: 'DIVIDE', icon: Divide },
  ];

  useEffect(() => {
    const fetchArithmetic = async () => {
      // STOP HERE if either box is empty
      if (val1 === '' || val2 === '') {
        setResult('');
        return;
      }

      try {
        const response = await fetch('/quantity/arithmetic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            operation: operator,
            value1: Number(val1),
            unit1: unit1,
            value2: Number(val2),
            unit2: unit2,
            resultUnit: resultUnit
          })
        });
        
        if (response.ok) {
           const data = await response.json();
           setResult(data.result);
        } else {
           setResult("Error");
        }
      } catch (error) {
        console.error("Calculation API failed", error);
      }
    };

    const timeoutId = setTimeout(fetchArithmetic, 300);
    return () => clearTimeout(timeoutId);
  }, [val1, unit1, val2, unit2, operator, resultUnit]);

  const handleSave = () => {
    if (val1 === '' || val2 === '') return;
    const opSymbol = operators.find(o => o.enumValue === operator).symbol;
    onSaveHistory({
      workspace: type,
      action: 'Arithmetic',
      details: `${val1}${unit1} ${opSymbol} ${val2}${unit2} = ${result} ${resultUnit}`
    });
  };

  return (
    <div className="card arithmetic-card">
      <div className="card-title flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Calculator size={20} />
          <span>Arithmetic</span>
        </div>
        <button onClick={handleSave} className="action-btn" title="Save to History">
          <Save size={16} />
        </button>
      </div>

      <div className="calc-container">
        <div className="input-wrapper flex items-center">
          <input 
            type="number" 
            value={val1} 
            onChange={(e) => setVal1(e.target.value)}
            placeholder="0"
          />
          <select value={unit1} onChange={(e) => setUnit1(e.target.value)} className="bg-transparent font-medium text-gray-500 outline-none ml-2">
             {units.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <div className="operators">
          {operators.map((op) => {
            const Icon = op.icon;
            return (
              <button
                key={op.enumValue}
                onClick={() => setOperator(op.enumValue)}
                className={operator === op.enumValue ? 'active' : ''}
              >
                <Icon />
              </button>
            );
          })}
        </div>

        <div className="input-wrapper flex items-center">
          <input 
            type="number" 
            value={val2} 
            onChange={(e) => setVal2(e.target.value)}
            placeholder="0"
          />
          <select value={unit2} onChange={(e) => setUnit2(e.target.value)} className="bg-transparent font-medium text-gray-500 outline-none ml-2">
             {units.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="result-box">
        <div className="res-header">
          <span>TOTAL RESULT</span>
          <select value={resultUnit} onChange={(e) => setResultUnit(e.target.value)} className="bg-transparent text-xs font-bold outline-none text-white cursor-pointer border-b border-white/30 pb-1">
             {units.map(u => <option key={u} value={u} className="text-black">{u}</option>)}
          </select>
        </div>
        <div className="res-value mt-3">
          <span className="num">{typeof result === 'number' ? result.toFixed(2) : result}</span>
          <span className="unit">{resultUnit}</span>
        </div>
      </div>
    </div>
  );
};

export default ArithmeticCard;