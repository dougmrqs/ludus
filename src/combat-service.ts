import { Gladiator, AttackEvent, eventEmitter } from './Gladiator';
import { Die } from './die-service';

interface CombatTurn {
  attacker: Gladiator;
  defender: Gladiator;
  attackRoll: number;
  dodgeRoll: number;
  hit: boolean;
  damage?: number;
  remainingHealth?: number;
}

interface CombatResult {
  winner: Gladiator;
  loser: Gladiator;
  turns: CombatTurn[];
}

export class Combat {
  gladiators: Gladiator[];
  private turns: CombatTurn[] = [];

  constructor([gladiator1, gladiator2]: Gladiator[]) {
    this.gladiators = [gladiator1, gladiator2];
    
    // Listen to attack events to log them
    eventEmitter.on('attack', this.handleAttackEvent.bind(this));
  }

  private handleAttackEvent(attackEvent: AttackEvent): void {
    console.log(`🗡️  Attack Event: ${attackEvent.attackerId} attacked ${attackEvent.defenderId} at ${attackEvent.timestamp.toISOString()}`);
  }

  private determineInitiative(): [Gladiator, Gladiator] {
    const [gladiator1, gladiator2] = this.gladiators;
    
    // Roll initiative: agility + d10
    const initiative1 = gladiator1.agility + Die.rollD10();
    const initiative2 = gladiator2.agility + Die.rollD10();
    
    console.log(`🎲 Initiative rolls: ${gladiator1.name} (${gladiator1.agility} + d10) = ${initiative1}, ${gladiator2.name} (${gladiator2.agility} + d10) = ${initiative2}`);
    
    if (initiative1 > initiative2) {
      return [gladiator1, gladiator2];
    } else if (initiative2 > initiative1) {
      return [gladiator2, gladiator1];
    } else {
      // Tie-breaker: highest agility wins
      console.log(`⚖️  Initiative tie! Resolving by agility...`);
      if (gladiator1.agility >= gladiator2.agility) {
        return [gladiator1, gladiator2];
      } else {
        return [gladiator2, gladiator1];
      }
    }
  }

  private resolveAttack(attacker: Gladiator, defender: Gladiator): CombatTurn {
    // Emit attack event
    attacker.attack(defender);
    
    // Roll for hit vs dodge
    const attackRoll = Die.rollD10() + attacker.agility;
    const dodgeRoll = Die.rollD10() + defender.agility;
    const hit = attackRoll > dodgeRoll;
    
    let damage = 0;
    let remainingHealth = defender.health;
    
    if (hit) {
      // Calculate damage: attacker strength + d10 - defender resistance + d10
      const attackDamage = attacker.strength + Die.rollD10();
      const resistance = defender.resistance + Die.rollD10();
      damage = Math.max(1, attackDamage - resistance); // Minimum 1 damage
      
      defender.health -= damage;
      remainingHealth = defender.health;
      
      console.log(`💥 ${attacker.name} hits ${defender.name} for ${damage} damage! (${remainingHealth} HP remaining)`);
    } else {
      console.log(`🛡️  ${defender.name} dodges ${attacker.name}'s attack!`);
    }
    
    return {
      attacker,
      defender,
      attackRoll,
      dodgeRoll,
      hit,
      damage: hit ? damage : undefined,
      remainingHealth: hit ? remainingHealth : undefined
    };
  }

  startCombat(): CombatResult {
    console.log(`⚔️  Combat started between ${this.gladiators[0].name} (${this.gladiators[0].health} HP) and ${this.gladiators[1].name} (${this.gladiators[1].health} HP)`);
    console.log(`📊 Stats - ${this.gladiators[0].name}: STR ${this.gladiators[0].strength}, AGI ${this.gladiators[0].agility}, RES ${this.gladiators[0].resistance}`);
    console.log(`📊 Stats - ${this.gladiators[1].name}: STR ${this.gladiators[1].strength}, AGI ${this.gladiators[1].agility}, RES ${this.gladiators[1].resistance}`);
    
    let [currentAttacker, currentDefender] = this.determineInitiative();
    console.log(`🏃 ${currentAttacker.name} has initiative and attacks first!`);
    
    let roundNumber = 1;
    
    // Combat loop
    while (this.gladiators[0].health > 0 && this.gladiators[1].health > 0) {
      console.log(`\n--- Turn ${roundNumber} ---`);
      
      // Current attacker attacks
      const round = this.resolveAttack(currentAttacker, currentDefender);
      this.turns.push(round);
      
      // Check if combat is over
      if (currentDefender.health <= 0) {
        console.log(`💀 ${currentDefender.name} has been defeated!`);
        break;
      }
      
      // Switch roles for next attack
      [currentAttacker, currentDefender] = [currentDefender, currentAttacker];
      roundNumber++;
    }
    
    // Determine winner and loser
    const winner = this.gladiators[0].health > 0 ? this.gladiators[0] : this.gladiators[1];
    const loser = this.gladiators[0].health > 0 ? this.gladiators[1] : this.gladiators[0];
    
    console.log(`\n🏆 ${winner.name} wins the combat with ${winner.health} HP remaining!`);
    
    return {
      winner,
      loser,
      turns: this.turns
    };
  }
}