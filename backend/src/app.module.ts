import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';
import { CorrelationMiddleware } from './common/correlation/correlation.middleware.js';
import { LoggingModule } from './common/logging/logging.module.js';
import { ConfigModule } from './config/config.module.js';
import { DatabaseModule } from './database/database.module.js';
import { PrismaModule } from './database/prisma.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { ExpensesModule } from './modules/expenses/expenses.module.js';
import { FuelModule } from './modules/fuel/fuel.module.js';
import { MaintenanceModule } from './modules/maintenance/maintenance.module.js';
import { MileageModule } from './modules/mileage/mileage.module.js';
import { RecurringExpensesModule } from './modules/recurring-expenses/recurring-expenses.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { VehiclesModule } from './modules/vehicles/vehicles.module.js';

@Module({
  imports: [
    ConfigModule,
    LoggingModule,
    DatabaseModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    VehiclesModule,
    MileageModule,
    MaintenanceModule,
    ExpensesModule,
    RecurringExpensesModule,
    FuelModule,
    DashboardModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}