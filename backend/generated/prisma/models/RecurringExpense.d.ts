import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RecurringExpenseModel = runtime.Types.Result.DefaultSelection<Prisma.$RecurringExpensePayload>;
export type AggregateRecurringExpense = {
    _count: RecurringExpenseCountAggregateOutputType | null;
    _avg: RecurringExpenseAvgAggregateOutputType | null;
    _sum: RecurringExpenseSumAggregateOutputType | null;
    _min: RecurringExpenseMinAggregateOutputType | null;
    _max: RecurringExpenseMaxAggregateOutputType | null;
};
export type RecurringExpenseAvgAggregateOutputType = {
    amountCents: number | null;
    dueDay: number | null;
};
export type RecurringExpenseSumAggregateOutputType = {
    amountCents: number | null;
    dueDay: number | null;
};
export type RecurringExpenseMinAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    categoryId: string | null;
    name: string | null;
    amountCents: number | null;
    cadence: $Enums.RecurringCadence | null;
    dueDay: number | null;
    startDate: Date | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type RecurringExpenseMaxAggregateOutputType = {
    id: string | null;
    vehicleId: string | null;
    categoryId: string | null;
    name: string | null;
    amountCents: number | null;
    cadence: $Enums.RecurringCadence | null;
    dueDay: number | null;
    startDate: Date | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type RecurringExpenseCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    categoryId: number;
    name: number;
    amountCents: number;
    cadence: number;
    dueDay: number;
    startDate: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type RecurringExpenseAvgAggregateInputType = {
    amountCents?: true;
    dueDay?: true;
};
export type RecurringExpenseSumAggregateInputType = {
    amountCents?: true;
    dueDay?: true;
};
export type RecurringExpenseMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    name?: true;
    amountCents?: true;
    cadence?: true;
    dueDay?: true;
    startDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type RecurringExpenseMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    name?: true;
    amountCents?: true;
    cadence?: true;
    dueDay?: true;
    startDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type RecurringExpenseCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    categoryId?: true;
    name?: true;
    amountCents?: true;
    cadence?: true;
    dueDay?: true;
    startDate?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type RecurringExpenseAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecurringExpenseWhereInput;
    orderBy?: Prisma.RecurringExpenseOrderByWithRelationInput | Prisma.RecurringExpenseOrderByWithRelationInput[];
    cursor?: Prisma.RecurringExpenseWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RecurringExpenseCountAggregateInputType;
    _avg?: RecurringExpenseAvgAggregateInputType;
    _sum?: RecurringExpenseSumAggregateInputType;
    _min?: RecurringExpenseMinAggregateInputType;
    _max?: RecurringExpenseMaxAggregateInputType;
};
export type GetRecurringExpenseAggregateType<T extends RecurringExpenseAggregateArgs> = {
    [P in keyof T & keyof AggregateRecurringExpense]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRecurringExpense[P]> : Prisma.GetScalarType<T[P], AggregateRecurringExpense[P]>;
};
export type RecurringExpenseGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecurringExpenseWhereInput;
    orderBy?: Prisma.RecurringExpenseOrderByWithAggregationInput | Prisma.RecurringExpenseOrderByWithAggregationInput[];
    by: Prisma.RecurringExpenseScalarFieldEnum[] | Prisma.RecurringExpenseScalarFieldEnum;
    having?: Prisma.RecurringExpenseScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RecurringExpenseCountAggregateInputType | true;
    _avg?: RecurringExpenseAvgAggregateInputType;
    _sum?: RecurringExpenseSumAggregateInputType;
    _min?: RecurringExpenseMinAggregateInputType;
    _max?: RecurringExpenseMaxAggregateInputType;
};
export type RecurringExpenseGroupByOutputType = {
    id: string;
    vehicleId: string;
    categoryId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: RecurringExpenseCountAggregateOutputType | null;
    _avg: RecurringExpenseAvgAggregateOutputType | null;
    _sum: RecurringExpenseSumAggregateOutputType | null;
    _min: RecurringExpenseMinAggregateOutputType | null;
    _max: RecurringExpenseMaxAggregateOutputType | null;
};
export type GetRecurringExpenseGroupByPayload<T extends RecurringExpenseGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RecurringExpenseGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RecurringExpenseGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RecurringExpenseGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RecurringExpenseGroupByOutputType[P]>;
}>>;
export type RecurringExpenseWhereInput = {
    AND?: Prisma.RecurringExpenseWhereInput | Prisma.RecurringExpenseWhereInput[];
    OR?: Prisma.RecurringExpenseWhereInput[];
    NOT?: Prisma.RecurringExpenseWhereInput | Prisma.RecurringExpenseWhereInput[];
    id?: Prisma.UuidFilter<"RecurringExpense"> | string;
    vehicleId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    categoryId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    name?: Prisma.StringFilter<"RecurringExpense"> | string;
    amountCents?: Prisma.IntFilter<"RecurringExpense"> | number;
    cadence?: Prisma.EnumRecurringCadenceFilter<"RecurringExpense"> | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFilter<"RecurringExpense"> | number;
    startDate?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    isActive?: Prisma.BoolFilter<"RecurringExpense"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    category?: Prisma.XOR<Prisma.ExpenseCategoryScalarRelationFilter, Prisma.ExpenseCategoryWhereInput>;
};
export type RecurringExpenseOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    cadence?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vehicle?: Prisma.VehicleOrderByWithRelationInput;
    category?: Prisma.ExpenseCategoryOrderByWithRelationInput;
};
export type RecurringExpenseWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RecurringExpenseWhereInput | Prisma.RecurringExpenseWhereInput[];
    OR?: Prisma.RecurringExpenseWhereInput[];
    NOT?: Prisma.RecurringExpenseWhereInput | Prisma.RecurringExpenseWhereInput[];
    vehicleId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    categoryId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    name?: Prisma.StringFilter<"RecurringExpense"> | string;
    amountCents?: Prisma.IntFilter<"RecurringExpense"> | number;
    cadence?: Prisma.EnumRecurringCadenceFilter<"RecurringExpense"> | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFilter<"RecurringExpense"> | number;
    startDate?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    isActive?: Prisma.BoolFilter<"RecurringExpense"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    vehicle?: Prisma.XOR<Prisma.VehicleScalarRelationFilter, Prisma.VehicleWhereInput>;
    category?: Prisma.XOR<Prisma.ExpenseCategoryScalarRelationFilter, Prisma.ExpenseCategoryWhereInput>;
}, "id">;
export type RecurringExpenseOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    cadence?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.RecurringExpenseCountOrderByAggregateInput;
    _avg?: Prisma.RecurringExpenseAvgOrderByAggregateInput;
    _max?: Prisma.RecurringExpenseMaxOrderByAggregateInput;
    _min?: Prisma.RecurringExpenseMinOrderByAggregateInput;
    _sum?: Prisma.RecurringExpenseSumOrderByAggregateInput;
};
export type RecurringExpenseScalarWhereWithAggregatesInput = {
    AND?: Prisma.RecurringExpenseScalarWhereWithAggregatesInput | Prisma.RecurringExpenseScalarWhereWithAggregatesInput[];
    OR?: Prisma.RecurringExpenseScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RecurringExpenseScalarWhereWithAggregatesInput | Prisma.RecurringExpenseScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"RecurringExpense"> | string;
    vehicleId?: Prisma.UuidWithAggregatesFilter<"RecurringExpense"> | string;
    categoryId?: Prisma.UuidWithAggregatesFilter<"RecurringExpense"> | string;
    name?: Prisma.StringWithAggregatesFilter<"RecurringExpense"> | string;
    amountCents?: Prisma.IntWithAggregatesFilter<"RecurringExpense"> | number;
    cadence?: Prisma.EnumRecurringCadenceWithAggregatesFilter<"RecurringExpense"> | $Enums.RecurringCadence;
    dueDay?: Prisma.IntWithAggregatesFilter<"RecurringExpense"> | number;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"RecurringExpense"> | Date | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"RecurringExpense"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"RecurringExpense"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"RecurringExpense"> | Date | string;
};
export type RecurringExpenseCreateInput = {
    id?: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutRecurringExpensesInput;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutRecurringExpensesInput;
};
export type RecurringExpenseUncheckedCreateInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutRecurringExpensesNestedInput;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutRecurringExpensesNestedInput;
};
export type RecurringExpenseUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseCreateManyInput = {
    id?: string;
    vehicleId: string;
    categoryId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseListRelationFilter = {
    every?: Prisma.RecurringExpenseWhereInput;
    some?: Prisma.RecurringExpenseWhereInput;
    none?: Prisma.RecurringExpenseWhereInput;
};
export type RecurringExpenseOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RecurringExpenseCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    cadence?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RecurringExpenseAvgOrderByAggregateInput = {
    amountCents?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
};
export type RecurringExpenseMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    cadence?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RecurringExpenseMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amountCents?: Prisma.SortOrder;
    cadence?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RecurringExpenseSumOrderByAggregateInput = {
    amountCents?: Prisma.SortOrder;
    dueDay?: Prisma.SortOrder;
};
export type RecurringExpenseCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput> | Prisma.RecurringExpenseCreateWithoutVehicleInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput | Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.RecurringExpenseCreateManyVehicleInputEnvelope;
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
};
export type RecurringExpenseUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput> | Prisma.RecurringExpenseCreateWithoutVehicleInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput | Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput[];
    createMany?: Prisma.RecurringExpenseCreateManyVehicleInputEnvelope;
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
};
export type RecurringExpenseUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput> | Prisma.RecurringExpenseCreateWithoutVehicleInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput | Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutVehicleInput | Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.RecurringExpenseCreateManyVehicleInputEnvelope;
    set?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    disconnect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    delete?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    update?: Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutVehicleInput | Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.RecurringExpenseUpdateManyWithWhereWithoutVehicleInput | Prisma.RecurringExpenseUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
};
export type RecurringExpenseUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput> | Prisma.RecurringExpenseCreateWithoutVehicleInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput | Prisma.RecurringExpenseCreateOrConnectWithoutVehicleInput[];
    upsert?: Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutVehicleInput | Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutVehicleInput[];
    createMany?: Prisma.RecurringExpenseCreateManyVehicleInputEnvelope;
    set?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    disconnect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    delete?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    update?: Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutVehicleInput | Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutVehicleInput[];
    updateMany?: Prisma.RecurringExpenseUpdateManyWithWhereWithoutVehicleInput | Prisma.RecurringExpenseUpdateManyWithWhereWithoutVehicleInput[];
    deleteMany?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
};
export type RecurringExpenseCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput> | Prisma.RecurringExpenseCreateWithoutCategoryInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput | Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.RecurringExpenseCreateManyCategoryInputEnvelope;
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
};
export type RecurringExpenseUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput> | Prisma.RecurringExpenseCreateWithoutCategoryInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput | Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.RecurringExpenseCreateManyCategoryInputEnvelope;
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
};
export type RecurringExpenseUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput> | Prisma.RecurringExpenseCreateWithoutCategoryInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput | Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutCategoryInput | Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.RecurringExpenseCreateManyCategoryInputEnvelope;
    set?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    disconnect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    delete?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    update?: Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutCategoryInput | Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.RecurringExpenseUpdateManyWithWhereWithoutCategoryInput | Prisma.RecurringExpenseUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
};
export type RecurringExpenseUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput> | Prisma.RecurringExpenseCreateWithoutCategoryInput[] | Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput | Prisma.RecurringExpenseCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutCategoryInput | Prisma.RecurringExpenseUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.RecurringExpenseCreateManyCategoryInputEnvelope;
    set?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    disconnect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    delete?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    connect?: Prisma.RecurringExpenseWhereUniqueInput | Prisma.RecurringExpenseWhereUniqueInput[];
    update?: Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutCategoryInput | Prisma.RecurringExpenseUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.RecurringExpenseUpdateManyWithWhereWithoutCategoryInput | Prisma.RecurringExpenseUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
};
export type EnumRecurringCadenceFieldUpdateOperationsInput = {
    set?: $Enums.RecurringCadence;
};
export type RecurringExpenseCreateWithoutVehicleInput = {
    id?: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    category: Prisma.ExpenseCategoryCreateNestedOneWithoutRecurringExpensesInput;
};
export type RecurringExpenseUncheckedCreateWithoutVehicleInput = {
    id?: string;
    categoryId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseCreateOrConnectWithoutVehicleInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput>;
};
export type RecurringExpenseCreateManyVehicleInputEnvelope = {
    data: Prisma.RecurringExpenseCreateManyVehicleInput | Prisma.RecurringExpenseCreateManyVehicleInput[];
    skipDuplicates?: boolean;
};
export type RecurringExpenseUpsertWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecurringExpenseUpdateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedUpdateWithoutVehicleInput>;
    create: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedCreateWithoutVehicleInput>;
};
export type RecurringExpenseUpdateWithWhereUniqueWithoutVehicleInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateWithoutVehicleInput, Prisma.RecurringExpenseUncheckedUpdateWithoutVehicleInput>;
};
export type RecurringExpenseUpdateManyWithWhereWithoutVehicleInput = {
    where: Prisma.RecurringExpenseScalarWhereInput;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateManyMutationInput, Prisma.RecurringExpenseUncheckedUpdateManyWithoutVehicleInput>;
};
export type RecurringExpenseScalarWhereInput = {
    AND?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
    OR?: Prisma.RecurringExpenseScalarWhereInput[];
    NOT?: Prisma.RecurringExpenseScalarWhereInput | Prisma.RecurringExpenseScalarWhereInput[];
    id?: Prisma.UuidFilter<"RecurringExpense"> | string;
    vehicleId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    categoryId?: Prisma.UuidFilter<"RecurringExpense"> | string;
    name?: Prisma.StringFilter<"RecurringExpense"> | string;
    amountCents?: Prisma.IntFilter<"RecurringExpense"> | number;
    cadence?: Prisma.EnumRecurringCadenceFilter<"RecurringExpense"> | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFilter<"RecurringExpense"> | number;
    startDate?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    isActive?: Prisma.BoolFilter<"RecurringExpense"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"RecurringExpense"> | Date | string;
};
export type RecurringExpenseCreateWithoutCategoryInput = {
    id?: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vehicle: Prisma.VehicleCreateNestedOneWithoutRecurringExpensesInput;
};
export type RecurringExpenseUncheckedCreateWithoutCategoryInput = {
    id?: string;
    vehicleId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseCreateOrConnectWithoutCategoryInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput>;
};
export type RecurringExpenseCreateManyCategoryInputEnvelope = {
    data: Prisma.RecurringExpenseCreateManyCategoryInput | Prisma.RecurringExpenseCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type RecurringExpenseUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    update: Prisma.XOR<Prisma.RecurringExpenseUpdateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.RecurringExpenseCreateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedCreateWithoutCategoryInput>;
};
export type RecurringExpenseUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.RecurringExpenseWhereUniqueInput;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateWithoutCategoryInput, Prisma.RecurringExpenseUncheckedUpdateWithoutCategoryInput>;
};
export type RecurringExpenseUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.RecurringExpenseScalarWhereInput;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateManyMutationInput, Prisma.RecurringExpenseUncheckedUpdateManyWithoutCategoryInput>;
};
export type RecurringExpenseCreateManyVehicleInput = {
    id?: string;
    categoryId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    category?: Prisma.ExpenseCategoryUpdateOneRequiredWithoutRecurringExpensesNestedInput;
};
export type RecurringExpenseUncheckedUpdateWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseUncheckedUpdateManyWithoutVehicleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseCreateManyCategoryInput = {
    id?: string;
    vehicleId: string;
    name: string;
    amountCents: number;
    cadence: $Enums.RecurringCadence;
    dueDay: number;
    startDate: Date | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type RecurringExpenseUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vehicle?: Prisma.VehicleUpdateOneRequiredWithoutRecurringExpensesNestedInput;
};
export type RecurringExpenseUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amountCents?: Prisma.IntFieldUpdateOperationsInput | number;
    cadence?: Prisma.EnumRecurringCadenceFieldUpdateOperationsInput | $Enums.RecurringCadence;
    dueDay?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RecurringExpenseSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    name?: boolean;
    amountCents?: boolean;
    cadence?: boolean;
    dueDay?: boolean;
    startDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["recurringExpense"]>;
