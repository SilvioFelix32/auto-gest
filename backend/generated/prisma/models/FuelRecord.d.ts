import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FuelRecordModel = runtime.Types.Result.DefaultSelection<Prisma.$FuelRecordPayload>;
export type AggregateFuelRecord = {
    _count: FuelRecordCountAggregateOutputType | null;
    _avg: FuelRecordAvgAggregateOutputType | null;
    _sum: FuelRecordSumAggregateOutputType | null;
    _min: FuelRecordMinAggregateOutputType | null;
    _max: FuelRecordMaxAggregateOutputType | null;
};
export type FuelRecordAvgAggregateOutputType = {
    odometerKm: number | null;
    liters: runtime.Decimal | null;
    totalCostCents: number | null;
};
export type FuelRecordSumAggregateOutputType = {
    odometerKm: number | null;
    liters: runtime.Decimal | null;
    totalCostCents: number | null;
};
export type FuelRecordMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    fueledAt: Date | null;
    odometerKm: number | null;
    liters: runtime.Decimal | null;
    totalCostCents: number | null;
    fuelType: string | null;
    isFullTank: boolean | null;
    station: string | null;
    expenseId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type FuelRecordMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    fueledAt: Date | null;
    odometerKm: number | null;
    liters: runtime.Decimal | null;
    totalCostCents: number | null;
    fuelType: string | null;
    isFullTank: boolean | null;
    station: string | null;
    expenseId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type FuelRecordCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    fueledAt: number;
    odometerKm: number;
    liters: number;
    totalCostCents: number;
    fuelType: number;
    isFullTank: number;
    station: number;
    expenseId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type FuelRecordAvgAggregateInputType = {
    odometerKm?: true;
    liters?: true;
    totalCostCents?: true;
};
export type FuelRecordSumAggregateInputType = {
    odometerKm?: true;
    liters?: true;
    totalCostCents?: true;
};
export type FuelRecordMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    fueledAt?: true;
    odometerKm?: true;
    liters?: true;
    totalCostCents?: true;
    fuelType?: true;
    isFullTank?: true;
    station?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type FuelRecordMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    fueledAt?: true;
    odometerKm?: true;
    liters?: true;
    totalCostCents?: true;
    fuelType?: true;
    isFullTank?: true;
    station?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type FuelRecordCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    fueledAt?: true;
    odometerKm?: true;
    liters?: true;
    totalCostCents?: true;
    fuelType?: true;
    isFullTank?: true;
    station?: true;
    expenseId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type FuelRecordAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FuelRecordWhereInput;
    orderBy?: Prisma.FuelRecordOrderByWithRelationInput | Prisma.FuelRecordOrderByWithRelationInput[];
    cursor?: Prisma.FuelRecordWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FuelRecordCountAggregateInputType;
    _avg?: FuelRecordAvgAggregateInputType;
    _sum?: FuelRecordSumAggregateInputType;
    _min?: FuelRecordMinAggregateInputType;
    _max?: FuelRecordMaxAggregateInputType;
};
export type GetFuelRecordAggregateType<T extends FuelRecordAggregateArgs> = {
    [P in keyof T & keyof AggregateFuelRecord]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFuelRecord[P]> : Prisma.GetScalarType<T[P], AggregateFuelRecord[P]>;
};
export type FuelRecordGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FuelRecordWhereInput;
    orderBy?: Prisma.FuelRecordOrderByWithAggregationInput | Prisma.FuelRecordOrderByWithAggregationInput[];
    by: Prisma.FuelRecordScalarFieldEnum[] | Prisma.FuelRecordScalarFieldEnum;
    having?: Prisma.FuelRecordScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FuelRecordCountAggregateInputType | true;
    _avg?: FuelRecordAvgAggregateInputType;
    _sum?: FuelRecordSumAggregateInputType;
    _min?: FuelRecordMinAggregateInputType;
    _max?: FuelRecordMaxAggregateInputType;
};
export type FuelRecordGroupByOutputType = {
    id: string;
    vehicleId: string;
    fueledAt: Date;
    odometerKm: number;
    liters: runtime.Decimal;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station: string | null;
    expenseId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: FuelRecordCountAggregateOutputType | null;
    _avg: FuelRecordAvgAggregateOutputType | null;
    _sum: FuelRecordSumAggregateOutputType | null;
    _min: FuelRecordMinAggregateOutputType | null;
    _max: FuelRecordMaxAggregateOutputType | null;
};
export type GetFuelRecordGroupByPayload<T extends FuelRecordGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FuelRecordGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FuelRecordGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FuelRecordGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FuelRecordGroupByOutputType[P]>;
}>>;
export type FuelRecordWhereInput = {
    AND?: Prisma.FuelRecordWhereInput | Prisma.FuelRecordWhereInput[];
    OR?: Prisma.FuelRecordWhereInput[];
    NOT?: Prisma.FuelRecordWhereInput | Prisma.FuelRecordWhereInput[];
    id?: Prisma.UuidFilter<"FuelRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"FuelRecord"> | string;
    fueledAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    odometerKm?: Prisma.IntFilter<"FuelRecord"> | number;
    liters?: Prisma.DecimalFilter<"FuelRecord"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFilter<"FuelRecord"> | number;
    fuelType?: Prisma.StringFilter<"FuelRecord"> | string;
    isFullTank?: Prisma.BoolFilter<"FuelRecord"> | boolean;
    station?: Prisma.StringNullableFilter<"FuelRecord"> | string | null;
    expenseId?: Prisma.UuidFilter<"FuelRecord"> | string;
    createdAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    expense?: Prisma.XOR<Prisma.ExpenseScalarRelationFilter, Prisma.ExpenseWhereInput>;
};
export type FuelRecordOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    fueledAt?: Prisma.SortOrder;
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
    fuelType?: Prisma.SortOrder;
    isFullTank?: Prisma.SortOrder;
    station?: Prisma.SortOrderInput | Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
    expense?: Prisma.ExpenseOrderByWithRelationInput;
};
export type FuelRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    expenseId?: string;
    AND?: Prisma.FuelRecordWhereInput | Prisma.FuelRecordWhereInput[];
    OR?: Prisma.FuelRecordWhereInput[];
    NOT?: Prisma.FuelRecordWhereInput | Prisma.FuelRecordWhereInput[];
    vehicleId?: Prisma.UuidFilter<"FuelRecord"> | string;
    fueledAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    odometerKm?: Prisma.IntFilter<"FuelRecord"> | number;
    liters?: Prisma.DecimalFilter<"FuelRecord"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFilter<"FuelRecord"> | number;
    fuelType?: Prisma.StringFilter<"FuelRecord"> | string;
    isFullTank?: Prisma.BoolFilter<"FuelRecord"> | boolean;
    station?: Prisma.StringNullableFilter<"FuelRecord"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    expense?: Prisma.XOR<Prisma.ExpenseScalarRelationFilter, Prisma.ExpenseWhereInput>;
}, "id" | "expenseId">;
export type FuelRecordOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    fueledAt?: Prisma.SortOrder;
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
    fuelType?: Prisma.SortOrder;
    isFullTank?: Prisma.SortOrder;
    station?: Prisma.SortOrderInput | Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.FuelRecordCountOrderByAggregateInput;
    _avg?: Prisma.FuelRecordAvgOrderByAggregateInput;
    _max?: Prisma.FuelRecordMaxOrderByAggregateInput;
    _min?: Prisma.FuelRecordMinOrderByAggregateInput;
    _sum?: Prisma.FuelRecordSumOrderByAggregateInput;
};
export type FuelRecordScalarWhereWithAggregatesInput = {
    AND?: Prisma.FuelRecordScalarWhereWithAggregatesInput | Prisma.FuelRecordScalarWhereWithAggregatesInput[];
    OR?: Prisma.FuelRecordScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FuelRecordScalarWhereWithAggregatesInput | Prisma.FuelRecordScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"FuelRecord"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"FuelRecord"> | string;
    fueledAt?: Prisma.DateTimeWithAggregatesFilter<"FuelRecord"> | Date | string;
    odometerKm?: Prisma.IntWithAggregatesFilter<"FuelRecord"> | number;
    liters?: Prisma.DecimalWithAggregatesFilter<"FuelRecord"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntWithAggregatesFilter<"FuelRecord"> | number;
    fuelType?: Prisma.StringWithAggregatesFilter<"FuelRecord"> | string;
    isFullTank?: Prisma.BoolWithAggregatesFilter<"FuelRecord"> | boolean;
    station?: Prisma.StringNullableWithAggregatesFilter<"FuelRecord"> | string | null;
    expenseId?: Prisma.UuidWithAggregatesFilter<"FuelRecord"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"FuelRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"FuelRecord"> | Date | string;
};
export type FuelRecordCreateInput = {
    id?: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutFuelRecordsInput;
    expense: Prisma.ExpenseCreateNestedOneWithoutFuelRecordInput;
};
export type FuelRecordUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    expenseId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type FuelRecordUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput;
    expense?: Prisma.ExpenseUpdateOneRequiredWithoutFuelRecordNestedInput;
};
export type FuelRecordUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordCreateManyInput = {
    id?: string;
    vehicleId: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    expenseId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type FuelRecordUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordListRelationFilter = {
    every?: Prisma.FuelRecordWhereInput;
    some?: Prisma.FuelRecordWhereInput;
    none?: Prisma.FuelRecordWhereInput;
};
export type FuelRecordOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FuelRecordNullableScalarRelationFilter = {
    is?: Prisma.FuelRecordWhereInput | null;
    isNot?: Prisma.FuelRecordWhereInput | null;
};
export type FuelRecordCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    fueledAt?: Prisma.SortOrder;
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
    fuelType?: Prisma.SortOrder;
    isFullTank?: Prisma.SortOrder;
    station?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type FuelRecordAvgOrderByAggregateInput = {
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
};
export type FuelRecordMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    fueledAt?: Prisma.SortOrder;
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
    fuelType?: Prisma.SortOrder;
    isFullTank?: Prisma.SortOrder;
    station?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type FuelRecordMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    fueledAt?: Prisma.SortOrder;
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
    fuelType?: Prisma.SortOrder;
    isFullTank?: Prisma.SortOrder;
    station?: Prisma.SortOrder;
    expenseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type FuelRecordSumOrderByAggregateInput = {
    odometerKm?: Prisma.SortOrder;
    liters?: Prisma.SortOrder;
    totalCostCents?: Prisma.SortOrder;
};
export type FuelRecordCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput> | Prisma.FuelRecordCreateWithoutVehicleInput[] | Prisma.FuelRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutVehicleInput | Prisma.FuelRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.FuelRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
};
export type FuelRecordUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput> | Prisma.FuelRecordCreateWithoutVehicleInput[] | Prisma.FuelRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutVehicleInput | Prisma.FuelRecordCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.FuelRecordCreateManyVehicleInputEnvelope;
    connect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
};
export type FuelRecordUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput> | Prisma.FuelRecordCreateWithoutVehicleInput[] | Prisma.FuelRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutVehicleInput | Prisma.FuelRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.FuelRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.FuelRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.FuelRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    disconnect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    delete?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    connect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    update?: Prisma.FuelRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.FuelRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.FuelRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.FuelRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.FuelRecordScalarWhereInput | Prisma.FuelRecordScalarWhereInput[];
};
export type FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput> | Prisma.FuelRecordCreateWithoutVehicleInput[] | Prisma.FuelRecordUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutVehicleInput | Prisma.FuelRecordCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.FuelRecordUpsertWithWhereUniqueWithoutVehicleInput | Prisma.FuelRecordUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.FuelRecordCreateManyVehicleInputEnvelope;
    set?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    disconnect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    delete?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    connect?: Prisma.FuelRecordWhereUniqueInput | Prisma.FuelRecordWhereUniqueInput[];
    update?: Prisma.FuelRecordUpdateWithWhereUniqueWithoutVehicleInput | Prisma.FuelRecordUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.FuelRecordUpdateManyWithWhereWithoutVehicleInput | Prisma.FuelRecordUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.FuelRecordScalarWhereInput | Prisma.FuelRecordScalarWhereInput[];
};
export type FuelRecordCreateNestedOneWithoutExpenseInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutExpenseInput;
    connect?: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordUncheckedCreateNestedOneWithoutExpenseInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutExpenseInput;
    connect?: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordUpdateOneWithoutExpenseNestedInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutExpenseInput;
    upsert?: Prisma.FuelRecordUpsertWithoutExpenseInput;
    disconnect?: Prisma.FuelRecordWhereInput | boolean;
    delete?: Prisma.FuelRecordWhereInput | boolean;
    connect?: Prisma.FuelRecordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FuelRecordUpdateToOneWithWhereWithoutExpenseInput, Prisma.FuelRecordUpdateWithoutExpenseInput>, Prisma.FuelRecordUncheckedUpdateWithoutExpenseInput>;
};
export type FuelRecordUncheckedUpdateOneWithoutExpenseNestedInput = {
    create?: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
    connectOrCreate?: Prisma.FuelRecordCreateOrConnectWithoutExpenseInput;
    upsert?: Prisma.FuelRecordUpsertWithoutExpenseInput;
    disconnect?: Prisma.FuelRecordWhereInput | boolean;
    delete?: Prisma.FuelRecordWhereInput | boolean;
    connect?: Prisma.FuelRecordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FuelRecordUpdateToOneWithWhereWithoutExpenseInput, Prisma.FuelRecordUpdateWithoutExpenseInput>, Prisma.FuelRecordUncheckedUpdateWithoutExpenseInput>;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FuelRecordCreateWithoutVehicleInput = {
    id?: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    expense: Prisma.ExpenseCreateNestedOneWithoutFuelRecordInput;
};
export type FuelRecordUncheckedCreateWithoutVehicleInput = {
    id?: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    expenseId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type FuelRecordCreateOrConnectWithoutVehicleInput = {
    where: Prisma.FuelRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput>;
};
export type FuelRecordCreateManyVehicleInputEnvelope = {
    data: Prisma.FuelRecordCreateManyVehicleInput | Prisma.FuelRecordCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type FuelRecordUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.FuelRecordWhereUniqueInput;
    update: Prisma.XOR<Prisma.FuelRecordUpdateWithoutVehicleInput, Prisma.FuelRecordUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.FuelRecordCreateWithoutVehicleInput, Prisma.FuelRecordUncheckedCreateWithoutVehicleInput>;
};
export type FuelRecordUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.FuelRecordWhereUniqueInput;
    data: Prisma.XOR<Prisma.FuelRecordUpdateWithoutVehicleInput, Prisma.FuelRecordUncheckedUpdateWithoutVehicleInput>;
};
export type FuelRecordUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.FuelRecordScalarWhereInput;
    data: Prisma.XOR<Prisma.FuelRecordUpdateManyMutationInput, Prisma.FuelRecordUncheckedUpdateManyWithoutVehicleInput>;
};
export type FuelRecordScalarWhereInput = {
    AND?: Prisma.FuelRecordScalarWhereInput | Prisma.FuelRecordScalarWhereInput[];
    OR?: Prisma.FuelRecordScalarWhereInput[];
    NOT?: Prisma.FuelRecordScalarWhereInput | Prisma.FuelRecordScalarWhereInput[];
    id?: Prisma.UuidFilter<"FuelRecord"> | string;
    vehicleId?: Prisma.UuidFilter<"FuelRecord"> | string;
    fueledAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    odometerKm?: Prisma.IntFilter<"FuelRecord"> | number;
    liters?: Prisma.DecimalFilter<"FuelRecord"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFilter<"FuelRecord"> | number;
    fuelType?: Prisma.StringFilter<"FuelRecord"> | string;
    isFullTank?: Prisma.BoolFilter<"FuelRecord"> | boolean;
    station?: Prisma.StringNullableFilter<"FuelRecord"> | string | null;
    expenseId?: Prisma.UuidFilter<"FuelRecord"> | string;
    createdAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"FuelRecord"> | Date | string;
};
export type FuelRecordCreateWithoutExpenseInput = {
    id?: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutFuelRecordsInput;
};
export type FuelRecordUncheckedCreateWithoutExpenseInput = {
    id?: string;
    vehicleId: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type FuelRecordCreateOrConnectWithoutExpenseInput = {
    where: Prisma.FuelRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
};
export type FuelRecordUpsertWithoutExpenseInput = {
    update: Prisma.XOR<Prisma.FuelRecordUpdateWithoutExpenseInput, Prisma.FuelRecordUncheckedUpdateWithoutExpenseInput>;
    create: Prisma.XOR<Prisma.FuelRecordCreateWithoutExpenseInput, Prisma.FuelRecordUncheckedCreateWithoutExpenseInput>;
    where?: Prisma.FuelRecordWhereInput;
};
export type FuelRecordUpdateToOneWithWhereWithoutExpenseInput = {
    where?: Prisma.FuelRecordWhereInput;
    data: Prisma.XOR<Prisma.FuelRecordUpdateWithoutExpenseInput, Prisma.FuelRecordUncheckedUpdateWithoutExpenseInput>;
};
export type FuelRecordUpdateWithoutExpenseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput;
};
export type FuelRecordUncheckedUpdateWithoutExpenseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordCreateManyVehicleInput = {
    id?: string;
    fueledAt: Date | string;
    odometerKm: number;
    liters: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents: number;
    fuelType: string;
    isFullTank: boolean;
    station?: string | null;
    expenseId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type FuelRecordUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expense?: Prisma.ExpenseUpdateOneRequiredWithoutFuelRecordNestedInput;
};
export type FuelRecordUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fueledAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    odometerKm?: Prisma.IntFieldUpdateOperationsInput | number;
    liters?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalCostCents?: Prisma.IntFieldUpdateOperationsInput | number;
    fuelType?: Prisma.StringFieldUpdateOperationsInput | string;
    isFullTank?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    station?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expenseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FuelRecordSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    fueledAt?: boolean;
    odometerKm?: boolean;
    liters?: boolean;
    totalCostCents?: boolean;
    fuelType?: boolean;
    isFullTank?: boolean;
    station?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fuelRecord"]>;
