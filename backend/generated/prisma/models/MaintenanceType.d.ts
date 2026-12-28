import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MaintenanceTypeModel = runtime.Types.Result.DefaultSelection<Prisma.$MaintenanceTypePayload>;
export type AggregateMaintenanceType = {
    _count: MaintenanceTypeCountAggregateOutputType | null;
    _min: MaintenanceTypeMinAggregateOutputType | null;
    _max: MaintenanceTypeMaxAggregateOutputType | null;
};
export type MaintenanceTypeMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceTypeMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MaintenanceTypeCountAggregateOutputType = {
    id: number;
    userId: number;
    name: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MaintenanceTypeMinAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceTypeMaxAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MaintenanceTypeCountAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MaintenanceTypeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceTypeWhereInput;
    orderBy?: Prisma.MaintenanceTypeOrderByWithRelationInput | Prisma.MaintenanceTypeOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MaintenanceTypeCountAggregateInputType;
    _min?: MaintenanceTypeMinAggregateInputType;
    _max?: MaintenanceTypeMaxAggregateInputType;
};
export type GetMaintenanceTypeAggregateType<T extends MaintenanceTypeAggregateArgs> = {
    [P in keyof T & keyof AggregateMaintenanceType]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMaintenanceType[P]> : Prisma.GetScalarType<T[P], AggregateMaintenanceType[P]>;
};
export type MaintenanceTypeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceTypeWhereInput;
    orderBy?: Prisma.MaintenanceTypeOrderByWithAggregationInput | Prisma.MaintenanceTypeOrderByWithAggregationInput[];
    by: Prisma.MaintenanceTypeScalarFieldEnum[] | Prisma.MaintenanceTypeScalarFieldEnum;
    having?: Prisma.MaintenanceTypeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MaintenanceTypeCountAggregateInputType | true;
    _min?: MaintenanceTypeMinAggregateInputType;
    _max?: MaintenanceTypeMaxAggregateInputType;
};
export type MaintenanceTypeGroupByOutputType = {
    id: string;
    userId: string | null;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    _count: MaintenanceTypeCountAggregateOutputType | null;
    _min: MaintenanceTypeMinAggregateOutputType | null;
    _max: MaintenanceTypeMaxAggregateOutputType | null;
};
export type GetMaintenanceTypeGroupByPayload<T extends MaintenanceTypeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MaintenanceTypeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MaintenanceTypeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MaintenanceTypeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MaintenanceTypeGroupByOutputType[P]>;
}>>;
export type MaintenanceTypeWhereInput = {
    AND?: Prisma.MaintenanceTypeWhereInput | Prisma.MaintenanceTypeWhereInput[];
    OR?: Prisma.MaintenanceTypeWhereInput[];
    NOT?: Prisma.MaintenanceTypeWhereInput | Prisma.MaintenanceTypeWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceType"> | string;
    userId?: Prisma.UuidNullableFilter<"MaintenanceType"> | string | null;
    name?: Prisma.StringFilter<"MaintenanceType"> | string;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    schedules?: Prisma.MaintenanceScheduleListRelationFilter;
    records?: Prisma.MaintenanceRecordListRelationFilter;
};
export type MaintenanceTypeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    schedules?: Prisma.MaintenanceScheduleOrderByRelationAggregateInput;
    records?: Prisma.MaintenanceRecordOrderByRelationAggregateInput;
};
export type MaintenanceTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MaintenanceTypeWhereInput | Prisma.MaintenanceTypeWhereInput[];
    OR?: Prisma.MaintenanceTypeWhereInput[];
    NOT?: Prisma.MaintenanceTypeWhereInput | Prisma.MaintenanceTypeWhereInput[];
    userId?: Prisma.UuidNullableFilter<"MaintenanceType"> | string | null;
    name?: Prisma.StringFilter<"MaintenanceType"> | string;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    schedules?: Prisma.MaintenanceScheduleListRelationFilter;
    records?: Prisma.MaintenanceRecordListRelationFilter;
}, "id">;
export type MaintenanceTypeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MaintenanceTypeCountOrderByAggregateInput;
    _max?: Prisma.MaintenanceTypeMaxOrderByAggregateInput;
    _min?: Prisma.MaintenanceTypeMinOrderByAggregateInput;
};
export type MaintenanceTypeScalarWhereWithAggregatesInput = {
    AND?: Prisma.MaintenanceTypeScalarWhereWithAggregatesInput | Prisma.MaintenanceTypeScalarWhereWithAggregatesInput[];
    OR?: Prisma.MaintenanceTypeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MaintenanceTypeScalarWhereWithAggregatesInput | Prisma.MaintenanceTypeScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"MaintenanceType"> | string;
    userId?: Prisma.UuidNullableWithAggregatesFilter<"MaintenanceType"> | string | null;
    name?: Prisma.StringWithAggregatesFilter<"MaintenanceType"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceType"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MaintenanceType"> | Date | string;
};
export type MaintenanceTypeCreateInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutMaintenanceTypesInput;
    schedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutMaintenanceTypeInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeUncheckedCreateInput = {
    id?: string;
    userId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutMaintenanceTypesNestedInput;
    schedules?: Prisma.MaintenanceScheduleUpdateManyWithoutMaintenanceTypeNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeCreateManyInput = {
    id?: string;
    userId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceTypeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceTypeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceTypeListRelationFilter = {
    every?: Prisma.MaintenanceTypeWhereInput;
    some?: Prisma.MaintenanceTypeWhereInput;
    none?: Prisma.MaintenanceTypeWhereInput;
};
export type MaintenanceTypeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MaintenanceTypeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceTypeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceTypeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MaintenanceTypeScalarRelationFilter = {
    is?: Prisma.MaintenanceTypeWhereInput;
    isNot?: Prisma.MaintenanceTypeWhereInput;
};
export type MaintenanceTypeCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput> | Prisma.MaintenanceTypeCreateWithoutUserInput[] | Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput | Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.MaintenanceTypeCreateManyUserInputEnvelope;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
};
export type MaintenanceTypeUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput> | Prisma.MaintenanceTypeCreateWithoutUserInput[] | Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput | Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.MaintenanceTypeCreateManyUserInputEnvelope;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
};
export type MaintenanceTypeUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput> | Prisma.MaintenanceTypeCreateWithoutUserInput[] | Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput | Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutUserInput | Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.MaintenanceTypeCreateManyUserInputEnvelope;
    set?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    delete?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    connect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    update?: Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutUserInput | Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.MaintenanceTypeUpdateManyWithWhereWithoutUserInput | Prisma.MaintenanceTypeUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.MaintenanceTypeScalarWhereInput | Prisma.MaintenanceTypeScalarWhereInput[];
};
export type MaintenanceTypeUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput> | Prisma.MaintenanceTypeCreateWithoutUserInput[] | Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput | Prisma.MaintenanceTypeCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutUserInput | Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.MaintenanceTypeCreateManyUserInputEnvelope;
    set?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    disconnect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    delete?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    connect?: Prisma.MaintenanceTypeWhereUniqueInput | Prisma.MaintenanceTypeWhereUniqueInput[];
    update?: Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutUserInput | Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.MaintenanceTypeUpdateManyWithWhereWithoutUserInput | Prisma.MaintenanceTypeUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.MaintenanceTypeScalarWhereInput | Prisma.MaintenanceTypeScalarWhereInput[];
};
export type MaintenanceTypeCreateNestedOneWithoutSchedulesInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedCreateWithoutSchedulesInput>;
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutSchedulesInput;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeUpdateOneRequiredWithoutSchedulesNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedCreateWithoutSchedulesInput>;
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutSchedulesInput;
    upsert?: Prisma.MaintenanceTypeUpsertWithoutSchedulesInput;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutSchedulesInput, Prisma.MaintenanceTypeUpdateWithoutSchedulesInput>, Prisma.MaintenanceTypeUncheckedUpdateWithoutSchedulesInput>;
};
export type MaintenanceTypeCreateNestedOneWithoutRecordsInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedCreateWithoutRecordsInput>;
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutRecordsInput;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeUpdateOneRequiredWithoutRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedCreateWithoutRecordsInput>;
    connectOrCreate?: Prisma.MaintenanceTypeCreateOrConnectWithoutRecordsInput;
    upsert?: Prisma.MaintenanceTypeUpsertWithoutRecordsInput;
    connect?: Prisma.MaintenanceTypeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutRecordsInput, Prisma.MaintenanceTypeUpdateWithoutRecordsInput>, Prisma.MaintenanceTypeUncheckedUpdateWithoutRecordsInput>;
};
export type MaintenanceTypeCreateWithoutUserInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    schedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutMaintenanceTypeInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeUncheckedCreateWithoutUserInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeCreateOrConnectWithoutUserInput = {
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput>;
};
export type MaintenanceTypeCreateManyUserInputEnvelope = {
    data: Prisma.MaintenanceTypeCreateManyUserInput | Prisma.MaintenanceTypeCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceTypeUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    update: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutUserInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutUserInput, Prisma.MaintenanceTypeUncheckedCreateWithoutUserInput>;
};
export type MaintenanceTypeUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutUserInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutUserInput>;
};
export type MaintenanceTypeUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.MaintenanceTypeScalarWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateManyMutationInput, Prisma.MaintenanceTypeUncheckedUpdateManyWithoutUserInput>;
};
export type MaintenanceTypeScalarWhereInput = {
    AND?: Prisma.MaintenanceTypeScalarWhereInput | Prisma.MaintenanceTypeScalarWhereInput[];
    OR?: Prisma.MaintenanceTypeScalarWhereInput[];
    NOT?: Prisma.MaintenanceTypeScalarWhereInput | Prisma.MaintenanceTypeScalarWhereInput[];
    id?: Prisma.UuidFilter<"MaintenanceType"> | string;
    userId?: Prisma.UuidNullableFilter<"MaintenanceType"> | string | null;
    name?: Prisma.StringFilter<"MaintenanceType"> | string;
    createdAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MaintenanceType"> | Date | string;
};
export type MaintenanceTypeCreateWithoutSchedulesInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutMaintenanceTypesInput;
    records?: Prisma.MaintenanceRecordCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeUncheckedCreateWithoutSchedulesInput = {
    id?: string;
    userId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    records?: Prisma.MaintenanceRecordUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeCreateOrConnectWithoutSchedulesInput = {
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedCreateWithoutSchedulesInput>;
};
export type MaintenanceTypeUpsertWithoutSchedulesInput = {
    update: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutSchedulesInput>;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedCreateWithoutSchedulesInput>;
    where?: Prisma.MaintenanceTypeWhereInput;
};
export type MaintenanceTypeUpdateToOneWithWhereWithoutSchedulesInput = {
    where?: Prisma.MaintenanceTypeWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutSchedulesInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutSchedulesInput>;
};
export type MaintenanceTypeUpdateWithoutSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutMaintenanceTypesNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeUncheckedUpdateWithoutSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeCreateWithoutRecordsInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutMaintenanceTypesInput;
    schedules?: Prisma.MaintenanceScheduleCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeUncheckedCreateWithoutRecordsInput = {
    id?: string;
    userId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedCreateNestedManyWithoutMaintenanceTypeInput;
};
export type MaintenanceTypeCreateOrConnectWithoutRecordsInput = {
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedCreateWithoutRecordsInput>;
};
export type MaintenanceTypeUpsertWithoutRecordsInput = {
    update: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutRecordsInput>;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedCreateWithoutRecordsInput>;
    where?: Prisma.MaintenanceTypeWhereInput;
};
export type MaintenanceTypeUpdateToOneWithWhereWithoutRecordsInput = {
    where?: Prisma.MaintenanceTypeWhereInput;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateWithoutRecordsInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutRecordsInput>;
};
export type MaintenanceTypeUpdateWithoutRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutMaintenanceTypesNestedInput;
    schedules?: Prisma.MaintenanceScheduleUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeUncheckedUpdateWithoutRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeCreateManyUserInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MaintenanceTypeUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    schedules?: Prisma.MaintenanceScheduleUpdateManyWithoutMaintenanceTypeNestedInput;
    records?: Prisma.MaintenanceRecordUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    schedules?: Prisma.MaintenanceScheduleUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
    records?: Prisma.MaintenanceRecordUncheckedUpdateManyWithoutMaintenanceTypeNestedInput;
};
export type MaintenanceTypeUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MaintenanceTypeCountOutputType = {
    schedules: number;
    records: number;
};
export type MaintenanceTypeCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    schedules?: boolean | MaintenanceTypeCountOutputTypeCountSchedulesArgs;
    records?: boolean | MaintenanceTypeCountOutputTypeCountRecordsArgs;
};
export type MaintenanceTypeCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeCountOutputTypeSelect<ExtArgs> | null;
};
export type MaintenanceTypeCountOutputTypeCountSchedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceScheduleWhereInput;
};
export type MaintenanceTypeCountOutputTypeCountRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceRecordWhereInput;
};
export type MaintenanceTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
    schedules?: boolean | Prisma.MaintenanceType$schedulesArgs<ExtArgs>;
    records?: boolean | Prisma.MaintenanceType$recordsArgs<ExtArgs>;
    _count?: boolean | Prisma.MaintenanceTypeCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceType"]>;
