import type { PrismaClient } from '../src/generated/prisma/client.js';

const EXPECTED_PUBLIC_TABLES = [
  'User',
  'RefreshToken',
  'Vehicle',
  'MileageRecord',
  'MaintenanceType',
  'MaintenanceSchedule',
  'MaintenanceRecord',
  'ExpenseCategory',
  'Expense',
  'RecurringExpense',
  'FuelRecord',
] as const;

type TableRow = { table_name: string };

export class PrismaMigrationRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listApplicationTables(): Promise<string[]> {
    const rows = await this.prisma.$queryRaw<TableRow[]>`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_type = 'BASE TABLE'
        AND table_name <> '_prisma_migrations'
      ORDER BY table_name
    `;

    return rows.map((row) => row.table_name);
  }

  async schemaMatchesMigration(): Promise<boolean> {
    const tables = await this.listApplicationTables();
    const expected = [...EXPECTED_PUBLIC_TABLES].sort();
    const actual = [...tables].sort();

    return (
      expected.length === actual.length &&
      expected.every((name, index) => name === actual[index])
    );
  }
}