export type FuelRecordSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    fueledAt?: boolean;
    odometerKm?: boolean;
    liters?: boolean;
    totalCostCents?: boolean;
    fuelType?: boolean;
    isFullTank?: boolean;
    station?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fuelRecord"]>;
export type FuelRecordSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    fueledAt?: boolean;
    odometerKm?: boolean;
    liters?: boolean;
    totalCostCents?: boolean;
    fuelType?: boolean;
    isFullTank?: boolean;
    station?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fuelRecord"]>;
export type FuelRecordSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    fueledAt?: boolean;
    odometerKm?: boolean;
    liters?: boolean;
    totalCostCents?: boolean;
    fuelType?: boolean;
    isFullTank?: boolean;
    station?: boolean;
    expenseId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type FuelRecordOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "fueledAt" | "odometerKm" | "liters" | "totalCostCents" | "fuelType" | "isFullTank" | "station" | "expenseId" | "createdAt" | "updatedAt", ExtArgs["result"]["fuelRecord"]>;
export type FuelRecordInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
};
export type FuelRecordIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
};
export type FuelRecordIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    expense?: boolean | Prisma.ExpenseDefaultArgs<ExtArgs>;
};
export type $FuelRecordPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FuelRecord";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
        expense: Prisma.$ExpensePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        fueledAt: Date;
        odometerKm: number;
        liters: runtime.Decimal;
        totalCostCents: number;
        fuelType: string;
        isFullTank: boolean;
        station: string | null;
        expenseId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["fuelRecord"]>;
    composites: {};
};
export type FuelRecordGetPayload<S extends boolean | null | undefined | FuelRecordDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload, S>;
export type FuelRecordCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FuelRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FuelRecordCountAggregateInputType | true;
};
export interface FuelRecordDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FuelRecord'];
        meta: {
            name: 'FuelRecord';
        };
    };
    findUnique<T extends FuelRecordFindUniqueArgs>(args: Prisma.SelectSubset<T, FuelRecordFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FuelRecordFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FuelRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FuelRecordFindFirstArgs>(args?: Prisma.SelectSubset<T, FuelRecordFindFirstArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FuelRecordFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FuelRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FuelRecordFindManyArgs>(args?: Prisma.SelectSubset<T, FuelRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FuelRecordCreateArgs>(args: Prisma.SelectSubset<T, FuelRecordCreateArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FuelRecordCreateManyArgs>(args?: Prisma.SelectSubset<T, FuelRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FuelRecordCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FuelRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FuelRecordDeleteArgs>(args: Prisma.SelectSubset<T, FuelRecordDeleteArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FuelRecordUpdateArgs>(args: Prisma.SelectSubset<T, FuelRecordUpdateArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FuelRecordDeleteManyArgs>(args?: Prisma.SelectSubset<T, FuelRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FuelRecordUpdateManyArgs>(args: Prisma.SelectSubset<T, FuelRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FuelRecordUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FuelRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FuelRecordUpsertArgs>(args: Prisma.SelectSubset<T, FuelRecordUpsertArgs<ExtArgs>>): Prisma.Prisma__FuelRecordClient<runtime.Types.Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FuelRecordCountArgs>(args?: Prisma.Subset<T, FuelRecordCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FuelRecordCountAggregateOutputType> : number>;
    aggregate<T extends FuelRecordAggregateArgs>(args: Prisma.Subset<T, FuelRecordAggregateArgs>): Prisma.PrismaPromise<GetFuelRecordAggregateType<T>>;
    groupBy<T extends FuelRecordGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FuelRecordGroupByArgs['orderBy'];
    } : {
        orderBy?: FuelRecordGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FuelRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFuelRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FuelRecordFieldRefs;
}
export interface Prisma__FuelRecordClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    expense<T extends Prisma.ExpenseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExpenseDefaultArgs<ExtArgs>>): Prisma.Prisma__ExpenseClient<runtime.Types.Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FuelRecordFieldRefs {
    readonly id: Prisma.FieldRef<"FuelRecord", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"FuelRecord", 'String'>;
    readonly fueledAt: Prisma.FieldRef<"FuelRecord", 'DateTime'>;
    readonly odometerKm: Prisma.FieldRef<"FuelRecord", 'Int'>;
    readonly liters: Prisma.FieldRef<"FuelRecord", 'Decimal'>;
    readonly totalCostCents: Prisma.FieldRef<"FuelRecord", 'Int'>;
    readonly fuelType: Prisma.FieldRef<"FuelRecord", 'String'>;
    readonly isFullTank: Prisma.FieldRef<"FuelRecord", 'Boolean'>;
    readonly station: Prisma.FieldRef<"FuelRecord", 'String'>;
    readonly expenseId: Prisma.FieldRef<"FuelRecord", 'String'>;
    readonly createdAt: Prisma.FieldRef<"FuelRecord", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"FuelRecord", 'DateTime'>;
}
export type FuelRecordFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FuelRecordFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FuelRecordFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FuelRecordCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FuelRecordCreateInput, Prisma.FuelRecordUncheckedCreateInput>;
};
export type FuelRecordCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FuelRecordCreateManyInput | Prisma.FuelRecordCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FuelRecordCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    data: Prisma.FuelRecordCreateManyInput | Prisma.FuelRecordCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FuelRecordIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FuelRecordUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FuelRecordUpdateInput, Prisma.FuelRecordUncheckedUpdateInput>;
    where: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FuelRecordUpdateManyMutationInput, Prisma.FuelRecordUncheckedUpdateManyInput>;
    where?: Prisma.FuelRecordWhereInput;
    limit?: number;
};
export type FuelRecordUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FuelRecordUpdateManyMutationInput, Prisma.FuelRecordUncheckedUpdateManyInput>;
    where?: Prisma.FuelRecordWhereInput;
    limit?: number;
    include?: Prisma.FuelRecordIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FuelRecordUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where: Prisma.FuelRecordWhereUniqueInput;
    create: Prisma.XOR<Prisma.FuelRecordCreateInput, Prisma.FuelRecordUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FuelRecordUpdateInput, Prisma.FuelRecordUncheckedUpdateInput>;
};
export type FuelRecordDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
    where: Prisma.FuelRecordWhereUniqueInput;
};
export type FuelRecordDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FuelRecordWhereInput;
    limit?: number;
};
export type FuelRecordDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FuelRecordSelect<ExtArgs> | null;
    omit?: Prisma.FuelRecordOmit<ExtArgs> | null;
    include?: Prisma.FuelRecordInclude<ExtArgs> | null;
};
