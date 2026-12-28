import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type VehicleModel = runtime.Types.Result.DefaultSelection<Prisma.$VehiclePayload>;
export type AggregateVehicle = {
    _count: VehicleCountAggregateOutputType | null;
    _avg: VehicleAvgAggregateOutputType | null;
    _sum: VehicleSumAggregateOutputType | null;
    _min: VehicleMinAggregateOutputType | null;
    _max: VehicleMaxAggregateOutputType | null;
};
export type VehicleAvgAggregateOutputType = {
    manufacturingYear: number | null;
    modelYear: number | null;
};
export type VehicleSumAggregateOutputType = {
    manufacturingYear: number | null;
    modelYear: number | null;
};
export type VehicleMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    brand: string | null;
    model: string | null;
    manufacturingYear: number | null;
    modelYear: number | null;
    engine: string | null;
    plate: string | null;
    nickname: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type VehicleMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    brand: string | null;
    model: string | null;
    manufacturingYear: number | null;
    modelYear: number | null;
    engine: string | null;
    plate: string | null;
    nickname: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type VehicleCountAggregateOutputType = {
    id: number;
    userId: number;
    brand: number;
    model: number;
    manufacturingYear: number;
    modelYear: number;
    engine: number;
    plate: number;
    nickname: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type VehicleAvgAggregateInputType = {
    manufacturingYear?: true;
    modelYear?: true;
};
export type VehicleSumAggregateInputType = {
    manufacturingYear?: true;
    modelYear?: true;
};
export type VehicleMinAggregateInputType = {
    id?: true;
    userId?: true;
    brand?: true;
    model?: true;
    manufacturingYear?: true;
    modelYear?: true;
    engine?: true;
    plate?: true;
    nickname?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type VehicleMaxAggregateInputType = {
    id?: true;
    userId?: true;
    brand?: true;
    model?: true;
    manufacturingYear?: true;
    modelYear?: true;
    engine?: true;
    plate?: true;
    nickname?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type VehicleCountAggregateInputType = {
    id?: true;
    userId?: true;
    brand?: true;
    model?: true;
    manufacturingYear?: true;
    modelYear?: true;
    engine?: true;
    plate?: true;
    nickname?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type VehicleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VehicleWhereInput;
    orderBy?: Prisma.VehicleOrderByWithRelationInput | Prisma.VehicleOrderByWithRelationInput[];
    cursor?: Prisma.VehicleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | VehicleCountAggregateInputType;
    _avg?: VehicleAvgAggregateInputType;
    _sum?: VehicleSumAggregateInputType;
    _min?: VehicleMinAggregateInputType;
    _max?: VehicleMaxAggregateInputType;
};
export type GetVehicleAggregateType<T extends VehicleAggregateArgs> = {
    [P in keyof T & keyof AggregateVehicle]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVehicle[P]> : Prisma.GetScalarType<T[P], AggregateVehicle[P]>;
};
export type VehicleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VehicleWhereInput;
    orderBy?: Prisma.VehicleOrderByWithAggregationInput | Prisma.VehicleOrderByWithAggregationInput[];
    by: Prisma.VehicleScalarFieldEnum[] | Prisma.VehicleScalarFieldEnum;
    having?: Prisma.VehicleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VehicleCountAggregateInputType | true;
    _avg?: VehicleAvgAggregateInputType;
    _sum?: VehicleSumAggregateInputType;
    _min?: VehicleMinAggregateInputType;
    _max?: VehicleMaxAggregateInputType;
};
export type VehicleGroupByOutputType = {
    id: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine: string | null;
    plate: string | null;
    nickname: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: VehicleCountAggregateOutputType | null;
    _avg: VehicleAvgAggregateOutputType | null;
    _sum: VehicleSumAggregateOutputType | null;
    _min: VehicleMinAggregateOutputType | null;
    _max: VehicleMaxAggregateOutputType | null;
};
export type GetVehicleGroupByPayload<T extends VehicleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VehicleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VehicleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VehicleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VehicleGroupByOutputType[P]>;
}>>;
export type VehicleWhereInput = {
    AND?: Prisma.VehicleWhereInput | Prisma.VehicleWhereInput[];
    OR?: Prisma.VehicleWhereInput[];
    NOT?: Prisma.VehicleWhereInput | Prisma.VehicleWhereInput[];
    id?: Prisma.UuidFilter<"Vehicle"> | string;
    userId?: Prisma.UuidFilter<"Vehicle"> | string;
    brand?: Prisma.StringFilter<"Vehicle"> | string;
    model?: Prisma.StringFilter<"Vehicle"> | string;
    manufacturingYear?: Prisma.IntFilter<"Vehicle"> | number;
    modelYear?: Prisma.IntFilter<"Vehicle"> | number;
    engine?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    plate?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    nickname?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    mileageRecords?: Prisma.MileageRecordListRelationFilter;
    maintenanceSchedules?: Prisma.MaintenanceScheduleListRelationFilter;
    maintenanceRecords?: Prisma.MaintenanceRecordListRelationFilter;
    fuelRecords?: Prisma.FuelRecordListRelationFilter;
    expenses?: Prisma.ExpenseListRelationFilter;
    recurringExpenses?: Prisma.RecurringExpenseListRelationFilter;
};
export type VehicleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    brand?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
    engine?: Prisma.SortOrderInput | Prisma.SortOrder;
    plate?: Prisma.SortOrderInput | Prisma.SortOrder;
    nickname?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    mileageRecords?: Prisma.MileageRecordOrderByRelationAggregateInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleOrderByRelationAggregateInput;
    maintenanceRecords?: Prisma.MaintenanceRecordOrderByRelationAggregateInput;
    fuelRecords?: Prisma.FuelRecordOrderByRelationAggregateInput;
    expenses?: Prisma.ExpenseOrderByRelationAggregateInput;
    recurringExpenses?: Prisma.RecurringExpenseOrderByRelationAggregateInput;
};
export type VehicleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_plate?: Prisma.VehicleUserIdPlateCompoundUniqueInput;
    AND?: Prisma.VehicleWhereInput | Prisma.VehicleWhereInput[];
    OR?: Prisma.VehicleWhereInput[];
    NOT?: Prisma.VehicleWhereInput | Prisma.VehicleWhereInput[];
    userId?: Prisma.UuidFilter<"Vehicle"> | string;
    brand?: Prisma.StringFilter<"Vehicle"> | string;
    model?: Prisma.StringFilter<"Vehicle"> | string;
    manufacturingYear?: Prisma.IntFilter<"Vehicle"> | number;
    modelYear?: Prisma.IntFilter<"Vehicle"> | number;
    engine?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    plate?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    nickname?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    mileageRecords?: Prisma.MileageRecordListRelationFilter;
    maintenanceSchedules?: Prisma.MaintenanceScheduleListRelationFilter;
    maintenanceRecords?: Prisma.MaintenanceRecordListRelationFilter;
    fuelRecords?: Prisma.FuelRecordListRelationFilter;
    expenses?: Prisma.ExpenseListRelationFilter;
    recurringExpenses?: Prisma.RecurringExpenseListRelationFilter;
}, "id" | "userId_plate">;
export type VehicleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    brand?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
    engine?: Prisma.SortOrderInput | Prisma.SortOrder;
    plate?: Prisma.SortOrderInput | Prisma.SortOrder;
    nickname?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.VehicleCountOrderByAggregateInput;
    _avg?: Prisma.VehicleAvgOrderByAggregateInput;
    _max?: Prisma.VehicleMaxOrderByAggregateInput;
    _min?: Prisma.VehicleMinOrderByAggregateInput;
    _sum?: Prisma.VehicleSumOrderByAggregateInput;
};
export type VehicleScalarWhereWithAggregatesInput = {
    AND?: Prisma.VehicleScalarWhereWithAggregatesInput | Prisma.VehicleScalarWhereWithAggregatesInput[];
    OR?: Prisma.VehicleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VehicleScalarWhereWithAggregatesInput | Prisma.VehicleScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Vehicle"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"Vehicle"> | string;
    brand?: Prisma.StringWithAggregatesFilter<"Vehicle"> | string;
    model?: Prisma.StringWithAggregatesFilter<"Vehicle"> | string;
    manufacturingYear?: Prisma.IntWithAggregatesFilter<"Vehicle"> | number;
    modelYear?: Prisma.IntWithAggregatesFilter<"Vehicle"> | number;
    engine?: Prisma.StringNullableWithAggregatesFilter<"Vehicle"> | string | null;
    plate?: Prisma.StringNullableWithAggregatesFilter<"Vehicle"> | string | null;
    nickname?: Prisma.StringNullableWithAggregatesFilter<"Vehicle"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Vehicle"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Vehicle"> | Date | string;
};
export type VehicleCreateInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateManyInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type VehicleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleListRelationFilter = {
    every?: Prisma.VehicleWhereInput;
    some?: Prisma.VehicleWhereInput;
    none?: Prisma.VehicleWhereInput;
};
export type VehicleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type VehicleUserIdPlateCompoundUniqueInput = {
    userId: string;
    plate: string;
};
export type VehicleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    brand?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
    engine?: Prisma.SortOrder;
    plate?: Prisma.SortOrder;
    nickname?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type VehicleAvgOrderByAggregateInput = {
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
};
export type VehicleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    brand?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
    engine?: Prisma.SortOrder;
    plate?: Prisma.SortOrder;
    nickname?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type VehicleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    brand?: Prisma.SortOrder;
    model?: Prisma.SortOrder;
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
    engine?: Prisma.SortOrder;
    plate?: Prisma.SortOrder;
    nickname?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type VehicleSumOrderByAggregateInput = {
    manufacturingYear?: Prisma.SortOrder;
    modelYear?: Prisma.SortOrder;
};
export type VehicleScalarRelationFilter = {
    is?: Prisma.VehicleWhereInput;
    isNot?: Prisma.VehicleWhereInput;
};
export type VehicleCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput> | Prisma.VehicleCreateWithoutUserInput[] | Prisma.VehicleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutUserInput | Prisma.VehicleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.VehicleCreateManyUserInputEnvelope;
    connect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
};
export type VehicleUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput> | Prisma.VehicleCreateWithoutUserInput[] | Prisma.VehicleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutUserInput | Prisma.VehicleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.VehicleCreateManyUserInputEnvelope;
    connect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
};
export type VehicleUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput> | Prisma.VehicleCreateWithoutUserInput[] | Prisma.VehicleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutUserInput | Prisma.VehicleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.VehicleUpsertWithWhereUniqueWithoutUserInput | Prisma.VehicleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.VehicleCreateManyUserInputEnvelope;
    set?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    disconnect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    delete?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    connect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    update?: Prisma.VehicleUpdateWithWhereUniqueWithoutUserInput | Prisma.VehicleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.VehicleUpdateManyWithWhereWithoutUserInput | Prisma.VehicleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.VehicleScalarWhereInput | Prisma.VehicleScalarWhereInput[];
};
export type VehicleUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput> | Prisma.VehicleCreateWithoutUserInput[] | Prisma.VehicleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutUserInput | Prisma.VehicleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.VehicleUpsertWithWhereUniqueWithoutUserInput | Prisma.VehicleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.VehicleCreateManyUserInputEnvelope;
    set?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    disconnect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    delete?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    connect?: Prisma.VehicleWhereUniqueInput | Prisma.VehicleWhereUniqueInput[];
    update?: Prisma.VehicleUpdateWithWhereUniqueWithoutUserInput | Prisma.VehicleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.VehicleUpdateManyWithWhereWithoutUserInput | Prisma.VehicleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.VehicleScalarWhereInput | Prisma.VehicleScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type VehicleCreateNestedOneWithoutMileageRecordsInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMileageRecordsInput, Prisma.VehicleUncheckedCreateWithoutMileageRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMileageRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutMileageRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMileageRecordsInput, Prisma.VehicleUncheckedCreateWithoutMileageRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMileageRecordsInput;
    upsert?: Prisma.VehicleUpsertWithoutMileageRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutMileageRecordsInput, Prisma.VehicleUpdateWithoutMileageRecordsInput>, Prisma.VehicleUncheckedUpdateWithoutMileageRecordsInput>;
};
export type VehicleCreateNestedOneWithoutMaintenanceSchedulesInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMaintenanceSchedulesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMaintenanceSchedulesInput;
    upsert?: Prisma.VehicleUpsertWithoutMaintenanceSchedulesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutMaintenanceSchedulesInput, Prisma.VehicleUpdateWithoutMaintenanceSchedulesInput>, Prisma.VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>;
};
export type VehicleCreateNestedOneWithoutMaintenanceRecordsInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMaintenanceRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutMaintenanceRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutMaintenanceRecordsInput;
    upsert?: Prisma.VehicleUpsertWithoutMaintenanceRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutMaintenanceRecordsInput, Prisma.VehicleUpdateWithoutMaintenanceRecordsInput>, Prisma.VehicleUncheckedUpdateWithoutMaintenanceRecordsInput>;
};
export type VehicleCreateNestedOneWithoutExpensesInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutExpensesInput, Prisma.VehicleUncheckedCreateWithoutExpensesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutExpensesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutExpensesNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutExpensesInput, Prisma.VehicleUncheckedCreateWithoutExpensesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutExpensesInput;
    upsert?: Prisma.VehicleUpsertWithoutExpensesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutExpensesInput, Prisma.VehicleUpdateWithoutExpensesInput>, Prisma.VehicleUncheckedUpdateWithoutExpensesInput>;
};
export type VehicleCreateNestedOneWithoutRecurringExpensesInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedCreateWithoutRecurringExpensesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutRecurringExpensesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutRecurringExpensesNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedCreateWithoutRecurringExpensesInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutRecurringExpensesInput;
    upsert?: Prisma.VehicleUpsertWithoutRecurringExpensesInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutRecurringExpensesInput, Prisma.VehicleUpdateWithoutRecurringExpensesInput>, Prisma.VehicleUncheckedUpdateWithoutRecurringExpensesInput>;
};
export type VehicleCreateNestedOneWithoutFuelRecordsInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutFuelRecordsInput, Prisma.VehicleUncheckedCreateWithoutFuelRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutFuelRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.VehicleCreateWithoutFuelRecordsInput, Prisma.VehicleUncheckedCreateWithoutFuelRecordsInput>;
    connectOrCreate?: Prisma.VehicleCreateOrConnectWithoutFuelRecordsInput;
    upsert?: Prisma.VehicleUpsertWithoutFuelRecordsInput;
    connect?: Prisma.VehicleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VehicleUpdateToOneWithWhereWithoutFuelRecordsInput, Prisma.VehicleUpdateWithoutFuelRecordsInput>, Prisma.VehicleUncheckedUpdateWithoutFuelRecordsInput>;
};
export type VehicleCreateWithoutUserInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutUserInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutUserInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput>;
};
export type VehicleCreateManyUserInputEnvelope = {
    data: Prisma.VehicleCreateManyUserInput | Prisma.VehicleCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type VehicleUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.VehicleWhereUniqueInput;
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutUserInput, Prisma.VehicleUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutUserInput, Prisma.VehicleUncheckedCreateWithoutUserInput>;
};
export type VehicleUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.VehicleWhereUniqueInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutUserInput, Prisma.VehicleUncheckedUpdateWithoutUserInput>;
};
export type VehicleUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.VehicleScalarWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateManyMutationInput, Prisma.VehicleUncheckedUpdateManyWithoutUserInput>;
};
export type VehicleScalarWhereInput = {
    AND?: Prisma.VehicleScalarWhereInput | Prisma.VehicleScalarWhereInput[];
    OR?: Prisma.VehicleScalarWhereInput[];
    NOT?: Prisma.VehicleScalarWhereInput | Prisma.VehicleScalarWhereInput[];
    id?: Prisma.UuidFilter<"Vehicle"> | string;
    userId?: Prisma.UuidFilter<"Vehicle"> | string;
    brand?: Prisma.StringFilter<"Vehicle"> | string;
    model?: Prisma.StringFilter<"Vehicle"> | string;
    manufacturingYear?: Prisma.IntFilter<"Vehicle"> | number;
    modelYear?: Prisma.IntFilter<"Vehicle"> | number;
    engine?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    plate?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    nickname?: Prisma.StringNullableFilter<"Vehicle"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Vehicle"> | Date | string;
};
export type VehicleCreateWithoutMileageRecordsInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutMileageRecordsInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutMileageRecordsInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMileageRecordsInput, Prisma.VehicleUncheckedCreateWithoutMileageRecordsInput>;
};
export type VehicleUpsertWithoutMileageRecordsInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutMileageRecordsInput, Prisma.VehicleUncheckedUpdateWithoutMileageRecordsInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMileageRecordsInput, Prisma.VehicleUncheckedCreateWithoutMileageRecordsInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutMileageRecordsInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutMileageRecordsInput, Prisma.VehicleUncheckedUpdateWithoutMileageRecordsInput>;
};
export type VehicleUpdateWithoutMileageRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutMileageRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateWithoutMaintenanceSchedulesInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutMaintenanceSchedulesInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutMaintenanceSchedulesInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>;
};
export type VehicleUpsertWithoutMaintenanceSchedulesInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutMaintenanceSchedulesInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutMaintenanceSchedulesInput, Prisma.VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>;
};
export type VehicleUpdateWithoutMaintenanceSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateWithoutMaintenanceRecordsInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutMaintenanceRecordsInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutMaintenanceRecordsInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceRecordsInput>;
};
export type VehicleUpsertWithoutMaintenanceRecordsInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedUpdateWithoutMaintenanceRecordsInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedCreateWithoutMaintenanceRecordsInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutMaintenanceRecordsInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutMaintenanceRecordsInput, Prisma.VehicleUncheckedUpdateWithoutMaintenanceRecordsInput>;
};
export type VehicleUpdateWithoutMaintenanceRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutMaintenanceRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateWithoutExpensesInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutExpensesInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutExpensesInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutExpensesInput, Prisma.VehicleUncheckedCreateWithoutExpensesInput>;
};
export type VehicleUpsertWithoutExpensesInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutExpensesInput, Prisma.VehicleUncheckedUpdateWithoutExpensesInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutExpensesInput, Prisma.VehicleUncheckedCreateWithoutExpensesInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutExpensesInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutExpensesInput, Prisma.VehicleUncheckedUpdateWithoutExpensesInput>;
};
export type VehicleUpdateWithoutExpensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutExpensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateWithoutRecurringExpensesInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutRecurringExpensesInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    fuelRecords?: Prisma.FuelRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutRecurringExpensesInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedCreateWithoutRecurringExpensesInput>;
};
export type VehicleUpsertWithoutRecurringExpensesInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedUpdateWithoutRecurringExpensesInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedCreateWithoutRecurringExpensesInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutRecurringExpensesInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutRecurringExpensesInput, Prisma.VehicleUncheckedUpdateWithoutRecurringExpensesInput>;
};
export type VehicleUpdateWithoutRecurringExpensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutRecurringExpensesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateWithoutFuelRecordsInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVehiclesInput;
    mileageRecords?: Prisma.MileageRecordCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseCreateNestedManyWithoutVehicleInput;
};
export type VehicleUncheckedCreateWithoutFuelRecordsInput = {
    id?: string;
    userId: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutVehicleInput;
    expenses?: Prisma.ExpenseUncheckedCreateNestedManyWithoutVehicleInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput;
};
export type VehicleCreateOrConnectWithoutFuelRecordsInput = {
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutFuelRecordsInput, Prisma.VehicleUncheckedCreateWithoutFuelRecordsInput>;
};
export type VehicleUpsertWithoutFuelRecordsInput = {
    update: Prisma.XOR<Prisma.VehicleUpdateWithoutFuelRecordsInput, Prisma.VehicleUncheckedUpdateWithoutFuelRecordsInput>;
    create: Prisma.XOR<Prisma.VehicleCreateWithoutFuelRecordsInput, Prisma.VehicleUncheckedCreateWithoutFuelRecordsInput>;
    where?: Prisma.VehicleWhereInput;
};
export type VehicleUpdateToOneWithWhereWithoutFuelRecordsInput = {
    where?: Prisma.VehicleWhereInput;
    data: Prisma.XOR<Prisma.VehicleUpdateWithoutFuelRecordsInput, Prisma.VehicleUncheckedUpdateWithoutFuelRecordsInput>;
};
export type VehicleUpdateWithoutFuelRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVehiclesNestedInput;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutFuelRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleCreateManyUserInput = {
    id?: string;
    brand: string;
    model: string;
    manufacturingYear: number;
    modelYear: number;
    engine?: string | null;
    plate?: string | null;
    nickname?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type VehicleUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mileageRecords?: Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceSchedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput;
    maintenanceRecords?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    fuelRecords?: Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput;
    expenses?: Prisma.ExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
    recurringExpenses?: Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput;
};
export type VehicleUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    brand?: Prisma.StringFieldUpdateOperationsInput | string;
    model?: Prisma.StringFieldUpdateOperationsInput | string;
    manufacturingYear?: Prisma.IntFieldUpdateOperationsInput | number;
    modelYear?: Prisma.IntFieldUpdateOperationsInput | number;
    engine?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plate?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nickname?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleCountOutputType = {
    mileageRecords: number;
    maintenanceSchedules: number;
    maintenanceRecords: number;
    fuelRecords: number;
    expenses: number;
    recurringExpenses: number;
};
export type VehicleCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    mileageRecords?: boolean | VehicleCountOutputTypeCountMileageRecordsArgs;
    maintenanceSchedules?: boolean | VehicleCountOutputTypeCountMaintenanceSchedulesArgs;
    maintenanceRecords?: boolean | VehicleCountOutputTypeCountMaintenanceRecordsArgs;
    fuelRecords?: boolean | VehicleCountOutputTypeCountFuelRecordsArgs;
    expenses?: boolean | VehicleCountOutputTypeCountExpensesArgs;
    recurringExpenses?: boolean | VehicleCountOutputTypeCountRecurringExpensesArgs;
};
export type VehicleCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleCountOutputTypeSelect<ExtArgs> | null;
};
export type VehicleCountOutputTypeCountMileageRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MileageRecordWhereInput;
};
export type VehicleCountOutputTypeCountMaintenanceSchedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceScheduleWhereInput;
};
export type VehicleCountOutputTypeCountMaintenanceRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
};
export type VehicleCountOutputTypeCountFuelRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FuelRecordWhereInput;
};
export type VehicleCountOutputTypeCountExpensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExpenseWhereInput;
};
export type VehicleCountOutputTypeCountRecurringExpensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecurringExpenseWhereInput;
};
export type VehicleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    brand?: boolean;
    model?: boolean;
    manufacturingYear?: boolean;
    modelYear?: boolean;
    engine?: boolean;
    plate?: boolean;
    nickname?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mileageRecords?: boolean | Prisma.Vehicle$mileageRecordsArgs<ExtArgs>;
    maintenanceSchedules?: boolean | Prisma.Vehicle$maintenanceSchedulesArgs<ExtArgs>;
    maintenanceRecords?: boolean | Prisma.Vehicle$maintenanceRecordsArgs<ExtArgs>;
    fuelRecords?: boolean | Prisma.Vehicle$fuelRecordsArgs<ExtArgs>;
    expenses?: boolean | Prisma.Vehicle$expensesArgs<ExtArgs>;
    recurringExpenses?: boolean | Prisma.Vehicle$recurringExpensesArgs<ExtArgs>;
    _count?: boolean | Prisma.VehicleCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vehicle"]>;
