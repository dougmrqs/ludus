import React from 'react';

interface BattleResultProps {
  winnerId: string;
  challengerId: string;
  winnerName: string;
  winnerHealth: number;
  rounds: number;
}

export default function BattleResult({ winnerId, challengerId, winnerName, winnerHealth, rounds }: BattleResultProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-center mb-4">
        Battle Result
      </h2>
      <div className="text-center mb-6">
        <div className={`text-3xl font-bold mb-2 ${winnerId === challengerId ? 'text-green-600' : 'text-red-600'}`}>
          {winnerId === challengerId ? '🏆 VICTORY!' : '💀 DEFEAT!'}
        </div>
        <p className="text-xl">
          <span className="font-bold">{winnerName}</span> emerges victorious!
        </p>
      </div>
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="text-center">
          <div className="text-lg font-semibold mb-2">Battle Statistics</div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-semibold">Total Rounds:</div>
              <div>{rounds}</div>
            </div>
            <div>
              <div className="font-semibold">Winner&apos;s Final Health:</div>
              <div>{winnerHealth}</div>
            </div>
          </div>
        </div>
      </div>
      {winnerId === challengerId ? (
        <div className="text-center text-green-700">
          <p className="font-semibold">Glory to the champion!</p>
          <p className="text-sm">Your gladiator has proven worthy in the arena.</p>
        </div>
      ) : (
        <div className="text-center text-red-700">
          <p className="font-semibold">The arena claims another.</p>
          <p className="text-sm">Honor in defeat, glory in the next battle.</p>
        </div>
      )}
    </div>
  );
}
