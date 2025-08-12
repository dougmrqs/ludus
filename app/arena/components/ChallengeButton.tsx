import React from 'react';

interface ChallengeButtonProps {
  opponentId: string;
  onChallengeSpecific: (formData: FormData) => Promise<void>;
  label?: string;
}

export default function ChallengeButton({ opponentId, onChallengeSpecific, label = '⚔️ Challenge This Gladiator' }: ChallengeButtonProps) {
  return (
    <form action={onChallengeSpecific} method="POST" className="mt-4">
      <input type="hidden" name="opponentId" value={opponentId} />
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
      >
        {label}
      </button>
    </form>
  );
}
