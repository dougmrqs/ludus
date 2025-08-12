import { Gladiator } from './Gladiator';
import { Combat } from './combat-service';

function main() {
  console.log('🏛️  Welcome to the Ludus Arena!\n');
  const gladiator1 = Gladiator.generateRandom();
  const gladiator2 = Gladiator.generateRandom();
  console.log(`🗡️  ${gladiator1.name} enters the arena!`);
  console.log(`🗡️  ${gladiator2.name} enters the arena!\n`);
  const combat = new Combat([gladiator1, gladiator2]);
  const result = combat.startCombat();
  console.log('\n📋 Combat Summary:');
  console.log(`Total turns: ${result.turns.length}`);
  console.log(`Winner: ${result.winner.name}`);
  console.log(`Loser: ${result.loser.name}`);
}

main();
