import React from 'react';

interface GladiatorCardProps {
  gladiator: {
    name: string;
    health: number;
    strength: number;
    agility: number;
    resistance: number;
  };
}

export default function GladiatorCard({ gladiator }: GladiatorCardProps) {
  return (
    <div className="bg-amber-50 rounded-lg p-4">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-red-900 mb-2">
          {gladiator.name}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-red-100 rounded p-3">
            <div className="font-semibold text-red-800">Health</div>
            <div className="text-2xl font-bold text-red-900">{gladiator.health}</div>
          </div>
          <div className="bg-blue-100 rounded p-3">
            <div className="font-semibold text-blue-800">Agility</div>
            <div className="text-2xl font-bold text-blue-900">{gladiator.agility}</div>
          </div>
          <div className="bg-green-100 rounded p-3">
            <div className="font-semibold text-green-800">Strength</div>
            <div className="text-2xl font-bold text-green-900">{gladiator.strength}</div>
          </div>
          <div className="bg-purple-100 rounded p-3">
            <div className="font-semibold text-purple-800">Resistance</div>
            <div className="text-2xl font-bold text-purple-900">{gladiator.resistance}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
