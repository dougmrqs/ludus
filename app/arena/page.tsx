import { getSession } from '@/lib/session';
import DatabaseService from '@/lib/database-service';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import PastBattles from './components/PastBattles';
import GladiatorCard from './components/GladiatorCard';
import ChallengeGrid from './components/ChallengeGrid';

// Helper to fetch gladiator and redirect if not found
import type { SessionData } from '@/lib/session';
import type { IronSession } from 'iron-session';

async function getUserGladiator(session: IronSession<SessionData>) {
  const db = DatabaseService.getInstance();
  await db.initialize();
  if (!session.gladiatorId) {
    session.gladiatorId = undefined;
    await session.save();
    redirect('/');
  }
  const gladiator = await db.repository.findById(session.gladiatorId);
  if (!gladiator) {
    session.gladiatorId = undefined;
    await session.save();
    redirect('/');
  }
  return gladiator;
}

// Helper to fetch other gladiators
async function getOtherGladiators(session: IronSession<SessionData>) {
  const db = DatabaseService.getInstance();
  const allGladiators = await db.repository.findAll();
  return allGladiators.filter(g => g.id !== session.gladiatorId);
}

// Helper to fetch past combats with opponent names
async function getPastCombats(session: IronSession<SessionData>) {
  const { CombatEventRepository } = await import('@/src/combat-event-repository');
  const { GladiatorRepository } = await import('@/src/gladiator-repository');
  const combatEventRepo = new CombatEventRepository();
  const gladiatorRepo = new GladiatorRepository();
  if (!session.gladiatorId) return [];
  const pastCombatsRaw = await combatEventRepo.findByGladiatorId(session.gladiatorId);
  return Promise.all(
    pastCombatsRaw.map(async (combat) => {
      const opponentId = combat.challengerId === session.gladiatorId ? combat.opponentId : combat.challengerId;
      const opponent = await gladiatorRepo.findById(opponentId);
      return {
        ...combat,
        opponentName: opponent ? opponent.name : opponentId,
      };
    })
  );
}


async function challengeRandomGladiator() {
  'use server';
  const session = await getSession();
  if (!session.gladiatorId) redirect('/');
  redirect(`/combat?challengerId=${session.gladiatorId}`);
}

async function challengeSpecificOpponent(formData: FormData) {
  'use server';
  const session = await getSession();
  if (!session.gladiatorId) redirect('/');
  const opponentId = formData.get('opponentId');
  if (typeof opponentId !== 'string' || !opponentId) redirect('/arena');
  redirect(`/combat?challengerId=${session.gladiatorId}&opponentId=${opponentId}`);
}

export default async function ArenaPage() {
  const session = await getSession();
  if (!session.gladiatorId) redirect('/');

  const [gladiator, otherGladiators, pastCombats] = await Promise.all([
    getUserGladiator(session),
    getOtherGladiators(session),
    getPastCombats(session),
  ]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-red-100 p-8 w-screen overflow-x-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-red-900 mb-2">ARENA OF CHAMPIONS</h1>
        <p className="text-lg text-amber-800">Where glory is earned in combat</p>
      </div>
      <div className="flex flex-col md:flex-row gap-8 mb-8 justify-between w-full">
        <div className="flex-1 flex flex-col min-w-0">
          <PastBattles pastCombats={pastCombats} userGladiatorId={session.gladiatorId} />
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
            <h2 className="text-2xl font-bold text-red-800 mb-4 text-center">Your Champion</h2>
            <GladiatorCard gladiator={gladiator} />
          </div>
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <ChallengeGrid
            otherGladiators={otherGladiators}
            onChallenge={challengeRandomGladiator}
            onChallengeSpecific={challengeSpecificOpponent}
          />
        </div>
      </div>
      <div className="text-center mt-8">
        <Link href="/" className="text-amber-700 hover:text-amber-900 underline">← Return to Entrance</Link>
      </div>
    </main>
  );
}
