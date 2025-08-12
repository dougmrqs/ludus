import { Die } from './die-service';

export class RomanNameGenerator {
  private static readonly PRAENOMINA = [
    'Marcus', 'Gaius', 'Lucius', 'Publius', 'Quintus', 'Titus', 'Aulus', 'Sextus',
    'Decimus', 'Numerius', 'Manius', 'Servius', 'Appius', 'Spurius', 'Gnaeus'
  ];

  private static readonly GLADIATOR_COGNOMINA = [
    'Ferox', 'Valens', 'Fortis', 'Audax', 'Velox', 'Maximus', 'Magnus', 'Brutus',
    'Felix', 'Victor', 'Invictus', 'Tigris', 'Leo', 'Ursus', 'Aquila', 'Corvus',
    'Fulmen', 'Ignis', 'Saxum', 'Gladius', 'Scutum', 'Hastatus', 'Centurio',
    'Spartacus', 'Crixus', 'Oenomaus', 'Gannicus', 'Agron', 'Castus', 'Duro',
    'Barca', 'Doctore', 'Ixion', 'Rhaskos', 'Theokoles', 'Caburus', 'Varro'
  ];

  private static readonly ORIGINS = [
    'Thracius', 'Gallicus', 'Germanicus', 'Numidicus', 'Aegyptius', 
    'Syriacus', 'Britannicus', 'Dacicus', 'Hispanus'
  ];

  static generateGladiatorName(): string {
    const roll = Die.rollD10();
    
    if (roll <= 6) {
      // 60% chance: Roman praenomen + gladiator cognomen
      const praenomen = this.PRAENOMINA[Math.floor(Math.random() * this.PRAENOMINA.length)];
      const cognomen = this.GLADIATOR_COGNOMINA[Math.floor(Math.random() * this.GLADIATOR_COGNOMINA.length)];
      return `${praenomen} ${cognomen}`;
    } else if (roll <= 8) {
      // 20% chance: Single gladiator name
      return this.GLADIATOR_COGNOMINA[Math.floor(Math.random() * this.GLADIATOR_COGNOMINA.length)];
    } else {
      // 20% chance: Name + origin
      const cognomen = this.GLADIATOR_COGNOMINA[Math.floor(Math.random() * this.GLADIATOR_COGNOMINA.length)];
      const origin = this.ORIGINS[Math.floor(Math.random() * this.ORIGINS.length)];
      return `${cognomen} ${origin}`;
    }
  }
}
