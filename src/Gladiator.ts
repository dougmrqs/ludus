import { EventEmitter } from 'events';
import { Die } from './die-service';
import { RomanNameGenerator } from './roman-name-generator';

export const eventEmitter = new EventEmitter();

export interface AttackEvent {
  attackerId: string;
  defenderId: string;
  timestamp: Date;
}

export class Gladiator {
  id: string;
  name: string;
  health: number;
  strength: number;
  agility: number;
  resistance: number;

  private constructor({
    id,
    name,
    health,
    strength,
    agility,
    resistance,
  }: {
    id: string;
    name: string;
    health: number;
    strength: number;
    agility: number;
    resistance: number;
  }) {
    this.id = id;
    this.name = name;
    this.health = health;
    this.strength = strength;
    this.agility = agility;
    this.resistance = resistance;
  }

  static generateRandom(): Gladiator {
    const cappedRoll = () => {
      const roll = Die.rollD10();
      return 2 + roll > 10 ? 10 : 2 + roll;
    };

    const strength = cappedRoll();
    const agility = cappedRoll();
    const resistance = cappedRoll();
    const health = resistance * 5;

    return new Gladiator({
      id: crypto.randomUUID(),
      name: RomanNameGenerator.generateGladiatorName(),
      health,
      strength,
      agility,
      resistance,
    });
  }

  static fromData(data: {
    id: string;
    name: string;
    health: number;
    strength: number;
    agility: number;
    resistance: number;
  }): Gladiator {
    return new Gladiator({
      id: data.id,
      name: data.name,
      health: data.health,
      strength: data.strength,
      agility: data.agility,
      resistance: data.resistance,
    });
  }

  attack(opponent: Gladiator): void {
    const attackEvent: AttackEvent = {
      attackerId: this.id,
      defenderId: opponent.id,
      timestamp: new Date()
    };

    eventEmitter.emit('attack', attackEvent);
  }
}
