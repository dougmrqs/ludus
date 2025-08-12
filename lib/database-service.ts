import { initializeDatabase } from '../src/database';
import { GladiatorRepository } from '../src/gladiator-repository';
import { CreateRandomGladiator } from '../src/create-random-gladiator-use-case';

class DatabaseService {
  private static instance: DatabaseService;
  private gladiatorRepository: GladiatorRepository;
  private createGladiatorUseCase: CreateRandomGladiator;
  private initialized = false;

  private constructor() {
    this.gladiatorRepository = new GladiatorRepository();
    this.createGladiatorUseCase = new CreateRandomGladiator(this.gladiatorRepository);
    this.initialize().catch(console.error);
  }

  static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  async initialize() {
    if (!this.initialized) {
      await initializeDatabase();
      this.initialized = true;
    }
  }

  get repository() {
    return this.gladiatorRepository;
  }

  get createGladiator() {
    return this.createGladiatorUseCase;
  }
}

export default DatabaseService;
