import { getSession } from '@/lib/session';
import DatabaseService from '@/lib/database-service';
import { redirect } from 'next/navigation';
import { Combat } from '@/src/combat-service';
import Link from 'next/link';
import Combatants from './components/Combatants';
import BattleResult from './components/BattleResult';
import CombatLog from './components/CombatLog';
import ActionButtons from './components/ActionButtons';

interface CombatPageProps {
  searchParams: Promise<{
    challengerId?: string;
    opponentId?: string;
  }>;
}

export default async function CombatPage({ searchParams }: CombatPageProps) {
  const session = await getSession();
  const params = await searchParams;
  const challengerId = params.challengerId;
  const opponentId = params.opponentId;

  // Validate session and challenger
  if (!session.gladiatorId || !challengerId || session.gladiatorId !== challengerId) {
    redirect('/arena');
  }

  const db = DatabaseService.getInstance();
  await db.initialize();

  // Get challenger (user's gladiator)
  const challenger = await db.repository.findById(challengerId);
  if (!challenger) {
    redirect('/arena');
  }

  // Get all other gladiators
  const allGladiators = await db.repository.findAll();
  const otherGladiators = allGladiators.filter(g => g.id !== challengerId);

  if (otherGladiators.length === 0) {
    redirect('/arena');
  }

  // Pick specific opponent if provided, else random
  let opponent;
  if (opponentId) {
    opponent = otherGladiators.find(g => g.id === opponentId);
    if (!opponent) {
      // fallback to random if not found
      opponent = otherGladiators[Math.floor(Math.random() * otherGladiators.length)];
    }
  } else {
    opponent = otherGladiators[Math.floor(Math.random() * otherGladiators.length)];
  }
  
  // Run the combat
  const combat = new Combat([challenger, opponent]);
  const result = combat.startCombat();

  // Store combat event in database
  const { CombatEventRepository } = await import('@/src/combat-event-repository');
  const combatEventRepo = new CombatEventRepository();
  await combatEventRepo.save({
    challengerId: challenger.id,
    opponentId: opponent.id,
    winnerId: result.winner.id,
    rounds: result.turns.length,
    combatLog: result.turns,
  });
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 to-amber-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-900 mb-2">
            ⚔️ ARENA COMBAT ⚔️
          </h1>
          <p className="text-lg text-amber-800">Witness the clash of champions!</p>
        </div>
        
        <Combatants challenger={challenger} opponent={opponent} />
        
        <BattleResult 
          winnerId={result.winner.id}
          challengerId={challenger.id}
          winnerName={result.winner.name}
          winnerHealth={result.winner.health}
          rounds={result.turns.length}
        />
        
        <ActionButtons challengerId={challengerId} />
        <CombatLog log={result.turns} />
      </div>
    </main>
  );
}
