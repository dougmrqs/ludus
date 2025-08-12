type GladiatorLog = {
  id: string;
  name: string;
  health: number;
  strength: number;
  agility: number;
  resistance: number;
};

type CombatLogEntry =
  | string
  | {
      attacker: GladiatorLog;
      defender: GladiatorLog;
      attackRoll?: number;
      dodgeRoll?: number;
      hit: boolean;
      damage?: number;
      remainingHealth?: number;
    }
  | { message: string };
export function formatCombatLog(log: unknown[]): string {
  return log
    .map((line, idx) => {
      if (typeof line === 'string') return `${idx + 1}. ${line}`;
      if (typeof line === 'object' && line !== null) {
        // New format: attacker/defender, hit/miss, damage
        if ('attacker' in line && 'defender' in line) {
          const entry = line as Extract<CombatLogEntry, { attacker: GladiatorLog; defender: GladiatorLog }>;
          const attacker = entry.attacker?.name || 'Unknown';
          const defender = entry.defender?.name || 'Unknown';
          if ('hit' in entry && entry.hit === false) {
            return `${idx + 1}. ${attacker} attacked ${defender} but they missed`;
          }
          if ('hit' in entry && entry.hit === true && 'damage' in entry && typeof entry.damage === 'number') {
            return `${idx + 1}. ${attacker} attacked ${defender} and hit with ${entry.damage} damage`;
          }
          if ('hit' in entry && entry.hit === true) {
            return `${idx + 1}. ${attacker} attacked ${defender} and hit`;
          }
          return `${idx + 1}. ${attacker} attacked ${defender}`;
        }
        // Fallback for other message types
        if ('message' in line && typeof (line as { message: string }).message === 'string') {
          return `${idx + 1}. ${(line as { message: string }).message}`;
        }
        return `${idx + 1}. ${JSON.stringify(line)}`;
      }
      return `${idx + 1}. ${String(line)}`;
    })
    .join('\n');
}
