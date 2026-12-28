import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExpenseModel = runtime.Types.Result.DefaultSelection<Prisma.$ExpensePayload>;
export type AggregateExpense = {
    _count: ExpenseCountAggregateOutputType | null;
    _avg: ExpenseAvgAggregateOutputType | null;
    _sum: ExpenseSumAggregateOutputType | null;
    _min: ExpenseMinAggregateOutputType | null;
    _max: ExpenseMaxAggregateOutputType | null;
};
export type ExpenseAvgAggregateOutputType = {
    amountCents: number | null;
};
export type ExpenseSumAggregateOutputType = {
    amountCents: number | null;
};
export type ExpenseMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    categoryId: string | null;
    expenseDate: Date | null;
    amountCents: number | null;
    description: string | null;
    status: $Enums.ExpenseStatus | null;
    paidAt: Date | null;
    source: $Enums.ExpenseSource | null;
    sourceId: string | null;
    periodKey: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ExpenseMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    categoryId: string | null;
    expenseDate: Date | null;
    amountCents: number | null;
    description: string | null;
    status: $Enums.ExpenseStatus | null;
    paidAt: Date | null;
    source: $Enums.ExpenseSource | null;
    sourceId: string | null;
    periodKey: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ExpenseCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    categoryId: number;
    expenseDate: number;
    amountCents: number;
    description: number;
    status: number;
    paidAt: number;
    source: number;
    sourceId: number;
    periodKey: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ExpenseAvgAggregateInputType = {
    amountCents?: true;
};
export type ExpenseSumAggregateInputType = {
    amountCents?: true;
};
export type ExpenseMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    expenseDate?: true;
    amountCents?: true;
    description?: true;
    status?: true;
    paidAt?: true;
    source?: true;
    sourceId?: true;
    periodKey?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ExpenseMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    expenseDate?: true;
    amountCents?: true;
    description?: true;
    status?: true;
    paidAt?: true;
    source?: true;
    sourceId?: true;
    periodKey?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ExpenseCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    expenseDate?: true;
    amountCents?: true;
    description?: true;
    status?: true;
    paidAt?: true;
    source?: true;
    sourceId?: true;
    periodKey?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ExpenseAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExpenseWhereInput;
    orderBy?: Prisma.ExpenseOrderByWithRelationInput | Prisma.ExpenseOrderByWithRelationInput[];
    cursor?: Prisma.ExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExpenseCountAggregateInputType;
    _avg?: ExpenseAvgAggregateInputType;
    _sum?: ExpenseSumAggregateInputType;
    _min?: ExpenseMinAggregateInputType;
    _max?: ExpenseMaxAggregateInputType;
};
export type GetExpenseAggregateType<T extends ExpenseAggregateArgs> = {
    [P in keyof T & keyof AggregateExpense]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExpense[P]> : Prisma.GetScalarType<T[P], AggregateExpense[P]>;
};
export type ExpenseGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExpenseWhereInput;
    orderBy?: Prisma.ExpenseOrderByWithAggregationInput | Prisma.ExpenseOrderByWithAggregationInput[];
    by: Prisma.ExpenseScalarFieldEnum[] | Prisma.ExpenseScalarFieldEnum;
    having?: Prisma.ExpenseScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExpenseCountAggregateInputType | true;
    _avg?: ExpenseAvgAggregateInputType;
    _sum?: ExpenseSumAggregateInputType;
    _min?: ExpenseMinAggregateInputType;
    _max?: ExpenseMaxAggregateInputType;
};
export type ExpenseGroupByOutputType = {
    id: string;
    vehicleId: string;
    categoryId: string;
    expenseDate: Date;
    amountCents: number;
    description: string | null;
    status: $Enums.ExpenseStatus;
    paidAt: Date | null;
    source: $Enums.ExpenseSource;
    sourceId: string | null;
    periodKey: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: ExpenseCountAggregateOutputType | null;
    _avg: ExpenseAvgAggregateOutputType | null;
    _sum: ExpenseSumAggregateOutputType | null;
    _min: ExpenseMinAggregateOutputType | null;
    _max: ExpenseMaxAggregateOutputType | null;
};
export type GetExpenseGroupByPayload<T extends ExpenseGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExpenseGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExpenseGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExpenseGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExpenseGroupByOutputType[P]>;
}>>;
export type ExpenseWhereInput = {
    AND?: Prisma.ExpenseWhereInput | Prisma.ExpenseWhereInput[];
    OR?: Prisma.ExpenseWhereInput[];
    NOT?: Prisma.ExpenseWhereInput | Prisma.ExpenseWhereInput[];
    id?: Prisma.UuidFilter<"Expense"> | string;
    vehicleId?: Prisma.UuidFilter<"Expense"> | string;
    categoryId?: Prisma.UuidFilter<"Expense"> | string;
    expenseDate?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    amountCents?: Prisma.IntFilter<"Expense"> | number;
    description?: Prisma.StringNullableFilter<"Expense"> | string | null;
    status?: Prisma.EnumExpenseStatusFilter<"Expense"> | $Enums.ExpenseStatus;
    paidAt?: Prisma.DateTimeNullableFilter<"Expense"> | Date | string | null;
    source?: Prisma.EnumExpenseSourceFilter<"Expense"> | $Enums.ExpenseSource;
    sourceId?: Prisma.UuidNullableFilter<"Expense"> | string | null;
    periodKey?: Prisma.StringNullableFilter<"Expense"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    category?: Prisma.XOR<Prisma.ExpenseCategoryScalarRelationFilter, Prisma.ExpenseCategoryWhereInput>;
    fuelRecord?: Prisma.XOR<Prisma.FuelRecordNullableScalarRelationFilter, Prisma.FuelRecordWhereInput> | null;
    maintenanceRecord?: Prisma.XOR<Prisma.MaintenanceRecordNullableScalarRelationFilter, Prisma.MaintenanceRecordWhereInput> | null;
};
export type ExpenseOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    expenseDate?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    source?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    periodKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
    category?: Prisma.ExpenseCategoryOrderByWithRelationInput;
    fuelRecord?: Prisma.FuelRecordOrderByWithRelationInput;
    maintenanceRecord?: Prisma.MaintenanceRecordOrderByWithRelationInput;
};
export type ExpenseWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    source_sourceId_periodKey?: Prisma.ExpenseSourceSourceIdPeriodKeyCompoundUniqueInput;
    AND?: Prisma.ExpenseWhereInput | Prisma.ExpenseWhereInput[];
    OR?: Prisma.ExpenseWhereInput[];
    NOT?: Prisma.ExpenseWhereInput | Prisma.ExpenseWhereInput[];
    vehicleId?: Prisma.UuidFilter<"Expense"> | string;
    categoryId?: Prisma.UuidFilter<"Expense"> | string;
    expenseDate?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    amountCents?: Prisma.IntFilter<"Expense"> | number;
    description?: Prisma.StringNullableFilter<"Expense"> | string | null;
    status?: Prisma.EnumExpenseStatusFilter<"Expense"> | $Enums.ExpenseStatus;
    paidAt?: Prisma.DateTimeNullableFilter<"Expense"> | Date | string | null;
    source?: Prisma.EnumExpenseSourceFilter<"Expense"> | $Enums.ExpenseSource;
    sourceId?: Prisma.UuidNullableFilter<"Expense"> | string | null;
    periodKey?: Prisma.StringNullableFilter<"Expense"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    category?: Prisma.XOR<Prisma.ExpenseCategoryScalarRelationFilter, Prisma.ExpenseCategoryWhereInput>;
    fuelRecord?: Prisma.XOR<Prisma.FuelRecordNullableScalarRelationFilter, Prisma.FuelRecordWhereInput> | null;
    maintenanceRecord?: Prisma.XOR<Prisma.MaintenanceRecordNullableScalarRelationFilter, Prisma.MaintenanceRecordWhereInput> | null;
}, "id" | "source_sourceId_periodKey">;
export type ExpenseOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    expenseDate?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    source?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    periodKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ExpenseCountOrderByAggregateInput;
    _avg?: Prisma.ExpenseAvgOrderByAggregateInput;
    _max?: Prisma.ExpenseMaxOrderByAggregateInput;
    _min?: Prisma.ExpenseMinOrderByAggregateInput;
    _sum?: Prisma.ExpenseSumOrderByAggregateInput;
};
export type ExpenseScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExpenseScalarWhereWithAggregatesInput | Prisma.ExpenseScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExpenseScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExpenseScalarWhereWithAggregatesInput | Prisma.ExpenseScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Expense"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"Expense"> | string;
    categoryId?: Prisma.UuidWithAggregatesFilter<"Expense"> | string;
    expenseDate?: Prisma.DateTimeWithAggregatesFilter<"Expense"> | Date | string;
    amountCents?: Prisma.IntWithAggregatesFilter<"Expense"> | number;
    description?: Prisma.StringNullableWithAggregatesFilter<"Expense"> | string | null;
    status?: Prisma.EnumExpenseStatusWithAggregatesFilter<"Expense"> | $Enums.ExpenseStatus;
    paidAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Expense"> | Date | string | null;
    source?: Prisma.EnumExpenseSourceWithAggregatesFilter<"Expense"> | $Enums.ExpenseSource;
    sourceId?: Prisma.UuidNullableWithAggregatesFilter<"Expense"> | string | null;
    periodKey?: Prisma.StringNullableWithAggregatesFilter<"Expense"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Expense"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Expense"> | Date | string;
};
export type ExpenseCreateInput = {
    id?: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutExpensesInput;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutExpensesInput;
    fuelRecord?: Prisma.FuelRecordCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutExpensesNestedInput;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutExpensesNestedInput;
    fuelRecord?: Prisma.FuelRecordUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseCreateManyInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ExpenseUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ExpenseUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ExpenseListRelationFilter = {
    every?: Prisma.ExpenseWhereInput;
    some?: Prisma.ExpenseWhereInput;
    none?: Prisma.ExpenseWhereInput;
};
export type ExpenseOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExpenseNullableScalarRelationFilter = {
    is?: Prisma.ExpenseWhereInput | null;
    isNot?: Prisma.ExpenseWhereInput | null;
};
export type ExpenseSourceSourceIdPeriodKeyCompoundUniqueInput = {
    source: $Enums.ExpenseSource;
    sourceId: string;
    periodKey: string;
};
export type ExpenseCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    expenseDate?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    periodKey?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ExpenseAvgOrderByAggregateInput = {
    amountCents?: Prisma.SortOrder;
};
export type ExpenseMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    expenseDate?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    periodKey?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ExpenseMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    expenseDate?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    periodKey?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ExpenseSumOrderByAggregateInput = {
    amountCents?: Prisma.SortOrder;
};
export type ExpenseScalarRelationFilter = {
    is?: Prisma.ExpenseWhereInput;
    isNot?: Prisma.ExpenseWhereInput;
};
export type ExpenseCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput> | Prisma.ExpenseCreateWithoutVehicleInput[] | Prisma.ExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutVehicleInput | Prisma.ExpenseCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.ExpenseCreateManyVehicleInputEnvelope;
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
};
export type ExpenseUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput> | Prisma.ExpenseCreateWithoutVehicleInput[] | Prisma.ExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutVehicleInput | Prisma.ExpenseCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.ExpenseCreateManyVehicleInputEnvelope;
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
};
export type ExpenseUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput> | Prisma.ExpenseCreateWithoutVehicleInput[] | Prisma.ExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutVehicleInput | Prisma.ExpenseCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.ExpenseUpsertWithWhereUniqueWithoutVehicleInput | Prisma.ExpenseUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.ExpenseCreateManyVehicleInputEnvelope;
    set?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    disconnect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    delete?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    update?: Prisma.ExpenseUpdateWithWhereUniqueWithoutVehicleInput | Prisma.ExpenseUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.ExpenseUpdateManyWithWhereWithoutVehicleInput | Prisma.ExpenseUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
};
export type ExpenseUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput> | Prisma.ExpenseCreateWithoutVehicleInput[] | Prisma.ExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutVehicleInput | Prisma.ExpenseCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.ExpenseUpsertWithWhereUniqueWithoutVehicleInput | Prisma.ExpenseUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.ExpenseCreateManyVehicleInputEnvelope;
    set?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    disconnect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    delete?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    update?: Prisma.ExpenseUpdateWithWhereUniqueWithoutVehicleInput | Prisma.ExpenseUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.ExpenseUpdateManyWithWhereWithoutVehicleInput | Prisma.ExpenseUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
};
export type ExpenseCreateNestedOneWithoutMaintenanceRecordInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedCreateWithoutMaintenanceRecordInput>;
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutMaintenanceRecordInput;
    connect?: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseUpdateOneWithoutMaintenanceRecordNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedCreateWithoutMaintenanceRecordInput>;
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutMaintenanceRecordInput;
    upsert?: Prisma.ExpenseUpsertWithoutMaintenanceRecordInput;
    disconnect?: Prisma.ExpenseWhereInput | boolean;
    delete?: Prisma.ExpenseWhereInput | boolean;
    connect?: Prisma.ExpenseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExpenseUpdateToOneWithWhereWithoutMaintenanceRecordInput, Prisma.ExpenseUpdateWithoutMaintenanceRecordInput>, Prisma.ExpenseUncheckedUpdateWithoutMaintenanceRecordInput>;
};
export type ExpenseCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput> | Prisma.ExpenseCreateWithoutCategoryInput[] | Prisma.ExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutCategoryInput | Prisma.ExpenseCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ExpenseCreateManyCategoryInputEnvelope;
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
};
export type ExpenseUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput> | Prisma.ExpenseCreateWithoutCategoryInput[] | Prisma.ExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutCategoryInput | Prisma.ExpenseCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ExpenseCreateManyCategoryInputEnvelope;
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
};
export type ExpenseUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput> | Prisma.ExpenseCreateWithoutCategoryInput[] | Prisma.ExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutCategoryInput | Prisma.ExpenseCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ExpenseUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ExpenseUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ExpenseCreateManyCategoryInputEnvelope;
    set?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    disconnect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    delete?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    update?: Prisma.ExpenseUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ExpenseUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ExpenseUpdateManyWithWhereWithoutCategoryInput | Prisma.ExpenseUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
};
export type ExpenseUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput> | Prisma.ExpenseCreateWithoutCategoryInput[] | Prisma.ExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutCategoryInput | Prisma.ExpenseCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ExpenseUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ExpenseUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ExpenseCreateManyCategoryInputEnvelope;
    set?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    disconnect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    delete?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    connect?: Prisma.ExpenseWhereUniqueInput | Prisma.ExpenseWhereUniqueInput[];
    update?: Prisma.ExpenseUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ExpenseUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ExpenseUpdateManyWithWhereWithoutCategoryInput | Prisma.ExpenseUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
};
export type EnumExpenseStatusFieldUpdateOperationsInput = {
    set?: $Enums.ExpenseStatus;
};
export type EnumExpenseSourceFieldUpdateOperationsInput = {
    set?: $Enums.ExpenseSource;
};
export type ExpenseCreateNestedOneWithoutFuelRecordInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutFuelRecordInput, Prisma.ExpenseUncheckedCreateWithoutFuelRecordInput>;
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutFuelRecordInput;
    connect?: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseUpdateOneRequiredWithoutFuelRecordNestedInput = {
    create?: Prisma.XOR<Prisma.ExpenseCreateWithoutFuelRecordInput, Prisma.ExpenseUncheckedCreateWithoutFuelRecordInput>;
    connectOrCreate?: Prisma.ExpenseCreateOrConnectWithoutFuelRecordInput;
    upsert?: Prisma.ExpenseUpsertWithoutFuelRecordInput;
    connect?: Prisma.ExpenseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExpenseUpdateToOneWithWhereWithoutFuelRecordInput, Prisma.ExpenseUpdateWithoutFuelRecordInput>, Prisma.ExpenseUncheckedUpdateWithoutFuelRecordInput>;
};
export type ExpenseCreateWithoutVehicleInput = {
    id?: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutExpensesInput;
    fuelRecord?: Prisma.FuelRecordCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUncheckedCreateWithoutVehicleInput = {
    id?: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedCreateNestedOneWithoutExpenseInput;
};
export type ExpenseCreateOrConnectWithoutVehicleInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput>;
};
export type ExpenseCreateManyVehicleInputEnvelope = {
    data: Prisma.ExpenseCreateManyVehicleInput | Prisma.ExpenseCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type ExpenseUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExpenseUpdateWithoutVehicleInput, Prisma.ExpenseUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutVehicleInput, Prisma.ExpenseUncheckedCreateWithoutVehicleInput>;
};
export type ExpenseUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateWithoutVehicleInput, Prisma.ExpenseUncheckedUpdateWithoutVehicleInput>;
};
export type ExpenseUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.ExpenseScalarWhereInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateManyMutationInput, Prisma.ExpenseUncheckedUpdateManyWithoutVehicleInput>;
};
export type ExpenseScalarWhereInput = {
    AND?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
    OR?: Prisma.ExpenseScalarWhereInput[];
    NOT?: Prisma.ExpenseScalarWhereInput | Prisma.ExpenseScalarWhereInput[];
    id?: Prisma.UuidFilter<"Expense"> | string;
    vehicleId?: Prisma.UuidFilter<"Expense"> | string;
    categoryId?: Prisma.UuidFilter<"Expense"> | string;
    expenseDate?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    amountCents?: Prisma.IntFilter<"Expense"> | number;
    description?: Prisma.StringNullableFilter<"Expense"> | string | null;
    status?: Prisma.EnumExpenseStatusFilter<"Expense"> | $Enums.ExpenseStatus;
    paidAt?: Prisma.DateTimeNullableFilter<"Expense"> | Date | string | null;
    source?: Prisma.EnumExpenseSourceFilter<"Expense"> | $Enums.ExpenseSource;
    sourceId?: Prisma.UuidNullableFilter<"Expense"> | string | null;
    periodKey?: Prisma.StringNullableFilter<"Expense"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Expense"> | Date | string;
};
export type ExpenseCreateWithoutMaintenanceRecordInput = {
    id?: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutExpensesInput;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutExpensesInput;
    fuelRecord?: Prisma.FuelRecordCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUncheckedCreateWithoutMaintenanceRecordInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedCreateNestedOneWithoutExpenseInput;
};
export type ExpenseCreateOrConnectWithoutMaintenanceRecordInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedCreateWithoutMaintenanceRecordInput>;
};
export type ExpenseUpsertWithoutMaintenanceRecordInput = {
    update: Prisma.XOR<Prisma.ExpenseUpdateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedUpdateWithoutMaintenanceRecordInput>;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedCreateWithoutMaintenanceRecordInput>;
    where?: Prisma.ExpenseWhereInput;
};
export type ExpenseUpdateToOneWithWhereWithoutMaintenanceRecordInput = {
    where?: Prisma.ExpenseWhereInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateWithoutMaintenanceRecordInput, Prisma.ExpenseUncheckedUpdateWithoutMaintenanceRecordInput>;
};
export type ExpenseUpdateWithoutMaintenanceRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutExpensesNestedInput;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutExpensesNestedInput;
    fuelRecord?: Prisma.FuelRecordUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateWithoutMaintenanceRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseCreateWithoutCategoryInput = {
    id?: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutExpensesInput;
    fuelRecord?: Prisma.FuelRecordCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUncheckedCreateWithoutCategoryInput = {
    id?: string;
    vehicleId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedCreateNestedOneWithoutExpenseInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedCreateNestedOneWithoutExpenseInput;
};
export type ExpenseCreateOrConnectWithoutCategoryInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput>;
};
export type ExpenseCreateManyCategoryInputEnvelope = {
    data: Prisma.ExpenseCreateManyCategoryInput | Prisma.ExpenseCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type ExpenseUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExpenseUpdateWithoutCategoryInput, Prisma.ExpenseUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutCategoryInput, Prisma.ExpenseUncheckedCreateWithoutCategoryInput>;
};
export type ExpenseUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateWithoutCategoryInput, Prisma.ExpenseUncheckedUpdateWithoutCategoryInput>;
};
export type ExpenseUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.ExpenseScalarWhereInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateManyMutationInput, Prisma.ExpenseUncheckedUpdateManyWithoutCategoryInput>;
};
export type ExpenseCreateWithoutFuelRecordInput = {
    id?: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutExpensesInput;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutExpensesInput;
    maintenanceRecord?: Prisma.MaintenanceRecordCreateNestedOneWithoutExpenseInput;
};
export type ExpenseUncheckedCreateWithoutFuelRecordInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedCreateNestedOneWithoutExpenseInput;
};
export type ExpenseCreateOrConnectWithoutFuelRecordInput = {
    where: Prisma.ExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutFuelRecordInput, Prisma.ExpenseUncheckedCreateWithoutFuelRecordInput>;
};
export type ExpenseUpsertWithoutFuelRecordInput = {
    update: Prisma.XOR<Prisma.ExpenseUpdateWithoutFuelRecordInput, Prisma.ExpenseUncheckedUpdateWithoutFuelRecordInput>;
    create: Prisma.XOR<Prisma.ExpenseCreateWithoutFuelRecordInput, Prisma.ExpenseUncheckedCreateWithoutFuelRecordInput>;
    where?: Prisma.ExpenseWhereInput;
};
export type ExpenseUpdateToOneWithWhereWithoutFuelRecordInput = {
    where?: Prisma.ExpenseWhereInput;
    data: Prisma.XOR<Prisma.ExpenseUpdateWithoutFuelRecordInput, Prisma.ExpenseUncheckedUpdateWithoutFuelRecordInput>;
};
export type ExpenseUpdateWithoutFuelRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutExpensesNestedInput;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutExpensesNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateWithoutFuelRecordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseCreateManyVehicleInput = {
    id?: string;
    categoryId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ExpenseUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutExpensesNestedInput;
    fuelRecord?: Prisma.FuelRecordUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ExpenseCreateManyCategoryInput = {
    id?: string;
    vehicleId: string;
    expenseDate: Date | string;
    amountCents: number;
    description?: string | null;
    status: $Enums.ExpenseStatus;
    paidAt?: Date | string | null;
    source: $Enums.ExpenseSource;
    sourceId?: string | null;
    periodKey?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ExpenseUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutExpensesNestedInput;
    fuelRecord?: Prisma.FuelRecordUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fuelRecord?: Prisma.FuelRecordUncheckedUpdateOneWithoutExpenseNestedInput;
    maintenanceRecord?: Prisma.MaintenanceRecordUncheckedUpdateOneWithoutExpenseNestedInput;
};
export type ExpenseUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    expenseDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumExpenseStatusFieldUpdateOperationsInput | $Enums.ExpenseStatus;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    source?: Prisma.EnumExpenseSourceFieldUpdateOperationsInput | $Enums.ExpenseSource;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    periodKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ExpenseSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    expenseDate?: boolean;
    amountCents?: boolean;
    description?: boolean;
    status?: boolean;
    paidAt?: boolean;
    source?: boolean;
    sourceId?: boolean;
    periodKey?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
    fuelRecord?: boolean | Prisma.Expense$fuelRecordArgs<ExtArgs>;
    maintenanceRecord?: boolean | Prisma.Expense$maintenanceRecordArgs<ExtArgs>;
}, ExtArgs["result"]["expense"]>;
export type ExpenseSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    expenseDate?: boolean;
    amountCents?: boolean;
    description?: boolean;
    status?: boolean;
    paidAt?: boolean;
    source?: boolean;
    sourceId?: boolean;
    periodKey?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["expense"]>;
