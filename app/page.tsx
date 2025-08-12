import { getSession } from '@/lib/session';
import DatabaseService from '@/lib/database-service';
import { redirect } from 'next/navigation';

async function createGladiator() {
  'use server';
  
  const session = await getSession();
  const db = DatabaseService.getInstance();
  
  // Create new gladiator
  const gladiator = await db.createGladiator.execute();
  
  // Assign gladiator to user session
  session.gladiatorId = gladiator.id;
  await session.save();
  
  // Redirect to arena
  redirect('/arena');
}

export default async function HomePage() {
  const session = await getSession();
  
  // If user already has a gladiator, redirect to arena
  if (session.gladiatorId) {
    redirect('/arena');
  }
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-red-100 flex items-center justify-center">
      <div className="text-center space-y-8 p-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-red-900 tracking-wide">
            LUDUS
          </h1>
          <p className="text-2xl text-amber-800 font-semibold">
            Arena of Champions
          </p>
          <p className="text-lg text-gray-700 max-w-md mx-auto">
            Enter the arena as a gladiator and prove your worth in combat. 
            Fight for glory, honor, and survival!
          </p>
        </div>
        
        <form action={createGladiator}>
          <button 
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            ⚔️ Create Your Gladiator!
          </button>
        </form>
        
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Your gladiator will be randomly generated with Roman heritage</p>
          <p>• Challenge others in dice-based combat</p>
          <p>• Glory awaits the victorious!</p>
        </div>
      </div>
    </main>
  );
}
