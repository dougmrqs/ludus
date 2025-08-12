import { db } from './database';

export interface CombatEvent {
  id?: number;
  challengerId: string;
  opponentId: string;
  winnerId: string;
  rounds: number;
  combatLog: any[];
  createdAt?: Date;
}

export class CombatEventRepository {
  async save(event: CombatEvent): Promise<void> {
    await db('combat_events').insert({
      challenger_id: event.challengerId,
      opponent_id: event.opponentId,
      winner_id: event.winnerId,
      rounds: event.rounds,
      combat_log: JSON.stringify(event.combatLog),
    });
  }

  async findByGladiatorId(gladiatorId: string): Promise<CombatEvent[]> {
    const rows = await db('combat_events')
      .where('challenger_id', gladiatorId)
      .orWhere('opponent_id', gladiatorId)
      .orderBy('created_at', 'desc');
    return rows.map(row => ({
      id: row.id,
      challengerId: row.challenger_id,
      opponentId: row.opponent_id,
      winnerId: row.winner_id,
      rounds: row.rounds,
      combatLog: JSON.parse(row.combat_log),
      createdAt: row.created_at,
    }));
  }
}