export type MaintenanceTypeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceType"]>;
export type MaintenanceTypeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
}, ExtArgs["result"]["maintenanceType"]>;
export type MaintenanceTypeSelectScalar = {
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MaintenanceTypeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "name" | "createdAt" | "updatedAt", ExtArgs["result"]["maintenanceType"]>;
export type MaintenanceTypeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
    schedules?: boolean | Prisma.MaintenanceType$schedulesArgs<ExtArgs>;
    records?: boolean | Prisma.MaintenanceType$recordsArgs<ExtArgs>;
    _count?: boolean | Prisma.MaintenanceTypeCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MaintenanceTypeIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
};
export type MaintenanceTypeIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.MaintenanceType$userArgs<ExtArgs>;
};
export type $MaintenanceTypePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MaintenanceType";
    objects: {
        user: Prisma.$UserPayload<ExtArgs> | null;
        schedules: Prisma.$MaintenanceSchedulePayload<ExtArgs>[];
        records: Prisma.$MaintenanceRecordPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["maintenanceType"]>;
    composites: {};
};
export type MaintenanceTypeGetPayload<S extends boolean | null | undefined | MaintenanceTypeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload, S>;
export type MaintenanceTypeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MaintenanceTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MaintenanceTypeCountAggregateInputType | true;
};
export interface MaintenanceTypeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MaintenanceType'];
        meta: {
            name: 'MaintenanceType';
        };
    };
    findUnique<T extends MaintenanceTypeFindUniqueArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MaintenanceTypeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MaintenanceTypeFindFirstArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeFindFirstArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MaintenanceTypeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MaintenanceTypeFindManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MaintenanceTypeCreateArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeCreateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MaintenanceTypeCreateManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MaintenanceTypeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MaintenanceTypeDeleteArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeDeleteArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MaintenanceTypeUpdateArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeUpdateArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MaintenanceTypeDeleteManyArgs>(args?: Prisma.SelectSubset<T, MaintenanceTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MaintenanceTypeUpdateManyArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MaintenanceTypeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MaintenanceTypeUpsertArgs>(args: Prisma.SelectSubset<T, MaintenanceTypeUpsertArgs<ExtArgs>>): Prisma.Prisma__MaintenanceTypeClient<runtime.Types.Result.GetResult<Prisma.$MaintenanceTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MaintenanceTypeCountArgs>(args?: Prisma.Subset<T, MaintenanceTypeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MaintenanceTypeCountAggregateOutputType> : number>;
    aggregate<T extends MaintenanceTypeAggregateArgs>(args: Prisma.Subset<T, MaintenanceTypeAggregateArgs>): Prisma.PrismaPromise<GetMaintenanceTypeAggregateType<T>>;
    groupBy<T extends MaintenanceTypeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MaintenanceTypeGroupByArgs['orderBy'];
    } : {
        orderBy?: MaintenanceTypeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MaintenanceTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaintenanceTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MaintenanceTypeFieldRefs;
}
export interface Prisma__MaintenanceTypeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.MaintenanceType$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceType$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    schedules<T extends Prisma.MaintenanceType$schedulesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceType$schedulesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    records<T extends Prisma.MaintenanceType$recordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MaintenanceType$recordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MaintenanceRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MaintenanceTypeFieldRefs {
    readonly id: Prisma.FieldRef<"MaintenanceType", 'String'>;
    readonly userId: Prisma.FieldRef<"MaintenanceType", 'String'>;
    readonly name: Prisma.FieldRef<"MaintenanceType", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MaintenanceType", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MaintenanceType", 'DateTime'>;
}
export type MaintenanceTypeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceTypeWhereInput;
    orderBy?: Prisma.MaintenanceTypeOrderByWithRelationInput | Prisma.MaintenanceTypeOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceTypeScalarFieldEnum | Prisma.MaintenanceTypeScalarFieldEnum[];
};
export type MaintenanceTypeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceTypeWhereInput;
    orderBy?: Prisma.MaintenanceTypeOrderByWithRelationInput | Prisma.MaintenanceTypeOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceTypeScalarFieldEnum | Prisma.MaintenanceTypeScalarFieldEnum[];
};
export type MaintenanceTypeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where?: Prisma.MaintenanceTypeWhereInput;
    orderBy?: Prisma.MaintenanceTypeOrderByWithRelationInput | Prisma.MaintenanceTypeOrderByWithRelationInput[];
    cursor?: Prisma.MaintenanceTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MaintenanceTypeScalarFieldEnum | Prisma.MaintenanceTypeScalarFieldEnum[];
};
export type MaintenanceTypeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceTypeCreateInput, Prisma.MaintenanceTypeUncheckedCreateInput>;
};
export type MaintenanceTypeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MaintenanceTypeCreateManyInput | Prisma.MaintenanceTypeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MaintenanceTypeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    data: Prisma.MaintenanceTypeCreateManyInput | Prisma.MaintenanceTypeCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MaintenanceTypeIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceTypeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateInput, Prisma.MaintenanceTypeUncheckedUpdateInput>;
    where: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateManyMutationInput, Prisma.MaintenanceTypeUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceTypeWhereInput;
    limit?: number;
};
export type MaintenanceTypeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MaintenanceTypeUpdateManyMutationInput, Prisma.MaintenanceTypeUncheckedUpdateManyInput>;
    where?: Prisma.MaintenanceTypeWhereInput;
    limit?: number;
    include?: Prisma.MaintenanceTypeIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MaintenanceTypeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where: Prisma.MaintenanceTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.MaintenanceTypeCreateInput, Prisma.MaintenanceTypeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MaintenanceTypeUpdateInput, Prisma.MaintenanceTypeUncheckedUpdateInput>;
};
export type MaintenanceTypeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
    where: Prisma.MaintenanceTypeWhereUniqueInput;
};
export type MaintenanceTypeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MaintenanceTypeWhereInput;
    limit?: number;
};
export type MaintenanceType$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type MaintenanceType$schedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceType$recordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MaintenanceTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MaintenanceTypeSelect<ExtArgs> | null;
    omit?: Prisma.MaintenanceTypeOmit<ExtArgs> | null;
    include?: Prisma.MaintenanceTypeInclude<ExtArgs> | null;
};
