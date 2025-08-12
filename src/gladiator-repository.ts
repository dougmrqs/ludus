import { db } from './database';
import { Gladiator } from './Gladiator';

export interface GladiatorData {
  id: string;
  name: string;
  health: number;
  strength: number;
  agility: number;
  resistance: number;
  created_at?: Date;
  updated_at?: Date;
}

export class GladiatorRepository {
  async save(gladiator: Gladiator): Promise<void> {
    const gladiatorData: GladiatorData = {
      id: gladiator.id,
      name: gladiator.name,
      health: gladiator.health,
      strength: gladiator.strength,
      agility: gladiator.agility,
      resistance: gladiator.resistance
    };

    await db('gladiators')
      .insert(gladiatorData)
      .onConflict('id')
      .merge(['name', 'health', 'strength', 'agility', 'resistance', 'updated_at']);
}

  async findById(id: string): Promise<Gladiator | null> {
    const data = await db('gladiators').where('id', id).first();
    
    if (!data) {
      return null;
    }

    return Gladiator.fromData(data);
  }

  async findByName(name: string): Promise<Gladiator | null> {
    const data = await db('gladiators').where('name', name).first();
    
    if (!data) {
      return null;
    }

    return Gladiator.fromData(data);
  }

  async findAll(): Promise<Gladiator[]> {
    const rows = await db('gladiators').select('*').orderBy('created_at', 'desc');
    
    return rows.map((data: GladiatorData) => Gladiator.fromData(data));
  }

  async delete(id: string): Promise<boolean> {
    const deletedCount = await db('gladiators').where('id', id).del();
    return deletedCount > 0;
  }

  async count(): Promise<number> {
    const result = await db('gladiators').count('id as count').first();
    return result?.count as number || 0;
  }
}
