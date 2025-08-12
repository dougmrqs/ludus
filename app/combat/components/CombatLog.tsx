import React from 'react';
import { formatCombatLog } from '../../arena/components/useCombatLogFormatter';

interface CombatLogProps {
  log: unknown[];
}

export default function CombatLog({ log }: CombatLogProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-center mb-4">
        Combat Log
      </h2>
      <pre className="whitespace-pre-wrap">
        {formatCombatLog(log)}
      </pre>
    </div>
  );
}
