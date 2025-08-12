import React from 'react';
import Link from 'next/link';

interface ActionButtonsProps {
  challengerId: string;
}

export default function ActionButtons({ challengerId }: ActionButtonsProps) {
  return (
    <div className="text-center space-y-4">
      <div>
        <a 
          href="/arena"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-all duration-200 inline-block mr-4"
        >
          🏟️ Return to Arena
        </a>
        <a 
          href={`/combat?challengerId=${challengerId}`}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-all duration-200 inline-block"
        >
          ⚔️ Fight Again!
        </a>
      </div>
      <div>
        <Link 
          href="/"
          className="text-amber-700 hover:text-amber-900 underline"
        >
          ← Return to Entrance
        </Link>
      </div>
    </div>
  );
}
