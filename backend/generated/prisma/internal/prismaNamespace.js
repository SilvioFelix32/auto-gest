import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    RefreshToken: 'RefreshToken',
    Vehicle: 'Vehicle',
    MileageRecord: 'MileageRecord',
    MaintenanceType: 'MaintenanceType',
    MaintenanceSchedule: 'MaintenanceSchedule',
    MaintenanceRecord: 'MaintenanceRecord',
    ExpenseCategory: 'ExpenseCategory',
    Expense: 'Expense',
    RecurringExpense: 'RecurringExpense',
    FuelRecord: 'FuelRecord'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    phone: 'phone',
    passwordHash: 'passwordHash',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const RefreshTokenScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    familyId: 'familyId',
    expiresAt: 'expiresAt',
    revokedAt: 'revokedAt',
    replacedById: 'replacedById',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const VehicleScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    brand: 'brand',
    model: 'model',
    manufacturingYear: 'manufacturingYear',
    modelYear: 'modelYear',
    engine: 'engine',
    plate: 'plate',
    nickname: 'nickname',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const MileageRecordScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    recordedAt: 'recordedAt',
    km: 'km',
    origin: 'origin',
    sourceId: 'sourceId',
    voidedAt: 'voidedAt',
    voidReason: 'voidReason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const MaintenanceTypeScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const MaintenanceScheduleScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    maintenanceTypeId: 'maintenanceTypeId',
    intervalKm: 'intervalKm',
    intervalMonths: 'intervalMonths',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const MaintenanceRecordScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    maintenanceTypeId: 'maintenanceTypeId',
    scheduleId: 'scheduleId',
    performedAt: 'performedAt',
    km: 'km',
    kmEstimated: 'kmEstimated',
    partsCostCents: 'partsCostCents',
    laborCostCents: 'laborCostCents',
    shop: 'shop',
    notes: 'notes',
    expenseId: 'expenseId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ExpenseCategoryScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    slug: 'slug',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ExpenseScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    categoryId: 'categoryId',
    expenseDate: 'expenseDate',
    amountCents: 'amountCents',
    description: 'description',
    status: 'status',
    paidAt: 'paidAt',
    source: 'source',
    sourceId: 'sourceId',
    periodKey: 'periodKey',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const RecurringExpenseScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    categoryId: 'categoryId',
    name: 'name',
    amountCents: 'amountCents',
    cadence: 'cadence',
    dueDay: 'dueDay',
    startDate: 'startDate',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const FuelRecordScalarFieldEnum = {
    id: 'id',
    vehicleId: 'vehicleId',
    fueledAt: 'fueledAt',
    odometerKm: 'odometerKm',
    liters: 'liters',
    totalCostCents: 'totalCostCents',
    fuelType: 'fuelType',
    isFullTank: 'isFullTank',
    station: 'station',
    expenseId: 'expenseId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map