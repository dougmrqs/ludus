import React from 'react';
import { formatCombatLog } from './useCombatLogFormatter';

interface PastBattlesProps {
  pastCombats: Array<{
    id?: number;
    opponentName: string;
    opponentId: string;
    winnerId: string;
    rounds: number;
    combatLog: string[];
  }>;
  userGladiatorId: string;
}

export default function PastBattles({ pastCombats, userGladiatorId }: PastBattlesProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-red-800 mb-4 text-center">
        Past Battles
      </h2>
      {pastCombats.length === 0 ? (
        <div className="text-center text-gray-500">No battles fought yet. Challenge someone to begin your legend!</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-amber-100">
                <th className="px-4 py-2 text-left">Opponent</th>
                <th className="px-4 py-2 text-left">Result</th>
                <th className="px-4 py-2 text-left">Rounds</th>
                <th className="px-4 py-2 text-left">Details</th>
              </tr>
            </thead>
            <tbody>
              {pastCombats.slice(0, 10).map((combat) => (
                <tr key={combat.id} className="border-b">
                  <td className="px-4 py-2">{combat.opponentName || combat.opponentId}</td>
                  <td className="px-4 py-2">
                    {combat.winnerId === userGladiatorId ? (
                      <span className="text-green-700 font-bold">Victory</span>
                    ) : (
                      <span className="text-red-700 font-bold">Defeat</span>
                    )}
                  </td>
                  <td className="px-4 py-2">{combat.rounds}</td>
                  <td className="px-4 py-2">
                    <details>
                      <summary className="cursor-pointer text-blue-700 underline">View Log</summary>
                      <pre className="bg-gray-50 rounded p-2 mt-2 max-h-40 overflow-y-auto text-xs">
                        {formatCombatLog(combat.combatLog)}
                      </pre>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
