import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MileageRecordModel = runtime.Types.Result.DefaultSelection<Prisma.$MileageRecordPayload>;
export type AggregateMileageRecord = {
    _count: MileageRecordCountAggregateOutputType | null;
    _avg: MileageRecordAvgAggregateOutputType | null;
    _sum: MileageRecordSumAggregateOutputType | null;
    _min: MileageRecordMinAggregateOutputType | null;
    _max: MileageRecordMaxAggregateOutputType | null;
};
export type MileageRecordAvgAggregateOutputType = {
    km: number | null;
};
export type MileageRecordSumAggregateOutputType = {
    km: number | null;
};
export type MileageRecordMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    recordedAt: Date | null;
    km: number | null;
    origin: $Enums.MileageOrigin | null;
    sourceId: string | null;
    voidedAt: Date | null;
    voidReason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MileageRecordMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    recordedAt: Date | null;
    km: number | null;
    origin: $Enums.MileageOrigin | null;
    sourceId: string | null;
    voidedAt: Date | null;
    voidReason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MileageRecordCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    recordedAt: number;
    km: number;
    origin: number;
    sourceId: number;
    voidedAt: number;
    voidReason: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MileageRecordAvgAggregateInputType = {
    km?: true;
};
export type MileageRecordSumAggregateInputType = {
    km?: true;
};
export type MileageRecordMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    recordedAt?: true;
    km?: true;
    origin?: true;
    sourceId?: true;
    voidedAt?: true;
    voidReason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MileageRecordMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    recordedAt?: true;
    km?: true;
    origin?: true;
    sourceId?: true;
    voidedAt?: true;
    voidReason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MileageRecordCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    recordedAt?: true;
    km?: true;
    origin?: true;
    sourceId?: true;
    voidedAt?: true;
    voidReason?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MileageRecordAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MileageRecordWhereInput;
    orderBy?: Prisma.MileageRecordOrderByWithRelationInput | Prisma.MileageRecordOrderByWithRelationInput[];
    cursor?: Prisma.MileageRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MileageRecordCountAggregateInputType;
    _avg?: MileageRecordAvgAggregateInputType;
    _sum?: MileageRecordSumAggregateInputType;
    _min?: MileageRecordMinAggregateInputType;
    _max?: MileageRecordMaxAggregateInputType;
};
export type GetMileageRecordAggregateType<T extends MileageRecordAggregateArgs> = {
    [P in keyof T & keyof AggregateMileageRecord]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMileageRecord[P]> : Prisma.GetScalarType<T[P], AggregateMileageRecord[P]>;
};
export type MileageRecordGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MileageRecordWhereInput;
    orderBy?: Prisma.MileageRecordOrderByWithAggregationInput | Prisma.MileageRecordOrderByWithAggregationInput[];
    by: Prisma.MileageRecordScalarFieldEnum[] | Prisma.MileageRecordScalarFieldEnum;
    having?: Prisma.MileageRecordScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MileageRecordCountAggregateInputType | true;
    _avg?: MileageRecordAvgAggregateInputType;
    _sum?: MileageRecordSumAggregateInputType;
    _min?: MileageRecordMinAggregateInputType;
    _max?: MileageRecordMaxAggregateInputType;
};
export type MileageRecordGroupByOutputType = {
    id: string;
    vehicleId: string;
    recordedAt: Date;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId: string | null;
    voidedAt: Date | null;
    voidReason: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: MileageRecordCountAggregateOutputType | null;
    _avg: MileageRecordAvgAggregateOutputType | null;
    _sum: MileageRecordSumAggregateOutputType | null;
    _min: MileageRecordMinAggregateOutputType | null;
    _max: MileageRecordMaxAggregateOutputType | null;
};
export type GetMileageRecordGroupByPayload<T extends MileageRecordGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MileageRecordGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MileageRecordGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MileageRecordGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MileageRecordGroupByOutputType[P]>;
}>>;
export type MileageRecordWhereInput = {
    AND?: Prisma.MileageRecordWhereInput | Prisma.MileageRecordWhereInput[];
    OR?: Prisma.MileageRecordWhereInput[];
    NOT?: Prisma.MileageRecordWhereInput | Prisma.MileageRecordWhereInput[];
    id?: Prisma.UuidFilter<"MileageRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"MileageRecord"> | string;
    recordedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    km?: Prisma.IntFilter<"MileageRecord"> | number;
    origin?: Prisma.EnumMileageOriginFilter<"MileageRecord"> | $Enums.MileageOrigin;
    sourceId?: Prisma.UuidNullableFilter<"MileageRecord"> | string | null;
    voidedAt?: Prisma.DateTimeNullableFilter<"MileageRecord"> | Date | string | null;
    voidReason?: Prisma.StringNullableFilter<"MileageRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
};
export type MileageRecordOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    origin?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    voidedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    voidReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
};
export type MileageRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MileageRecordWhereInput | Prisma.MileageRecordWhereInput[];
    OR?: Prisma.MileageRecordWhereInput[];
    NOT?: Prisma.MileageRecordWhereInput | Prisma.MileageRecordWhereInput[];
    vehicleId?: Prisma.UuidFilter<"MileageRecord"> | string;
    recordedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    km?: Prisma.IntFilter<"MileageRecord"> | number;
    origin?: Prisma.EnumMileageOriginFilter<"MileageRecord"> | $Enums.MileageOrigin;
    sourceId?: Prisma.UuidNullableFilter<"MileageRecord"> | string | null;
    voidedAt?: Prisma.DateTimeNullableFilter<"MileageRecord"> | Date | string | null;
    voidReason?: Prisma.StringNullableFilter<"MileageRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
}, "id">;
export type MileageRecordOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    origin?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    voidedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    voidReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MileageRecordCountOrderByAggregateInput;
    _avg?: Prisma.MileageRecordAvgOrderByAggregateInput;
    _max?: Prisma.MileageRecordMaxOrderByAggregateInput;
    _min?: Prisma.MileageRecordMinOrderByAggregateInput;
    _sum?: Prisma.MileageRecordSumOrderByAggregateInput;
};
export type MileageRecordScalarWhereWithAggregatesInput = {
    AND?: Prisma.MileageRecordScalarWhereWithAggregatesInput | Prisma.MileageRecordScalarWhereWithAggregatesInput[];
    OR?: Prisma.MileageRecordScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MileageRecordScalarWhereWithAggregatesInput | Prisma.MileageRecordScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"MileageRecord"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"MileageRecord"> | string;
    recordedAt?: Prisma.DateTimeWithAggregatesFilter<"MileageRecord"> | Date | string;
    km?: Prisma.IntWithAggregatesFilter<"MileageRecord"> | number;
    origin?: Prisma.EnumMileageOriginWithAggregatesFilter<"MileageRecord"> | $Enums.MileageOrigin;
    sourceId?: Prisma.UuidNullableWithAggregatesFilter<"MileageRecord"> | string | null;
    voidedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MileageRecord"> | Date | string | null;
    voidReason?: Prisma.StringNullableWithAggregatesFilter<"MileageRecord"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MileageRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MileageRecord"> | Date | string;
};
export type MileageRecordCreateInput = {
    id?: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutMileageRecordsInput;
};
export type MileageRecordUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MileageRecordUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutMileageRecordsNestedInput;
};
export type MileageRecordUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordCreateManyInput = {
    id?: string;
    vehicleId: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MileageRecordUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordListRelationFilter = {
    every?: Prisma.MileageRecordWhereInput;
    some?: Prisma.MileageRecordWhereInput;
    none?: Prisma.MileageRecordWhereInput;
};
export type MileageRecordOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MileageRecordCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    origin?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    voidedAt?: Prisma.SortOrder;
    voidReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MileageRecordAvgOrderByAggregateInput = {
    km?: Prisma.SortOrder;
};
export type MileageRecordMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    origin?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    voidedAt?: Prisma.SortOrder;
    voidReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MileageRecordMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    km?: Prisma.SortOrder;
    origin?: Prisma.SortOrder;
    sourceId?: Prisma.SortOrder;
    voidedAt?: Prisma.SortOrder;
    voidReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MileageRecordSumOrderByAggregateInput = {
    km?: Prisma.SortOrder;
};
export type MileageRecordCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput> | Prisma.MileageRecordCreateWithoutVehicleInput[] | Prisma.MileageRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MileageRecordCreateOrConnectWithoutVehicleInput | Prisma.MileageRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MileageRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
};
export type MileageRecordUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput> | Prisma.MileageRecordCreateWithoutVehicleInput[] | Prisma.MileageRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MileageRecordCreateOrConnectWithoutVehicleInput | Prisma.MileageRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.MileageRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
};
export type MileageRecordUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput> | Prisma.MileageRecordCreateWithoutVehicleInput[] | Prisma.MileageRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MileageRecordCreateOrConnectWithoutVehicleInput | Prisma.MileageRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MileageRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MileageRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MileageRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    disconnect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    delete?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    connect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    update?: Prisma.MileageRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MileageRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MileageRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.MileageRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MileageRecordScalarWhereInput | Prisma.MileageRecordScalarWhereInput[];
};
export type MileageRecordUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput> | Prisma.MileageRecordCreateWithoutVehicleInput[] | Prisma.MileageRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.MileageRecordCreateOrConnectWithoutVehicleInput | Prisma.MileageRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.MileageRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.MileageRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.MileageRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    disconnect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    delete?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    connect?: Prisma.MileageRecordWhereUniqueInput | Prisma.MileageRecordWhereUniqueInput[];
    update?: Prisma.MileageRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.MileageRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.MileageRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.MileageRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.MileageRecordScalarWhereInput | Prisma.MileageRecordScalarWhereInput[];
};
export type EnumMileageOriginFieldUpdateOperationsInput = {
    set?: $Enums.MileageOrigin;
};
export type MileageRecordCreateWithoutVehicleInput = {
    id?: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MileageRecordUncheckedCreateWithoutVehicleInput = {
    id?: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MileageRecordCreateOrConnectWithoutVehicleInput = {
    where: Prisma.MileageRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput>;
};
export type MileageRecordCreateManyVehicleInputEnvelope = {
    data: Prisma.MileageRecordCreateManyVehicleInput | Prisma.MileageRecordCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type MileageRecordUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MileageRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.MileageRecordUpdateWithoutVehicleInput, Prisma.MileageRecordUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.MileageRecordCreateWithoutVehicleInput, Prisma.MileageRecordUncheckedCreateWithoutVehicleInput>;
};
export type MileageRecordUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.MileageRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.MileageRecordUpdateWithoutVehicleInput, Prisma.MileageRecordUncheckedUpdateWithoutVehicleInput>;
};
export type MileageRecordUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.MileageRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.MileageRecordUpdateManyMutationInput, Prisma.MileageRecordUncheckedUpdateManyWithoutVehicleInput>;
};
export type MileageRecordScalarWhereInput = {
    AND?: Prisma.MileageRecordScalarWhereInput | Prisma.MileageRecordScalarWhereInput[];
    OR?: Prisma.MileageRecordScalarWhereInput[];
    NOT?: Prisma.MileageRecordScalarWhereInput | Prisma.MileageRecordScalarWhereInput[];
    id?: Prisma.UuidFilter<"MileageRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"MileageRecord"> | string;
    recordedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    km?: Prisma.IntFilter<"MileageRecord"> | number;
    origin?: Prisma.EnumMileageOriginFilter<"MileageRecord"> | $Enums.MileageOrigin;
    sourceId?: Prisma.UuidNullableFilter<"MileageRecord"> | string | null;
    voidedAt?: Prisma.DateTimeNullableFilter<"MileageRecord"> | Date | string | null;
    voidReason?: Prisma.StringNullableFilter<"MileageRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MileageRecord"> | Date | string;
};
export type MileageRecordCreateManyVehicleInput = {
    id?: string;
    recordedAt: Date | string;
    km: number;
    origin: $Enums.MileageOrigin;
    sourceId?: string | null;
    voidedAt?: Date | string | null;
    voidReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MileageRecordUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    km?: Prisma.IntFieldUpdateOperationsInput | number;
    origin?: Prisma.EnumMileageOriginFieldUpdateOperationsInput | $Enums.MileageOrigin;
    sourceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    voidedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    voidReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MileageRecordSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    recordedAt?: boolean;
    km?: boolean;
    origin?: boolean;
    sourceId?: boolean;
    voidedAt?: boolean;
    voidReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mileageRecord"]>;
export type MileageRecordSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    recordedAt?: boolean;
    km?: boolean;
    origin?: boolean;
    sourceId?: boolean;
    voidedAt?: boolean;
    voidReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mileageRecord"]>;
export type MileageRecordSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    recordedAt?: boolean;
    km?: boolean;
    origin?: boolean;
    sourceId?: boolean;
    voidedAt?: boolean;
    voidReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mileageRecord"]>;
export type MileageRecordSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    recordedAt?: boolean;
    km?: boolean;
    origin?: boolean;
    sourceId?: boolean;
    voidedAt?: boolean;
    voidReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MileageRecordOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "recordedAt" | "km" | "origin" | "sourceId" | "voidedAt" | "voidReason" | "createdAt" | "updatedAt", ExtArgs["result"]["mileageRecord"]>;
export type MileageRecordInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
};
export type MileageRecordIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
};
export type MileageRecordIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
};
export type $MileageRecordPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MileageRecord";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        recordedAt: Date;
        km: number;
        origin: $Enums.MileageOrigin;
        sourceId: string | null;
        voidedAt: Date | null;
        voidReason: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["mileageRecord"]>;
    composites: {};
};
export type MileageRecordGetPayload<S extends boolean | null | undefined | MileageRecordDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload, S>;
export type MileageRecordCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MileageRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MileageRecordCountAggregateInputType | true;
};
export interface MileageRecordDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MileageRecord'];
        meta: {
            name: 'MileageRecord';
        };
    };
    findUnique<T extends MileageRecordFindUniqueArgs>(args: Prisma.SelectSubset<T, MileageRecordFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MileageRecordFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MileageRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MileageRecordFindFirstArgs>(args?: Prisma.SelectSubset<T, MileageRecordFindFirstArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MileageRecordFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MileageRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MileageRecordFindManyArgs>(args?: Prisma.SelectSubset<T, MileageRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MileageRecordCreateArgs>(args: Prisma.SelectSubset<T, MileageRecordCreateArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MileageRecordCreateManyArgs>(args?: Prisma.SelectSubset<T, MileageRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MileageRecordCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MileageRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MileageRecordDeleteArgs>(args: Prisma.SelectSubset<T, MileageRecordDeleteArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MileageRecordUpdateArgs>(args: Prisma.SelectSubset<T, MileageRecordUpdateArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MileageRecordDeleteManyArgs>(args?: Prisma.SelectSubset<T, MileageRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MileageRecordUpdateManyArgs>(args: Prisma.SelectSubset<T, MileageRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MileageRecordUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MileageRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MileageRecordUpsertArgs>(args: Prisma.SelectSubset<T, MileageRecordUpsertArgs<ExtArgs>>): Prisma.Prisma__MileageRecordClient<runtime.Types.Result.GetResult<Prisma.$MileageRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MileageRecordCountArgs>(args?: Prisma.Subset<T, MileageRecordCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MileageRecordCountAggregateOutputType> : number>;
    aggregate<T extends MileageRecordAggregateArgs>(args: Prisma.Subset<T, MileageRecordAggregateArgs>): Prisma.PrismaPromise<GetMileageRecordAggregateType<T>>;
    groupBy<T extends MileageRecordGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MileageRecordGroupByArgs['orderBy'];
    } : {
        orderBy?: MileageRecordGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MileageRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMileageRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MileageRecordFieldRefs;
}
export interface Prisma__MileageRecordClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MileageRecordFieldRefs {
    readonly id: Prisma.FieldRef<"MileageRecord", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"MileageRecord", 'String'>;
    readonly recordedAt: Prisma.FieldRef<"MileageRecord", 'DateTime'>;
    readonly km: Prisma.FieldRef<"MileageRecord", 'Int'>;
    readonly origin: Prisma.FieldRef<"MileageRecord", 'MileageOrigin'>;
    readonly sourceId: Prisma.FieldRef<"MileageRecord", 'String'>;
    readonly voidedAt: Prisma.FieldRef<"MileageRecord", 'DateTime'>;
    readonly voidReason: Prisma.FieldRef<"MileageRecord", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MileageRecord", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MileageRecord", 'DateTime'>;
}
export type MileageRecordFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    where: Prisma.MileageRecordWhereUniqueInput;
};
export type MileageRecordFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    where: Prisma.MileageRecordWhereUniqueInput;
};
export type MileageRecordFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MileageRecordFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MileageRecordFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MileageRecordCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MileageRecordCreateInput, Prisma.MileageRecordUncheckedCreateInput>;
};
export type MileageRecordCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MileageRecordCreateManyInput | Prisma.MileageRecordCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MileageRecordCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    data: Prisma.MileageRecordCreateManyInput | Prisma.MileageRecordCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MileageRecordIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MileageRecordUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MileageRecordUpdateInput, Prisma.MileageRecordUncheckedUpdateInput>;
    where: Prisma.MileageRecordWhereUniqueInput;
};
export type MileageRecordUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MileageRecordUpdateManyMutationInput, Prisma.MileageRecordUncheckedUpdateManyInput>;
    where?: Prisma.MileageRecordWhereInput;
    limit?: number;
};
export type MileageRecordUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MileageRecordUpdateManyMutationInput, Prisma.MileageRecordUncheckedUpdateManyInput>;
    where?: Prisma.MileageRecordWhereInput;
    limit?: number;
    include?: Prisma.MileageRecordIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MileageRecordUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    where: Prisma.MileageRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.MileageRecordCreateInput, Prisma.MileageRecordUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MileageRecordUpdateInput, Prisma.MileageRecordUncheckedUpdateInput>;
};
export type MileageRecordDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
    where: Prisma.MileageRecordWhereUniqueInput;
};
export type MileageRecordDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MileageRecordWhereInput;
    limit?: number;
};
export type MileageRecordDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MileageRecordSelect<ExtArgs> | null;
    omit?: Prisma.MileageRecordOmit<ExtArgs> | null;
    include?: Prisma.MileageRecordInclude<ExtArgs> | null;
};
