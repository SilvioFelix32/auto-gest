export declare const MileageOrigin: {
    readonly vehicle_creation: "vehicle_creation";
    readonly manual: "manual";
    readonly fuel: "fuel";
    readonly maintenance: "maintenance";
    readonly adjustment: "adjustment";
};
export type MileageOrigin = (typeof MileageOrigin)[keyof typeof MileageOrigin];
export declare const ExpenseStatus: {
    readonly paid: "paid";
    readonly pending: "pending";
    readonly overdue: "overdue";
};
export type ExpenseStatus = (typeof ExpenseStatus)[keyof typeof ExpenseStatus];
export declare const ExpenseSource: {
    readonly manual: "manual";
    readonly fuel: "fuel";
    readonly maintenance: "maintenance";
    readonly recurring: "recurring";
};
export type ExpenseSource = (typeof ExpenseSource)[keyof typeof ExpenseSource];
export declare const RecurringCadence: {
    readonly monthly: "monthly";
    readonly yearly: "yearly";
};
export type RecurringCadence = (typeof RecurringCadence)[keyof typeof RecurringCadence];
