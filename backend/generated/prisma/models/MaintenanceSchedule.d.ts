import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MaintenanceScheduleModel = runtime.Types.Result.DefaultSelection<Prisma.$MaintenanceSchedulePayload>;
export type AggregateMaintenanceSchedule = {
    _count: MaintenanceScheduleCountAggregateOutputType | null;
    _avg: MaintenanceScheduleAvgAggregateOutputType | null;
    _sum: MaintenanceScheduleSumAggregateOutputType | null;
    _min: MaintenanceScheduleMinAggregateOutputType | null;
    _max: MaintenanceScheduleMaxAggregateOutputType | null;
};
export type MaintenanceScheduleAvgAggregateOutputType = {
    intervalKm: number | null;
    intervalMonths: number | null;
};
export type MaintenanceScheduleSumAggregateOutputType = {
    intervalKm: number | null;
    intervalMonths: number | null;
};
export type MaintenanceScheduleMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    maintenanceTypeId: string | null;
    intervalKm: number | null;
    intervalMonths: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceScheduleMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    maintenanceTypeId: string | null;
    intervalKm: number | null;
    intervalMonths: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceScheduleCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    maintenanceTypeId: number;
    intervalKm: number;
    intervalMonths: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MaintenanceScheduleAvgAggregateInputType = {
    intervalKm?: true;
    intervalMonths?: true;
};
export type MaintenanceScheduleSumAggregateInputType = {
    intervalKm?: true;
    intervalMonths?: true;
};
export type MaintenanceScheduleMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    intervalKm?: true;
    intervalMonths?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceScheduleMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    intervalKm?: true;
    intervalMonths?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceScheduleCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    maintenanceTypeId?: true;
    intervalKm?: true;
    intervalMonths?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MaintenanceScheduleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceScheduleWhereInput;
    orderBy?: Prisma.MaintenanceScheduleOrderByWithRelationInput | Prisma.MaintenanceScheduleOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MaintenanceScheduleCountAggregateInputType;
    _avg?: MaintenanceScheduleAvgAggregateInputType;
    _sum?: MaintenanceScheduleSumAggregateInputType;
    _min?: MaintenanceScheduleMinAggregateInputType;
    _max?: MaintenanceScheduleMaxAggregateInputType;
};
export type GetMaintenanceScheduleAggregateType<T extends MaintenanceScheduleAggregateArgs> = {
    [P in keyof T & keyof AggregateMaintenanceSchedule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMaintenanceSchedule[P]> : Prisma.GetScalarType<T[P], AggregateMaintenanceSchedule[P]>;
};
export type MaintenanceScheduleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceScheduleWhereInput;
    orderBy?: Prisma.MaintenanceScheduleOrderByWithAggregationInput | Prisma.MaintenanceScheduleOrderByWithAggregationInput[];
    by: Prisma.MaintenanceScheduleScalarFieldEnum[] | Prisma.MaintenanceScheduleScalarFieldEnum;
    having?: Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MaintenanceScheduleCountAggregateInputType | true;
    _avg?: MaintenanceScheduleAvgAggregateInputType;
    _sum?: MaintenanceScheduleSumAggregateInputType;
    _min?: MaintenanceScheduleMinAggregateInputType;
    _max?: MaintenanceScheduleMaxAggregateInputType;
};
export type MaintenanceScheduleGroupByOutputType = {
    id: string;
    vehicleId: string;
    maintenanceTypeId: string;
    intervalKm: number | null;
    intervalMonths: number | null;
    createdAt: Date;
    updatedAt: Date;
    _count: MaintenanceScheduleCountAggregateOutputType | null;
    _avg: MaintenanceScheduleAvgAggregateOutputType | null;
    _sum: MaintenanceScheduleSumAggregateOutputType | null;
    _min: MaintenanceScheduleMinAggregateOutputType | null;
    _max: MaintenanceScheduleMaxAggregateOutputType | null;
};
export type GetMaintenanceScheduleGroupByPayload<T extends MaintenanceScheduleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MaintenanceScheduleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MaintenanceScheduleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MaintenanceScheduleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MaintenanceScheduleGroupByOutputType[P]>;
}>>;
export type MaintenanceScheduleWhereInput = {
    AND?: Prisma.MaintenanceScheduleWhereInput | Prisma.MaintenanceScheduleWhereInput[];
    OR?: Prisma.MaintenanceScheduleWhereInput[];
    NOT?: Prisma.MaintenanceScheduleWhereInput | Prisma.MaintenanceScheduleWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    vehicleId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    intervalKm?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    intervalMonths?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    maintenanceType?: Prisma.XOR<Prisma.MaintenanceTypeScalarRelationFilter, Prisma.MaintenanceTypeWhereInput>;
    records?: Prisma.MaintenanceRecordListRelationFilter;
};
export type MaintenanceScheduleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    intervalKm?: Prisma.SortOrderInput | Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
    maintenanceType?: Prisma.MaintenanceTypeOrderByWithRelationInput;
    records?: Prisma.MaintenanceRecordOrderByRelationAggregateInput;
};
export type MaintenanceScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    vehicleId_maintenanceTypeId?: Prisma.MaintenanceScheduleVehicleIdMaintenanceTypeIdCompoundUniqueInput;
    AND?: Prisma.MaintenanceScheduleWhereInput | Prisma.MaintenanceScheduleWhereInput[];
    OR?: Prisma.MaintenanceScheduleWhereInput[];
    NOT?: Prisma.MaintenanceScheduleWhereInput | Prisma.MaintenanceScheduleWhereInput[];
    vehicleId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    intervalKm?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    intervalMonths?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    maintenanceType?: Prisma.XOR<Prisma.MaintenanceTypeScalarRelationFilter, Prisma.MaintenanceTypeWhereInput>;
    records?: Prisma.MaintenanceRecordListRelationFilter;
}, "id" | "vehicleId_maintenanceTypeId">;
export type MaintenanceScheduleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    intervalKm?: Prisma.SortOrderInput | Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MaintenanceScheduleCountOrderByAggregateInput;
    _avg?: Prisma.MaintenanceScheduleAvgOrderByAggregateInput;
    _max?: Prisma.MaintenanceScheduleMaxOrderByAggregateInput;
    _min?: Prisma.MaintenanceScheduleMinOrderByAggregateInput;
    _sum?: Prisma.MaintenanceScheduleSumOrderByAggregateInput;
};
export type MaintenanceScheduleScalarWhereWithAggregatesInput = {
    AND?: Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput | Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput[];
    OR?: Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput | Prisma.MaintenanceScheduleScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"MaintenanceSchedule"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"MaintenanceSchedule"> | string;
    maintenanceTypeId?: Prisma.UuidWithAggregatesFilter<"MaintenanceSchedule"> | string;
    intervalKm?: Prisma.IntNullableWithAggregatesFilter<"MaintenanceSchedule"> | number | null;
    intervalMonths?: Prisma.IntNullableWithAggregatesFilter<"MaintenanceSchedule"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceSchedule"> | Date | string;
};
export type MaintenanceScheduleCreateInput = {
    id?: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceSchedulesInput;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutSchedulesInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutSchedulesNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleCreateManyInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceScheduleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceScheduleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceScheduleListRelationFilter = {
    every?: Prisma.MaintenanceScheduleWhereInput;
    some?: Prisma.MaintenanceScheduleWhereInput;
    none?: Prisma.MaintenanceScheduleWhereInput;
};
export type MaintenanceScheduleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MaintenanceScheduleVehicleIdMaintenanceTypeIdCompoundUniqueInput = {
    vehicleId: string;
    maintenanceTypeId: string;
};
export type MaintenanceScheduleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    intervalKm?: Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceScheduleAvgOrderByAggregateInput = {
    intervalKm?: Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrder;
};
export type MaintenanceScheduleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    intervalKm?: Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceScheduleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    maintenanceTypeId?: Prisma.SortOrder;
    intervalKm?: Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceScheduleSumOrderByAggregateInput = {
    intervalKm?: Prisma.SortOrder;
    intervalMonths?: Prisma.SortOrder;
};
export type MaintenanceScheduleNullableScalarRelationFilter = {
    is?: Prisma.MaintenanceScheduleWhereInput | null;
    isNot?: Prisma.MaintenanceScheduleWhereInput | null;
};
export type MaintenanceScheduleCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceScheduleCreateWithoutVehicleInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyVehicleInputEnvelope;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
};
export type MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceScheduleCreateWithoutVehicleInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyVehicleInputEnvelope;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
};
export type MaintenanceScheduleUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceScheduleCreateWithoutVehicleInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyVehicleInputEnvelope;
    set?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    delete?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    update?: Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput | Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
};
export type MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | Prisma.MaintenanceScheduleCreateWithoutVehicleInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyVehicleInputEnvelope;
    set?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    delete?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    update?: Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput | Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
};
export type MaintenanceScheduleCreateNestedManyWithoutMaintenanceTypeInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInputEnvelope;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
};
export type MaintenanceScheduleUncheckedCreateNestedManyWithoutMaintenanceTypeInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInputEnvelope;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
};
export type MaintenanceScheduleUpdateManyWithoutMaintenanceTypeNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput[];
    upsert?: Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInputEnvelope;
    set?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    delete?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    update?: Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutMaintenanceTypeInput[];
    updateMany?: Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutMaintenanceTypeInput[];
    deleteMany?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
};
export type MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput> | Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput[] | Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput[];
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput[];
    upsert?: Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpsertWithWhereUniqueWithoutMaintenanceTypeInput[];
    createMany?: Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInputEnvelope;
    set?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    delete?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput | Prisma.MaintenanceScheduleWhereUniqueInput[];
    update?: Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpdateWithWhereUniqueWithoutMaintenanceTypeInput[];
    updateMany?: Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutMaintenanceTypeInput | Prisma.MaintenanceScheduleUpdateManyWithWhereWithoutMaintenanceTypeInput[];
    deleteMany?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type MaintenanceScheduleCreateNestedOneWithoutRecordsInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutRecordsInput>;
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutRecordsInput;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput;
};
export type MaintenanceScheduleUpdateOneWithoutRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutRecordsInput>;
    connectOrCreate?: Prisma.MaintenanceScheduleCreateOrConnectWithoutRecordsInput;
    upsert?: Prisma.MaintenanceScheduleUpsertWithoutRecordsInput;
    disconnect?: Prisma.MaintenanceScheduleWhereInput | boolean;
    delete?: Prisma.MaintenanceScheduleWhereInput | boolean;
    connect?: Prisma.MaintenanceScheduleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MaintenanceScheduleUpdateToOneWithWhereWithoutRecordsInput, Prisma.MaintenanceScheduleUpdateWithoutRecordsInput>, Prisma.MaintenanceScheduleUncheckedUpdateWithoutRecordsInput>;
};
export type MaintenanceScheduleCreateWithoutVehicleInput = {
    id?: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutSchedulesInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleUncheckedCreateWithoutVehicleInput = {
    id?: string;
    maintenanceTypeId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleCreateOrConnectWithoutVehicleInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput>;
};
export type MaintenanceScheduleCreateManyVehicleInputEnvelope = {
    data: Prisma.MaintenanceScheduleCreateManyVehicleInput | Prisma.MaintenanceScheduleCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutVehicleInput>;
};
export type MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutVehicleInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutVehicleInput>;
};
export type MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.MaintenanceScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateManyMutationInput, Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutVehicleInput>;
};
export type MaintenanceScheduleScalarWhereInput = {
    AND?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
    OR?: Prisma.MaintenanceScheduleScalarWhereInput[];
    NOT?: Prisma.MaintenanceScheduleScalarWhereInput | Prisma.MaintenanceScheduleScalarWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    vehicleId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    maintenanceTypeId?: Prisma.UuidFilter<"MaintenanceSchedule"> | string;
    intervalKm?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    intervalMonths?: Prisma.IntNullableFilter<"MaintenanceSchedule"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceSchedule"> | Date | string;
};
export type MaintenanceScheduleCreateWithoutMaintenanceTypeInput = {
    id?: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceSchedulesInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput = {
    id?: string;
    vehicleId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutScheduleInput;
};
export type MaintenanceScheduleCreateOrConnectWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput>;
};
export type MaintenanceScheduleCreateManyMaintenanceTypeInputEnvelope = {
    data: Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInput | Prisma.MaintenanceScheduleCreateManyMaintenanceTypeInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceScheduleUpsertWithWhereUniqueWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutMaintenanceTypeInput>;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutMaintenanceTypeInput>;
};
export type MaintenanceScheduleUpdateWithWhereUniqueWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutMaintenanceTypeInput>;
};
export type MaintenanceScheduleUpdateManyWithWhereWithoutMaintenanceTypeInput = {
    where: Prisma.MaintenanceScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateManyMutationInput, Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeInput>;
};
export type MaintenanceScheduleCreateWithoutRecordsInput = {
    id?: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMaintenanceSchedulesInput;
    maintenanceType: Prisma.MaintenanceTypeCreateNestedOneWithoutSchedulesInput;
};
export type MaintenanceScheduleUncheckedCreateWithoutRecordsInput = {
    id?: string;
    vehicleId: string;
    maintenanceTypeId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceScheduleCreateOrConnectWithoutRecordsInput = {
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutRecordsInput>;
};
export type MaintenanceScheduleUpsertWithoutRecordsInput = {
    update: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutRecordsInput>;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedCreateWithoutRecordsInput>;
    where?: Prisma.MaintenanceScheduleWhereInput;
};
export type MaintenanceScheduleUpdateToOneWithWhereWithoutRecordsInput = {
    where?: Prisma.MaintenanceScheduleWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateWithoutRecordsInput, Prisma.MaintenanceScheduleUncheckedUpdateWithoutRecordsInput>;
};
export type MaintenanceScheduleUpdateWithoutRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutSchedulesNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateWithoutRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceScheduleCreateManyVehicleInput = {
    id?: string;
    maintenanceTypeId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceScheduleUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceType?: Prisma.MaintenanceTypeUpdateOneRequiredWithoutSchedulesNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    maintenanceTypeId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceScheduleCreateManyMaintenanceTypeInput = {
    id?: string;
    vehicleId: string;
    intervalKm?: number | null;
    intervalMonths?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceScheduleUpdateWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutScheduleNestedInput;
};
export type MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    intervalKm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    intervalMonths?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceScheduleCountOutputType = {
    records: number;
};
export type MaintenanceScheduleCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    records?: boolean | MaintenanceScheduleCountOutputTypeCountRecordsArgs;
};
export type MaintenanceScheduleCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleCountOutputTypeSelect<ExtArgs> | null;
};
export type MaintenanceScheduleCountOutputTypeCountRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
};
export type MaintenanceScheduleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    intervalKm?: boolean;
    intervalMonths?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    records?: boolean | Prisma.MaintenanceSchedule$recordsArgs<ExtArgs>;
    _count?: boolean | Prisma.MaintenanceScheduleCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceSchedule"]>;
