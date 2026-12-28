import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MaintenanceRecordModel = runtime.Types.Result.DefaultSelection<Prisma.$MaintenanceRecordPayload>;
export type AggregateMaintenanceRecord = {
    _count: MaintenanceRecordCountAggregateOutputType | null;
    _avg: MaintenanceRecordAvgAggregateOutputType | null;
    _sum: MaintenanceRecordSumAggregateOutputType | null;
    _min: MaintenanceRecordMinAggregateOutputType | null;
    _max: MaintenanceRecordMaxAggregateOutputType | null;
};
export type MaintenanceRecordAvgAggregateOutputType = {
    km: number | null;
    partsCostCents: number | null;
    laborCostCents: number | null;
};
export type MaintenanceRecordSumAggregateOutputType = {
    km: number | null;
    partsCostCents: number | null;
    laborCostCents: number | null;
};
export type MaintenanceRecordMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    maintenanceTypeId: string | null;
    scheduleId: string | null;
    performedAt: Date | null;
    km: number | null;
    kmEstimated: boolean | null;
    partsCostCents: number | null;
    laborCostCents: number | null;
    shop: string | null;
    notes: string | null;
    expenseId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceRecordMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    maintenanceTypeId: string | null;
    scheduleId: string | null;
    performedAt: Date | null;
    km: number | null;
    kmEstimated: boolean | null;
    partsCostCents: number | null;
    laborCostCents: number | null;
    shop: string | null;
    notes: string | null;
    expenseId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceRecordCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    maintenanceTypeId: number;
    scheduleId: number;
    performedAt: number;
    km: number;
    kmEstimated: number;
    partsCostCents: number;
    laborCostCents: number;
    shop: number;
    notes: number;
    expenseId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MaintenanceRecordAvgAggregateInputType = {
    km?: true;
    partsCostCents?: true;
    laborCostCents?: true;
};
export type MaintenanceRecordSumAggregateInputType = {
    km?: true;
    partsCostCents?: true;
    laborCostCents?: true;
};
export type MaintenanceRecordMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    scheduleId?: true;
    performedAt?: true;
    km?: true;
    kmEstimated?: true;
    partsCostCents?: true;
    laborCostCents?: true;
    shop?: true;
    notes?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceRecordMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    scheduleId?: true;
    performedAt?: true;
    km?: true;
    kmEstimated?: true;
    partsCostCents?: true;
    laborCostCents?: true;
    shop?: true;
    notes?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceRecordCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    scheduleId?: true;
    performedAt?: true;
    km?: true;
    kmEstimated?: true;
    partsCostCents?: true;
    laborCostCents?: true;
    shop?: true;
    notes?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MaintenanceRecordAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
    orderBy?: Prisma.MaintenanceRecordOrderByWithRelationInput | Prisma.MaintenanceRecordOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MaintenanceRecordCountAggregateInputType;
    _avg?: MaintenanceRecordAvgAggregateInputType;
    _sum?: MaintenanceRecordSumAggregateInputType;
    _min?: MaintenanceRecordMinAggregateInputType;
    _max?: MaintenanceRecordMaxAggregateInputType;
};
export type GetMaintenanceRecordAggregateType<T extends MaintenanceRecordAggregateArgs> = {
    [P in keyof T & keyof AggregateMaintenanceRecord]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMaintenanceRecord[P]> : Prisma.GetScalarType<T[P], AggregateMaintenanceRecord[P]>;
};
export type MaintenanceRecordGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
    orderBy?: Prisma.MaintenanceRecordOrderByWithAggregationInput | Prisma.MaintenanceRecordOrderByWithAggregationInput[];
    by: Prisma.MaintenanceRecordScalarFieldEnum[] | Prisma.MaintenanceRecordScalarFieldEnum;
    having?: Prisma.MaintenanceRecordScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MaintenanceRecordCountAggregateInputType | true;
    _avg?: MaintenanceRecordAvgAggregateInputType;
    _sum?: MaintenanceRecordSumAggregateInputType;
    _min?: MaintenanceRecordMinAggregateInputType;
    _max?: MaintenanceRecordMaxAggregateInputType;
};
export type MaintenanceRecordGroupByOutputType = {
    id: string;
    vehicleId: string;
    maintenanceTypeId: string;
    scheduleId: string | null;
    performedAt: Date;
    km: number | null;
    kmEstimated: boolean;
    partsCostCents: number;
    laborCostCents: number;
    shop: string | null;
    notes: string | null;
    expenseId: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: MaintenanceRecordCountAggregateOutputType | null;
    _avg: MaintenanceRecordAvgAggregateOutputType | null;
    _sum: MaintenanceRecordSumAggregateOutputType | null;
    _min: MaintenanceRecordMinAggregateOutputType | null;
    _max: MaintenanceRecordMaxAggregateOutputType | null;
};
export type GetMaintenanceRecordGroupByPayload<T extends MaintenanceRecordGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MaintenanceRecordGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MaintenanceRecordGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MaintenanceRecordGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MaintenanceRecordGroupByOutputType[P]>;
}>>;
export type MaintenanceRecordWhereInput = {
    AND?: Prisma.MaintenanceRecordWhereInput | Prisma.MaintenanceRecordWhereInput[];
    OR?: Prisma.MaintenanceRecordWhereInput[];
    NOT?: Prisma.MaintenanceRecordWhereInput | Prisma.MaintenanceRecordWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    scheduleId?: Prisma.UuidNullableFilter<"MaintenanceRecord"> | string | null;
    performedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    km?: Prisma.IntNullableFilter<"MaintenanceRecord"> | number | null;
    kmEstimated?: Prisma.BoolFilter<"MaintenanceRecord"> | boolean;
    partsCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    laborCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    shop?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    notes?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    expenseId?: Prisma.UuidNullableFilter<"MaintenanceRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    maintenanceType?: Prisma.XOR<Prisma.MaintenanceTypeScalarRelationFilter, Prisma.MaintenanceTypeWhereInput>;
    schedule?: Prisma.XOR<Prisma.MaintenanceScheduleNullableScalarRelationFilter, Prisma.MaintenanceScheduleWhereInput> | null;
    expense?: Prisma.XOR<Prisma.ExpenseNullableScalarRelationFilter, Prisma.ExpenseWhereInput> | null;
};
export type MaintenanceRecordOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    scheduleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    performedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrderInput | Prisma.SortOrder;
    kmEstimated?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
    shop?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    expenseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
    maintenanceType?: Prisma.MaintenanceTypeOrderByWithRelationInput;
    schedule?: Prisma.MaintenanceScheduleOrderByWithRelationInput;
    expense?: Prisma.ExpenseOrderByWithRelationInput;
};
export type MaintenanceRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    expenseId?: string;
    AND?: Prisma.MaintenanceRecordWhereInput | Prisma.MaintenanceRecordWhereInput[];
    OR?: Prisma.MaintenanceRecordWhereInput[];
    NOT?: Prisma.MaintenanceRecordWhereInput | Prisma.MaintenanceRecordWhereInput[];
    vehicleId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    scheduleId?: Prisma.UuidNullableFilter<"MaintenanceRecord"> | string | null;
    performedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    km?: Prisma.IntNullableFilter<"MaintenanceRecord"> | number | null;
    kmEstimated?: Prisma.BoolFilter<"MaintenanceRecord"> | boolean;
    partsCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    laborCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    shop?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    notes?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    maintenanceType?: Prisma.XOR<Prisma.MaintenanceTypeScalarRelationFilter, Prisma.MaintenanceTypeWhereInput>;
    schedule?: Prisma.XOR<Prisma.MaintenanceScheduleNullableScalarRelationFilter, Prisma.MaintenanceScheduleWhereInput> | null;
    expense?: Prisma.XOR<Prisma.ExpenseNullableScalarRelationFilter, Prisma.ExpenseWhereInput> | null;
}, "id" | "expenseId">;
export type MaintenanceRecordOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    scheduleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    performedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrderInput | Prisma.SortOrder;
    kmEstimated?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
    shop?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    expenseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MaintenanceRecordCountOrderByAggregateInput;
    _avg?: Prisma.MaintenanceRecordAvgOrderByAggregateInput;
    _max?: Prisma.MaintenanceRecordMaxOrderByAggregateInput;
    _min?: Prisma.MaintenanceRecordMinOrderByAggregateInput;
    _sum?: Prisma.MaintenanceRecordSumOrderByAggregateInput;
};
export type MaintenanceRecordScalarWhereWithAggregatesInput = {
    AND?: Prisma.MaintenanceRecordScalarWhereWithAggregatesInput | Prisma.MaintenanceRecordScalarWhereWithAggregatesInput[];
    OR?: Prisma.MaintenanceRecordScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MaintenanceRecordScalarWhereWithAggregatesInput | Prisma.MaintenanceRecordScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"MaintenanceRecord"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"MaintenanceRecord"> | string;
    maintenanceTypeId?: Prisma.UuidWithAggregatesFilter<"MaintenanceRecord"> | string;
    scheduleId?: Prisma.UuidNullableWithAggregatesFilter<"MaintenanceRecord"> | string | null;
    performedAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceRecord"> | Date | string;
    km?: Prisma.IntNullableWithAggregatesFilter<"MaintenanceRecord"> | number | null;
    kmEstimated?: Prisma.BoolWithAggregatesFilter<"MaintenanceRecord"> | boolean;
    partsCostCents?: Prisma.IntWithAggregatesFilter<"MaintenanceRecord"> | number;
    laborCostCents?: Prisma.IntWithAggregatesFilter<"MaintenanceRecord"> | number;
    shop?: Prisma.StringNullableWithAggregatesFilter<"MaintenanceRecord"> | string | null;
    notes?: Prisma.StringNullableWithAggregatesFilter<"MaintenanceRecord"> | string | null;
    expenseId?: Prisma.UuidNullableWithAggregatesFilter<"MaintenanceRecord"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceRecord"> | Date | string;
};
export type MaintenanceRecordCreateInput = {
    id?: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceRecordsInput;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutRecordsInput;
    schedule?: Prisma.MaintenanceScheduleCreateNestedOneWithoutRecordsInput;
    expense?: Prisma.ExpenseCreateNestedOneWithoutMaintenanceRecordInput;
};
export type MaintenanceRecordUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceRecordsNestedInput;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutRecordsNestedInput;
    schedule?: Prisma.MaintenanceScheduleUpdateOneWithoutRecordsNestedInput;
    expense?: Prisma.ExpenseUpdateOneWithoutMaintenanceRecordNestedInput;
};
export type MaintenanceRecordUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordCreateManyInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordListRelationFilter = {
    every?: Prisma.MaintenanceRecordWhereInput;
    some?: Prisma.MaintenanceRecordWhereInput;
    none?: Prisma.MaintenanceRecordWhereInput;
};
export type MaintenanceRecordOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MaintenanceRecordCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    scheduleId?: Prisma.SortOrder;
    performedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    kmEstimated?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
    shop?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceRecordAvgOrderByAggregateInput = {
    km?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
};
export type MaintenanceRecordMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    scheduleId?: Prisma.SortOrder;
    performedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    kmEstimated?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
    shop?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceRecordMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    scheduleId?: Prisma.SortOrder;
    performedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    kmEstimated?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
    shop?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceRecordSumOrderByAggregateInput = {
    km?: Prisma.SortOrder;
    partsCostCents?: Prisma.SortOrder;
    laborCostCents?: Prisma.SortOrder;
};
export type MaintenanceRecordNullableScalarRelationFilter = {
    is?: Prisma.MaintenanceRecordWhereInput | null;
    isNot?: Prisma.MaintenanceRecordWhereInput | null;
};
export type MaintenanceRecordCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceRecordCreateWithoutVehicleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceRecordCreateWithoutVehicleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceRecordCreateWithoutVehicleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceRecordCreateWithoutVehicleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type MaintenanceRecordCreateNestedManyWithoutMaintenanceTypeInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyMaintenanceTypeInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUncheckedCreateNestedManyWithoutMaintenanceTypeInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyMaintenanceTypeInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUpdateManyWithoutMaintenanceTypeNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyMaintenanceTypeInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutMaintenanceTypeInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutMaintenanceTypeInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyMaintenanceTypeInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutMaintenanceTypeInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutMaintenanceTypeInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutMaintenanceTypeInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type MaintenanceRecordCreateNestedManyWithoutScheduleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput> | Prisma.MaintenanceRecordCreateWithoutScheduleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyScheduleInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUncheckedCreateNestedManyWithoutScheduleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput> | Prisma.MaintenanceRecordCreateWithoutScheduleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyScheduleInputEnvelope;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
};
export type MaintenanceRecordUpdateManyWithoutScheduleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput> | Prisma.MaintenanceRecordCreateWithoutScheduleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutScheduleInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutScheduleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyScheduleInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutScheduleInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutScheduleInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutScheduleInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutScheduleInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type MaintenanceRecordUncheckedUpdateManyWithoutScheduleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput> | Prisma.MaintenanceRecordCreateWithoutScheduleInput[] | Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput | Prisma.MaintenanceRecordCreateOrConnectWithoutScheduleInput[];
    upsert?: Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutScheduleInput | Prisma.MaintenanceRecordUpsertWithWhereUniqueWithoutScheduleInput[];
    createMany?: Prisma.MaintenanceRecordCreateManyScheduleInputEnvelope;
    set?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    delete?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    connect?: Prisma.MaintenanceRecordWhereUniqueInput | Prisma.MaintenanceRecordWhereUniqueInput[];
    update?: Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutScheduleInput | Prisma.MaintenanceRecordUpdateWithWhereUniqueWithoutScheduleInput[];
    updateMany?: Prisma.MaintenanceRecordUpdateManyWithWhereWithoutScheduleInput | Prisma.MaintenanceRecordUpdateManyWithWhereWithoutScheduleInput[];
    deleteMany?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type MaintenanceRecordCreateNestedOneWithoutExpenseInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutExpenseInput;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordUncheckedCreateNestedOneWithoutExpenseInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutExpenseInput;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordUpdateOneWithoutExpenseNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutExpenseInput;
    upsert?: Prisma.MaintenanceRecordUpsertWithoutExpenseInput;
    disconnect?: Prisma.MaintenanceRecordWhereInput | boolean;
    delete?: Prisma.MaintenanceRecordWhereInput | boolean;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MaintenanceRecordUpdateToOneWithWhereWithoutExpenseInput, Prisma.MaintenanceRecordUpdateWithoutExpenseInput>, Prisma.MaintenanceRecordUncheckedUpdateWithoutExpenseInput>;
};
export type MaintenanceRecordUncheckedUpdateOneWithoutExpenseNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.MaintenanceRecordCreateOrConnectWithoutExpenseInput;
    upsert?: Prisma.MaintenanceRecordUpsertWithoutExpenseInput;
    disconnect?: Prisma.MaintenanceRecordWhereInput | boolean;
    delete?: Prisma.MaintenanceRecordWhereInput | boolean;
    connect?: Prisma.MaintenanceRecordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MaintenanceRecordUpdateToOneWithWhereWithoutExpenseInput, Prisma.MaintenanceRecordUpdateWithoutExpenseInput>, Prisma.MaintenanceRecordUncheckedUpdateWithoutExpenseInput>;
};
export type MaintenanceRecordCreateWithoutVehicleInput = {
    id?: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutRecordsInput;
    schedule?: Prisma.MaintenanceScheduleCreateNestedOneWithoutRecordsInput;
    expense?: Prisma.ExpenseCreateNestedOneWithoutMaintenanceRecordInput;
};
export type MaintenanceRecordUncheckedCreateWithoutVehicleInput = {
    id?: string;
    maintenanceTypeId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordCreateOrConnectWithoutVehicleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput>;
};
export type MaintenanceRecordCreateManyVehicleInputEnvelope = {
    data: Prisma.MaintenanceRecordCreateManyVehicleInput | Prisma.MaintenanceRecordCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceRecordUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutVehicleInput>;
};
export type MaintenanceRecordUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutVehicleInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutVehicleInput>;
};
export type MaintenanceRecordUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.MaintenanceRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateManyMutationInput, Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleInput>;
};
export type MaintenanceRecordScalarWhereInput = {
    AND?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
    OR?: Prisma.MaintenanceRecordScalarWhereInput[];
    NOT?: Prisma.MaintenanceRecordScalarWhereInput | Prisma.MaintenanceRecordScalarWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceRecord"> | string;
    scheduleId?: Prisma.UuidNullableFilter<"MaintenanceRecord"> | string | null;
    performedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    km?: Prisma.IntNullableFilter<"MaintenanceRecord"> | number | null;
    kmEstimated?: Prisma.BoolFilter<"MaintenanceRecord"> | boolean;
    partsCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    laborCostCents?: Prisma.IntFilter<"MaintenanceRecord"> | number;
    shop?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    notes?: Prisma.StringNullableFilter<"MaintenanceRecord"> | string | null;
    expenseId?: Prisma.UuidNullableFilter<"MaintenanceRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceRecord"> | Date | string;
};
export type MaintenanceRecordCreateWithoutMaintenanceTypeInput = {
    id?: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceRecordsInput;
    schedule?: Prisma.MaintenanceScheduleCreateNestedOneWithoutRecordsInput;
    expense?: Prisma.ExpenseCreateNestedOneWithoutMaintenanceRecordInput;
};
export type MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput = {
    id?: string;
    vehicleId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordCreateOrConnectWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput>;
};
export type MaintenanceRecordCreateManyMaintenanceTypeInputEnvelope = {
    data: Prisma.MaintenanceRecordCreateManyMaintenanceTypeInput | Prisma.MaintenanceRecordCreateManyMaintenanceTypeInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceRecordUpsertWithWhereUniqueWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutMaintenanceTypeInput>;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedCreateWithoutMaintenanceTypeInput>;
};
export type MaintenanceRecordUpdateWithWhereUniqueWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutMaintenanceTypeInput>;
};
export type MaintenanceRecordUpdateManyWithWhereWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateManyMutationInput, Prisma.MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeInput>;
};
export type MaintenanceRecordCreateWithoutScheduleInput = {
    id?: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceRecordsInput;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutRecordsInput;
    expense?: Prisma.ExpenseCreateNestedOneWithoutMaintenanceRecordInput;
};
export type MaintenanceRecordUncheckedCreateWithoutScheduleInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordCreateOrConnectWithoutScheduleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput>;
};
export type MaintenanceRecordCreateManyScheduleInputEnvelope = {
    data: Prisma.MaintenanceRecordCreateManyScheduleInput | Prisma.MaintenanceRecordCreateManyScheduleInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceRecordUpsertWithWhereUniqueWithoutScheduleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutScheduleInput>;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedCreateWithoutScheduleInput>;
};
export type MaintenanceRecordUpdateWithWhereUniqueWithoutScheduleInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutScheduleInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutScheduleInput>;
};
export type MaintenanceRecordUpdateManyWithWhereWithoutScheduleInput = {
    where: Prisma.MaintenanceRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateManyMutationInput, Prisma.MaintenanceRecordUncheckedUpdateManyWithoutScheduleInput>;
};
export type MaintenanceRecordCreateWithoutExpenseInput = {
    id?: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceRecordsInput;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutRecordsInput;
    schedule?: Prisma.MaintenanceScheduleCreateNestedOneWithoutRecordsInput;
};
export type MaintenanceRecordUncheckedCreateWithoutExpenseInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordCreateOrConnectWithoutExpenseInput = {
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
};
export type MaintenanceRecordUpsertWithoutExpenseInput = {
    update: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutExpenseInput>;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedCreateWithoutExpenseInput>;
    where?: Prisma.MaintenanceRecordWhereInput;
};
export type MaintenanceRecordUpdateToOneWithWhereWithoutExpenseInput = {
    where?: Prisma.MaintenanceRecordWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateWithoutExpenseInput, Prisma.MaintenanceRecordUncheckedUpdateWithoutExpenseInput>;
};
export type MaintenanceRecordUpdateWithoutExpenseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceRecordsNestedInput;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutRecordsNestedInput;
    schedule?: Prisma.MaintenanceScheduleUpdateOneWithoutRecordsNestedInput;
};
export type MaintenanceRecordUncheckedUpdateWithoutExpenseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordCreateManyVehicleInput = {
    id?: string;
    maintenanceTypeId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutRecordsNestedInput;
    schedule?: Prisma.MaintenanceScheduleUpdateOneWithoutRecordsNestedInput;
    expense?: Prisma.ExpenseUpdateOneWithoutMaintenanceRecordNestedInput;
};
export type MaintenanceRecordUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordCreateManyMaintenanceTypeInput = {
    id?: string;
    vehicleId: string;
    scheduleId?: string | null;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordUpdateWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceRecordsNestedInput;
    schedule?: Prisma.MaintenanceScheduleUpdateOneWithoutRecordsNestedInput;
    expense?: Prisma.ExpenseUpdateOneWithoutMaintenanceRecordNestedInput;
};
export type MaintenanceRecordUncheckedUpdateWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    scheduleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordCreateManyScheduleInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    performedAt: Date | string;
    km?: number | null;
    kmEstimated?: boolean;
    partsCostCents?: number;
    laborCostCents?: number;
    shop?: string | null;
    notes?: string | null;
    expenseId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceRecordUpdateWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceRecordsNestedInput;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutRecordsNestedInput;
    expense?: Prisma.ExpenseUpdateOneWithoutMaintenanceRecordNestedInput;
};
export type MaintenanceRecordUncheckedUpdateWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordUncheckedUpdateManyWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    performedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    kmEstimated?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    partsCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    laborCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    shop?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceRecordSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    scheduleId?: boolean;
    performedAt?: boolean;
    km?: boolean;
    kmEstimated?: boolean;
    partsCostCents?: boolean;
    laborCostCents?: boolean;
    shop?: boolean;
    notes?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceRecord"]>;
