import React from 'react';

interface Gladiator {
  name: string;
  health: number;
  strength: number;
  agility: number;
  resistance: number;
}

interface CombatantsProps {
  challenger: Gladiator;
  opponent: Gladiator;
}

export default function Combatants({ challenger, opponent }: CombatantsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
        <h2 className="text-xl font-bold text-blue-900 mb-3 text-center">
          🛡️ {challenger.name}
        </h2>
        <div className="text-center space-y-2">
          <div>Health: {challenger.health}</div>
          <div>Strength: {challenger.strength}</div>
          <div>Agility: {challenger.agility}</div>
          <div>Resistance: {challenger.resistance}</div>
        </div>
      </div>
      <div className="bg-red-50 rounded-lg p-6 border-2 border-red-200">
        <h2 className="text-xl font-bold text-red-900 mb-3 text-center">
          ⚔️ {opponent.name}
        </h2>
        <div className="text-center space-y-2">
          <div>Health: {opponent.health}</div>
          <div>Strength: {opponent.strength}</div>
          <div>Agility: {opponent.agility}</div>
          <div>Resistance: {opponent.resistance}</div>
        </div>
      </div>
    </div>
  );
}
