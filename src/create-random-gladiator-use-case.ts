import { Gladiator } from './Gladiator';
import { GladiatorRepository } from './gladiator-repository';

export class CreateRandomGladiator {
  constructor(private gladiatorRepository: GladiatorRepository) {}

  async execute(): Promise<Gladiator> {
    console.log('🎲 Generating new random gladiator...');
    const gladiator = Gladiator.generateRandom();
    await this.gladiatorRepository.save(gladiator);
    console.log(`✅ Created gladiator: ${gladiator.name}`);
    console.log(`   Stats: STR ${gladiator.strength}, AGI ${gladiator.agility}, RES ${gladiator.resistance}, HP ${gladiator.health}`);
    return gladiator;
  }
}