export type VehicleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    brand?: boolean;
    model?: boolean;
    manufacturingYear?: boolean;
    modelYear?: boolean;
    engine?: boolean;
    plate?: boolean;
    nickname?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vehicle"]>;
export type VehicleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    brand?: boolean;
    model?: boolean;
    manufacturingYear?: boolean;
    modelYear?: boolean;
    engine?: boolean;
    plate?: boolean;
    nickname?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vehicle"]>;
export type VehicleSelectScalar = {
    id?: boolean;
    userId?: boolean;
    brand?: boolean;
    model?: boolean;
    manufacturingYear?: boolean;
    modelYear?: boolean;
    engine?: boolean;
    plate?: boolean;
    nickname?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type VehicleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "brand" | "model" | "manufacturingYear" | "modelYear" | "engine" | "plate" | "nickname" | "createdAt" | "updatedAt", ExtArgs["result"]["vehicle"]>;
export type VehicleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    mileageRecords?: boolean | Prisma.Vehicle$mileageRecordsArgs<ExtArgs>;
    maintenanceSchedules?: boolean | Prisma.Vehicle$maintenanceSchedulesArgs<ExtArgs>;
    maintenanceRecords?: boolean | Prisma.Vehicle$maintenanceRecordsArgs<ExtArgs>;
    fuelRecords?: boolean | Prisma.Vehicle$fuelRecordsArgs<ExtArgs>;
    expenses?: boolean | Prisma.Vehicle$expensesArgs<ExtArgs>;
    recurringExpenses?: boolean | Prisma.Vehicle$recurringExpensesArgs<ExtArgs>;
    _count?: boolean | Prisma.VehicleCountOutputTypeDefaultArgs<ExtArgs>;
};
export type VehicleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type VehicleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $VehiclePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Vehicle";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        mileageRecords: Prisma.$MileageRecordPayload<ExtArgs>[];
        maintenanceSchedules: Prisma.$MaintenanceSchedulePayload<ExtArgs>[];
        maintenanceRecords: Prisma.$MaintenanceRecordPayload<ExtArgs>[];
        fuelRecords: Prisma.$FuelRecordPayload<ExtArgs>[];
        expenses: Prisma.$ExpensePayload<ExtArgs>[];
        recurringExpenses: Prisma.$RecurringExpensePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        brand: string;
        model: string;
        manufacturingYear: number;
        modelYear: number;
        engine: string | null;
        plate: string | null;
        nickname: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["vehicle"]>;
    composites: {};
};
export type VehicleGetPayload<S extends boolean | null | undefined | VehicleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VehiclePayload, S>;
export type VehicleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VehicleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VehicleCountAggregateInputType | true;
};
export interface VehicleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Vehicle'];
        meta: {
            name: 'Vehicle';
        };
    };
    findUnique<T extends VehicleFindUniqueArgs>(args: Prisma.SelectSubset<T, VehicleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends VehicleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VehicleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends VehicleFindFirstArgs>(args?: Prisma.SelectSubset<T, VehicleFindFirstArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends VehicleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VehicleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends VehicleFindManyArgs>(args?: Prisma.SelectSubset<T, VehicleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends VehicleCreateArgs>(args: Prisma.SelectSubset<T, VehicleCreateArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends VehicleCreateManyArgs>(args?: Prisma.SelectSubset<T, VehicleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends VehicleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VehicleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends VehicleDeleteArgs>(args: Prisma.SelectSubset<T, VehicleDeleteArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends VehicleUpdateArgs>(args: Prisma.SelectSubset<T, VehicleUpdateArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends VehicleDeleteManyArgs>(args?: Prisma.SelectSubset<T, VehicleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends VehicleUpdateManyArgs>(args: Prisma.SelectSubset<T, VehicleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends VehicleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VehicleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends VehicleUpsertArgs>(args: Prisma.SelectSubset<T, VehicleUpsertArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends VehicleCountArgs>(args?: Prisma.Subset<T, VehicleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VehicleCountAggregateOutputType> : number>;
    aggregate<T extends VehicleAggregateArgs>(args: Prisma.Subset<T, VehicleAggregateArgs>): Prisma.PrismaPromise<GetVehicleAggregateType<T>>;
    groupBy<T extends VehicleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VehicleGroupByArgs['orderBy'];
    } : {
        orderBy?: VehicleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VehicleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehicleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: VehicleFieldRefs;
}
export interface Prisma__VehicleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    mileageRecords<T extends Prisma.Vehicle$mileageRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$mileageRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    maintenanceSchedules<T extends Prisma.Vehicle$maintenanceSchedulesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$maintenanceSchedulesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    maintenanceRecords<T extends Prisma.Vehicle$maintenanceRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$maintenanceRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    fuelRecords<T extends Prisma.Vehicle$fuelRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$fuelRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    expenses<T extends Prisma.Vehicle$expensesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$expensesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recurringExpenses<T extends Prisma.Vehicle$recurringExpensesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vehicle$recurringExpensesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface VehicleFieldRefs {
    readonly id: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly userId: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly brand: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly model: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly manufacturingYear: Prisma.FieldRef<"Vehicle", 'Int'>;
    readonly modelYear: Prisma.FieldRef<"Vehicle", 'Int'>;
    readonly engine: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly plate: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly nickname: Prisma.FieldRef<"Vehicle", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Vehicle", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Vehicle", 'DateTime'>;
}
export type VehicleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where: Prisma.VehicleWhereUniqueInput;
};
export type VehicleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where: Prisma.VehicleWhereUniqueInput;
};
export type VehicleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where?: Prisma.VehicleWhereInput;
    orderBy?: Prisma.VehicleOrderByWithRelationInput | Prisma.VehicleOrderByWithRelationInput[];
    cursor?: Prisma.VehicleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VehicleScalarFieldEnum | Prisma.VehicleScalarFieldEnum[];
};
export type VehicleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where?: Prisma.VehicleWhereInput;
    orderBy?: Prisma.VehicleOrderByWithRelationInput | Prisma.VehicleOrderByWithRelationInput[];
    cursor?: Prisma.VehicleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VehicleScalarFieldEnum | Prisma.VehicleScalarFieldEnum[];
};
export type VehicleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where?: Prisma.VehicleWhereInput;
    orderBy?: Prisma.VehicleOrderByWithRelationInput | Prisma.VehicleOrderByWithRelationInput[];
    cursor?: Prisma.VehicleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VehicleScalarFieldEnum | Prisma.VehicleScalarFieldEnum[];
};
export type VehicleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VehicleCreateInput, Prisma.VehicleUncheckedCreateInput>;
};
export type VehicleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.VehicleCreateManyInput | Prisma.VehicleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type VehicleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    data: Prisma.VehicleCreateManyInput | Prisma.VehicleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.VehicleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type VehicleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VehicleUpdateInput, Prisma.VehicleUncheckedUpdateInput>;
    where: Prisma.VehicleWhereUniqueInput;
};
export type VehicleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.VehicleUpdateManyMutationInput, Prisma.VehicleUncheckedUpdateManyInput>;
    where?: Prisma.VehicleWhereInput;
    limit?: number;
};
export type VehicleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.VehicleUpdateManyMutationInput, Prisma.VehicleUncheckedUpdateManyInput>;
    where?: Prisma.VehicleWhereInput;
    limit?: number;
    include?: Prisma.VehicleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type VehicleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where: Prisma.VehicleWhereUniqueInput;
    create: Prisma.XOR<Prisma.VehicleCreateInput, Prisma.VehicleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.VehicleUpdateInput, Prisma.VehicleUncheckedUpdateInput>;
};
export type VehicleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
    where: Prisma.VehicleWhereUniqueInput;
};
export type VehicleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VehicleWhereInput;
    limit?: number;
};
export type Vehicle$mileageRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    where?: Prisma.MileageRecordWhereInput;
    orderBy?: Prisma.MileageRecordOrderByWithRelationInput | Prisma.MileageRecordOrderByWithRelationInput[];
    cursor?: Prisma.MileageRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MileageRecordScalarFieldEnum | Prisma.MileageRecordScalarFieldEnum[];
};
export type Vehicle$maintenanceSchedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceScheduleWhereInput;
    orderBy?: Prisma.MaintenanceScheduleOrderByWithRelationInput | Prisma.MaintenanceScheduleOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceScheduleScalarFieldEnum | Prisma.MaintenanceScheduleScalarFieldEnum[];
};
export type Vehicle$maintenanceRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Vehicle$fuelRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where?: Prisma.FuelRecordWhereInput;
    orderBy?: Prisma.FuelRecordOrderByWithRelationInput | Prisma.FuelRecordOrderByWithRelationInput[];
    cursor?: Prisma.FuelRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FuelRecordScalarFieldEnum | Prisma.FuelRecordScalarFieldEnum[];
};
export type Vehicle$expensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Vehicle$recurringExpensesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    where?: Prisma.RecurringExpenseWhereInput;
    orderBy?: Prisma.RecurringExpenseOrderByWithRelationInput | Prisma.RecurringExpenseOrderByWithRelationInput[];
    cursor?: Prisma.RecurringExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecurringExpenseScalarFieldEnum | Prisma.RecurringExpenseScalarFieldEnum[];
};
export type VehicleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.VehicleSelect<ExtArgs> | null;
    omit?: Prisma.VehicleOmit<ExtArgs> | null;
    include?: Prisma.VehicleInclude<ExtArgs> | null;
};