export type MaintenanceRecordSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    scheduleId?: boolean;
    performedAt?: boolean;
    km?: boolean;
    kmEstimated?: boolean;
    partsCostCents?: boolean;
    laborCostCents?: boolean;
    shop?: boolean;
    notes?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceRecord"]>;
export type MaintenanceRecordSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    scheduleId?: boolean;
    performedAt?: boolean;
    km?: boolean;
    kmEstimated?: boolean;
    partsCostCents?: boolean;
    laborCostCents?: boolean;
    shop?: boolean;
    notes?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceRecord"]>;
export type MaintenanceRecordSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    scheduleId?: boolean;
    performedAt?: boolean;
    km?: boolean;
    kmEstimated?: boolean;
    partsCostCents?: boolean;
    laborCostCents?: boolean;
    shop?: boolean;
    notes?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MaintenanceRecordOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "maintenanceTypeId" | "scheduleId" | "performedAt" | "km" | "kmEstimated" | "partsCostCents" | "laborCostCents" | "shop" | "notes" | "expenseId" | "createdAt" | "updatedAt", ExtArgs["result"]["maintenanceRecord"]>;
export type MaintenanceRecordInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
};
export type MaintenanceRecordIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
};
export type MaintenanceRecordIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    schedule?: boolean | Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>;
    expense?: boolean | Prisma.MaintenanceRecord$expenseArgs<ExtArgs>;
};
export type $MaintenanceRecordPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MaintenanceRecord";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
        maintenanceType: Prisma.$MaintenanceTypePayload<ExtArgs>;
        schedule: Prisma.$MaintenanceSchedulePayload<ExtArgs> | null;
        expense: Prisma.$ExpensePayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        maintenanceTypeId: string;
        scheduleId: string | null;
        performedAt: Date;
        km: number | null;
        kmEstimated: boolean;
        partsCostCents: number;
        laborCostCents: number;
        shop: string | null;
        notes: string | null;
        expenseId: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["maintenanceRecord"]>;
    composites: {};
};
export type MaintenanceRecordGetPayload<S extends boolean | null | undefined | MaintenanceRecordDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload, S>;
export type MaintenanceRecordCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MaintenanceRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MaintenanceRecordCountAggregateInputType | true;
};
export interface MaintenanceRecordDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MaintenanceRecord'];
        meta: {
            name: 'MaintenanceRecord';
        };
    };
    findUnique<T extends MaintenanceRecordFindUniqueArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MaintenanceRecordFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MaintenanceRecordFindFirstArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordFindFirstArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MaintenanceRecordFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MaintenanceRecordFindManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MaintenanceRecordCreateArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordCreateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MaintenanceRecordCreateManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MaintenanceRecordCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MaintenanceRecordDeleteArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordDeleteArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MaintenanceRecordUpdateArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordUpdateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MaintenanceRecordDeleteManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MaintenanceRecordUpdateManyArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MaintenanceRecordUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MaintenanceRecordUpsertArgs>(args: Prisma.SelectSubset<T, MaintenanceRecordUpsertArgs<ExtArgs>>): Prisma.Prisma__MaintenanceRecordClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MaintenanceRecordCountArgs>(args?: Prisma.Subset<T, MaintenanceRecordCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MaintenanceRecordCountAggregateOutputType> : number>;
    aggregate<T extends MaintenanceRecordAggregateArgs>(args: Prisma.Subset<T, MaintenanceRecordAggregateArgs>): Prisma.PrismaPromise<GetMaintenanceRecordAggregateType<T>>;
    groupBy<T extends MaintenanceRecordGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MaintenanceRecordGroupByArgs['orderBy'];
    } : {
        orderBy?: MaintenanceRecordGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MaintenanceRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaintenanceRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MaintenanceRecordFieldRefs;
}
export interface Prisma__MaintenanceRecordClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    maintenanceType<T extends Prisma.MaintenanceTypeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceTypeDefaultArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    schedule<T extends Prisma.MaintenanceRecord$scheduleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceRecord$scheduleArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    expense<T extends Prisma.MaintenanceRecord$expenseArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceRecord$expenseArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MaintenanceRecordFieldRefs {
    readonly id: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly maintenanceTypeId: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly scheduleId: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly performedAt: Prisma.FieldRef<"MaintenanceRecord", 'DateTime'>;
    readonly km: Prisma.FieldRef<"MaintenanceRecord", 'Int'>;
    readonly kmEstimated: Prisma.FieldRef<"MaintenanceRecord", 'Boolean'>;
    readonly partsCostCents: Prisma.FieldRef<"MaintenanceRecord", 'Int'>;
    readonly laborCostCents: Prisma.FieldRef<"MaintenanceRecord", 'Int'>;
    readonly shop: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly notes: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly expenseId: Prisma.FieldRef<"MaintenanceRecord", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MaintenanceRecord", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MaintenanceRecord", 'DateTime'>;
}
export type MaintenanceRecordFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceRecordWhereInput;
    orderBy?: Prisma.MaintenanceRecordOrderByWithRelationInput | Prisma.MaintenanceRecordOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceRecordScalarFieldEnum | Prisma.MaintenanceRecordScalarFieldEnum[];
};
export type MaintenanceRecordFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceRecordWhereInput;
    orderBy?: Prisma.MaintenanceRecordOrderByWithRelationInput | Prisma.MaintenanceRecordOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceRecordScalarFieldEnum | Prisma.MaintenanceRecordScalarFieldEnum[];
};
export type MaintenanceRecordFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceRecordWhereInput;
    orderBy?: Prisma.MaintenanceRecordOrderByWithRelationInput | Prisma.MaintenanceRecordOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceRecordScalarFieldEnum | Prisma.MaintenanceRecordScalarFieldEnum[];
};
export type MaintenanceRecordCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceRecordCreateInput, Prisma.MaintenanceRecordUncheckedCreateInput>;
};
export type MaintenanceRecordCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MaintenanceRecordCreateManyInput | Prisma.MaintenanceRecordCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceRecordCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    data: Prisma.MaintenanceRecordCreateManyInput | Prisma.MaintenanceRecordCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MaintenanceRecordIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceRecordUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateInput, Prisma.MaintenanceRecordUncheckedUpdateInput>;
    where: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateManyMutationInput, Prisma.MaintenanceRecordUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceRecordWhereInput;
    limit?: number;
};
export type MaintenanceRecordUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceRecordUpdateManyMutationInput, Prisma.MaintenanceRecordUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceRecordWhereInput;
    limit?: number;
    include?: Prisma.MaintenanceRecordIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceRecordUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where: Prisma.MaintenanceRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceRecordCreateInput, Prisma.MaintenanceRecordUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MaintenanceRecordUpdateInput, Prisma.MaintenanceRecordUncheckedUpdateInput>;
};
export type MaintenanceRecordDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
    where: Prisma.MaintenanceRecordWhereUniqueInput;
};
export type MaintenanceRecordDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
    limit?: number;
};
export type MaintenanceRecord$scheduleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceScheduleWhereInput;
};
export type MaintenanceRecord$expenseArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExpenseSelect<ExtArgs> | null;
    omit?: Prisma.ExpenseOmit<ExtArgs> | null;
    include?: Prisma.ExpenseInclude<ExtArgs> | null;
    where?: Prisma.ExpenseWhereInput;
};
export type MaintenanceRecordDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceRecordSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceRecordOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceRecordInclude<ExtArgs> | null;
};
