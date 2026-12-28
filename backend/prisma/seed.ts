import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { assertSeedAllowed } from './seed-policy.js';
import {
  SYSTEM_EXPENSE_CATEGORIES,
  SYSTEM_MAINTENANCE_TYPE_NAMES,
} from './system-seed-data.js';

async function seedSystemExpenseCategories(
  prisma: PrismaClient,
): Promise<void> {
  for (const category of SYSTEM_EXPENSE_CATEGORIES) {
    const existing = await prisma.expenseCategory.findFirst({
      where: { slug: category.slug, userId: null },
    });

    if (existing) {
      continue;
    }

    await prisma.expenseCategory.create({
      data: {
        slug: category.slug,
        name: category.name,
        userId: null,
      },
    });
  }
}

async function seedSystemMaintenanceTypes(prisma: PrismaClient): Promise<void> {
  for (const name of SYSTEM_MAINTENANCE_TYPE_NAMES) {
    const existing = await prisma.maintenanceType.findFirst({
      where: { name, userId: null },
    });

    if (existing) {
      continue;
    }

    await prisma.maintenanceType.create({
      data: {
        name,
        userId: null,
      },
    });
  }
}

async function main(): Promise<void> {
  assertSeedAllowed(process.env.NODE_ENV);

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to run the seed');
  }

  const pool = new pg.Pool({ connectionString: databaseUrl });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    await seedSystemExpenseCategories(prisma);
    await seedSystemMaintenanceTypes(prisma);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});