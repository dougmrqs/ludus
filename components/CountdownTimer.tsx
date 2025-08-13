'use client';

import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  expirationTime: number;
}

export default function CountdownTimer({ expirationTime }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const remaining = Math.max(0, expirationTime - now);
      setTimeLeft(remaining);
      return remaining;
    };

    // Initial calculation
    calculateTimeLeft();

    // Update every second
    const interval = setInterval(() => {
      const remaining = calculateTimeLeft();
      if (remaining <= 0) {
        clearInterval(interval);
        // Refresh the page when cookie expires
        window.location.reload();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expirationTime]);

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes > 0) {
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${remainingSeconds}s`;
  };

  const getColorClass = () => {
    const secondsLeft = timeLeft / 1000;
    if (secondsLeft <= 10) return 'text-red-600 font-bold animate-pulse';
    if (secondsLeft <= 30) return 'text-orange-600 font-semibold';
    return 'text-green-600';
  };

  if (timeLeft <= 0) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <strong>⏰ Cookie Expired!</strong>
        <p className="text-sm mt-1">Refreshing page...</p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 border border-blue-300 text-blue-800 px-4 py-3 rounded mb-4">
      <div className="flex items-center justify-between">
        <span className="font-medium">Cookie expires in:</span>
        <span className={`text-lg font-mono ${getColorClass()}`}>
          {formatTime(timeLeft)}
        </span>
      </div>
    </div>
  );
}
