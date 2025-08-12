import { initializeDatabase, closeDatabase } from './database';
import { GladiatorRepository } from './gladiator-repository';
import { CreateRandomGladiator } from './create-random-gladiator-use-case';
import { Combat } from './combat-service';

async function main() {
  try {
    console.log('🏛️  Welcome to the Ludus Arena Database Demo!\n');
    await initializeDatabase();
    const gladiatorRepository = new GladiatorRepository();
    const createGladiatorUseCase = new CreateRandomGladiator(gladiatorRepository);
    const currentCount = await gladiatorRepository.count();
    console.log(`📊 Current gladiators in ludus: ${currentCount}\n`);
    const gladiator1 = await createGladiatorUseCase.execute();
    const gladiator2 = await createGladiatorUseCase.execute();
    console.log('\n--- Gladiator Combat ---');
    console.log(`🗡️  ${gladiator1.name} vs ${gladiator2.name}`);
    const combat = new Combat([gladiator1, gladiator2]);
    const result = combat.startCombat();
    console.log(`\n📋 Combat Summary:`);
    console.log(`Total turns: ${result.turns.length}`);
    console.log(`Winner: ${result.winner.name}`);
    console.log(`Loser: ${result.loser.name}`);
    await gladiatorRepository.save(gladiator1);
    await gladiatorRepository.save(gladiator2);
    const allGladiators = await gladiatorRepository.findAll();
    
    console.log(`📊 Total gladiators: ${allGladiators.length}`);
    allGladiators.forEach((gladiator, index) => {
      const status = gladiator.health <= 0 ? '💀 DEFEATED' : '✅ ALIVE';
      console.log(`${index + 1}. ${gladiator.name} - ${status}`);
      console.log(`   Stats: STR ${gladiator.strength}, AGI ${gladiator.agility}, RES ${gladiator.resistance}, HP ${gladiator.health}`);
    });

    console.log('\n🏆 Demo completed successfully!');

  } catch (error) {
    console.error('❌ Error in demo:', error);
  } finally {
    // Clean up database connection
    await closeDatabase();
  }
}

// Run the demo
main().catch(console.error);
