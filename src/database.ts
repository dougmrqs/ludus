import knex from 'knex';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.join(process.cwd(), 'ludus.db')
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, 'migrations')
  }
});

export async function initializeDatabase(): Promise<void> {
  const gladiatorsTableExists = await db.schema.hasTable('gladiators');
  if (!gladiatorsTableExists) {
    await db.schema.createTable('gladiators', (table) => {
      table.string('id').primary();
      table.string('name').notNullable();
      table.integer('health').notNullable();
      table.integer('strength').notNullable();
      table.integer('agility').notNullable();
      table.integer('resistance').notNullable();
      table.timestamp('created_at').defaultTo(db.fn.now());
      table.timestamp('updated_at').defaultTo(db.fn.now());
    });
    console.log('✅ Gladiators table created successfully');
  }

  const combatsTableExists = await db.schema.hasTable('combat_events');
  if (!combatsTableExists) {
    await db.schema.createTable('combat_events', (table) => {
      table.increments('id').primary();
      table.string('challenger_id').notNullable();
      table.string('opponent_id').notNullable();
      table.string('winner_id').notNullable();
      table.integer('rounds').notNullable();
      table.text('combat_log').notNullable(); // JSON string of turns/events
      table.timestamp('created_at').defaultTo(db.fn.now());
    });
    console.log('✅ Combat events table created successfully');
  }
}

// Close database connection
export async function closeDatabase(): Promise<void> {
  await db.destroy();
}