export type ExpenseSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    expenseDate?: boolean;
    amountCents?: boolean;
    description?: boolean;
    status?: boolean;
    paidAt?: boolean;
    source?: boolean;
    sourceId?: boolean;
    periodKey?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["expense"]>;
export type ExpenseSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    expenseDate?: boolean;
    amountCents?: boolean;
    description?: boolean;
    status?: boolean;
    paidAt?: boolean;
    source?: boolean;
    sourceId?: boolean;
    periodKey?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ExpenseOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "categoryId" | "expenseDate" | "amountCents" | "description" | "status" | "paidAt" | "source" | "sourceId" | "periodKey" | "createdAt" | "updatedAt", ExtArgs["result"]["expense"]>;
export type ExpenseInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
    fuelRecord?: boolean | Prisma.Expense$fuelRecordArgs<ExtArgs>;
    maintenanceRecord?: boolean | Prisma.Expense$maintenanceRecordArgs<ExtArgs>;
};
export type ExpenseIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
};
export type ExpenseIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
};
export type $ExpensePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Expense";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
        category: Prisma.$ExpenseCategoryPayload<ExtArgs>;
        fuelRecord: Prisma.$FuelRecordPayload<ExtArgs> | null;
        maintenanceRecord: Prisma.$MaintenanceRecordPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        categoryId: string;
        expenseDate: Date;
        amountCents: number;
        description: string | null;
        status: $Enums.ExpenseStatus;
        paidAt: Date | null;
        source: $Enums.ExpenseSource;
        sourceId: string | null;
        periodKey: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["expense"]>;
    composites: {};
};
export type ExpenseGetPayload<S extends boolean | null | undefined | ExpenseDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExpensePayload, S>;
export type ExpenseCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExpenseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExpenseCountAggregateInputType | true;
};
export interface ExpenseDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Expense'];
        meta: {
            name: 'Expense';
        };
    };
    findUnique<T extends ExpenseFindUniqueArgs>(args: Prisma.SelectSubset<T, ExpenseFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExpenseFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExpenseFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExpenseFindFirstArgs>(args?: Prisma.SelectSubset<T, ExpenseFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExpenseFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExpenseFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExpenseFindManyArgs>(args?: Prisma.SelectSubset<T, ExpenseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExpenseCreateArgs>(args: Prisma.SelectSubset<T, ExpenseCreateArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExpenseCreateManyArgs>(args?: Prisma.SelectSubset<T, ExpenseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExpenseCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExpenseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExpenseDeleteArgs>(args: Prisma.SelectSubset<T, ExpenseDeleteArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExpenseUpdateArgs>(args: Prisma.SelectSubset<T, ExpenseUpdateArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExpenseDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExpenseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExpenseUpdateManyArgs>(args: Prisma.SelectSubset<T, ExpenseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExpenseUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExpenseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExpenseUpsertArgs>(args: Prisma.SelectSubset<T, ExpenseUpsertArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExpenseCountArgs>(args?: Prisma.Subset<T, ExpenseCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExpenseCountAggregateOutputType> : number>;
    aggregate<T extends ExpenseAggregateArgs>(args: Prisma.Subset<T, ExpenseAggregateArgs>): Prisma.PrismaPromise<GetExpenseAggregateType<T>>;
    groupBy<T extends ExpenseGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExpenseGroupByArgs['orderBy'];
    } : {
        orderBy?: ExpenseGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExpenseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExpenseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExpenseFieldRefs;
}
export interface Prisma__ExpenseClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    category<T extends Prisma.ExpenseCategoryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExpenseCategoryDefaultArgs<ExtArgs>>): Prisma.Prisma__ExpenseCategoryClient<runtime.Types.Result.GetResult<Prisma.$ExpenseCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    fuelRecord<T extends Prisma.Expense$fuelRecordArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Expense$fuelRecordArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    maintenanceRecord<T extends Prisma.Expense$maintenanceRecordArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Expense$maintenanceRecordArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExpenseFieldRefs {
    readonly id: Prisma.FieldRef<"Expense", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"Expense", 'String'>;
    readonly categoryId: Prisma.FieldRef<"Expense", 'String'>;
    readonly expenseDate: Prisma.FieldRef<"Expense", 'DateTime'>;
    readonly amountCents: Prisma.FieldRef<"Expense", 'Int'>;
    readonly description: Prisma.FieldRef<"Expense", 'String'>;
    readonly status: Prisma.FieldRef<"Expense", 'ExpenseStatus'>;
    readonly paidAt: Prisma.FieldRef<"Expense", 'DateTime'>;
    readonly source: Prisma.FieldRef<"Expense", 'ExpenseSource'>;
    readonly sourceId: Prisma.FieldRef<"Expense", 'String'>;
    readonly periodKey: Prisma.FieldRef<"Expense", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Expense", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Expense", 'DateTime'>;
}
export type ExpenseFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where?: Prisma.ExpenseWhereInput;
    orderBy?: Prisma.ExpenseOrderByWithRelationInput | Prisma.ExpenseOrderByWithRelationInput[];
    cursor?: Prisma.ExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExpenseScalarFieldEnum | Prisma.ExpenseScalarFieldEnum[];
};
export type ExpenseFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where?: Prisma.ExpenseWhereInput;
    orderBy?: Prisma.ExpenseOrderByWithRelationInput | Prisma.ExpenseOrderByWithRelationInput[];
    cursor?: Prisma.ExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExpenseScalarFieldEnum | Prisma.ExpenseScalarFieldEnum[];
};
export type ExpenseFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where?: Prisma.ExpenseWhereInput;
    orderBy?: Prisma.ExpenseOrderByWithRelationInput | Prisma.ExpenseOrderByWithRelationInput[];
    cursor?: Prisma.ExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExpenseScalarFieldEnum | Prisma.ExpenseScalarFieldEnum[];
};
export type ExpenseCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExpenseCreateInput, Prisma.ExpenseUncheckedCreateInput>;
};
export type ExpenseCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExpenseCreateManyInput | Prisma.ExpenseCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExpenseCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    data: Prisma.ExpenseCreateManyInput | Prisma.ExpenseCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExpenseIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExpenseUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExpenseUpdateInput, Prisma.ExpenseUncheckedUpdateInput>;
    where: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExpenseUpdateManyMutationInput, Prisma.ExpenseUncheckedUpdateManyInput>;
    where?: Prisma.ExpenseWhereInput;
    limit?: number;
};
export type ExpenseUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExpenseUpdateManyMutationInput, Prisma.ExpenseUncheckedUpdateManyInput>;
    where?: Prisma.ExpenseWhereInput;
    limit?: number;
    include?: Prisma.ExpenseIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExpenseUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where: Prisma.ExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExpenseCreateInput, Prisma.ExpenseUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExpenseUpdateInput, Prisma.ExpenseUncheckedUpdateInput>;
};
export type ExpenseDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where: Prisma.ExpenseWhereUniqueInput;
};
export type ExpenseDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExpenseWhereInput;
    limit?: number;
};
export type Expense$fuelRecordArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where?: Prisma.FuelRecordWhereInput;
};
export type Expense$maintenanceRecordArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceRecordWhereInput;
};
export type ExpenseDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
};
