import fs from "node:fs/promises";
import path from "node:path";
import db from "./db";

async function migrate() {
    try {
        // Create migrations table if it doesn't exist
        await db.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        const migrationsDir = path.join(__dirname, 'migrations');
        const files = await fs.readdir(migrationsDir);
        const sqlFiles = files.filter((file) => file.endsWith('.sql')).sort();

        // Get executed migrations
        const [executedRows] = await db.query<any[]>('SELECT name FROM migrations');
        const executedMigrations = new Set(executedRows.map((row) => row.name));

        for (const file of sqlFiles) {
            if (executedMigrations.has(file)) {
                console.log(`Skipping already executed migration: ${file}`);
                continue;
            }

            console.log(`Running migration: ${file}`);
            const filePath = path.join(migrationsDir, file);
            const sql = await fs.readFile(filePath, 'utf-8');

            // Execute migration
            await db.query(sql);

            // Record migration
            await db.query('INSERT INTO migrations (name) VALUES (?)', [file]);
            console.log(`Completed migration: ${file}`);
        }

        console.log('All migrations completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