export type RecurringExpenseSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    name?: boolean;
    amountCents?: boolean;
    cadence?: boolean;
    dueDay?: boolean;
    startDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["recurringExpense"]>;
export type RecurringExpenseSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    name?: boolean;
    amountCents?: boolean;
    cadence?: boolean;
    dueDay?: boolean;
    startDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["recurringExpense"]>;
export type RecurringExpenseSelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    categoryId?: boolean;
    name?: boolean;
    amountCents?: boolean;
    cadence?: boolean;
    dueDay?: boolean;
    startDate?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type RecurringExpenseOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "categoryId" | "name" | "amountCents" | "cadence" | "dueDay" | "startDate" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["recurringExpense"]>;
export type RecurringExpenseInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
};
export type RecurringExpenseIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
};
export type RecurringExpenseIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vehicle?: boolean | Prisma.VehicleDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.ExpenseCategoryDefaultArgs<ExtArgs>;
};
export type $RecurringExpensePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RecurringExpense";
    objects: {
        vehicle: Prisma.$VehiclePayload<ExtArgs>;
        category: Prisma.$ExpenseCategoryPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        vehicleId: string;
        categoryId: string;
        name: string;
        amountCents: number;
        cadence: $Enums.RecurringCadence;
        dueDay: number;
        startDate: Date;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["recurringExpense"]>;
    composites: {};
};
export type RecurringExpenseGetPayload<S extends boolean | null | undefined | RecurringExpenseDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload, S>;
export type RecurringExpenseCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RecurringExpenseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RecurringExpenseCountAggregateInputType | true;
};
export interface RecurringExpenseDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RecurringExpense'];
        meta: {
            name: 'RecurringExpense';
        };
    };
    findUnique<T extends RecurringExpenseFindUniqueArgs>(args: Prisma.SelectSubset<T, RecurringExpenseFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RecurringExpenseFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RecurringExpenseFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RecurringExpenseFindFirstArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseFindFirstArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RecurringExpenseFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RecurringExpenseFindManyArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RecurringExpenseCreateArgs>(args: Prisma.SelectSubset<T, RecurringExpenseCreateArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RecurringExpenseCreateManyArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RecurringExpenseCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RecurringExpenseDeleteArgs>(args: Prisma.SelectSubset<T, RecurringExpenseDeleteArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RecurringExpenseUpdateArgs>(args: Prisma.SelectSubset<T, RecurringExpenseUpdateArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RecurringExpenseDeleteManyArgs>(args?: Prisma.SelectSubset<T, RecurringExpenseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RecurringExpenseUpdateManyArgs>(args: Prisma.SelectSubset<T, RecurringExpenseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RecurringExpenseUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RecurringExpenseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RecurringExpenseUpsertArgs>(args: Prisma.SelectSubset<T, RecurringExpenseUpsertArgs<ExtArgs>>): Prisma.Prisma__RecurringExpenseClient<runtime.Types.Result.GetResult<Prisma.$RecurringExpensePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RecurringExpenseCountArgs>(args?: Prisma.Subset<T, RecurringExpenseCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RecurringExpenseCountAggregateOutputType> : number>;
    aggregate<T extends RecurringExpenseAggregateArgs>(args: Prisma.Subset<T, RecurringExpenseAggregateArgs>): Prisma.PrismaPromise<GetRecurringExpenseAggregateType<T>>;
    groupBy<T extends RecurringExpenseGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RecurringExpenseGroupByArgs['orderBy'];
    } : {
        orderBy?: RecurringExpenseGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RecurringExpenseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecurringExpenseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RecurringExpenseFieldRefs;
}
export interface Prisma__RecurringExpenseClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vehicle<T extends Prisma.VehicleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VehicleDefaultArgs<ExtArgs>>): Prisma.Prisma__VehicleClient<runtime.Types.Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    category<T extends Prisma.ExpenseCategoryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExpenseCategoryDefaultArgs<ExtArgs>>): Prisma.Prisma__ExpenseCategoryClient<runtime.Types.Result.GetResult<Prisma.$ExpenseCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RecurringExpenseFieldRefs {
    readonly id: Prisma.FieldRef<"RecurringExpense", 'String'>;
    readonly vehicleId: Prisma.FieldRef<"RecurringExpense", 'String'>;
    readonly categoryId: Prisma.FieldRef<"RecurringExpense", 'String'>;
    readonly name: Prisma.FieldRef<"RecurringExpense", 'String'>;
    readonly amountCents: Prisma.FieldRef<"RecurringExpense", 'Int'>;
    readonly cadence: Prisma.FieldRef<"RecurringExpense", 'RecurringCadence'>;
    readonly dueDay: Prisma.FieldRef<"RecurringExpense", 'Int'>;
    readonly startDate: Prisma.FieldRef<"RecurringExpense", 'DateTime'>;
    readonly isActive: Prisma.FieldRef<"RecurringExpense", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"RecurringExpense", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"RecurringExpense", 'DateTime'>;
}
export type RecurringExpenseFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    where: Prisma.RecurringExpenseWhereUniqueInput;
};
export type RecurringExpenseFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    where: Prisma.RecurringExpenseWhereUniqueInput;
};
export type RecurringExpenseFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecurringExpenseFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecurringExpenseFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RecurringExpenseCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecurringExpenseCreateInput, Prisma.RecurringExpenseUncheckedCreateInput>;
};
export type RecurringExpenseCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RecurringExpenseCreateManyInput | Prisma.RecurringExpenseCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RecurringExpenseCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    data: Prisma.RecurringExpenseCreateManyInput | Prisma.RecurringExpenseCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RecurringExpenseIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RecurringExpenseUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateInput, Prisma.RecurringExpenseUncheckedUpdateInput>;
    where: Prisma.RecurringExpenseWhereUniqueInput;
};
export type RecurringExpenseUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateManyMutationInput, Prisma.RecurringExpenseUncheckedUpdateManyInput>;
    where?: Prisma.RecurringExpenseWhereInput;
    limit?: number;
};
export type RecurringExpenseUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RecurringExpenseUpdateManyMutationInput, Prisma.RecurringExpenseUncheckedUpdateManyInput>;
    where?: Prisma.RecurringExpenseWhereInput;
    limit?: number;
    include?: Prisma.RecurringExpenseIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RecurringExpenseUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    where: Prisma.RecurringExpenseWhereUniqueInput;
    create: Prisma.XOR<Prisma.RecurringExpenseCreateInput, Prisma.RecurringExpenseUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RecurringExpenseUpdateInput, Prisma.RecurringExpenseUncheckedUpdateInput>;
};
export type RecurringExpenseDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
    where: Prisma.RecurringExpenseWhereUniqueInput;
};
export type RecurringExpenseDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecurringExpenseWhereInput;
    limit?: number;
};
export type RecurringExpenseDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecurringExpenseSelect<ExtArgs> | null;
    omit?: Prisma.RecurringExpenseOmit<ExtArgs> | null;
    include?: Prisma.RecurringExpenseInclude<ExtArgs> | null;
};
