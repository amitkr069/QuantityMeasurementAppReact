import React from 'react';
import ConversionCard from './ConversionCard';
import ComparisonCard from './ComparisonCard';
import ArithmeticCard from './ArithmeticCard';
import { workspaceConfig } from '../../utils/config';

const GenericWorkspace = ({ type, onSaveHistory }) => {
  const config = workspaceConfig[type];

  if (!config) return null;

  return (
    <div className="workspace-wrapper">
      <div className="workspace-header">
        <h2>{type} Workspace</h2>
        <p>Precision unit conversion and comparative analysis suite.</p>
      </div>

      <div className="card-grid">
        <ConversionCard type={type} units={config.units} onSaveHistory={onSaveHistory} />
        <ComparisonCard type={type} units={config.units} baseUnit={config.baseUnit} onSaveHistory={onSaveHistory} />
        <ArithmeticCard type={type} units={config.units} baseUnit={config.baseUnit} onSaveHistory={onSaveHistory} />
      </div>
    </div>
  );
};

export default GenericWorkspace;