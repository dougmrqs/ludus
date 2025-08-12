import React from 'react';
import ChallengeButton from './ChallengeButton';

interface ChallengeGridProps {
  otherGladiators: Array<{
    id: string;
    name: string;
    health: number;
    strength: number;
    agility: number;
    resistance: number;
  }>;
  onChallenge: () => void;
  onChallengeSpecific: (formData: FormData) => Promise<void>;
}

export default function ChallengeGrid({ otherGladiators, onChallenge, onChallengeSpecific }: ChallengeGridProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-red-800 mb-6 text-center">
        Challenge a Gladiator
      </h2>
      {otherGladiators.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No other gladiators in the arena yet.</p>
          <p className="text-sm text-gray-500">Create more gladiators by opening the app in different browsers/sessions.</p>
        </div>
      ) : (
        <>
          <div className="flex justify-center w-full mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherGladiators.slice(0, 6).map((opponent) => (
                <div key={opponent.id} className="bg-gray-50 rounded-lg p-4 border flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-2">{opponent.name}</h4>
                    <div className="text-sm space-y-1">
                      <div>Health: {opponent.health}</div>
                      <div>Agility: {opponent.agility}</div>
                      <div>Strength: {opponent.strength}</div>
                      <div>Resistance: {opponent.resistance}</div>
                    </div>
                  </div>
                  <ChallengeButton opponentId={opponent.id} onChallengeSpecific={onChallengeSpecific} />
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <form action={onChallenge}>
              <button 
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                ⚔️ Challenge Random Opponent!
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-2">
              Enter combat against a randomly selected gladiator
            </p>
          </div>
        </>
      )}
    </div>
  );
}
