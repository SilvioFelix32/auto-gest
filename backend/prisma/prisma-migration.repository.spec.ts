import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaMigrationRepository } from './prisma-migration.repository.js';
import { SYSTEM_EXPENSE_CATEGORIES } from './system-seed-data.js';

const databaseUrl = process.env.DATABASE_URL;
const describeWithDatabase =
  process.env.RUN_PRISMA_INTEGRATION === '1' && databaseUrl
    ? describe
    : describe.skip;

describeWithDatabase('PrismaMigrationRepository (integration)', () => {
  let pool: pg.Pool;
  let prisma: PrismaClient;

  beforeAll(() => {
    if (!databaseUrl) {
      return;
    }

    const backendRoot = fileURLToPath(new URL('../', import.meta.url));
    execFileSync(
      `${backendRoot}node_modules/.bin/prisma`,
      ['migrate', 'deploy'],
      {
        cwd: backendRoot,
        env: { ...process.env, DATABASE_URL: databaseUrl },
        stdio: 'pipe',
      },
    );

    pool = new pg.Pool({ connectionString: databaseUrl });
    const adapter = new PrismaPg(pool);
    prisma = new PrismaClient({ adapter });
  });

  afterAll(async () => {
    await prisma?.$disconnect();
    await pool?.end();
  });

  it('confirms the initial migration created every business table', async () => {
    const repository = new PrismaMigrationRepository(prisma);
    await expect(repository.schemaMatchesMigration()).resolves.toBe(true);
  });

  it('does not duplicate system expense categories on a second seed', async () => {
    const backendRoot = fileURLToPath(new URL('../', import.meta.url));
    const runSeed = () => {
      execFileSync(`${backendRoot}node_modules/.bin/tsx`, ['prisma/seed.ts'], {
        cwd: backendRoot,
        env: {
          ...process.env,
          DATABASE_URL: databaseUrl,
          NODE_ENV: 'development',
        },
        stdio: 'pipe',
      });
    };

    runSeed();
    runSeed();

    const categories = await prisma.expenseCategory.findMany({
      where: { userId: null },
      orderBy: { slug: 'asc' },
    });

    expect(categories).toHaveLength(SYSTEM_EXPENSE_CATEGORIES.length);
    expect(categories.map((row) => row.slug)).toEqual(
      SYSTEM_EXPENSE_CATEGORIES.map((row) => row.slug),
    );
  });
});