export type MaintenanceScheduleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    intervalKm?: boolean;
    intervalMonths?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceSchedule"]>;
export type MaintenanceScheduleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    intervalKm?: boolean;
    intervalMonths?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceSchedule"]>;
export type MaintenanceScheduleSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    maintenanceTypeId?: boolean;
    intervalKm?: boolean;
    intervalMonths?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MaintenanceScheduleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "maintenanceTypeId" | "intervalKm" | "intervalMonths" | "createdAt" | "updatedAt", ExtArgs["result"]["maintenanceSchedule"]>;
export type MaintenanceScheduleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
    records?: boolean | Prisma.MaintenanceSchedule$recordsArgs<ExtArgs>;
    _count?: boolean | Prisma.MaintenanceScheduleCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MaintenanceScheduleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
};
export type MaintenanceScheduleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    maintenanceType?: boolean | Prisma.MaintenanceTypeDefaultArgs<ExtArgs>;
};
export type $MaintenanceSchedulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MaintenanceSchedule";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
        maintenanceType: Prisma.$MaintenanceTypePayload<ExtArgs>;
        records: Prisma.$MaintenanceRecordPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        maintenanceTypeId: string;
        intervalKm: number | null;
        intervalMonths: number | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["maintenanceSchedule"]>;
    composites: {};
};
export type MaintenanceScheduleGetPayload<S extends boolean | null | undefined | MaintenanceScheduleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload, S>;
export type MaintenanceScheduleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MaintenanceScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MaintenanceScheduleCountAggregateInputType | true;
};
export interface MaintenanceScheduleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MaintenanceSchedule'];
        meta: {
            name: 'MaintenanceSchedule';
        };
    };
    findUnique<T extends MaintenanceScheduleFindUniqueArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MaintenanceScheduleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MaintenanceScheduleFindFirstArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleFindFirstArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MaintenanceScheduleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MaintenanceScheduleFindManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MaintenanceScheduleCreateArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleCreateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MaintenanceScheduleCreateManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MaintenanceScheduleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MaintenanceScheduleDeleteArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleDeleteArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MaintenanceScheduleUpdateArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleUpdateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MaintenanceScheduleDeleteManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MaintenanceScheduleUpdateManyArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MaintenanceScheduleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MaintenanceScheduleUpsertArgs>(args: Prisma.SelectSubset<T, MaintenanceScheduleUpsertArgs<ExtArgs>>): Prisma.Prisma__MaintenanceScheduleClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MaintenanceScheduleCountArgs>(args?: Prisma.Subset<T, MaintenanceScheduleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MaintenanceScheduleCountAggregateOutputType> : number>;
    aggregate<T extends MaintenanceScheduleAggregateArgs>(args: Prisma.Subset<T, MaintenanceScheduleAggregateArgs>): Prisma.PrismaPromise<GetMaintenanceScheduleAggregateType<T>>;
    groupBy<T extends MaintenanceScheduleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MaintenanceScheduleGroupByArgs['orderBy'];
    } : {
        orderBy?: MaintenanceScheduleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MaintenanceScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaintenanceScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MaintenanceScheduleFieldRefs;
}
export interface Prisma__MaintenanceScheduleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    maintenanceType<T extends Prisma.MaintenanceTypeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceTypeDefaultArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    records<T extends Prisma.MaintenanceSchedule$recordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceSchedule$recordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MaintenanceScheduleFieldRefs {
    readonly id: Prisma.FieldRef<"MaintenanceSchedule", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"MaintenanceSchedule", 'String'>;
    readonly maintenanceTypeId: Prisma.FieldRef<"MaintenanceSchedule", 'String'>;
    readonly intervalKm: Prisma.FieldRef<"MaintenanceSchedule", 'Int'>;
    readonly intervalMonths: Prisma.FieldRef<"MaintenanceSchedule", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"MaintenanceSchedule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MaintenanceSchedule", 'DateTime'>;
}
export type MaintenanceScheduleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
};
export type MaintenanceScheduleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
};
export type MaintenanceScheduleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceScheduleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceScheduleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceScheduleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceScheduleCreateInput, Prisma.MaintenanceScheduleUncheckedCreateInput>;
};
export type MaintenanceScheduleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MaintenanceScheduleCreateManyInput | Prisma.MaintenanceScheduleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceScheduleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    data: Prisma.MaintenanceScheduleCreateManyInput | Prisma.MaintenanceScheduleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MaintenanceScheduleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceScheduleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateInput, Prisma.MaintenanceScheduleUncheckedUpdateInput>;
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
};
export type MaintenanceScheduleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateManyMutationInput, Prisma.MaintenanceScheduleUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceScheduleWhereInput;
    limit?: number;
};
export type MaintenanceScheduleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceScheduleUpdateManyMutationInput, Prisma.MaintenanceScheduleUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceScheduleWhereInput;
    limit?: number;
    include?: Prisma.MaintenanceScheduleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceScheduleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceScheduleCreateInput, Prisma.MaintenanceScheduleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MaintenanceScheduleUpdateInput, Prisma.MaintenanceScheduleUncheckedUpdateInput>;
};
export type MaintenanceScheduleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
    where: Prisma.MaintenanceScheduleWhereUniqueInput;
};
export type MaintenanceScheduleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceScheduleWhereInput;
    limit?: number;
};
export type MaintenanceSchedule$recordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceScheduleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceScheduleSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceScheduleOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceScheduleInclude<ExtArgs> | null;
};
